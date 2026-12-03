import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OauthGrantTypeSchema = z
  .enum(['authorization_code', 'refresh_token'])
  .meta({ examples: ['authorization_code'] })

export type OauthGrantType = z.infer<typeof OauthGrantTypeSchema>

export const OauthTokenTypeHintSchema = z
  .enum(['access_token', 'refresh_token'])
  .meta({ examples: ['access_token'] })

export type OauthTokenTypeHint = z.infer<typeof OauthTokenTypeHintSchema>

export const ListCountSchema = z
  .int()
  .min(0)
  .max(250)
  .meta({
    description:
      'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
    examples: [5],
  })

export type ListCount = z.infer<typeof ListCountSchema>

export const BalanceTokenSchema = z
  .string()
  .regex(/^bal_.+$/)
  .meta({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })

export type BalanceToken = z.infer<typeof BalanceTokenSchema>

export const ModeSchema = z
  .enum(['live', 'test'])
  .meta({
    description: 'Whether this entity was created in live mode or in test mode.',
    examples: ['live'],
    readOnly: true,
  })

export type Mode = z.infer<typeof ModeSchema>

export const CreatedAtSchema = z
  .string()
  .meta({
    description:
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    examples: ['2024-03-20T09:13:37+00:00'],
    readOnly: true,
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CurrenciesSchema = z
  .enum(['EUR', 'GBP', 'CHF', 'DKK', 'NOK', 'PLN', 'SEK', 'USD', 'CZK', 'HUF', 'AUD', 'CAD', 'RON'])
  .meta({ examples: ['EUR'] })

export type Currencies = z.infer<typeof CurrenciesSchema>

export const BalanceStatusSchema = z
  .enum(['active', 'inactive'])
  .meta({ description: 'The status of the balance.', examples: ['active'] })

export type BalanceStatus = z.infer<typeof BalanceStatusSchema>

export const BalanceTransferFrequencySchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
    examples: ['daily'],
  })

export type BalanceTransferFrequency = z.infer<typeof BalanceTransferFrequencySchema>

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'A three-character ISO 4217 currency code.', examples: ['EUR'] }),
    value: z
      .string()
      .meta({
        description: 'A string containing an exact monetary amount in the given currency.',
        examples: ['10.00'],
      }),
  })
  .meta({
    description:
      'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  })

export type Amount = z.infer<typeof AmountSchema>

export const BalanceTransferDestinationTypeSchema = z
  .literal('bank-account')
  .meta({
    description:
      'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
    examples: ['bank-account'],
  })

export type BalanceTransferDestinationType = z.infer<typeof BalanceTransferDestinationTypeSchema>

export const UrlSchema = z
  .object({
    href: z.string().meta({ description: 'The actual URL string.', examples: ['https://...'] }),
    type: z
      .string()
      .meta({
        description: 'The content type of the page or endpoint the URL points to.',
        examples: ['application/hal+json'],
      }),
  })
  .meta({
    description:
      'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  })

export type Url = z.infer<typeof UrlSchema>

export const EntityBalanceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      examples: ['balance'],
      readOnly: true,
    }),
  id: BalanceTokenSchema.meta({
    description: 'The identifier uniquely referring to this balance.',
    readOnly: true,
  }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.meta({
    description: "The balance's ISO 4217 currency code.",
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      examples: ['Balance description'],
      readOnly: true,
    }),
  status: BalanceStatusSchema.meta({ readOnly: true }),
  transferFrequency: BalanceTransferFrequencySchema.meta({ readOnly: true }).exactOptional(),
  transferThreshold: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  transferReference: z
    .string()
    .nullable()
    .meta({
      description:
        'The transfer reference set to be included in all the transfers for this balance.',
      examples: ['RF12-3456-7890-1234'],
      readOnly: true,
    })
    .exactOptional(),
  transferDestination: z
    .object({
      type: BalanceTransferDestinationTypeSchema.exactOptional(),
      bankAccount: z
        .string()
        .meta({
          description:
            'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
          examples: [123456],
        })
        .exactOptional(),
      beneficiaryName: z
        .string()
        .meta({
          description:
            'The full name of the beneficiary the balance amount is to be transferred to.',
          examples: ['John Doe'],
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      readOnly: true,
    })
    .exactOptional(),
  availableAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        }),
    )
    .meta({ readOnly: true }),
  pendingAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        }),
    )
    .meta({ readOnly: true }),
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityBalance = z.infer<typeof EntityBalanceSchema>

export const UrlNullableSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The actual URL string.', examples: ['https://...'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The content type of the page or endpoint the URL points to.',
        examples: ['application/hal+json'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  })

export type UrlNullable = z.infer<typeof UrlNullableSchema>

export const ListLinksSchema = z
  .object({
    self: UrlSchema.meta({ description: 'The URL to the current set of items.' }),
    previous: UrlNullableSchema.meta({ description: 'The previous set of items, if available.' }),
    next: UrlNullableSchema.meta({ description: 'The next set of items, if available.' }),
    documentation: UrlSchema,
  })
  .meta({
    description:
      'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
  })

export type ListLinks = z.infer<typeof ListLinksSchema>

export const ErrorResponseSchema = z
  .object({
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
        examples: [404],
      }),
    title: z
      .string()
      .meta({
        description:
          'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
        examples: ['Not Found'],
      }),
    detail: z
      .string()
      .meta({
        description: 'A detailed human-readable description of the error that occurred.',
        examples: ['The resource does not exist'],
      }),
    field: z
      .string()
      .meta({
        description:
          'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
        examples: ['description'],
      })
      .exactOptional(),
    _links: z.object({
      documentation: z
        .object({
          href: z.string().meta({ examples: ['https://docs.mollie.com/errors'] }),
          type: z.string().meta({ examples: ['text/html'] }),
        })
        .meta({ description: 'The URL to the generic Mollie API error handling guide.' }),
    }),
  })
  .meta({ description: 'An error response object.' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const BalanceReportGroupingSchema = z
  .enum(['status-balances', 'transaction-categories'])
  .meta({ examples: ['status-balances'] })

export type BalanceReportGrouping = z.infer<typeof BalanceReportGroupingSchema>

export const PaymentMethodSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: 'The payment method, if applicable', examples: ['creditcard'] })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const BalanceCardIssuerSchema = z
  .enum(['amex', 'maestro', 'carte-bancaire', 'other'])
  .meta({ examples: ['amex'] })

export type BalanceCardIssuer = z.infer<typeof BalanceCardIssuerSchema>

export const BalanceCardAudienceSchema = z
  .enum(['corporate', 'other'])
  .meta({ examples: ['other'] })

export type BalanceCardAudience = z.infer<typeof BalanceCardAudienceSchema>

export const BalanceCardRegionSchema = z
  .enum(['intra-eea', 'intra-eu', 'domestic', 'other'])
  .meta({ examples: ['domestic'] })

export type BalanceCardRegion = z.infer<typeof BalanceCardRegionSchema>

export const BalanceFeeTypeSchema = z
  .enum([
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
  ])
  .meta({ examples: ['payment-fee'] })

export type BalanceFeeType = z.infer<typeof BalanceFeeTypeSchema>

export const BalancePrepaymentPartTypeSchema = z
  .enum(['fee', 'fee-reimbursement', 'fee-discount', 'fee-vat', 'fee-rounding-compensation'])
  .meta({ examples: ['fee'] })

export type BalancePrepaymentPartType = z.infer<typeof BalancePrepaymentPartTypeSchema>

export const BalanceTransactionTypeSchema = z
  .enum([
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
  ])
  .meta({ examples: ['payment'] })

export type BalanceTransactionType = z.infer<typeof BalanceTransactionTypeSchema>

export const SubTotalsSchema = z.object({
  count: z
    .int()
    .meta({ description: 'Number of transactions of this type', examples: [50] })
    .exactOptional(),
  method: PaymentMethodSchema.meta({
    description: 'Payment type of the transactions',
  }).exactOptional(),
  cardIssuer: BalanceCardIssuerSchema.nullable()
    .meta({
      description: 'In case of payments transactions with card, the card issuer will be available',
    })
    .exactOptional(),
  cardAudience: BalanceCardAudienceSchema.nullable()
    .meta({
      description:
        'In case of payments trnsactions with card, the card audience will be available.',
    })
    .exactOptional(),
  cardRegion: BalanceCardRegionSchema.nullable()
    .meta({
      description: 'In case of payments transactions with card, the card region will be available.',
    })
    .exactOptional(),
  feeType: BalanceFeeTypeSchema.nullable()
    .meta({ description: 'Present when the transaction represents a fee.' })
    .exactOptional(),
  prepaymentPartType: BalancePrepaymentPartTypeSchema.nullable()
    .meta({
      description:
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    })
    .exactOptional(),
  transactionType: BalanceTransactionTypeSchema.nullable()
    .meta({ description: 'Represents the transaction type' })
    .exactOptional(),
})

export type SubTotals = z.infer<typeof SubTotalsSchema>

export const SubTotals2Schema = z.object({
  'sub-totals': z.array(SubTotalsSchema).nullable().exactOptional(),
  count: z
    .int()
    .meta({ description: 'Number of transactions of this type', examples: [50] })
    .exactOptional(),
  method: PaymentMethodSchema.meta({
    description: 'Payment type of the transactions',
  }).exactOptional(),
  cardIssuer: BalanceCardIssuerSchema.nullable()
    .meta({
      description: 'In case of payments transactions with card, the card issuer will be available',
    })
    .exactOptional(),
  cardAudience: BalanceCardAudienceSchema.nullable()
    .meta({
      description:
        'In case of payments trnsactions with card, the card audience will be available.',
    })
    .exactOptional(),
  cardRegion: BalanceCardRegionSchema.nullable()
    .meta({
      description: 'In case of payments transactions with card, the card region will be available.',
    })
    .exactOptional(),
  feeType: BalanceFeeTypeSchema.nullable()
    .meta({ description: 'Present when the transaction represents a fee.' })
    .exactOptional(),
  prepaymentPartType: BalancePrepaymentPartTypeSchema.nullable()
    .meta({
      description:
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    })
    .exactOptional(),
  transactionType: BalanceTransactionTypeSchema.nullable()
    .meta({ description: 'Represents the transaction type' })
    .exactOptional(),
})

export type SubTotals2 = z.infer<typeof SubTotals2Schema>

export const SubGroupSchema = z.object({
  amount: AmountSchema.exactOptional(),
  subtotals: z.array(SubTotals2Schema).nullable().exactOptional(),
})

export type SubGroup = z.infer<typeof SubGroupSchema>

export const EntityBalanceReportSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
      examples: ['balance-report'],
      readOnly: true,
    }),
  balanceId: BalanceTokenSchema.meta({
    description: 'The ID of the balance this report is generated for.',
  }),
  timeZone: z
    .string()
    .meta({
      description:
        'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
      examples: ['Europe/Amsterdam'],
    }),
  from: z
    .string()
    .meta({
      description:
        "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
      examples: ['2025-03-31'],
    }),
  until: z
    .string()
    .meta({
      description:
        "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
      examples: ['2025-03-31'],
    }),
  grouping: BalanceReportGroupingSchema,
  totals: z
    .object({
      pendingBalance: z
        .object({
          open: SubGroupSchema.exactOptional(),
          close: SubGroupSchema.exactOptional(),
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
        })
        .nullable()
        .meta({
          description: 'The pending balance. Only available if grouping is `status-balances`.',
        })
        .exactOptional(),
      availableBalance: z
        .object({
          open: SubGroupSchema.exactOptional(),
          movedFromPending: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
          close: SubGroupSchema.exactOptional(),
        })
        .nullable()
        .meta({
          description: 'The available balance. Only available if grouping is `status-balances`.',
        })
        .exactOptional(),
      open: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          available: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      close: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          available: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      payments: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      refunds: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      chargebacks: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      capital: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      transfers: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      'fee-prepayments': z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      corrections: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
      topups: z
        .object({
          pending: SubGroupSchema.exactOptional(),
          movedToAvailable: SubGroupSchema.exactOptional(),
          immediatelyAvailable: SubGroupSchema.exactOptional(),
        })
        .meta({ description: 'Only available on `transaction-categories` grouping.' })
        .exactOptional(),
    })
    .meta({
      description:
        "Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a\ntypical grouping looks like.\n\nIf grouping `status-balances` is chosen, the main grouping is as follows:\n\n* `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and `close` sub-group\n* `availableBalance` containing an `open`, `movedFromPending`, `immediatelyAvailable`, and `close` sub-group\n\nIf grouping `transaction-categories` is chosen, the main grouping is as follows:\n\n* `open` and `close` groups, each containing a `pending` and `available` sub-group\n* Transaction type groups such as `payments`, `refunds`, `chargebacks`, `capital`, `transfers`, `fee-prepayments`, `corrections`, `topups`\neach containing a `pending`, `movedToAvailable`, and\n`immediatelyAvailable` sub-group\n\nEach sub-group typically has:\n\n* An `amount` object containing the group's total amount\n* A `count` integer if relevant (for example, counting the number of refunds)\n* A `subtotals` array containing more sub-group objects if applicable",
    }),
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityBalanceReport = z.infer<typeof EntityBalanceReportSchema>

export const BalanceTransactionTokenSchema = z
  .string()
  .regex(/^baltr_.+$/)
  .meta({ examples: ['baltr_QM24QwzUWR4ev4Xfgyt29d'] })

export type BalanceTransactionToken = z.infer<typeof BalanceTransactionTokenSchema>

export const AmountNullableSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'A three-character ISO 4217 currency code.', examples: ['EUR'] }),
    value: z
      .string()
      .meta({
        description: 'A string containing an exact monetary amount in the given currency.',
        examples: ['10.00'],
      }),
  })
  .nullable()
  .meta({
    description:
      'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  })

export type AmountNullable = z.infer<typeof AmountNullableSchema>

export const PaymentTokenSchema = z
  .string()
  .regex(/^tr_.+$/)
  .meta({ examples: ['tr_5B8cwPMGnU'] })

export type PaymentToken = z.infer<typeof PaymentTokenSchema>

export const CaptureTokenSchema = z
  .string()
  .regex(/^cpt_.+$/)
  .meta({ examples: ['cpt_vytxeTZskVKR7C7WgdSP3d'] })

export type CaptureToken = z.infer<typeof CaptureTokenSchema>

export const RefundTokenSchema = z
  .string()
  .regex(/^re_.+$/)
  .meta({ examples: ['re_5B8cwPMGnU'] })

export type RefundToken = z.infer<typeof RefundTokenSchema>

export const ChargebackTokenSchema = z
  .string()
  .regex(/^chb_.+$/)
  .meta({ examples: ['chb_xFzwUN4ci8HAmSGUACS4J'] })

export type ChargebackToken = z.infer<typeof ChargebackTokenSchema>

export const TransferTokenSchema = z
  .string()
  .regex(/^trf_.+$/)
  .meta({ examples: ['trf_nyjwa2'] })

export type TransferToken = z.infer<typeof TransferTokenSchema>

export const SettlementTokenSchema = z
  .string()
  .regex(/^stl_.+$/)
  .meta({ examples: ['stl_5B8cwPMGnU'] })

export type SettlementToken = z.infer<typeof SettlementTokenSchema>

export const InvoiceTokenSchema = z
  .string()
  .regex(/^inv_.+$/)
  .meta({ examples: ['inv_aHbjjdrUdm'] })

export type InvoiceToken = z.infer<typeof InvoiceTokenSchema>

export const OrganizationTokenSchema = z
  .string()
  .regex(/^org_.+$/)
  .meta({ examples: ['org_1234567'] })

export type OrganizationToken = z.infer<typeof OrganizationTokenSchema>

export const EntityBalanceTransactionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
      examples: ['balance-transaction'],
      readOnly: true,
    }),
  id: BalanceTransactionTokenSchema.meta({
    description: 'The identifier uniquely referring to this balance transaction.',
    readOnly: true,
  }),
  type: BalanceTransactionTypeSchema.meta({
    description:
      'The type of transaction, for example `payment` or `refund`. Values include the below examples, although this list\nis not definitive.\n\n* Regular payment processing: `payment` `capture` `unauthorized-direct-debit` `failed-payment`\n* Refunds and chargebacks: `refund` `returned-refund` `chargeback` `chargeback-reversal`\n* Settlements: `outgoing-transfer` `canceled-outgoing-transfer` `returned-transfer`\n* Invoicing: `invoice-compensation` `balance-correction`\n* Mollie Connect: `application-fee` `split-payment` `platform-payment-refund` `platform-payment-chargeback`',
  }),
  resultAmount: AmountSchema.meta({
    description:
      'The final amount that was moved to or from the balance. If the transaction moves funds away from the balance, for\nexample when it concerns a refund, the amount will be negative.',
  }),
  initialAmount: AmountSchema.meta({
    description:
      'The amount that was to be moved to or from the balance, excluding deductions. If the transaction moves funds away\nfrom the balance, for example when it concerns a refund, the amount will be negative.',
  }),
  deductions: AmountNullableSchema.meta({
    description:
      'The total amount of deductions withheld from the movement. For example, if we charge a €0.29 fee on a €10 payment,\nthe deductions amount will be `{"currency":"EUR", "value":"-0.29"}`.\n\nWhen moving funds to a balance, we always round the deduction to a \'real\' amount. Any differences between these\nreal-time rounded amounts and the final invoice will be compensated when the invoice is generated.',
  }).exactOptional(),
  deductionDetails: z
    .object({
      fees: AmountNullableSchema.meta({
        description: 'The amount deducted for all transaction fees.',
      }).exactOptional(),
      commissions: AmountNullableSchema.meta({
        description: 'The amount deducted for commissions (e.g Application fees).',
      }).exactOptional(),
      repayments: AmountNullableSchema.meta({
        description: 'The amount deducted for Mollie Capital repayments.',
      }).exactOptional(),
      reservations: AmountNullableSchema.meta({
        description: 'The amount deducted for rolling reservations.',
      }).exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
    })
    .exactOptional(),
  context: z
    .object({
      paymentId: PaymentTokenSchema.exactOptional(),
      paymentDescription: z
        .string()
        .meta({ examples: ['Payment Description'] })
        .exactOptional(),
      captureId: CaptureTokenSchema.exactOptional(),
      captureDescription: z
        .string()
        .meta({ examples: ['Capture Description'] })
        .exactOptional(),
      refundId: RefundTokenSchema.exactOptional(),
      refundDescription: z
        .string()
        .meta({ examples: ['Refund Description'] })
        .exactOptional(),
      chargebackId: ChargebackTokenSchema.exactOptional(),
      chargebackDescription: z
        .string()
        .meta({ examples: ['Chargeback Description'] })
        .exactOptional(),
      transferId: TransferTokenSchema.exactOptional(),
      settlementId: SettlementTokenSchema.exactOptional(),
      invoiceId: InvoiceTokenSchema.exactOptional(),
      payingOwner: OrganizationTokenSchema.exactOptional(),
      paymentOwner: OrganizationTokenSchema.exactOptional(),
      organizationId: OrganizationTokenSchema.exactOptional(),
      feeType: z
        .string()
        .meta({ examples: ['feeType'] })
        .exactOptional(),
      feeId: z
        .string()
        .meta({ examples: ['feeId'] })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
})

export type EntityBalanceTransaction = z.infer<typeof EntityBalanceTransactionSchema>

export const ReportTypeSchema = z
  .literal('transaction-margin')
  .meta({
    description:
      'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
    examples: ['transaction-margin'],
  })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const CreateReportRequestSchema = z
  .object({
    reportType: ReportTypeSchema,
    fromDate: z.iso
      .date()
      .meta({
        description:
          "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
        examples: ['2026-08-01'],
      }),
    untilDate: z.iso
      .date()
      .meta({
        description:
          'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
        examples: ['2026-08-31'],
      }),
  })
  .meta({
    description: 'Generate a transaction margin report for your organization over a date range.',
  })

export type CreateReportRequest = z.infer<typeof CreateReportRequestSchema>

export const ReportTokenSchema = z
  .string()
  .regex(/^rpt_.+$/)
  .meta({ examples: ['rpt_XRAG3v9EUyCDcX99pJ2Vc'] })

export type ReportToken = z.infer<typeof ReportTokenSchema>

export const ReportStatusSchema = z
  .enum(['pending', 'completed', 'failed'])
  .meta({ description: "The report's current status.", examples: ['completed'], readOnly: true })

export type ReportStatus = z.infer<typeof ReportStatusSchema>

export const ReportTypeResponseSchema = z
  .literal('transaction-margin')
  .meta({
    description:
      'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
    examples: ['transaction-margin'],
  })

export type ReportTypeResponse = z.infer<typeof ReportTypeResponseSchema>

export const CreateReportResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      examples: ['report'],
      readOnly: true,
    }),
  id: z
    .intersection(
      ReportTokenSchema,
      z
        .any()
        .meta({
          description:
            'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        }),
    )
    .meta({ readOnly: true }),
  reportType: ReportTypeResponseSchema,
  fromDate: z.iso
    .date()
    .meta({
      description: 'The start date of the report period. Only present for date-range report types.',
      examples: ['2026-08-01'],
      readOnly: true,
    })
    .exactOptional(),
  untilDate: z.iso
    .date()
    .meta({
      description: 'The end date of the report period. Only present for date-range report types.',
      examples: ['2026-08-31'],
      readOnly: true,
    })
    .exactOptional(),
  status: ReportStatusSchema.meta({ readOnly: true }),
  createdAt: CreatedAtSchema,
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type CreateReportResponse = z.infer<typeof CreateReportResponseSchema>

export const ReportStatusReasonCodeSchema = z
  .enum(['generation-failed', 'validation-failed', 'empty-report'])
  .meta({
    description: 'A machine-readable code for the failure reason.',
    examples: ['generation-failed'],
    readOnly: true,
  })

export type ReportStatusReasonCode = z.infer<typeof ReportStatusReasonCodeSchema>

export const ReportStatusReasonSchema = z
  .object({
    code: ReportStatusReasonCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable explanation of why the report failed.',
        examples: [
          'An error occurred while generating the report. Please try again or contact support if the issue persists.',
        ],
      }),
  })
  .meta({
    description: 'Present when `status` is `failed`. Explains what went wrong.',
    readOnly: true,
  })

export type ReportStatusReason = z.infer<typeof ReportStatusReasonSchema>

export const EntityReportSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      examples: ['report'],
      readOnly: true,
    }),
  id: z
    .intersection(
      ReportTokenSchema,
      z
        .any()
        .meta({
          description:
            'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        }),
    )
    .meta({ readOnly: true }),
  reportType: ReportTypeResponseSchema,
  fromDate: z.iso
    .date()
    .meta({
      description: 'The start date of the report period. Only present for date-range report types.',
      examples: ['2026-08-01'],
      readOnly: true,
    })
    .exactOptional(),
  untilDate: z.iso
    .date()
    .meta({
      description: 'The end date of the report period. Only present for date-range report types.',
      examples: ['2026-08-31'],
      readOnly: true,
    })
    .exactOptional(),
  status: ReportStatusSchema.meta({ readOnly: true }),
  statusReason: ReportStatusReasonSchema.exactOptional(),
  createdAt: CreatedAtSchema,
  completedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      examples: ['2026-09-01T09:01:12+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  failedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
      examples: ['2026-09-01T09:03:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  downloadExpiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      examples: ['2026-09-01T09:16:12+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      download: z
        .intersection(
          UrlSchema,
          z
            .any()
            .meta({
              description:
                'A time-limited, pre-signed download link for the report file. Only present when `status` is\n`completed`.',
            }),
        )
        .exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityReport = z.infer<typeof EntityReportSchema>

export const SettlementStatusSchema = z
  .enum(['open', 'pending', 'processing', 'processing-at-bank', 'paidout', 'failed'])
  .meta({ description: 'The status of the settlement.', examples: ['paidout'] })

export type SettlementStatus = z.infer<typeof SettlementStatusSchema>

export const SettlementMethodSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
    examples: ['creditcard'],
  })

export type SettlementMethod = z.infer<typeof SettlementMethodSchema>

export const EntitySettlementBaseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
      examples: ['settlement'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this settlement.',
      examples: ['stl_5B8cwPMGnU'],
      readOnly: true,
    }),
  createdAt: CreatedAtSchema.exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({
      description:
        "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
      examples: ['07049691.2406.01'],
      readOnly: true,
    })
    .exactOptional(),
  settledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
      examples: ['2025-03-31T12:54:39+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  status: SettlementStatusSchema.meta({ readOnly: true }),
  amount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount of the settlement.' }),
    )
    .meta({ readOnly: true }),
  balanceId: BalanceTokenSchema.meta({
    description: 'The balance token that the settlement was settled to.',
    readOnly: true,
  }),
  invoiceId: InvoiceTokenSchema.nullable()
    .meta({
      description:
        'The ID of the oldest invoice created for all the periods, if the invoice has been created yet.',
      readOnly: true,
    })
    .exactOptional(),
  periods: z
    .record(
      z.string(),
      z.record(
        z.string(),
        z.object({
          costs: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'A description of the cost subtotal',
                    examples: ['Credit card - Visa debit consumer domestic'],
                  }),
                method: SettlementMethodSchema,
                count: z.int().meta({ description: 'The number of fees', examples: [10] }),
                rate: z
                  .object({
                    fixed: AmountNullableSchema,
                    percentage: z
                      .string()
                      .nullable()
                      .meta({ examples: ['2.5'] }),
                  })
                  .meta({
                    description:
                      'The service rates, further divided into `fixed` and `percentage` costs.\n\nFor pass-through fees, which are charged by an external party rather than at an agreed Mollie\nrate, both `fixed` and `percentage` are `null`.',
                  }),
                amountNet: AmountSchema.meta({
                  description: 'The net total cost, i.e. excluding VAT',
                }),
                amountVat: AmountNullableSchema.meta({ description: 'The applicable VAT' }),
                amountGross: AmountSchema.meta({
                  description: 'The gross total cost, i.e. including VAT',
                }),
              }),
            )
            .meta({
              description:
                'An array of cost objects, describing the fees withheld for each payment method during this period.',
            })
            .exactOptional(),
          revenue: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'A description of the revenue subtotal',
                    examples: ['Credit card'],
                  }),
                method: SettlementMethodSchema,
                count: z.int().meta({ description: 'The number of payments', examples: [10] }),
                amountNet: AmountSchema.meta({
                  description: 'The net total of received funds, i.e. excluding VAT',
                }),
                amountVat: AmountNullableSchema.meta({ description: 'The applicable VAT' }),
                amountGross: AmountSchema.meta({
                  description: 'The gross total of received funds, i.e. including VAT',
                }),
              }),
            )
            .meta({
              description:
                'An array of revenue objects containing the total revenue for each payment method during this period.',
            })
            .exactOptional(),
          invoiceId: InvoiceTokenSchema.nullable()
            .meta({
              description:
                'The ID of the invoice created for this period, if the invoice has been created already.',
            })
            .exactOptional(),
          invoiceReference: z
            .string()
            .nullable()
            .meta({
              description: 'The invoice reference, if the invoice has been created already.',
              examples: ['MOLR2021.0001399669'],
            })
            .exactOptional(),
        }),
      ),
    )
    .meta({
      description:
        'For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These\ntransactions are grouped into \'period\' objects — one for each calendar month.\n\nFor example, if a settlement includes funds from 15 April until 4 May, it will include two period objects. One for\nall transactions processed between 15 April and 30 April, and one for all transactions between 1 May and 4 May.\n\nPeriod objects are grouped by year, and then by month. So in the above example, the full `periods` collection will\nlook as follows: `{"2024": {"04": {...}, "05": {...}}}`. The year and month in this documentation are referred as `<year>` and `<month>`.\n\nThe example response should give a good idea of what this looks like in practise.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({})
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntitySettlementBase = z.infer<typeof EntitySettlementBaseSchema>

export const SettlementIdSchema = SettlementTokenSchema.meta({
  description: 'The identifier uniquely referring to this settlement.',
  readOnly: true,
})

export type SettlementId = z.infer<typeof SettlementIdSchema>

export const SettlementLinksSchema = z
  .object({
    self: UrlSchema,
    payments: UrlSchema.meta({
      description:
        'The API resource URL of the [payments](list-payments) included in this settlement.',
    }).exactOptional(),
    captures: UrlSchema.meta({
      description:
        'The API resource URL of the [captures](list-captures) included in this settlement.',
    }).exactOptional(),
    refunds: UrlSchema.meta({
      description:
        'The API resource URL of the [refunds](list-refunds) deducted from this settlement.',
    }).exactOptional(),
    chargebacks: UrlSchema.meta({
      description:
        'The API resource URL of the [chargebacks](list-chargebacks) deducted from this settlement.',
    }).exactOptional(),
    invoice: UrlNullableSchema.meta({
      description: 'The API resource URL of the [invoice](list-invoices).',
    }).exactOptional(),
    documentation: UrlSchema.exactOptional(),
  })
  .meta({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  })

export type SettlementLinks = z.infer<typeof SettlementLinksSchema>

export const EntitySettlementSchema = z.intersection(
  EntitySettlementBaseSchema,
  z.object({
    id: SettlementIdSchema.exactOptional(),
    _links: SettlementLinksSchema.exactOptional(),
  }),
)

export type EntitySettlement = z.infer<typeof EntitySettlementSchema>

export const OpenSettlementIdSchema = z.literal('open').meta({ examples: ['open'], readOnly: true })

export type OpenSettlementId = z.infer<typeof OpenSettlementIdSchema>

export const SettlementConvenienceLinksSchema = z
  .object({ self: UrlSchema, documentation: UrlSchema.exactOptional() })
  .meta({
    description:
      "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
    readOnly: true,
  })

export type SettlementConvenienceLinks = z.infer<typeof SettlementConvenienceLinksSchema>

export const NextSettlementIdSchema = z.literal('next').meta({ examples: ['next'], readOnly: true })

export type NextSettlementId = z.infer<typeof NextSettlementIdSchema>

export const SortingSchema = z.enum(['asc', 'desc']).meta({ examples: ['desc'] })

export type Sorting = z.infer<typeof SortingSchema>

export const ProfileTokenSchema = z
  .string()
  .regex(/^pfl_.+$/)
  .meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    examples: ['pfl_5B8cwPMGnU'],
  })

export type ProfileToken = z.infer<typeof ProfileTokenSchema>

export const PaymentLineTypeSchema = z
  .enum([
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ])
  .meta({
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    examples: ['physical'],
  })

export type PaymentLineType = z.infer<typeof PaymentLineTypeSchema>

export const LineCategoriesSchema = z
  .enum(['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume'])
  .meta({ examples: ['eco'] })

export type LineCategories = z.infer<typeof LineCategoriesSchema>

export const PaymentLineItemSchema = z.object({
  type: PaymentLineTypeSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  quantityUnit: z
    .string()
    .meta({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      examples: ['pcs'],
    })
    .exactOptional(),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: AmountSchema.meta({
    description:
      'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  }).exactOptional(),
  totalAmount: AmountSchema.meta({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: z
    .string()
    .meta({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      examples: ['21.00'],
    })
    .exactOptional(),
  vatAmount: AmountSchema.meta({
    description:
      'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  }).exactOptional(),
  sku: z
    .string()
    .max(64)
    .meta({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      examples: ['9780241661628'],
    })
    .exactOptional(),
  categories: z
    .array(LineCategoriesSchema)
    .meta({
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      examples: [['meal', 'eco']],
    })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({
      description: 'A link pointing to an image of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
  productUrl: z
    .string()
    .meta({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
})

export type PaymentLineItem = z.infer<typeof PaymentLineItemSchema>

export const RecurringLineItemSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'A description of the recurring item. If not present, the main description of the item will be used.',
      examples: ['Gym subscription'],
    })
    .exactOptional(),
  interval: z
    .string()
    .regex(/^(\d+) (days?|weeks?|months?)$/)
    .meta({
      description:
        'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['12 months'],
    }),
  amount: AmountSchema.meta({
    description: 'Total amount and currency of the recurring item.',
  }).exactOptional(),
  times: z
    .int()
    .meta({
      description:
        'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
      examples: [1],
    })
    .exactOptional(),
  startDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
      examples: ['2024-12-12'],
    })
    .exactOptional(),
})

export type RecurringLineItem = z.infer<typeof RecurringLineItemSchema>

export const PaymentAddressSchema = z.object({
  title: z
    .string()
    .meta({
      description: 'The title of the person, for example *Mr.* or *Mrs.*.',
      examples: ['Mr.'],
    })
    .exactOptional(),
  givenName: z
    .string()
    .meta({
      description:
        'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['Piet'],
    })
    .exactOptional(),
  familyName: z
    .string()
    .meta({
      description:
        'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['Mondriaan'],
    })
    .exactOptional(),
  organizationName: z
    .string()
    .meta({
      description: 'The name of the organization, in case the addressee is an organization.',
      examples: ['Mollie B.V.'],
    })
    .exactOptional(),
  streetAndNumber: z
    .string()
    .meta({
      description:
        'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['Keizersgracht 126'],
    })
    .exactOptional(),
  streetAdditional: z
    .string()
    .meta({
      description: 'Any additional addressing details, for example an apartment number.',
      examples: ['Apt. 1'],
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description:
        'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['1234AB'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['piet@example.org'],
    })
    .exactOptional(),
  phone: z
    .string()
    .meta({
      description:
        'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
      examples: [31208202070],
    })
    .exactOptional(),
  city: z
    .string()
    .meta({
      description:
        'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['Amsterdam'],
    })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'The top-level administrative subdivision of the country. For example: Noord-Holland.',
      examples: ['Noord-Holland'],
    })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      examples: ['NL'],
    })
    .exactOptional(),
})

export type PaymentAddress = z.infer<typeof PaymentAddressSchema>

export const LocaleSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description: 'Sets the language for customer-facing content and communications.',
    examples: ['en_US'],
  })

export type Locale = z.infer<typeof LocaleSchema>

export const MetadataSchema = z
  .xor([z.string(), z.number(), z.looseObject({}), z.array(z.string()), z.null()])
  .meta({
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const CaptureModeSchema = z
  .enum(['automatic', 'manual'])
  .nullable()
  .meta({
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    examples: ['manual'],
  })

export type CaptureMode = z.infer<typeof CaptureModeSchema>

export const RouteTokenSchema = z
  .string()
  .regex(/^rt_.+$/)
  .meta({ examples: ['rt_5B8cwPMGnU'] })

export type RouteToken = z.infer<typeof RouteTokenSchema>

export const RouteDestinationTypeSchema = z
  .literal('organization')
  .meta({
    description:
      'The type of destination. Currently only the destination type `organization` is supported.',
    examples: ['organization'],
  })

export type RouteDestinationType = z.infer<typeof RouteDestinationTypeSchema>

export const EntityPaymentRouteSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    }),
  id: RouteTokenSchema.meta({
    description:
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  amount: AmountSchema.meta({
    description:
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  }),
  destination: z
    .object({
      type: RouteDestinationTypeSchema,
      organizationId: OrganizationTokenSchema.meta({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    })
    .meta({ description: 'The destination of this portion of the payment.' }),
  createdAt: z
    .string()
    .meta({
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      examples: ['2024-12-12T10:00:00+00:00'],
      readOnly: true,
    }),
  releaseDate: z
    .string()
    .nullable()
    .meta({
      description:
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      examples: ['2024-12-12'],
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that belong to this route.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityPaymentRoute = z.infer<typeof EntityPaymentRouteSchema>

export const SequenceTypeSchema = z
  .enum(['oneoff', 'first', 'recurring'])
  .meta({ examples: ['oneoff'] })

export type SequenceType = z.infer<typeof SequenceTypeSchema>

export const SubscriptionTokenSchema = z
  .string()
  .regex(/^sub_.+$/)
  .meta({ examples: ['sub_5B8cwPMGnU'] })

export type SubscriptionToken = z.infer<typeof SubscriptionTokenSchema>

export const MandateTokenSchema = z
  .string()
  .regex(/^mdt_.+$/)
  .meta({ examples: ['mdt_5B8cwPMGnU'] })

export type MandateToken = z.infer<typeof MandateTokenSchema>

export const CustomerTokenSchema = z
  .string()
  .regex(/^cst_.+$/)
  .meta({ examples: ['cst_5B8cwPMGnU'] })

export type CustomerToken = z.infer<typeof CustomerTokenSchema>

export const OrderTokenSchema = z
  .string()
  .regex(/^ord_.+$/)
  .meta({ examples: ['ord_5B8cwPMGnU'] })

export type OrderToken = z.infer<typeof OrderTokenSchema>

export const PaymentStatusSchema = z
  .enum(['open', 'pending', 'authorized', 'paid', 'canceled', 'expired', 'failed'])
  .meta({
    description:
      "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
    examples: ['open'],
    readOnly: true,
  })

export type PaymentStatus = z.infer<typeof PaymentStatusSchema>

export const StatusReasonCardSchemeSchema = z.enum([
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

export type StatusReasonCardScheme = z.infer<typeof StatusReasonCardSchemeSchema>

export const StatusReasonMerchantSchema = z.enum([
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

export type StatusReasonMerchant = z.infer<typeof StatusReasonMerchantSchema>

export const StatusReasonTerminalSchema = z.enum(['terminal_busy', 'terminal_unreachable'])

export type StatusReasonTerminal = z.infer<typeof StatusReasonTerminalSchema>

export const StatusReasonVoucherSchema = z.enum([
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

export type StatusReasonVoucher = z.infer<typeof StatusReasonVoucherSchema>

export const StatusReasonCardSchemeResponseSchema = z.enum([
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

export type StatusReasonCardSchemeResponse = z.infer<typeof StatusReasonCardSchemeResponseSchema>

export const StatusReasonMerchantResponseSchema = z.enum([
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

export type StatusReasonMerchantResponse = z.infer<typeof StatusReasonMerchantResponseSchema>

export const StatusReasonTerminalResponseSchema = z.enum(['terminal_busy', 'terminal_unreachable'])

export type StatusReasonTerminalResponse = z.infer<typeof StatusReasonTerminalResponseSchema>

export const StatusReasonVoucherResponseSchema = z.enum([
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

export type StatusReasonVoucherResponse = z.infer<typeof StatusReasonVoucherResponseSchema>

export const StatusReasonSchema = z
  .object({
    code: z.intersection(
      z
        .string()
        .meta({
          description:
            "A machine-readable code that indicates the reason for the payment's status.",
          examples: ['insufficient_funds'],
        }),
      z.union([
        StatusReasonCardSchemeResponseSchema,
        StatusReasonMerchantResponseSchema,
        StatusReasonTerminalResponseSchema,
        StatusReasonVoucherResponseSchema,
      ]),
    ),
    message: z
      .string()
      .meta({
        description:
          'A description of the status reason, localized according to the payment `locale`.',
        examples: [
          'The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.',
        ],
      }),
  })
  .nullable()
  .meta({
    description:
      'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
    readOnly: true,
  })

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const PaymentDetailsCardAuditionSchema = z
  .enum(['consumer', 'business'])
  .nullable()
  .meta({ description: "The card's target audience, if known.", examples: ['consumer'] })

export type PaymentDetailsCardAudition = z.infer<typeof PaymentDetailsCardAuditionSchema>

export const PaymentDetailsCardLabelSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: "The card's label, if known.", examples: ['Mastercard'] })

export type PaymentDetailsCardLabel = z.infer<typeof PaymentDetailsCardLabelSchema>

export const PaymentDetailsCardFundingSchema = z
  .enum(['debit', 'credit', 'prepaid', 'deferred-debit'])
  .nullable()
  .meta({ description: 'The card type.', examples: ['credit'] })

export type PaymentDetailsCardFunding = z.infer<typeof PaymentDetailsCardFundingSchema>

export const PaymentDetailsCardSecuritySchema = z
  .enum(['normal', '3dsecure'])
  .nullable()
  .meta({
    description: 'The level of security applied during card processing.',
    examples: ['normal'],
  })

export type PaymentDetailsCardSecurity = z.infer<typeof PaymentDetailsCardSecuritySchema>

export const PaymentDetailsFeeRegionSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: 'The applicable card fee region.', examples: ['maestro'] })

export type PaymentDetailsFeeRegion = z.infer<typeof PaymentDetailsFeeRegionSchema>

export const PaymentDetailsFailureReasonSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description: 'A failure code to help understand why the payment failed.',
    examples: ['card_declined'],
  })

export type PaymentDetailsFailureReason = z.infer<typeof PaymentDetailsFailureReasonSchema>

export const PaymentDetailsWalletSchema = z
  .enum(['applepay', 'googlepay'])
  .nullable()
  .meta({ description: 'The wallet used when creating the payment.', examples: ['applepay'] })

export type PaymentDetailsWallet = z.infer<typeof PaymentDetailsWalletSchema>

export const PaymentDetailsSellerProtectionSchema = z
  .enum(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'])
  .nullable()
  .meta({
    description:
      "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
    examples: ['ELIGIBLE'],
  })

export type PaymentDetailsSellerProtection = z.infer<typeof PaymentDetailsSellerProtectionSchema>

export const PaymentDetailsCardAuditionResponseSchema = z
  .enum(['consumer', 'business'])
  .nullable()
  .meta({ description: "The card's target audience, if known.", examples: ['consumer'] })

export type PaymentDetailsCardAuditionResponse = z.infer<
  typeof PaymentDetailsCardAuditionResponseSchema
>

export const PaymentDetailsCardLabelResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: "The card's label, if known.", examples: ['Mastercard'] })

export type PaymentDetailsCardLabelResponse = z.infer<typeof PaymentDetailsCardLabelResponseSchema>

export const PaymentDetailsCardFundingResponseSchema = z
  .enum(['debit', 'credit', 'prepaid', 'deferred-debit'])
  .nullable()
  .meta({ description: 'The card type.', examples: ['credit'] })

export type PaymentDetailsCardFundingResponse = z.infer<
  typeof PaymentDetailsCardFundingResponseSchema
>

export const PaymentDetailsCardSecurityResponseSchema = z
  .enum(['normal', '3dsecure'])
  .nullable()
  .meta({
    description: 'The level of security applied during card processing.',
    examples: ['normal'],
  })

export type PaymentDetailsCardSecurityResponse = z.infer<
  typeof PaymentDetailsCardSecurityResponseSchema
>

export const PaymentDetailsFeeRegionResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: 'The applicable card fee region.', examples: ['maestro'] })

export type PaymentDetailsFeeRegionResponse = z.infer<typeof PaymentDetailsFeeRegionResponseSchema>

export const PaymentDetailsFailureReasonResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description: 'A failure code to help understand why the payment failed.',
    examples: ['card_declined'],
  })

export type PaymentDetailsFailureReasonResponse = z.infer<
  typeof PaymentDetailsFailureReasonResponseSchema
>

export const PaymentDetailsWalletResponseSchema = z
  .enum(['applepay', 'googlepay'])
  .nullable()
  .meta({ description: 'The wallet used when creating the payment.', examples: ['applepay'] })

export type PaymentDetailsWalletResponse = z.infer<typeof PaymentDetailsWalletResponseSchema>

export const PaymentDetailsSellerProtectionResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
    examples: ['ELIGIBLE'],
  })

export type PaymentDetailsSellerProtectionResponse = z.infer<
  typeof PaymentDetailsSellerProtectionResponseSchema
>

export const PaymentDetailsSchema = z
  .object({
    consumerName: z
      .string()
      .nullable()
      .meta({
        description:
          "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
        examples: ['John Doe'],
      })
      .exactOptional(),
    consumerAccount: z
      .string()
      .nullable()
      .meta({
        description:
          "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
        examples: ['NL91ABNA0417164300'],
      })
      .exactOptional(),
    consumerBic: z
      .string()
      .nullable()
      .meta({
        description: "The BIC of the customer's bank account, if applicable.",
        examples: ['ABNANL2A'],
      })
      .exactOptional(),
    shippingAddress: z
      .looseObject({})
      .nullable()
      .meta({
        description:
          'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
      })
      .exactOptional(),
    cardNumber: z
      .string()
      .nullable()
      .meta({ description: "The customer's masked card number.", examples: ['************1234'] })
      .exactOptional(),
    bankName: z
      .string()
      .meta({
        description:
          'The name of the bank that the customer will need to make the bank transfer payment towards.',
        examples: ['Mollie Bank'],
      })
      .exactOptional(),
    bankAccount: z
      .string()
      .meta({
        description:
          'The bank account number the customer will need to make the bank transfer payment towards.',
        examples: ['NL91ABNA0417164300'],
      })
      .exactOptional(),
    bankBic: z
      .string()
      .meta({
        description:
          'The BIC of the bank the customer will need to make the bank transfer payment towards.',
        examples: ['ABNANL2A'],
      })
      .exactOptional(),
    transferReference: z
      .string()
      .nullable()
      .meta({
        description:
          'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
        examples: ['...'],
      })
      .exactOptional(),
    bizumReference: z
      .string()
      .nullable()
      .meta({
        description: 'Bizum payment reference of the transaction.',
        examples: ['2901tq2ure1d'],
      })
      .exactOptional(),
    cardFingerprint: z
      .string()
      .nullable()
      .meta({
        description:
          'A unique fingerprint for this specific card. Can be used to identify returning customers.',
        examples: ['...'],
      })
      .exactOptional(),
    cardHolder: z
      .string()
      .nullable()
      .meta({ description: "The customer's name as shown on their card.", examples: ['John Doe'] })
      .exactOptional(),
    cardAudience: PaymentDetailsCardAuditionResponseSchema.exactOptional(),
    cardLabel: PaymentDetailsCardLabelResponseSchema.exactOptional(),
    cardCountryCode: z
      .string()
      .nullable()
      .meta({
        description: 'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
        examples: ['NL'],
      })
      .exactOptional(),
    cardExpiryDate: z
      .string()
      .nullable()
      .meta({
        description: 'The expiry date (`MM/YY`) of the card as displayed on the card.',
        examples: ['12/25'],
      })
      .exactOptional(),
    cardFunding: PaymentDetailsCardFundingResponseSchema.exactOptional(),
    cardSecurity: PaymentDetailsCardSecurityResponseSchema.nullable()
      .meta({
        description:
          'The level of security applied during card processing.\n\nPossible values: `normal` `3dsecure`',
      })
      .exactOptional(),
    feeRegion: PaymentDetailsFeeRegionResponseSchema.exactOptional(),
    cardMaskedNumber: z
      .string()
      .nullable()
      .meta({ description: 'The first6 and last4 digits of the card number.', examples: ['...'] })
      .exactOptional(),
    card3dsEci: z
      .string()
      .nullable()
      .meta({
        description:
          'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
        examples: ['...'],
      })
      .exactOptional(),
    cardBin: z
      .string()
      .nullable()
      .meta({
        description: 'The first6 digit of the card bank identification number.',
        examples: ['...'],
      })
      .exactOptional(),
    cardIssuer: z
      .string()
      .nullable()
      .meta({ description: 'The issuer of the Card.', examples: ['...'] })
      .exactOptional(),
    failureReason: PaymentDetailsFailureReasonResponseSchema.meta({
      description: 'A failure code to help understand why the payment failed.',
    }).exactOptional(),
    failureMessage: z
      .string()
      .nullable()
      .meta({
        description:
          "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
        examples: ['Your card was declined.'],
      })
      .exactOptional(),
    wallet: PaymentDetailsWalletResponseSchema.meta({
      description: 'The wallet used when creating the payment.',
    }).exactOptional(),
    multibancoReference: z
      .string()
      .nullable()
      .meta({
        description: 'Multibanco payment reference of the transaction.',
        examples: [123456789],
      })
      .exactOptional(),
    multibancoEntity: z
      .string()
      .nullable()
      .meta({ description: 'Multibanco entity reference of the transaction.', examples: [98765] })
      .exactOptional(),
    paypalReference: z
      .string()
      .nullable()
      .meta({ description: "PayPal's reference for the payment.", examples: ['...'] })
      .exactOptional(),
    paypalPayerId: z
      .string()
      .nullable()
      .meta({ description: "ID of the customer's PayPal account.", examples: ['...'] })
      .exactOptional(),
    sellerProtection: PaymentDetailsSellerProtectionResponseSchema.meta({
      description:
        "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, if the information is made available by PayPal.\n\nClassic values: `Eligible` `Ineligible` `Partially Eligible - INR Only`\n`Partially Eligible - Unauth Only` `PartiallyEligible` `None` `Active`\n`Fraud Control - Unauth Premium Eligible`\n\nCurrent values: `ELIGIBLE` `PARTIALLY_ELIGIBLE` `NOT_ELIGIBLE`\n\n_Note:_ Classic values are legacy and may still appear in older payments.",
    }).exactOptional(),
    paypalFee: AmountNullableSchema.meta({
      description:
        'An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if\nPayPal will not charge a fee for this transaction.',
    }).exactOptional(),
    customerReference: z
      .string()
      .meta({
        description:
          'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
        examples: ['...'],
      })
      .exactOptional(),
    terminalId: z
      .string()
      .meta({
        description: 'The ID of the terminal device where the payment took place on.',
        examples: ['term_12345'],
      })
      .exactOptional(),
    maskedNumber: z
      .string()
      .nullable()
      .meta({
        description: "The first 6 digits & last 4 digits of the customer's masked card number.",
        examples: ['...'],
      })
      .exactOptional(),
    creditorIdentifier: z
      .string()
      .nullable()
      .meta({
        description:
          'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
        examples: ['...'],
      })
      .exactOptional(),
    dueDate: z.iso
      .date()
      .nullable()
      .meta({
        description:
          "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
        examples: ['2025-01-01'],
      })
      .exactOptional(),
    signatureDate: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
        examples: ['2024-03-20'],
      })
      .exactOptional(),
    bankReasonCode: z
      .string()
      .nullable()
      .meta({
        description:
          'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
        examples: ['...'],
      })
      .exactOptional(),
    bankReason: z
      .string()
      .nullable()
      .meta({
        description: 'A human-friendly description of the failure reason.',
        examples: ['...'],
      })
      .exactOptional(),
    endToEndIdentifier: z
      .string()
      .nullable()
      .meta({
        description: 'The end-to-end identifier you provided in the batch file.',
        examples: ['...'],
      })
      .exactOptional(),
    mandateReference: z
      .string()
      .nullable()
      .meta({
        description: 'The mandate reference you provided in the batch file.',
        examples: ['...'],
      })
      .exactOptional(),
    batchReference: z
      .string()
      .nullable()
      .meta({
        description: 'The batch reference you provided in the batch file.',
        examples: ['...'],
      })
      .exactOptional(),
    fileReference: z
      .string()
      .nullable()
      .meta({
        description: 'The file reference you provided in the batch file.',
        examples: ['...'],
      })
      .exactOptional(),
    qrCode: z
      .object({
        height: z
          .int()
          .meta({ description: 'The height of the QR code image in pixels.', examples: [300] })
          .exactOptional(),
        width: z
          .int()
          .meta({ description: 'The width of the QR code image in pixels.', examples: [300] })
          .exactOptional(),
        src: z
          .string()
          .meta({
            description: 'The URL to the QR code image.',
            examples: ['https://www.mollie.com/images/qr-code.png'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
      })
      .exactOptional(),
    voucherNumber: z
      .string()
      .meta({
        description:
          'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
        examples: ['...'],
      })
      .exactOptional(),
    giftcards: z
      .array(z.looseObject({}))
      .meta({
        description:
          'An array of detail objects for each gift card that was used on this payment, if any.',
      })
      .exactOptional(),
    issuer: z
      .string()
      .meta({
        description: 'For payments with vouchers: the brand name of the first voucher applied.',
        examples: ['...'],
      })
      .exactOptional(),
    vouchers: z
      .array(z.looseObject({}))
      .meta({
        description:
          'An array of detail objects for each voucher that was used on this payment, if any.',
      })
      .exactOptional(),
    remainderAmount: AmountSchema.meta({
      description:
        'An amount object for the amount that remained after all gift cards or vouchers were applied.',
    }).exactOptional(),
    remainderMethod: z
      .string()
      .meta({
        description:
          'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
        examples: ['creditcard'],
      })
      .exactOptional(),
    remainderDetails: z
      .looseObject({})
      .meta({
        description:
          '**Optional include.** The full payment method details of the remainder payment.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
    readOnly: true,
  })

export type PaymentDetails = z.infer<typeof PaymentDetailsSchema>

export const TestmodeCreateSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
    examples: [false],
    writeOnly: true,
  })

export type TestmodeCreate = z.infer<typeof TestmodeCreateSchema>

export const EntityPaymentSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      examples: ['payment'],
      readOnly: true,
    })
    .exactOptional(),
  id: PaymentTokenSchema.meta({
    description:
      'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      examples: ['Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  }).exactOptional(),
  amountRefunded: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountRemaining: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountCaptured: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountChargedBack: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  redirectUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      examples: ['https://example.org/redirect'],
    })
    .exactOptional(),
  cancelUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      examples: ['https://example.org/cancel'],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      examples: ['https://example.org/webhooks'],
    })
    .exactOptional(),
  lines: z
    .array(
      z.intersection(
        PaymentLineItemSchema,
        z.object({
          recurring: RecurringLineItemSchema.meta({
            description:
              'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          }).exactOptional(),
        }),
      ),
    )
    .nullable()
    .meta({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    })
    .exactOptional(),
  billingAddress: z
    .intersection(
      PaymentAddressSchema,
      z.object({
        organizationName: z
          .any()
          .meta({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    })
    .exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  }).exactOptional(),
  locale: LocaleSchema.nullable()
    .meta({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    })
    .exactOptional(),
  countryCode: z
    .string()
    .length(2)
    .nullable()
    .meta({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      examples: ['BE'],
      readOnly: true,
    })
    .exactOptional(),
  method: z.any().exactOptional(),
  issuer: z
    .string()
    .nullable()
    .meta({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      examples: ['ideal_INGBNL2A'],
      writeOnly: true,
    })
    .exactOptional(),
  restrictPaymentMethodsToCountry: z
    .string()
    .nullable()
    .meta({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      examples: ['NL'],
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  captureMode: CaptureModeSchema.exactOptional(),
  captureDelay: z
    .string()
    .regex(/^\d+ (hours?|days?)$/)
    .nullable()
    .meta({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      examples: ['8 hours'],
    })
    .exactOptional(),
  captureBefore: z
    .string()
    .nullable()
    .meta({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  applicationFee: z
    .object({
      amount: AmountSchema.meta({
        description:
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      }),
      description: z
        .string()
        .max(255)
        .meta({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          examples: ['Platform fee'],
        }),
    })
    .nullable()
    .meta({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    })
    .exactOptional(),
  routing: z
    .array(EntityPaymentRouteSchema)
    .nullable()
    .meta({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    })
    .exactOptional(),
  sequenceType: SequenceTypeSchema.meta({
    description:
      "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  }).exactOptional(),
  subscriptionId: SubscriptionTokenSchema.nullable()
    .meta({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    })
    .exactOptional(),
  mandateId: MandateTokenSchema.nullable()
    .meta({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.nullable()
    .meta({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    })
    .exactOptional(),
  orderId: OrderTokenSchema.nullable()
    .meta({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    })
    .exactOptional(),
  status: PaymentStatusSchema.meta({ readOnly: true }).exactOptional(),
  statusReason: StatusReasonSchema.exactOptional(),
  isCancelable: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  details: PaymentDetailsSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  authorizedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiredAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  failedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      examples: ['2025-01-01'],
      writeOnly: true,
    })
    .exactOptional(),
  storeCredentials: z
    .boolean()
    .meta({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      examples: [true],
      writeOnly: true,
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      checkout: UrlSchema.meta({
        description:
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
      }).exactOptional(),
      mobileAppCheckout: UrlSchema.meta({
        description:
          'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
      }).exactOptional(),
      changePaymentState: UrlNullableSchema.meta({
        description:
          'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
      }).exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: UrlSchema.meta({
        description:
          'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description:
          'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
      }).exactOptional(),
      captures: UrlSchema.meta({
        description:
          'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
      }).exactOptional(),
      settlement: UrlSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
      }).exactOptional(),
      customer: UrlSchema.meta({
        description: 'The API resource URL of the [customer](get-customer).',
      }).exactOptional(),
      mandate: UrlSchema.meta({
        description: 'The API resource URL of the [mandate](get-mandate).',
      }).exactOptional(),
      subscription: UrlSchema.meta({
        description: 'The API resource URL of the [subscription](get-subscription).',
      }).exactOptional(),
      order: UrlSchema.meta({
        description:
          'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
      }).exactOptional(),
      terminal: UrlSchema.meta({
        description:
          'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
      status: UrlSchema.meta({
        description:
          'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
      }).exactOptional(),
      payOnline: UrlSchema.meta({
        description:
          'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityPayment = z.infer<typeof EntityPaymentSchema>

export const MethodSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ examples: ['ideal'] })

export type Method = z.infer<typeof MethodSchema>

export const PaymentLineTypeResponseSchema = z
  .enum([
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ])
  .meta({
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    examples: ['physical'],
  })

export type PaymentLineTypeResponse = z.infer<typeof PaymentLineTypeResponseSchema>

export const LineCategoriesResponseSchema = z
  .enum(['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume'])
  .meta({ examples: ['eco'] })

export type LineCategoriesResponse = z.infer<typeof LineCategoriesResponseSchema>

export const PaymentLineItemResponseSchema = z.object({
  type: PaymentLineTypeResponseSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  quantityUnit: z
    .string()
    .meta({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      examples: ['pcs'],
    })
    .exactOptional(),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: AmountSchema.meta({
    description:
      'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  }).exactOptional(),
  totalAmount: AmountSchema.meta({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: z
    .string()
    .meta({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      examples: ['21.00'],
    })
    .exactOptional(),
  vatAmount: AmountSchema.meta({
    description:
      'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  }).exactOptional(),
  sku: z
    .string()
    .max(64)
    .meta({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      examples: ['9780241661628'],
    })
    .exactOptional(),
  categories: z
    .array(LineCategoriesResponseSchema)
    .meta({
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      examples: [['meal', 'eco']],
    })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({
      description: 'A link pointing to an image of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
  productUrl: z
    .string()
    .meta({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
})

export type PaymentLineItemResponse = z.infer<typeof PaymentLineItemResponseSchema>

export const LocaleResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description: 'Sets the language for customer-facing content and communications.',
    examples: ['en_US'],
  })

export type LocaleResponse = z.infer<typeof LocaleResponseSchema>

export const CaptureModeResponseSchema = z
  .enum(['automatic', 'manual'])
  .nullable()
  .meta({
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    examples: ['manual'],
  })

export type CaptureModeResponse = z.infer<typeof CaptureModeResponseSchema>

export const RouteDestinationTypeResponseSchema = z
  .literal('organization')
  .meta({
    description:
      'The type of destination. Currently only the destination type `organization` is supported.',
    examples: ['organization'],
  })

export type RouteDestinationTypeResponse = z.infer<typeof RouteDestinationTypeResponseSchema>

export const EntityPaymentRouteResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    }),
  id: RouteTokenSchema.meta({
    description:
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  amount: AmountSchema.meta({
    description:
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  }),
  destination: z
    .object({
      type: RouteDestinationTypeResponseSchema,
      organizationId: OrganizationTokenSchema.meta({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    })
    .meta({ description: 'The destination of this portion of the payment.' }),
  createdAt: z
    .string()
    .meta({
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      examples: ['2024-12-12T10:00:00+00:00'],
      readOnly: true,
    }),
  releaseDate: z
    .string()
    .nullable()
    .meta({
      description:
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      examples: ['2024-12-12'],
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that belong to this route.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityPaymentRouteResponse = z.infer<typeof EntityPaymentRouteResponseSchema>

export const SequenceTypeResponseSchema = z
  .enum(['oneoff', 'first', 'recurring'])
  .meta({ examples: ['oneoff'] })

export type SequenceTypeResponse = z.infer<typeof SequenceTypeResponseSchema>

export const EntityPaymentResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      examples: ['payment'],
      readOnly: true,
    })
    .exactOptional(),
  id: PaymentTokenSchema.meta({
    description:
      'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      examples: ['Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  }).exactOptional(),
  amountRefunded: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountRemaining: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountCaptured: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountChargedBack: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  redirectUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      examples: ['https://example.org/redirect'],
    })
    .exactOptional(),
  cancelUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      examples: ['https://example.org/cancel'],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      examples: ['https://example.org/webhooks'],
    })
    .exactOptional(),
  lines: z
    .array(
      z.intersection(
        PaymentLineItemResponseSchema,
        z.object({
          recurring: RecurringLineItemSchema.meta({
            description:
              'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          }).exactOptional(),
        }),
      ),
    )
    .nullable()
    .meta({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    })
    .exactOptional(),
  billingAddress: z
    .intersection(
      PaymentAddressSchema,
      z.object({
        organizationName: z
          .any()
          .meta({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    })
    .exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  }).exactOptional(),
  locale: LocaleResponseSchema.nullable()
    .meta({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    })
    .exactOptional(),
  countryCode: z
    .string()
    .length(2)
    .nullable()
    .meta({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      examples: ['BE'],
      readOnly: true,
    })
    .exactOptional(),
  method: z.any().exactOptional(),
  issuer: z
    .string()
    .nullable()
    .meta({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      examples: ['ideal_INGBNL2A'],
      writeOnly: true,
    })
    .exactOptional(),
  restrictPaymentMethodsToCountry: z
    .string()
    .nullable()
    .meta({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      examples: ['NL'],
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  captureMode: CaptureModeResponseSchema.exactOptional(),
  captureDelay: z
    .string()
    .regex(/^\d+ (hours?|days?)$/)
    .nullable()
    .meta({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      examples: ['8 hours'],
    })
    .exactOptional(),
  captureBefore: z
    .string()
    .nullable()
    .meta({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  applicationFee: z
    .object({
      amount: AmountSchema.meta({
        description:
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      }),
      description: z
        .string()
        .max(255)
        .meta({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          examples: ['Platform fee'],
        }),
    })
    .nullable()
    .meta({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    })
    .exactOptional(),
  routing: z
    .array(EntityPaymentRouteResponseSchema)
    .nullable()
    .meta({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    })
    .exactOptional(),
  sequenceType: SequenceTypeResponseSchema.meta({
    description:
      "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  }).exactOptional(),
  subscriptionId: SubscriptionTokenSchema.nullable()
    .meta({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    })
    .exactOptional(),
  mandateId: MandateTokenSchema.nullable()
    .meta({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.nullable()
    .meta({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    })
    .exactOptional(),
  orderId: OrderTokenSchema.nullable()
    .meta({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    })
    .exactOptional(),
  status: PaymentStatusSchema.meta({ readOnly: true }).exactOptional(),
  statusReason: StatusReasonSchema.exactOptional(),
  isCancelable: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  details: PaymentDetailsSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  authorizedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiredAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  failedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      examples: ['2025-01-01'],
      writeOnly: true,
    })
    .exactOptional(),
  storeCredentials: z
    .boolean()
    .meta({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      examples: [true],
      writeOnly: true,
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      checkout: UrlSchema.meta({
        description:
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
      }).exactOptional(),
      mobileAppCheckout: UrlSchema.meta({
        description:
          'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
      }).exactOptional(),
      changePaymentState: UrlNullableSchema.meta({
        description:
          'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
      }).exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: UrlSchema.meta({
        description:
          'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description:
          'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
      }).exactOptional(),
      captures: UrlSchema.meta({
        description:
          'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
      }).exactOptional(),
      settlement: UrlSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
      }).exactOptional(),
      customer: UrlSchema.meta({
        description: 'The API resource URL of the [customer](get-customer).',
      }).exactOptional(),
      mandate: UrlSchema.meta({
        description: 'The API resource URL of the [mandate](get-mandate).',
      }).exactOptional(),
      subscription: UrlSchema.meta({
        description: 'The API resource URL of the [subscription](get-subscription).',
      }).exactOptional(),
      order: UrlSchema.meta({
        description:
          'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
      }).exactOptional(),
      terminal: UrlSchema.meta({
        description:
          'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
      status: UrlSchema.meta({
        description:
          'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
      }).exactOptional(),
      payOnline: UrlSchema.meta({
        description:
          'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityPaymentResponse = z.infer<typeof EntityPaymentResponseSchema>

export const MethodResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ examples: ['ideal'] })

export type MethodResponse = z.infer<typeof MethodResponseSchema>

export const PaymentResponseSchema = z.intersection(
  EntityPaymentResponseSchema,
  z.object({
    method: MethodResponseSchema.meta({
      description:
        'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
    }).exactOptional(),
  }),
)

export type PaymentResponse = z.infer<typeof PaymentResponseSchema>

export const SettlementModeSchema = z
  .literal('live')
  .meta({
    description:
      'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
    examples: ['live'],
    readOnly: true,
  })

export type SettlementMode = z.infer<typeof SettlementModeSchema>

export const SettlementPaymentStatusSchema = z
  .literal('paid')
  .meta({
    description: "The payment's status. Settlement payments always have a status of `paid`.",
    examples: ['paid'],
    readOnly: true,
  })

export type SettlementPaymentStatus = z.infer<typeof SettlementPaymentStatusSchema>

export const SettlementPaymentResponseSchema = z.intersection(
  PaymentResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementPaymentStatusSchema.exactOptional(),
    settlementAmount: z
      .intersection(
        AmountSchema,
        z
          .any()
          .meta({
            description:
              'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
          }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type SettlementPaymentResponse = z.infer<typeof SettlementPaymentResponseSchema>

export const CaptureStatusSchema = z
  .enum(['pending', 'succeeded', 'failed'])
  .meta({ description: "The capture's status.", examples: ['succeeded'] })

export type CaptureStatus = z.infer<typeof CaptureStatusSchema>

export const ShipmentTokenSchema = z
  .string()
  .regex(/^shp_.+$/)
  .meta({ examples: ['shp_5x4xQJDWGNcY3tKGL7X5J'] })

export type ShipmentToken = z.infer<typeof ShipmentTokenSchema>

export const EntityCaptureSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      examples: ['capture'],
      readOnly: true,
    })
    .exactOptional(),
  id: CaptureTokenSchema.meta({
    description:
      'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'The description of the capture.', examples: ['Capture for cart #12345'] })
    .exactOptional(),
  amount: AmountNullableSchema.meta({
    description:
      'The amount captured. If no amount is provided, the full authorized amount is captured.',
  }).exactOptional(),
  status: CaptureStatusSchema.meta({ readOnly: true }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  shipmentId: ShipmentTokenSchema.nullable()
    .meta({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    })
    .exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
      }).exactOptional(),
      shipment: UrlNullableSchema.meta({
        description:
          "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityCapture = z.infer<typeof EntityCaptureSchema>

export const CaptureStatusResponseSchema = z
  .enum(['pending', 'succeeded', 'failed'])
  .meta({ description: "The capture's status.", examples: ['succeeded'] })

export type CaptureStatusResponse = z.infer<typeof CaptureStatusResponseSchema>

export const EntityCaptureResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      examples: ['capture'],
      readOnly: true,
    })
    .exactOptional(),
  id: CaptureTokenSchema.meta({
    description:
      'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'The description of the capture.', examples: ['Capture for cart #12345'] })
    .exactOptional(),
  amount: AmountNullableSchema.meta({
    description:
      'The amount captured. If no amount is provided, the full authorized amount is captured.',
  }).exactOptional(),
  status: CaptureStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  shipmentId: ShipmentTokenSchema.nullable()
    .meta({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    })
    .exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
      }).exactOptional(),
      shipment: UrlNullableSchema.meta({
        description:
          "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityCaptureResponse = z.infer<typeof EntityCaptureResponseSchema>

export const CaptureResponseSchema = EntityCaptureResponseSchema

export type CaptureResponse = z.infer<typeof CaptureResponseSchema>

export const SettlementCaptureStatusSchema = z
  .literal('succeeded')
  .meta({
    description: "The capture's status. Settlement captures always have a status of `succeeded`.",
    examples: ['succeeded'],
    readOnly: true,
  })

export type SettlementCaptureStatus = z.infer<typeof SettlementCaptureStatusSchema>

export const SettlementCaptureResponseSchema = z.intersection(
  CaptureResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementCaptureStatusSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount settled to your account for this capture, converted to the currency your account is settled in.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type SettlementCaptureResponse = z.infer<typeof SettlementCaptureResponseSchema>

export const RefundStatusSchema = z
  .enum(['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled'])
  .meta({ examples: ['queued'] })

export type RefundStatus = z.infer<typeof RefundStatusSchema>

export const RefundExternalReferenceTypeSchema = z
  .literal('acquirer-reference')
  .meta({ description: 'Specifies the reference type', examples: ['acquirer-reference'] })

export type RefundExternalReferenceType = z.infer<typeof RefundExternalReferenceTypeSchema>

export const RefundRoutingReversalsSourceTypeSchema = z
  .literal('organization')
  .meta({
    description: 'The type of source. Currently only the source type `organization` is supported.',
    examples: ['organization'],
  })

export type RefundRoutingReversalsSourceType = z.infer<
  typeof RefundRoutingReversalsSourceTypeSchema
>

export const EntityRefundSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      examples: ['refund'],
      readOnly: true,
    })
    .exactOptional(),
  id: RefundTokenSchema.meta({
    description:
      'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      examples: ['Refunding a Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  status: RefundStatusSchema.meta({ readOnly: true }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  externalReference: z
    .object({
      type: RefundExternalReferenceTypeSchema.exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Unique reference from the payment provider',
          examples: [123456789012345],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  reverseRouting: z
    .boolean()
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      examples: [false],
      writeOnly: true,
    })
    .exactOptional(),
  routingReversals: z
    .array(
      z.object({
        amount: AmountSchema.meta({
          description: 'The amount that will be pulled back.',
        }).exactOptional(),
        source: z
          .object({
            type: RefundRoutingReversalsSourceTypeSchema.meta({ writeOnly: true }).exactOptional(),
            organizationId: OrganizationTokenSchema.meta({
              description:
                'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
            }).exactOptional(),
          })
          .meta({ description: 'Where the funds will be pulled back from.' })
          .exactOptional(),
      }),
    )
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityRefund = z.infer<typeof EntityRefundSchema>

export const RefundStatusResponseSchema = z
  .enum(['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled'])
  .meta({ examples: ['queued'] })

export type RefundStatusResponse = z.infer<typeof RefundStatusResponseSchema>

export const RefundExternalReferenceTypeResponseSchema = z
  .literal('acquirer-reference')
  .meta({ description: 'Specifies the reference type', examples: ['acquirer-reference'] })

export type RefundExternalReferenceTypeResponse = z.infer<
  typeof RefundExternalReferenceTypeResponseSchema
>

export const RefundRoutingReversalsSourceTypeResponseSchema = z
  .literal('organization')
  .meta({
    description: 'The type of source. Currently only the source type `organization` is supported.',
    examples: ['organization'],
  })

export type RefundRoutingReversalsSourceTypeResponse = z.infer<
  typeof RefundRoutingReversalsSourceTypeResponseSchema
>

export const EntityRefundResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      examples: ['refund'],
      readOnly: true,
    })
    .exactOptional(),
  id: RefundTokenSchema.meta({
    description:
      'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      examples: ['Refunding a Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  status: RefundStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  externalReference: z
    .object({
      type: RefundExternalReferenceTypeResponseSchema.exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Unique reference from the payment provider',
          examples: [123456789012345],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  reverseRouting: z
    .boolean()
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      examples: [false],
      writeOnly: true,
    })
    .exactOptional(),
  routingReversals: z
    .array(
      z.object({
        amount: AmountSchema.meta({
          description: 'The amount that will be pulled back.',
        }).exactOptional(),
        source: z
          .object({
            type: RefundRoutingReversalsSourceTypeResponseSchema.meta({
              writeOnly: true,
            }).exactOptional(),
            organizationId: OrganizationTokenSchema.meta({
              description:
                'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
            }).exactOptional(),
          })
          .meta({ description: 'Where the funds will be pulled back from.' })
          .exactOptional(),
      }),
    )
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityRefundResponse = z.infer<typeof EntityRefundResponseSchema>

export const RefundResponseSchema = EntityRefundResponseSchema

export type RefundResponse = z.infer<typeof RefundResponseSchema>

export const SettlementRefundStatusSchema = z
  .enum(['refunded', 'failed'])
  .meta({
    description:
      "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
    examples: ['refunded'],
    readOnly: true,
  })

export type SettlementRefundStatus = z.infer<typeof SettlementRefundStatusSchema>

export const SettlementRefundResponseSchema = z.intersection(
  RefundResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementRefundStatusSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type SettlementRefundResponse = z.infer<typeof SettlementRefundResponseSchema>

export const EntityChargebackSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      examples: ['chargeback'],
      readOnly: true,
    }),
  id: ChargebackTokenSchema.meta({
    description: 'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
    readOnly: true,
  }),
  amount: AmountSchema.meta({ description: 'The amount charged back by the customer.' }),
  reason: z
    .object({
      code: z
        .string()
        .meta({ description: 'Technical code provided by the bank.', examples: ['AC01'] }),
      description: z
        .string()
        .meta({
          description: 'A more detailed human-friendly description.',
          examples: ['Account identifier incorrect (i.e. invalid IBAN)'],
        }),
    })
    .nullable()
    .meta({
      description:
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      readOnly: true,
    })
    .exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  reversedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-21T09:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityChargeback = z.infer<typeof EntityChargebackSchema>

export const SettlementChargebackResponseSchema = z.intersection(
  EntityChargebackSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type SettlementChargebackResponse = z.infer<typeof SettlementChargebackResponseSchema>

export const InvoiceStatusSchema = z
  .enum(['open', 'paid', 'overdue'])
  .meta({ description: 'Status of the invoice.', examples: ['open'] })

export type InvoiceStatus = z.infer<typeof InvoiceStatusSchema>

export const EntityInvoiceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      examples: ['invoice'],
      readOnly: true,
    }),
  id: InvoiceTokenSchema.meta({ readOnly: true }),
  reference: z
    .string()
    .meta({
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      examples: ['2024.10000'],
      readOnly: true,
    }),
  vatNumber: z
    .string()
    .nullable()
    .meta({
      description: 'The VAT number to which the invoice was issued to, if applicable.',
      examples: ['NL123456789B01'],
      readOnly: true,
    }),
  status: InvoiceStatusSchema.meta({ readOnly: true }),
  netAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'Total amount of the invoice, excluding VAT.' }),
    )
    .meta({ readOnly: true }),
  vatAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        }),
    )
    .meta({ readOnly: true }),
  grossAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'Total amount of the invoice, including VAT.' }),
    )
    .meta({ readOnly: true }),
  lines: z
    .array(
      z.object({
        period: z
          .string()
          .meta({
            description:
              'The administrative period in `YYYY-MM` on which the line should be booked.',
            examples: ['2024-01'],
          }),
        description: z
          .string()
          .meta({ description: 'Description of the product.', examples: ['Product #1'] }),
        count: z
          .int()
          .meta({
            description: 'Number of products invoiced. For example, the number of payments.',
            examples: [3],
          }),
        vatPercentage: z
          .int()
          .meta({
            description: 'VAT percentage rate that applies to this product.',
            examples: [21],
          }),
        amount: AmountSchema.meta({ description: 'Line item amount excluding VAT.' }),
      }),
    )
    .meta({ description: 'The collection of products which make up the invoice.', readOnly: true }),
  issuedAt: z
    .string()
    .meta({
      description: 'The invoice date in `YYYY-MM-DD` format.',
      examples: ['2024-01-15'],
      readOnly: true,
    }),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      examples: ['2024-01-20'],
      readOnly: true,
    })
    .exactOptional(),
  dueAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
      examples: ['2024-01-30'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.meta({ description: 'URL to the current invoice resource.' }).exactOptional(),
      pdf: UrlSchema.meta({
        description: 'URL to a downloadable PDF of the invoice.',
      }).exactOptional(),
      documentation: UrlSchema.meta({
        description: 'URL to the API documentation.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityInvoice = z.infer<typeof EntityInvoiceSchema>

export const PermissionTokenSchema = z
  .string()
  .min(1)
  .meta({ examples: ['payments.read'] })

export type PermissionToken = z.infer<typeof PermissionTokenSchema>

export const EntityPermissionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      examples: ['permission'],
      readOnly: true,
    }),
  id: PermissionTokenSchema.meta({
    description: 'The identifier uniquely referring to this permission. Example: `payments.read`.',
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description: 'A short description of what kind of access the permission enables.',
      examples: ['View your payments'],
      readOnly: true,
    }),
  granted: z
    .boolean()
    .meta({
      description: 'Whether this permission is granted to the app by the organization.',
      examples: [true],
      readOnly: true,
    }),
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityPermission = z.infer<typeof EntityPermissionSchema>

export const AddressSchema = z.object({
  streetAndNumber: z
    .string()
    .meta({ description: 'A street and street number.', examples: ['Keizersgracht 126'] }),
  postalCode: z
    .string()
    .meta({
      description:
        'A postal code. This field may be required if the provided country has a postal code system.',
      examples: ['1015 CW'],
    }),
  city: z.string().meta({ examples: ['Amsterdam'] }),
  country: z
    .string()
    .meta({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['NL'],
    }),
})

export type Address = z.infer<typeof AddressSchema>

export const OrganizationVatRegulationSchema = z
  .enum(['dutch', 'british', 'shifted'])
  .nullable()
  .meta({
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
    examples: ['dutch'],
  })

export type OrganizationVatRegulation = z.infer<typeof OrganizationVatRegulationSchema>

export const EntityOrganizationSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
      examples: ['organization'],
      readOnly: true,
    }),
  id: OrganizationTokenSchema.meta({ readOnly: true }),
  name: z
    .string()
    .meta({
      description: 'The name of the organization.',
      examples: ['My Online Store'],
      readOnly: true,
    }),
  email: z
    .string()
    .meta({
      description:
        'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['example@mail.com'],
      readOnly: true,
    }),
  locale: LocaleResponseSchema.meta({
    description: 'The preferred locale of the merchant, as set in their Mollie dashboard.',
    readOnly: true,
  }),
  address: AddressSchema.meta({ description: 'The address of the organization.' }).exactOptional(),
  registrationNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      examples: ['12345678'],
    })
    .exactOptional(),
  vatNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
      examples: ['NL123456789B01'],
    })
    .exactOptional(),
  vatRegulation: OrganizationVatRegulationSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      dashboard: UrlSchema.meta({
        description: "Direct link to the organization's Mollie dashboard.",
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityOrganization = z.infer<typeof EntityOrganizationSchema>

export const ProfileStatusSchema = z
  .enum(['unverified', 'verified', 'blocked'])
  .meta({
    description:
      'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
    examples: ['unverified'],
  })

export type ProfileStatus = z.infer<typeof ProfileStatusSchema>

export const ProfileReviewStatusSchema = z
  .enum(['pending', 'rejected'])
  .meta({ description: 'The status of the requested changes.', examples: ['pending'] })

export type ProfileReviewStatus = z.infer<typeof ProfileReviewStatusSchema>

export const EntityProfileSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      examples: ['profile'],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      examples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema.meta({ examples: ['live'] }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      examples: ['My website name'],
    })
    .exactOptional(),
  website: z
    .string()
    .max(255)
    .meta({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      examples: ['https://example.com'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      examples: ['test@mollie.com'],
    })
    .exactOptional(),
  phone: z
    .string()
    .meta({
      description: "The phone number associated with the profile's trade name or brand.",
      examples: ['+31208202070'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(500)
    .meta({
      description: "The products or services offered by the profile's website or application.",
      examples: ['My website description'],
    })
    .exactOptional(),
  countriesOfActivity: z
    .array(z.string())
    .meta({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      examples: [['NL', 'GB']],
    })
    .exactOptional(),
  businessCategory: z
    .string()
    .nullable()
    .meta({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      examples: ['OTHER_MERCHANDISE'],
    })
    .exactOptional(),
  status: ProfileStatusSchema.meta({ readOnly: true }).exactOptional(),
  review: z
    .object({ status: ProfileReviewStatusSchema.exactOptional() })
    .meta({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      examples: [{ status: 'pending' }],
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.meta({ examples: ['2022-01-19T12:30:22+00:00'] }).exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Link to the profile in the Mollie dashboard.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description: 'The API resource URL of the chargebacks that belong to this profile.',
      }).exactOptional(),
      methods: UrlSchema.meta({
        description: 'The API resource URL of the methods that are enabled for this profile.',
      }).exactOptional(),
      payments: UrlSchema.meta({
        description: 'The API resource URL of the payments that belong to this profile.',
      }).exactOptional(),
      refunds: UrlSchema.meta({
        description: 'The API resource URL of the refunds that belong to this profile.',
      }).exactOptional(),
      checkoutPreviewUrl: UrlSchema.meta({
        description:
          'The hosted checkout preview URL. You need to be logged in to access this page.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type EntityProfile = z.infer<typeof EntityProfileSchema>

export const BusinessCategorySchema = z
  .string()
  .nullable()
  .meta({
    description:
      "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
    examples: ['OTHER_MERCHANDISE'],
  })

export type BusinessCategory = z.infer<typeof BusinessCategorySchema>

export const ProfileStatusResponseSchema = z
  .enum(['unverified', 'verified', 'blocked'])
  .meta({
    description:
      'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
    examples: ['unverified'],
  })

export type ProfileStatusResponse = z.infer<typeof ProfileStatusResponseSchema>

export const ProfileReviewStatusResponseSchema = z
  .enum(['pending', 'rejected'])
  .meta({ description: 'The status of the requested changes.', examples: ['pending'] })

export type ProfileReviewStatusResponse = z.infer<typeof ProfileReviewStatusResponseSchema>

export const EntityProfileResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      examples: ['profile'],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      examples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema.meta({ examples: ['live'] }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      examples: ['My website name'],
    })
    .exactOptional(),
  website: z
    .string()
    .max(255)
    .meta({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      examples: ['https://example.com'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      examples: ['test@mollie.com'],
    })
    .exactOptional(),
  phone: z
    .string()
    .meta({
      description: "The phone number associated with the profile's trade name or brand.",
      examples: ['+31208202070'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(500)
    .meta({
      description: "The products or services offered by the profile's website or application.",
      examples: ['My website description'],
    })
    .exactOptional(),
  countriesOfActivity: z
    .array(z.string())
    .meta({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      examples: [['NL', 'GB']],
    })
    .exactOptional(),
  businessCategory: z
    .string()
    .nullable()
    .meta({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      examples: ['OTHER_MERCHANDISE'],
    })
    .exactOptional(),
  status: ProfileStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  review: z
    .object({ status: ProfileReviewStatusResponseSchema.exactOptional() })
    .meta({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      examples: [{ status: 'pending' }],
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.meta({ examples: ['2022-01-19T12:30:22+00:00'] }).exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Link to the profile in the Mollie dashboard.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description: 'The API resource URL of the chargebacks that belong to this profile.',
      }).exactOptional(),
      methods: UrlSchema.meta({
        description: 'The API resource URL of the methods that are enabled for this profile.',
      }).exactOptional(),
      payments: UrlSchema.meta({
        description: 'The API resource URL of the payments that belong to this profile.',
      }).exactOptional(),
      refunds: UrlSchema.meta({
        description: 'The API resource URL of the refunds that belong to this profile.',
      }).exactOptional(),
      checkoutPreviewUrl: UrlSchema.meta({
        description:
          'The hosted checkout preview URL. You need to be logged in to access this page.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type EntityProfileResponse = z.infer<typeof EntityProfileResponseSchema>

export const ProfileResponseSchema = z.intersection(
  EntityProfileResponseSchema,
  z
    .looseObject({ businessCategory: BusinessCategorySchema.nullable() })
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type ProfileResponse = z.infer<typeof ProfileResponseSchema>

export const ProfileRequestSchema = z.intersection(
  EntityProfileSchema,
  z
    .looseObject({})
    .refine((val) => ['name', 'website', 'email', 'phone'].every((key) => key in val)),
)

export type ProfileRequest = z.infer<typeof ProfileRequestSchema>

export const OnboardingStatusSchema = z
  .enum(['needs-data', 'in-review', 'completed'])
  .meta({
    description: "The current status of the organization's onboarding process.",
    examples: ['completed'],
  })

export type OnboardingStatus = z.infer<typeof OnboardingStatusSchema>

export const EntityOnboardingStatusSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
      examples: ['onboarding'],
      readOnly: true,
    }),
  name: z
    .string()
    .meta({
      description: 'The name of the organization.',
      examples: ['My webshop'],
      readOnly: true,
    }),
  status: OnboardingStatusSchema.meta({ readOnly: true }),
  canReceivePayments: z
    .boolean()
    .meta({
      description: 'Whether the organization can receive payments.',
      examples: [true],
      readOnly: true,
    }),
  canReceiveSettlements: z
    .boolean()
    .meta({
      description:
        'Whether the organization can receive settlements to their external bank account.',
      examples: [true],
      readOnly: true,
    }),
  signedUpAt: z
    .string()
    .meta({
      description:
        'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    }),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      dashboard: UrlSchema.meta({
        description:
          'Direct link to the onboarding process in the Mollie dashboard. The merchant can be redirected to this page to\ncomplete their onboarding.',
      }).exactOptional(),
      organization: UrlSchema.meta({
        description: 'The API resource URL of the organization.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityOnboardingStatus = z.infer<typeof EntityOnboardingStatusSchema>

export const OnboardingVatRegulationSchema = z
  .enum(['dutch', 'british', 'shifted'])
  .nullable()
  .meta({
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
    examples: ['dutch'],
  })

export type OnboardingVatRegulation = z.infer<typeof OnboardingVatRegulationSchema>

export const CapabilityStatusSchema = z
  .enum(['unrequested', 'enabled', 'disabled', 'pending'])
  .meta({ examples: ['pending'] })

export type CapabilityStatus = z.infer<typeof CapabilityStatusSchema>

export const CapabilityStatusReasonSchema = z
  .enum(['requirement-past-due', 'onboarding-information-needed'])
  .nullable()
  .meta({ examples: ['requirement-past-due'] })

export type CapabilityStatusReason = z.infer<typeof CapabilityStatusReasonSchema>

export const CapabilityRequirementStatusSchema = z
  .enum(['currently-due', 'past-due', 'requested'])
  .meta({
    description:
      'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
    examples: ['past-due'],
  })

export type CapabilityRequirementStatus = z.infer<typeof CapabilityRequirementStatusSchema>

export const EntityCapabilityRequirementSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
      examples: ['needs-data'],
    }),
  status: CapabilityRequirementStatusSchema,
  dueDate: z
    .string()
    .nullable()
    .meta({
      description:
        'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
      examples: ['2024-01-01T12:00:00+00:00'],
    }),
  _links: z.object({
    dashboard: UrlSchema.meta({
      description:
        'If known, a deep link to the Mollie dashboard of the client, where the requirement can be fulfilled.\nFor example, where necessary documents are to be uploaded.',
    }).exactOptional(),
  }),
})

export type EntityCapabilityRequirement = z.infer<typeof EntityCapabilityRequirementSchema>

export const EntityCapabilitySchema = z.object({
  resource: z
    .string()
    .meta({
      description: 'Always the word `capability` for this resource type.',
      examples: ['capability'],
    }),
  name: z
    .string()
    .meta({
      description: 'A unique name for this capability like `payments` / `settlements`.',
      examples: ['payments'],
    }),
  status: CapabilityStatusSchema,
  statusReason: CapabilityStatusReasonSchema,
  requirements: z.array(EntityCapabilityRequirementSchema),
})

export type EntityCapability = z.infer<typeof EntityCapabilitySchema>

export const EntityClientSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      examples: ['client'],
      readOnly: true,
    }),
  id: OrganizationTokenSchema.meta({
    description: 'The identifier uniquely referring to this client. Example: `org_12345678`.',
    readOnly: true,
  }),
  commission: z
    .object({
      count: z
        .int()
        .meta({ description: 'The commission count.', examples: [10] })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'The commission object.' })
    .exactOptional(),
  organizationCreatedAt: z
    .string()
    .meta({
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      organization: UrlSchema.meta({
        description: "The API resource URL of the client's organization.",
      }).exactOptional(),
      onboarding: UrlSchema.meta({
        description: "The API resource URL of the client's onboarding status.",
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityClient = z.infer<typeof EntityClientSchema>

export const EntityClientLinkSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      examples: ['client-link'],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      examples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
      readOnly: true,
    })
    .exactOptional(),
  owner: z
    .object({
      email: z
        .string()
        .meta({
          description:
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          examples: ['john@example.org'],
        }),
      givenName: z
        .string()
        .meta({ description: 'The given name (first name) of your customer.', examples: ['John'] }),
      familyName: z
        .string()
        .meta({ description: 'The family name (surname) of your customer.', examples: ['Doe'] }),
      locale: LocaleResponseSchema.nullable()
        .meta({
          description:
            'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Personal data of your customer.', writeOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Name of the organization.',
      examples: ['Acme Corporation'],
      writeOnly: true,
    })
    .exactOptional(),
  address: z
    .object({
      streetAndNumber: z
        .string()
        .nullable()
        .meta({
          description: 'The street name and house number of the organization.',
          examples: ['Main Street 123'],
        })
        .exactOptional(),
      postalCode: z
        .string()
        .nullable()
        .meta({
          description:
            'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
          examples: ['1234AB'],
        })
        .exactOptional(),
      city: z
        .string()
        .nullable()
        .meta({
          description: 'The city of the organization. Required if a street address is provided.',
          examples: ['Amsterdam'],
        })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          examples: ['NL'],
        }),
    })
    .meta({ description: 'Address of the organization.', writeOnly: true })
    .exactOptional(),
  registrationNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      examples: [12345678],
      writeOnly: true,
    })
    .exactOptional(),
  vatNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      examples: ['NL123456789B01'],
      writeOnly: true,
    })
    .exactOptional(),
  legalEntity: z
    .string()
    .meta({
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      examples: ['nl-bv'],
      writeOnly: true,
    })
    .exactOptional(),
  registrationOffice: z
    .string()
    .meta({
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      examples: ['aachen'],
      writeOnly: true,
    })
    .exactOptional(),
  incorporationDate: z
    .string()
    .nullable()
    .meta({
      description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
      examples: ['2024-12-24'],
      writeOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      clientLink: UrlSchema.meta({
        description:
          'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityClientLink = z.infer<typeof EntityClientLinkSchema>

export const ClientLinkRequestSchema = z.intersection(
  EntityClientLinkSchema,
  z.looseObject({}).refine((val) => ['owner', 'name', 'address'].every((key) => key in val)),
)

export type ClientLinkRequest = z.infer<typeof ClientLinkRequestSchema>

export const EntityClientLinkResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      examples: ['client-link'],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      examples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
      readOnly: true,
    })
    .exactOptional(),
  owner: z
    .object({
      email: z
        .string()
        .meta({
          description:
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          examples: ['john@example.org'],
        }),
      givenName: z
        .string()
        .meta({ description: 'The given name (first name) of your customer.', examples: ['John'] }),
      familyName: z
        .string()
        .meta({ description: 'The family name (surname) of your customer.', examples: ['Doe'] }),
      locale: LocaleResponseSchema.nullable()
        .meta({
          description:
            'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Personal data of your customer.', writeOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Name of the organization.',
      examples: ['Acme Corporation'],
      writeOnly: true,
    })
    .exactOptional(),
  address: z
    .object({
      streetAndNumber: z
        .string()
        .nullable()
        .meta({
          description: 'The street name and house number of the organization.',
          examples: ['Main Street 123'],
        })
        .exactOptional(),
      postalCode: z
        .string()
        .nullable()
        .meta({
          description:
            'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
          examples: ['1234AB'],
        })
        .exactOptional(),
      city: z
        .string()
        .nullable()
        .meta({
          description: 'The city of the organization. Required if a street address is provided.',
          examples: ['Amsterdam'],
        })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          examples: ['NL'],
        }),
    })
    .meta({ description: 'Address of the organization.', writeOnly: true })
    .exactOptional(),
  registrationNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      examples: [12345678],
      writeOnly: true,
    })
    .exactOptional(),
  vatNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      examples: ['NL123456789B01'],
      writeOnly: true,
    })
    .exactOptional(),
  legalEntity: z
    .string()
    .meta({
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      examples: ['nl-bv'],
      writeOnly: true,
    })
    .exactOptional(),
  registrationOffice: z
    .string()
    .meta({
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      examples: ['aachen'],
      writeOnly: true,
    })
    .exactOptional(),
  incorporationDate: z
    .string()
    .nullable()
    .meta({
      description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
      examples: ['2024-12-24'],
      writeOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      clientLink: UrlSchema.meta({
        description:
          'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
      }).exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityClientLinkResponse = z.infer<typeof EntityClientLinkResponseSchema>

export const ClientLinkResponseSchema = z.intersection(
  EntityClientLinkResponseSchema,
  z.looseObject({}).refine((val) => ['resource', 'id', '_links'].every((key) => key in val)),
)

export type ClientLinkResponse = z.infer<typeof ClientLinkResponseSchema>

export const WebhookEventTypesSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    examples: ['payment-link.paid'],
  })

export type WebhookEventTypes = z.infer<typeof WebhookEventTypesSchema>

export const WebhookStatusSchema = z
  .enum(['enabled', 'blocked', 'disabled', 'deleted'])
  .meta({ description: "The subscription's current status.", examples: ['enabled'] })

export type WebhookStatus = z.infer<typeof WebhookStatusSchema>

export const WebhookEventTypesResponseSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    examples: ['payment-link.paid'],
  })

export type WebhookEventTypesResponse = z.infer<typeof WebhookEventTypesResponseSchema>

export const EntityWebhookSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
  url: z
    .string()
    .meta({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier uniquely referring to the profile that created the subscription.',
      examples: ['pfl_YyoaNFjtHc'],
      readOnly: true,
    }),
  createdAt: z
    .string()
    .meta({
      description: "The subscription's date time of creation.",
      examples: ['2023-03-15T10:00:00+00:00'],
      readOnly: true,
    }),
  name: z
    .string()
    .meta({ description: "The subscription's name.", examples: ['Profile Updates Webhook'] }),
  eventTypes: z
    .array(WebhookEventTypesResponseSchema)
    .meta({
      description: 'The events types that are subscribed.',
      examples: [['profile.create', 'profile.blocked']],
    }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityWebhook = z.infer<typeof EntityWebhookSchema>

export const OauthTestmodeCreateSchema = z
  .boolean()
  .meta({
    description:
      'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
    examples: [false],
    writeOnly: true,
  })

export type OauthTestmodeCreate = z.infer<typeof OauthTestmodeCreateSchema>

export const CreateWebhookSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
  url: z
    .string()
    .meta({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier uniquely referring to the profile that created the subscription.',
      examples: ['pfl_YyoaNFjtHc'],
      readOnly: true,
    }),
  createdAt: z
    .string()
    .meta({
      description: "The subscription's date time of creation.",
      examples: ['2023-01-01T12:00:00+00:00'],
      readOnly: true,
    }),
  name: z
    .string()
    .meta({ description: "The subscription's name.", examples: ['Profile Updates Webhook'] }),
  eventTypes: z
    .array(WebhookEventTypesResponseSchema)
    .meta({
      description: 'The events types that are subscribed.',
      examples: [['sales-invoice.paid, sales-invoice.canceled']],
    }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  webhookSecret: z
    .string()
    .meta({ description: "The subscription's secret.", examples: ['secret'] }),
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type CreateWebhook = z.infer<typeof CreateWebhookSchema>

export const WebhookTokenSchema = z
  .string()
  .regex(/^hook_.+$/)
  .meta({ examples: ['hook_1234567890'] })

export type WebhookToken = z.infer<typeof WebhookTokenSchema>

export const OauthTestmodeSchema = z
  .boolean()
  .meta({
    description:
      'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
    examples: [false],
    writeOnly: true,
  })

export type OauthTestmode = z.infer<typeof OauthTestmodeSchema>

export const TestmodePatchSchema = z
  .boolean()
  .meta({
    description:
      'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
    examples: [false],
    writeOnly: true,
  })

export type TestmodePatch = z.infer<typeof TestmodePatchSchema>

export const WebhookEventTokenSchema = z
  .string()
  .regex(/^event_.+$/)
  .meta({ examples: ['event_1234567890'] })

export type WebhookEventToken = z.infer<typeof WebhookEventTokenSchema>

export const PaymentLinkTokenSchema = z
  .string()
  .regex(/^pl_.+$/)
  .meta({ examples: ['pl_d9fQur83kFdhH8hIhaZfq'] })

export type PaymentLinkToken = z.infer<typeof PaymentLinkTokenSchema>

export const PaymentLinkMethodSchema = z
  .enum([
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
  ])
  .meta({ examples: ['ideal'] })

export type PaymentLinkMethod = z.infer<typeof PaymentLinkMethodSchema>

export const PaymentLinkMethodsSchema = z
  .array(PaymentLinkMethodSchema)
  .nullable()
  .meta({
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  })

export type PaymentLinkMethods = z.infer<typeof PaymentLinkMethodsSchema>

export const PaymentLinkSequenceTypeSchema = z
  .enum(['oneoff', 'first'])
  .meta({ examples: ['oneoff'] })

export type PaymentLinkSequenceType = z.infer<typeof PaymentLinkSequenceTypeSchema>

export const PaymentLinkMethodResponseSchema = z
  .enum([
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
  ])
  .meta({ examples: ['ideal'] })

export type PaymentLinkMethodResponse = z.infer<typeof PaymentLinkMethodResponseSchema>

export const PaymentLinkMethodsResponseSchema = z
  .array(PaymentLinkMethodResponseSchema)
  .nullable()
  .meta({
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  })

export type PaymentLinkMethodsResponse = z.infer<typeof PaymentLinkMethodsResponseSchema>

export const PaymentLinkSequenceTypeResponseSchema = z
  .enum(['oneoff', 'first'])
  .meta({ examples: ['oneoff'] })

export type PaymentLinkSequenceTypeResponse = z.infer<typeof PaymentLinkSequenceTypeResponseSchema>

export const EntityPaymentLinkSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
      examples: ['payment-link'],
      readOnly: true,
    })
    .exactOptional(),
  id: PaymentLinkTokenSchema.meta({
    description:
      'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description:
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
      examples: ['Chess Board'],
    })
    .exactOptional(),
  amount: AmountNullableSchema.meta({
    description:
      'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
  }).exactOptional(),
  minimumAmount: AmountNullableSchema.meta({
    description:
      'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
  }).exactOptional(),
  archived: z
    .boolean()
    .meta({
      description:
        'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  redirectUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
      examples: ['https://webshop.example.org/payment-links/redirect/'],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      examples: ['https://webshop.example.org/payment-links/webhook/'],
    })
    .exactOptional(),
  lines: z
    .array(PaymentLineItemResponseSchema)
    .nullable()
    .meta({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
    })
    .exactOptional(),
  billingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
  }).exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  }).exactOptional(),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      examples: ['pfl_QkEhN94Ba'],
    })
    .exactOptional(),
  reusable: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
      examples: [false],
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time the payment link became paid, in ISO 8601 format.',
      examples: ['2025-12-24T11:00:16+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
      examples: ['2025-12-24T11:00:16+00:00'],
    })
    .exactOptional(),
  allowedMethods: PaymentLinkMethodsResponseSchema.exactOptional(),
  applicationFee: z
    .object({
      amount: AmountSchema.meta({
        description:
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      }),
      description: z
        .string()
        .max(255)
        .meta({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          examples: ['Platform fee'],
        }),
    })
    .meta({
      description:
        "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
    })
    .exactOptional(),
  sequenceType: PaymentLinkSequenceTypeResponseSchema.meta({
    description:
      'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
  }).exactOptional(),
  customerId: z
    .string()
    .nullable()
    .meta({
      description:
        '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
      examples: ['cst_XimFHuaEzd'],
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      paymentLink: UrlSchema.meta({
        description:
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityPaymentLink = z.infer<typeof EntityPaymentLinkSchema>

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export type PaymentLinkResponse = z.infer<typeof PaymentLinkResponseSchema>

export const PayoutStatusSchema = z
  .enum(['requested', 'initiated', 'processing-at-bank', 'completed', 'failed', 'canceled'])
  .meta({ description: 'The status of the payout.', examples: ['requested'], readOnly: true })

export type PayoutStatus = z.infer<typeof PayoutStatusSchema>

export const PayoutStatusReasonCodeSchema = z
  .enum([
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
  ])
  .meta({
    description: "A machine-readable code describing the reason for the payout's current status.",
    examples: ['requested'],
    readOnly: true,
  })

export type PayoutStatusReasonCode = z.infer<typeof PayoutStatusReasonCodeSchema>

export const PayoutStatusReasonSchema = z
  .object({
    code: PayoutStatusReasonCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable description of the status reason.',
        examples: ['The payout has been requested.'],
      }),
  })
  .meta({ description: "The reason for the payout's current status.", readOnly: true })

export type PayoutStatusReason = z.infer<typeof PayoutStatusReasonSchema>

export const EntityPayoutSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
  balanceId: z
    .string()
    .meta({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
  amount: AmountNullableSchema.meta({
    description:
      'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'The description that will appear on the bank statement for this payout.',
      examples: ['My payout description'],
    })
    .exactOptional(),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      examples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  completedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      examples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      examples: [null],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema,
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema.meta({ description: 'The URL to the current resource.' }),
      documentation: UrlSchema.meta({
        description: 'The URL to the documentation of the current resource.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityPayout = z.infer<typeof EntityPayoutSchema>

export const SalesInvoiceTokenSchema = z
  .string()
  .regex(/^invoice_.+$/)
  .meta({ examples: ['invoice_4Y0eZitmBnQ6IDoMqZQKh'] })

export type SalesInvoiceToken = z.infer<typeof SalesInvoiceTokenSchema>

export const SalesInvoiceEInvoiceStatusSchema = z
  .enum(['issuing', 'issued', 'failed'])
  .meta({
    description:
      'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
    examples: ['issuing'],
    readOnly: true,
  })

export type SalesInvoiceEInvoiceStatus = z.infer<typeof SalesInvoiceEInvoiceStatusSchema>

export const SalesInvoiceVatSchemeSchema = z
  .enum(['standard', 'one-stop-shop'])
  .meta({
    description:
      'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
    examples: ['standard'],
  })

export type SalesInvoiceVatScheme = z.infer<typeof SalesInvoiceVatSchemeSchema>

export const SalesInvoiceVatModeSchema = z
  .enum(['exclusive', 'inclusive'])
  .meta({
    description:
      'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
    examples: ['exclusive'],
  })

export type SalesInvoiceVatMode = z.infer<typeof SalesInvoiceVatModeSchema>

export const SalesInvoicePaymentTermSchema = z
  .enum(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days'])
  .nullable()
  .meta({ description: 'The payment term to be set on the invoice.', examples: ['30 days'] })

export type SalesInvoicePaymentTerm = z.infer<typeof SalesInvoicePaymentTermSchema>

export const SalesInvoiceEmailDetailsSchema = z
  .object({
    subject: z
      .string()
      .meta({
        description: 'The subject of the email to be sent.',
        examples: ['Your invoice is available'],
      }),
    body: z
      .string()
      .meta({
        description:
          'The body of the email to be sent. To add newline characters, you can use `\\n`.',
        examples: ['Please find your invoice enclosed.'],
      }),
  })
  .nullable()

export type SalesInvoiceEmailDetails = z.infer<typeof SalesInvoiceEmailDetailsSchema>

export const SalesInvoiceRecipientTypeSchema = z
  .enum(['consumer', 'business'])
  .meta({
    description:
      'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
    examples: ['consumer'],
  })

export type SalesInvoiceRecipientType = z.infer<typeof SalesInvoiceRecipientTypeSchema>

export const SalesInvoiceRecipientLocaleSchema = z
  .enum(['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE'])
  .meta({
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    examples: ['nl_NL'],
  })

export type SalesInvoiceRecipientLocale = z.infer<typeof SalesInvoiceRecipientLocaleSchema>

export const SalesInvoiceRecipientSchema = z
  .object({
    type: SalesInvoiceRecipientTypeSchema,
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        examples: ['Mrs.'],
      })
      .exactOptional(),
    givenName: z
      .string()
      .nullable()
      .meta({
        description:
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        examples: ['Jane'],
      })
      .exactOptional(),
    familyName: z
      .string()
      .nullable()
      .meta({
        description:
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        examples: ['Doe'],
      })
      .exactOptional(),
    organizationName: z
      .string()
      .nullable()
      .meta({
        description: 'The trading name of the `business` type recipient.',
        examples: ['Organization Corp.'],
      })
      .exactOptional(),
    organizationNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        examples: ['12345678'],
      })
      .exactOptional(),
    vatNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        examples: ['NL123456789B01'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        examples: ['example@email.com'],
      }),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The phone number of the recipient.', examples: ['+0123456789'] })
      .exactOptional(),
    streetAndNumber: z
      .string()
      .meta({ description: 'A street and street number.', examples: ['Keizersgracht 126'] }),
    streetAdditional: z
      .string()
      .nullable()
      .meta({
        description: 'Any additional addressing details, for example an apartment number.',
        examples: ['4th floor'],
      })
      .exactOptional(),
    postalCode: z.string().meta({ description: 'A postal code.', examples: ['5678AB'] }),
    city: z.string().meta({ description: "The recipient's city.", examples: ['Amsterdam'] }),
    region: z
      .string()
      .nullable()
      .meta({ description: "The recipient's region.", examples: ['Noord-Holland'] })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['NL'],
      }),
    locale: SalesInvoiceRecipientLocaleSchema.meta({ writeOnly: true }),
  })
  .nullable()

export type SalesInvoiceRecipient = z.infer<typeof SalesInvoiceRecipientSchema>

export const SalesInvoiceDiscountTypeSchema = z
  .enum(['amount', 'percentage'])
  .meta({ description: 'The type of discount.', examples: ['amount'] })

export type SalesInvoiceDiscountType = z.infer<typeof SalesInvoiceDiscountTypeSchema>

export const SalesInvoiceDiscountSchema = z
  .object({
    type: SalesInvoiceDiscountTypeSchema,
    value: z
      .string()
      .meta({
        description:
          'A string containing an exact monetary amount in the given currency, or the percentage.',
        examples: ['10.00'],
      }),
  })
  .nullable()

export type SalesInvoiceDiscount = z.infer<typeof SalesInvoiceDiscountSchema>

export const SalesInvoiceLineItemSchema = z.object({
  description: z
    .string()
    .max(100)
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  vatRate: z
    .string()
    .meta({ description: 'The vat rate to be applied to this line item.', examples: ['21.00'] }),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  }),
  discount: SalesInvoiceDiscountSchema.meta({
    description: 'The discount to be applied to the line item.',
  }).exactOptional(),
})

export type SalesInvoiceLineItem = z.infer<typeof SalesInvoiceLineItemSchema>

export const EntitySalesInvoiceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      examples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
  id: SalesInvoiceTokenSchema.meta({
    description:
      'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  invoiceNumber: z
    .string()
    .nullable()
    .meta({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      examples: ['INV-0000001'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      examples: ['pfl_QkEhN94Ba'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['draft'] })
    .exactOptional(),
  eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema.exactOptional(),
  vatScheme: SalesInvoiceVatSchemeSchema.exactOptional(),
  vatMode: SalesInvoiceVatModeSchema.exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      examples: ['This is a memo!'],
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    })
    .exactOptional(),
  paymentTerm: SalesInvoicePaymentTermSchema.exactOptional(),
  paymentDetails: z
    .any()
    .meta({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    })
    .exactOptional(),
  emailDetails: SalesInvoiceEmailDetailsSchema.meta({
    description:
      'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  }).exactOptional(),
  customerId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['cst_8wmqcHMN4U'],
    })
    .exactOptional(),
  mandateId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['mdt_pWUnw6pkBN'],
    })
    .exactOptional(),
  recipientIdentifier: z
    .string()
    .meta({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      examples: ['customer-xyz-0123'],
    })
    .exactOptional(),
  recipient: SalesInvoiceRecipientSchema.exactOptional(),
  lines: z
    .array(SalesInvoiceLineItemSchema)
    .nullable()
    .meta({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    })
    .exactOptional(),
  discount: SalesInvoiceDiscountSchema.meta({
    description:
      'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  }).exactOptional(),
  isEInvoice: z
    .boolean()
    .meta({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      examples: [false],
    })
    .exactOptional(),
  amountDue: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The amount that is left to be paid.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  subtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT before discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  totalAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total amount with VAT.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  totalVatAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total VAT amount.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  discountedSubtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT after discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  issuedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      invoicePayment: UrlSchema.meta({
        description:
          'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
      }).exactOptional(),
      pdfLink: UrlSchema.nullable()
        .meta({ description: 'The URL the invoice is available at, if generated.' })
        .exactOptional(),
      documentation: UrlSchema.exactOptional(),
      next: UrlSchema.nullable().exactOptional(),
      previous: UrlSchema.nullable().exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
})

export type EntitySalesInvoice = z.infer<typeof EntitySalesInvoiceSchema>

export const SalesInvoiceStatusResponseSchema = z
  .enum([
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
  ])
  .meta({ description: 'The current status of the invoice.', examples: ['draft'] })

export type SalesInvoiceStatusResponse = z.infer<typeof SalesInvoiceStatusResponseSchema>

export const SalesInvoicePaymentDetailsSourceSchema = z
  .enum(['manual', 'payment-link', 'payment'])
  .meta({
    description: 'The way through which the invoice is to be set to paid.',
    examples: ['payment-link'],
  })

export type SalesInvoicePaymentDetailsSource = z.infer<
  typeof SalesInvoicePaymentDetailsSourceSchema
>

export const SalesInvoicePaymentDetailsSchema = z.object({
  source: SalesInvoicePaymentDetailsSourceSchema,
  sourceReference: z
    .string()
    .nullable()
    .meta({
      description:
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      examples: ['pl_d9fQur83kFdhH8hIhaZfq'],
    })
    .exactOptional(),
})

export type SalesInvoicePaymentDetails = z.infer<typeof SalesInvoicePaymentDetailsSchema>

export const SalesInvoiceVatSchemeResponseSchema = z
  .enum(['standard', 'one-stop-shop'])
  .meta({
    description:
      'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
    examples: ['standard'],
  })

export type SalesInvoiceVatSchemeResponse = z.infer<typeof SalesInvoiceVatSchemeResponseSchema>

export const SalesInvoiceVatModeResponseSchema = z
  .enum(['exclusive', 'inclusive'])
  .meta({
    description:
      'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
    examples: ['exclusive'],
  })

export type SalesInvoiceVatModeResponse = z.infer<typeof SalesInvoiceVatModeResponseSchema>

export const SalesInvoicePaymentTermResponseSchema = z
  .enum(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days'])
  .nullable()
  .meta({ description: 'The payment term to be set on the invoice.', examples: ['30 days'] })

export type SalesInvoicePaymentTermResponse = z.infer<typeof SalesInvoicePaymentTermResponseSchema>

export const SalesInvoiceRecipientTypeResponseSchema = z
  .enum(['consumer', 'business'])
  .meta({
    description:
      'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
    examples: ['consumer'],
  })

export type SalesInvoiceRecipientTypeResponse = z.infer<
  typeof SalesInvoiceRecipientTypeResponseSchema
>

export const SalesInvoiceRecipientLocaleResponseSchema = z
  .enum(['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE'])
  .meta({
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    examples: ['nl_NL'],
  })

export type SalesInvoiceRecipientLocaleResponse = z.infer<
  typeof SalesInvoiceRecipientLocaleResponseSchema
>

export const SalesInvoiceRecipientResponseSchema = z
  .object({
    type: SalesInvoiceRecipientTypeResponseSchema,
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        examples: ['Mrs.'],
      })
      .exactOptional(),
    givenName: z
      .string()
      .nullable()
      .meta({
        description:
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        examples: ['Jane'],
      })
      .exactOptional(),
    familyName: z
      .string()
      .nullable()
      .meta({
        description:
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        examples: ['Doe'],
      })
      .exactOptional(),
    organizationName: z
      .string()
      .nullable()
      .meta({
        description: 'The trading name of the `business` type recipient.',
        examples: ['Organization Corp.'],
      })
      .exactOptional(),
    organizationNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        examples: ['12345678'],
      })
      .exactOptional(),
    vatNumber: z
      .string()
      .nullable()
      .meta({
        description:
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        examples: ['NL123456789B01'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        examples: ['example@email.com'],
      }),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The phone number of the recipient.', examples: ['+0123456789'] })
      .exactOptional(),
    streetAndNumber: z
      .string()
      .meta({ description: 'A street and street number.', examples: ['Keizersgracht 126'] }),
    streetAdditional: z
      .string()
      .nullable()
      .meta({
        description: 'Any additional addressing details, for example an apartment number.',
        examples: ['4th floor'],
      })
      .exactOptional(),
    postalCode: z.string().meta({ description: 'A postal code.', examples: ['5678AB'] }),
    city: z.string().meta({ description: "The recipient's city.", examples: ['Amsterdam'] }),
    region: z
      .string()
      .nullable()
      .meta({ description: "The recipient's region.", examples: ['Noord-Holland'] })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['NL'],
      }),
    locale: SalesInvoiceRecipientLocaleResponseSchema.meta({ writeOnly: true }),
  })
  .nullable()

export type SalesInvoiceRecipientResponse = z.infer<typeof SalesInvoiceRecipientResponseSchema>

export const SalesInvoiceDiscountTypeResponseSchema = z
  .enum(['amount', 'percentage'])
  .meta({ description: 'The type of discount.', examples: ['amount'] })

export type SalesInvoiceDiscountTypeResponse = z.infer<
  typeof SalesInvoiceDiscountTypeResponseSchema
>

export const SalesInvoiceDiscountResponseSchema = z
  .object({
    type: SalesInvoiceDiscountTypeResponseSchema,
    value: z
      .string()
      .meta({
        description:
          'A string containing an exact monetary amount in the given currency, or the percentage.',
        examples: ['10.00'],
      }),
  })
  .nullable()

export type SalesInvoiceDiscountResponse = z.infer<typeof SalesInvoiceDiscountResponseSchema>

export const SalesInvoiceLineItemResponseSchema = z.object({
  description: z
    .string()
    .max(100)
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  vatRate: z
    .string()
    .meta({ description: 'The vat rate to be applied to this line item.', examples: ['21.00'] }),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  }),
  discount: SalesInvoiceDiscountResponseSchema.meta({
    description: 'The discount to be applied to the line item.',
  }).exactOptional(),
})

export type SalesInvoiceLineItemResponse = z.infer<typeof SalesInvoiceLineItemResponseSchema>

export const EntitySalesInvoiceResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      examples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
  id: SalesInvoiceTokenSchema.meta({
    description:
      'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  invoiceNumber: z
    .string()
    .nullable()
    .meta({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      examples: ['INV-0000001'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      examples: ['pfl_QkEhN94Ba'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['draft'] })
    .exactOptional(),
  eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema.exactOptional(),
  vatScheme: SalesInvoiceVatSchemeResponseSchema.exactOptional(),
  vatMode: SalesInvoiceVatModeResponseSchema.exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      examples: ['This is a memo!'],
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    })
    .exactOptional(),
  paymentTerm: SalesInvoicePaymentTermResponseSchema.exactOptional(),
  paymentDetails: z
    .any()
    .meta({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    })
    .exactOptional(),
  emailDetails: SalesInvoiceEmailDetailsSchema.meta({
    description:
      'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  }).exactOptional(),
  customerId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['cst_8wmqcHMN4U'],
    })
    .exactOptional(),
  mandateId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['mdt_pWUnw6pkBN'],
    })
    .exactOptional(),
  recipientIdentifier: z
    .string()
    .meta({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      examples: ['customer-xyz-0123'],
    })
    .exactOptional(),
  recipient: SalesInvoiceRecipientResponseSchema.exactOptional(),
  lines: z
    .array(SalesInvoiceLineItemResponseSchema)
    .nullable()
    .meta({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    })
    .exactOptional(),
  discount: SalesInvoiceDiscountResponseSchema.meta({
    description:
      'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  }).exactOptional(),
  isEInvoice: z
    .boolean()
    .meta({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      examples: [false],
    })
    .exactOptional(),
  amountDue: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The amount that is left to be paid.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  subtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT before discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  totalAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total amount with VAT.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  totalVatAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total VAT amount.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  discountedSubtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT after discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  issuedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      invoicePayment: UrlSchema.meta({
        description:
          'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
      }).exactOptional(),
      pdfLink: UrlSchema.nullable()
        .meta({ description: 'The URL the invoice is available at, if generated.' })
        .exactOptional(),
      documentation: UrlSchema.exactOptional(),
      next: UrlSchema.nullable().exactOptional(),
      previous: UrlSchema.nullable().exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
})

export type EntitySalesInvoiceResponse = z.infer<typeof EntitySalesInvoiceResponseSchema>

export const SalesInvoicePaymentDetailsSourceResponseSchema = z
  .enum(['manual', 'payment-link', 'payment'])
  .meta({
    description: 'The way through which the invoice is to be set to paid.',
    examples: ['payment-link'],
  })

export type SalesInvoicePaymentDetailsSourceResponse = z.infer<
  typeof SalesInvoicePaymentDetailsSourceResponseSchema
>

export const SalesInvoicePaymentDetailsResponseSchema = z.object({
  source: SalesInvoicePaymentDetailsSourceResponseSchema,
  sourceReference: z
    .string()
    .nullable()
    .meta({
      description:
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      examples: ['pl_d9fQur83kFdhH8hIhaZfq'],
    })
    .exactOptional(),
})

export type SalesInvoicePaymentDetailsResponse = z.infer<
  typeof SalesInvoicePaymentDetailsResponseSchema
>

export const SalesInvoiceResponseSchema = z.intersection(
  EntitySalesInvoiceResponseSchema,
  z.object({
    status: SalesInvoiceStatusResponseSchema.exactOptional(),
    paymentDetails: z
      .array(SalesInvoicePaymentDetailsResponseSchema)
      .meta({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      })
      .exactOptional(),
  }),
)

export type SalesInvoiceResponse = z.infer<typeof SalesInvoiceResponseSchema>

export const BusinessAccountTransferTokenSchema = z
  .string()
  .regex(/^batrf_.+$/)
  .meta({ examples: ['batrf_87GByBuj4UCcUTEbs6aGJ'] })

export type BusinessAccountTransferToken = z.infer<typeof BusinessAccountTransferTokenSchema>

export const TransferPartySchema = z
  .object({
    fullName: z
      .string()
      .meta({ description: 'The full name of the account holder.', examples: ['Jan Jansen'] }),
    account: z
      .object({
        iban: z
          .string()
          .meta({
            description: 'The IBAN (International Bank Account Number) of the account holder.',
            examples: ['NL02ABNA0123456789'],
          }),
      })
      .meta({ description: 'The bank account details of the party.' }),
  })
  .meta({
    description:
      "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
  })

export type TransferParty = z.infer<typeof TransferPartySchema>

export const BusinessAccountTransactionTokenSchema = z
  .string()
  .regex(/^batr_.+$/)
  .meta({ examples: ['batr_87GByBuj4UCcUTEbs6aGJ'] })

export type BusinessAccountTransactionToken = z.infer<typeof BusinessAccountTransactionTokenSchema>

export const TransferSchemeTypeSchema = z
  .enum(['sepa-credit-inst', 'sepa-credit'])
  .meta({
    description:
      'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
    examples: ['sepa-credit-inst'],
  })

export type TransferSchemeType = z.infer<typeof TransferSchemeTypeSchema>

export const TransferSchemeSchema = z
  .object({ type: TransferSchemeTypeSchema })
  .meta({ description: 'The scheme, as requested by the client.' })

export type TransferScheme = z.infer<typeof TransferSchemeSchema>

export const CreditDebitIndicatorSchema = z
  .enum(['credit', 'debit'])
  .meta({
    description:
      'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
    examples: ['debit'],
    readOnly: true,
  })

export type CreditDebitIndicator = z.infer<typeof CreditDebitIndicatorSchema>

export const TransferStatusSchema = z
  .enum(['requested', 'initiated', 'pending-review', 'processed', 'failed', 'blocked', 'returned'])
  .meta({ description: 'The status of the transfer.', examples: ['initiated'], readOnly: true })

export type TransferStatus = z.infer<typeof TransferStatusSchema>

export const StatusReasonCodeSchema = z
  .enum(['insufficient-funds', 'rejected', 'error'])
  .meta({
    description:
      "A machine-readable code indicating the reason for the transfer's terminal status.",
    examples: ['insufficient-funds'],
  })

export type StatusReasonCode = z.infer<typeof StatusReasonCodeSchema>

export const StatusReasonCodeResponseSchema = z
  .enum(['insufficient-funds', 'rejected', 'error'])
  .meta({
    description:
      "A machine-readable code indicating the reason for the transfer's terminal status.",
    examples: ['insufficient-funds'],
  })

export type StatusReasonCodeResponse = z.infer<typeof StatusReasonCodeResponseSchema>

export const StatusReason2Schema = z
  .object({
    code: StatusReasonCodeResponseSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
        examples: ['The creditor account does not exist.'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
    readOnly: true,
  })

export type StatusReason2 = z.infer<typeof StatusReason2Schema>

export const StatusHistoryEntrySchema = z
  .object({
    status: TransferStatusSchema.meta({
      description: 'The status that the transfer transitioned to.',
    }),
    createdAt: CreatedAtSchema,
    statusReason: StatusReason2Schema.exactOptional(),
  })
  .meta({
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  })

export type StatusHistoryEntry = z.infer<typeof StatusHistoryEntrySchema>

export const EntityTransferSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      examples: ['business-account-transfer'],
      readOnly: true,
    })
    .exactOptional(),
  id: BusinessAccountTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  debtorIban: z
    .string()
    .meta({
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      examples: ['NL55MLLE0123456789'],
      writeOnly: true,
    })
    .exactOptional(),
  debtor: TransferPartySchema.meta({
    description: 'The debtor (sender) of the transfer, including their name and account details.',
    readOnly: true,
  }).exactOptional(),
  creditor: TransferPartySchema.meta({
    description:
      'The creditor (recipient) of the transfer, including their name and account details.',
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
  }).exactOptional(),
  description: z
    .string()
    .regex(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/)
    .max(140)
    .nullable()
    .meta({
      description:
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      examples: ['Invoice 12345'],
    })
    .exactOptional(),
  businessAccountTransactionId: BusinessAccountTransactionTokenSchema.meta({
    description:
      'The identifier of the corresponding transaction in the business accounts transaction resource.',
    readOnly: true,
  }).exactOptional(),
  transferScheme: TransferSchemeSchema.exactOptional(),
  creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
  status: TransferStatusSchema.exactOptional(),
  statusHistory: z
    .array(StatusHistoryEntrySchema)
    .meta({
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  statusReason: StatusReason2Schema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
})

export type EntityTransfer = z.infer<typeof EntityTransferSchema>

export const TransferSchemeTypeResponseSchema = z
  .enum(['sepa-credit-inst', 'sepa-credit'])
  .meta({
    description:
      'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
    examples: ['sepa-credit-inst'],
  })

export type TransferSchemeTypeResponse = z.infer<typeof TransferSchemeTypeResponseSchema>

export const TransferSchemeResponseSchema = z
  .object({ type: TransferSchemeTypeResponseSchema })
  .meta({ description: 'The scheme, as requested by the client.' })

export type TransferSchemeResponse = z.infer<typeof TransferSchemeResponseSchema>

export const StatusHistoryEntryResponseSchema = z
  .object({
    status: TransferStatusSchema.meta({
      description: 'The status that the transfer transitioned to.',
    }),
    createdAt: CreatedAtSchema,
    statusReason: StatusReason2Schema.exactOptional(),
  })
  .meta({
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  })

export type StatusHistoryEntryResponse = z.infer<typeof StatusHistoryEntryResponseSchema>

export const EntityTransferResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      examples: ['business-account-transfer'],
      readOnly: true,
    })
    .exactOptional(),
  id: BusinessAccountTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  debtorIban: z
    .string()
    .meta({
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      examples: ['NL55MLLE0123456789'],
      writeOnly: true,
    })
    .exactOptional(),
  debtor: TransferPartySchema.meta({
    description: 'The debtor (sender) of the transfer, including their name and account details.',
    readOnly: true,
  }).exactOptional(),
  creditor: TransferPartySchema.meta({
    description:
      'The creditor (recipient) of the transfer, including their name and account details.',
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
  }).exactOptional(),
  description: z
    .string()
    .regex(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/)
    .max(140)
    .nullable()
    .meta({
      description:
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      examples: ['Invoice 12345'],
    })
    .exactOptional(),
  businessAccountTransactionId: BusinessAccountTransactionTokenSchema.meta({
    description:
      'The identifier of the corresponding transaction in the business accounts transaction resource.',
    readOnly: true,
  }).exactOptional(),
  transferScheme: TransferSchemeResponseSchema.exactOptional(),
  creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
  status: TransferStatusSchema.exactOptional(),
  statusHistory: z
    .array(StatusHistoryEntryResponseSchema)
    .meta({
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  statusReason: StatusReason2Schema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
})

export type EntityTransferResponse = z.infer<typeof EntityTransferResponseSchema>

export const TransferResponseSchema = EntityTransferResponseSchema

export type TransferResponse = z.infer<typeof TransferResponseSchema>

export const DraftTransferTokenSchema = z
  .string()
  .regex(/^badrt_.+$/)
  .meta({ examples: ['badrt_87GByBuj4UCcUTEbs6aGJ'] })

export type DraftTransferToken = z.infer<typeof DraftTransferTokenSchema>

export const DraftTransferPartySchema = z
  .object({
    fullName: z
      .string()
      .max(70)
      .meta({ description: 'The full name of the account holder.', examples: ['Jan Jansen'] }),
    account: z
      .object({
        iban: z
          .string()
          .regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/)
          .meta({
            description: 'The IBAN (International Bank Account Number) of the account holder.',
            examples: ['NL02ABNA0123456789'],
          }),
      })
      .meta({ description: 'The bank account details of the party.' }),
  })
  .meta({
    description:
      "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
  })

export type DraftTransferParty = z.infer<typeof DraftTransferPartySchema>

export const DraftTransferStatusSchema = z
  .enum(['pending-review', 'approved', 'declined'])
  .meta({ description: 'The status of the draft transfer.', examples: ['pending-review'] })

export type DraftTransferStatus = z.infer<typeof DraftTransferStatusSchema>

export const DraftTransferStatusReasonCodeSchema = z
  .enum(['deleted-by-creator', 'declined-by-initiator', 'account-closed'])
  .meta({
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    examples: ['deleted-by-creator'],
  })

export type DraftTransferStatusReasonCode = z.infer<typeof DraftTransferStatusReasonCodeSchema>

export const DraftTransferStatusReasonCodeResponseSchema = z
  .enum(['deleted-by-creator', 'declined-by-initiator', 'account-closed'])
  .meta({
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    examples: ['deleted-by-creator'],
  })

export type DraftTransferStatusReasonCodeResponse = z.infer<
  typeof DraftTransferStatusReasonCodeResponseSchema
>

export const DraftTransferStatusReasonSchema = z
  .object({
    code: DraftTransferStatusReasonCodeResponseSchema,
    message: z
      .string()
      .meta({
        description:
          "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
        examples: ['The draft transfer has been deleted by the user who created it'],
      }),
  })
  .nullable()
  .meta({
    description:
      "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
    readOnly: true,
  })

export type DraftTransferStatusReason = z.infer<typeof DraftTransferStatusReasonSchema>

export const EntityDraftTransferSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      examples: ['business-account-draft-transfer'],
      readOnly: true,
    })
    .exactOptional(),
  id: DraftTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  debtorIban: z
    .string()
    .regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)
    .meta({
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      examples: ['NL55MLLE0123456789'],
      writeOnly: true,
    })
    .exactOptional(),
  debtor: DraftTransferPartySchema.meta({
    description:
      'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
    readOnly: true,
  }).exactOptional(),
  creditor: DraftTransferPartySchema.meta({
    description:
      'The creditor (recipient) of the draft transfer, including their name and account details.',
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
  }).exactOptional(),
  description: z
    .string()
    .max(140)
    .nullable()
    .meta({
      description:
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      examples: ['Invoice 12345'],
    })
    .exactOptional(),
  scheduledExecutionDate: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      examples: ['2025-03-01'],
    })
    .exactOptional(),
  status: DraftTransferStatusSchema.meta({ readOnly: true }).exactOptional(),
  statusReason: DraftTransferStatusReasonSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  approvedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  declinedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  deletedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
              ],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['application/hal+json'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to this draft transfer.' }),
    })
    .meta({ description: 'Links to related resources.', readOnly: true })
    .exactOptional(),
})

export type EntityDraftTransfer = z.infer<typeof EntityDraftTransferSchema>

export const DraftTransferStatusResponseSchema = z
  .enum(['pending-review', 'approved', 'declined'])
  .meta({ description: 'The status of the draft transfer.', examples: ['pending-review'] })

export type DraftTransferStatusResponse = z.infer<typeof DraftTransferStatusResponseSchema>

export const EntityDraftTransferResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      examples: ['business-account-draft-transfer'],
      readOnly: true,
    })
    .exactOptional(),
  id: DraftTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  debtorIban: z
    .string()
    .regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)
    .meta({
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      examples: ['NL55MLLE0123456789'],
      writeOnly: true,
    })
    .exactOptional(),
  debtor: DraftTransferPartySchema.meta({
    description:
      'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
    readOnly: true,
  }).exactOptional(),
  creditor: DraftTransferPartySchema.meta({
    description:
      'The creditor (recipient) of the draft transfer, including their name and account details.',
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
  }).exactOptional(),
  description: z
    .string()
    .max(140)
    .nullable()
    .meta({
      description:
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      examples: ['Invoice 12345'],
    })
    .exactOptional(),
  scheduledExecutionDate: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      examples: ['2025-03-01'],
    })
    .exactOptional(),
  status: DraftTransferStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  statusReason: DraftTransferStatusReasonSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  approvedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  declinedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  deletedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      examples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
              ],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['application/hal+json'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to this draft transfer.' }),
    })
    .meta({ description: 'Links to related resources.', readOnly: true })
    .exactOptional(),
})

export type EntityDraftTransferResponse = z.infer<typeof EntityDraftTransferResponseSchema>

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export type DraftTransferResponse = z.infer<typeof DraftTransferResponseSchema>

export const BusinessAccountTokenSchema = z
  .string()
  .regex(/^ba_.+$/)
  .meta({ examples: ['ba_nopqrstuvwxyz23456789A'] })

export type BusinessAccountToken = z.infer<typeof BusinessAccountTokenSchema>

export const AccountDetailsSchema = z
  .object({
    accountHolderName: z
      .string()
      .meta({ description: 'The name of the account holder.', examples: ['Mollie B.V.'] }),
    name: z
      .string()
      .meta({ description: 'A name of the account.', examples: ['Main Checking Account'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency of the account in ISO 4217 format.', examples: ['EUR'] }),
    iban: z
      .string()
      .meta({
        description: 'The IBAN (International Bank Account Number) of the account.',
        examples: ['NL95MLLE1234567890'],
      }),
    bic: z
      .string()
      .meta({
        description: 'The BIC (Bank Identifier Code) of the account.',
        examples: ['MLLENL2AXXX'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The account holder details and bank account information for the business account.',
  })

export type AccountDetails = z.infer<typeof AccountDetailsSchema>

export const BalanceSchema = z
  .object({
    total: AmountSchema.meta({
      description: 'The total available balance of the business account.',
    }),
  })
  .meta({ description: 'The balance of the business account.' })

export type Balance = z.infer<typeof BalanceSchema>

export const AccountStatusSchema = z
  .enum(['active', 'blocked', 'closed'])
  .meta({
    description: 'The status of the business account.',
    examples: ['active'],
    readOnly: true,
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const EntityBusinessAccountSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
      examples: ['business-account'],
      readOnly: true,
    })
    .exactOptional(),
  id: BusinessAccountTokenSchema.meta({
    description:
      'The identifier uniquely referring to this business account. Mollie assigns this identifier at account creation\ntime.',
    readOnly: true,
  }).exactOptional(),
  accountDetails: AccountDetailsSchema.exactOptional(),
  balance: BalanceSchema.exactOptional(),
  status: AccountStatusSchema.exactOptional(),
  mode: ModeSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
})

export type EntityBusinessAccount = z.infer<typeof EntityBusinessAccountSchema>

export const BusinessAccountResponseSchema = z.intersection(
  EntityBusinessAccountSchema,
  z.object({
    _links: z
      .object({
        self: UrlSchema.meta({ description: 'The URL to this business account.' }),
        documentation: UrlSchema.meta({
          description: 'The URL to the business account endpoint documentation.',
        }),
      })
      .meta({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type BusinessAccountResponse = z.infer<typeof BusinessAccountResponseSchema>

export const DisputeTokenSchema = z.string().meta({ examples: ['dsp_5B8cwPMGnU'] })

export type DisputeToken = z.infer<typeof DisputeTokenSchema>

export const DisputeStatusSchema = z
  .enum(['open', 'response-required', 'under-review', 'lost', 'won'])
  .meta({ description: 'The current status of the dispute.', examples: ['response-required'] })

export type DisputeStatus = z.infer<typeof DisputeStatusSchema>

export const EntityDisputeSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      examples: ['dispute'],
      readOnly: true,
    }),
  id: DisputeTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp of the latest accepted update to the dispute.',
      examples: ['2026-01-15T10:30:00Z'],
      readOnly: true,
    }),
  responseDueBefore: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
  reason: z
    .object({
      code: z
        .string()
        .meta({
          description: 'The reason code received from the payment method provider.',
          examples: ['4855'],
          readOnly: true,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'A human-readable description of the dispute reason.',
          examples: ['Goods or services not provided or not as described'],
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'Details about the dispute reason.', readOnly: true }),
  status: DisputeStatusSchema.meta({ readOnly: true }),
  amount: AmountSchema,
  paymentId: PaymentTokenSchema.meta({ readOnly: true }),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      payment: UrlSchema.exactOptional(),
      defenses: UrlSchema.exactOptional(),
      documentation: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
      readOnly: true,
    }),
})

export type EntityDispute = z.infer<typeof EntityDisputeSchema>

export const FileTokenSchema = z.string().meta({ examples: ['file_1A2B3C4D5E'] })

export type FileToken = z.infer<typeof FileTokenSchema>

export const FilePurposeSchema = z
  .literal('dispute-evidence')
  .meta({ description: 'The purpose of the file.', examples: ['dispute-evidence'] })

export type FilePurpose = z.infer<typeof FilePurposeSchema>

export const FileStatusSchema = z
  .enum(['pending', 'accepted', 'rejected', 'failed'])
  .meta({ description: 'The current status of the file.', examples: ['accepted'] })

export type FileStatus = z.infer<typeof FileStatusSchema>

export const FilePurposeResponseSchema = z
  .literal('dispute-evidence')
  .meta({ description: 'The purpose of the file.', examples: ['dispute-evidence'] })

export type FilePurposeResponse = z.infer<typeof FilePurposeResponseSchema>

export const EntityFileSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      examples: ['file'],
      readOnly: true,
    }),
  id: FileTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: z
    .string()
    .meta({
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
  filename: z
    .string()
    .meta({
      description: 'The original filename.',
      examples: ['shipping-receipt.pdf'],
      readOnly: true,
    }),
  sizeInBytes: z
    .int()
    .meta({ description: 'File size in bytes.', examples: [8429], readOnly: true }),
  purpose: FilePurposeResponseSchema.meta({ readOnly: true }),
  profileId: z
    .string()
    .meta({
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      examples: ['pfl_5B8cwPMGnU'],
      readOnly: true,
    })
    .exactOptional(),
  status: FileStatusSchema.meta({ readOnly: true }),
  statusReason: z
    .string()
    .nullable()
    .meta({
      description:
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      examples: ['The file has been accepted as valid evidence.'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
      readOnly: true,
    }),
})

export type EntityFile = z.infer<typeof EntityFileSchema>

export const EntityPayoutResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
  balanceId: z
    .string()
    .meta({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
  amount: AmountNullableSchema.meta({
    description:
      'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'The description that will appear on the bank statement for this payout.',
      examples: ['My payout description'],
    })
    .exactOptional(),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      examples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  completedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      examples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      examples: [null],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema,
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema.meta({ description: 'The URL to the current resource.' }),
      documentation: UrlSchema.meta({
        description: 'The URL to the documentation of the current resource.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityPayoutResponse = z.infer<typeof EntityPayoutResponseSchema>

export const EntityWebhookEventSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
      examples: ['event'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this event.',
      examples: ['event_GvJ8WHrp5isUdRub9CJyH'],
      readOnly: true,
    }),
  type: WebhookEventTypesResponseSchema.meta({ readOnly: true }),
  entityId: z
    .string()
    .meta({
      description: 'The entity token that triggered the event',
      examples: ['pl_qng5gbbv8NAZ5gpM5ZYgx'],
      readOnly: true,
    }),
  createdAt: z
    .string()
    .meta({
      description: "The event's date time of creation.",
      examples: ['2024-06-10T14:23:45+00:00'],
      readOnly: true,
    }),
  _embedded: z
    .object({
      entity: z
        .xor([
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
        ])
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Full payload of the event.', readOnly: true })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      documentation: UrlSchema,
      entity: UrlSchema.meta({
        description: 'The API resource URL of the entity that this event belongs to.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityWebhookEvent = z.infer<typeof EntityWebhookEventSchema>

export const ConnectBalanceTransferTokenSchema = z
  .string()
  .regex(/^cbtr_.+$/)
  .meta({ examples: ['cbtr_j8NvRAM2WNZtsykpLEX8J'] })

export type ConnectBalanceTransferToken = z.infer<typeof ConnectBalanceTransferTokenSchema>

export const BalanceTransferPartyTypeSchema = z
  .literal('organization')
  .meta({
    description: 'Defines the type of the party. At the moment, only `organization` is supported.',
    examples: ['organization'],
  })

export type BalanceTransferPartyType = z.infer<typeof BalanceTransferPartyTypeSchema>

export const EntityBalanceTransferPartySchema = z
  .object({
    type: BalanceTransferPartyTypeSchema,
    id: OrganizationTokenSchema.meta({
      description:
        'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
    }),
    description: z
      .string()
      .max(255)
      .meta({
        description:
          'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
        examples: ['Invoice fee'],
      }),
  })
  .meta({
    description: 'A party involved in the balance transfer, either the sender or the receiver.',
  })

export type EntityBalanceTransferParty = z.infer<typeof EntityBalanceTransferPartySchema>

export const BalanceTransferStatusSchema = z
  .enum(['created', 'failed', 'succeeded'])
  .meta({ description: 'The status of the transfer.', examples: ['created'], readOnly: true })

export type BalanceTransferStatus = z.infer<typeof BalanceTransferStatusSchema>

export const BalanceTransferStatusReasonSchema = z
  .enum([
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ])
  .meta({
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    examples: ['insufficient_funds'],
  })

export type BalanceTransferStatusReason = z.infer<typeof BalanceTransferStatusReasonSchema>

export const BalanceTransferCategorySchema = z
  .enum([
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ])
  .meta({
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    examples: ['invoice_collection'],
  })

export type BalanceTransferCategory = z.infer<typeof BalanceTransferCategorySchema>

export const EntityBalanceTransferSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      examples: ['connect-balance-transfer'],
      readOnly: true,
    }),
  id: ConnectBalanceTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    readOnly: true,
  }),
  amount: AmountSchema.meta({
    description:
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  }),
  source: EntityBalanceTransferPartySchema,
  destination: EntityBalanceTransferPartySchema,
  description: z
    .string()
    .max(255)
    .meta({
      description: 'The transfer description for initiating party.',
      examples: ['Invoice fee'],
    }),
  status: BalanceTransferStatusSchema,
  statusReason: z
    .object({
      code: BalanceTransferStatusReasonSchema,
      message: z
        .string()
        .meta({
          description: 'A description of the status reason, localized according to the transfer.',
          examples: ['Insufficient funds in the source balance.'],
        }),
    })
    .meta({
      description: 'The reason for the current status of the transfer, if applicable.',
      readOnly: true,
    }),
  category: BalanceTransferCategorySchema.exactOptional(),
  metadata: z
    .any()
    .meta({
      description:
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      examples: [{ order_id: 12345, customer_id: 9876 }],
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  executedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  testmode: OauthTestmodeCreateSchema.exactOptional(),
  mode: ModeSchema,
})

export type EntityBalanceTransfer = z.infer<typeof EntityBalanceTransferSchema>

export const ExtraParameterParametersSchema = z.object({
  applePayPaymentToken: z
    .string()
    .meta({
      description:
        'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
      examples: ['{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}'],
      writeOnly: true,
    })
    .exactOptional(),
  dueDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
      examples: ['2025-12-08'],
      writeOnly: true,
    })
    .exactOptional(),
  company: z
    .object({
      registrationNumber: z
        .string()
        .meta({ description: "The organization's registration number.", examples: ['12345678'] })
        .exactOptional(),
      vatNumber: z
        .string()
        .meta({ description: "The organization's VAT number.", examples: ['NL123456789B01'] })
        .exactOptional(),
      entityType: z
        .string()
        .meta({ description: "The organization's entity type.", examples: ['LLC'] })
        .exactOptional(),
    })
    .meta({
      description:
        "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
      writeOnly: true,
    })
    .exactOptional(),
  cardToken: z
    .string()
    .meta({
      description:
        "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
      examples: ['tkn_12345'],
      writeOnly: true,
    })
    .exactOptional(),
  googlePayPaymentToken: z
    .string()
    .meta({
      description:
        'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
      examples: [
        '{"signature": "MEYCIQCv...", "protocolVersion": "ECv2", "signedMessage": "{\\"encryptedMessage\\":\\"...\\",\\"ephemeralPublicKey\\":\\"...\\",\\"tag\\":\\"...\\"}"}',
      ],
      writeOnly: true,
    })
    .exactOptional(),
  voucherNumber: z
    .string()
    .meta({ description: 'Number of the voucher.', examples: ['1234567890'], writeOnly: true })
    .exactOptional(),
  voucherPin: z
    .string()
    .meta({
      description:
        'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
      examples: ['1234'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerDateOfBirth: z.iso
    .date()
    .meta({
      description:
        "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
      examples: ['2000-01-01'],
      writeOnly: true,
    })
    .exactOptional(),
  extraMerchantData: z
    .looseObject({})
    .meta({
      description:
        'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
      writeOnly: true,
    })
    .exactOptional(),
  sessionId: z
    .string()
    .meta({
      description:
        'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
      examples: ['...'],
      writeOnly: true,
    })
    .exactOptional(),
  digitalGoods: z
    .boolean()
    .meta({
      description:
        "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
      examples: [true],
      writeOnly: true,
    })
    .exactOptional(),
  customerReference: z
    .string()
    .meta({
      description:
        "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
      examples: ['1234567890'],
      writeOnly: true,
    })
    .exactOptional(),
  terminalId: z
    .string()
    .meta({
      description:
        'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
      examples: ['term_1234567890'],
      writeOnly: true,
    })
    .exactOptional(),
})

export type ExtraParameterParameters = z.infer<typeof ExtraParameterParametersSchema>

export const PaymentRequestSchema = z.intersection(
  z.intersection(
    z.intersection(
      EntityPaymentSchema,
      z.looseObject({}).refine((val) => ['amount', 'description'].every((key) => key in val)),
    ),
    z.object({
      method: z
        .xor([MethodSchema, z.array(MethodSchema)])
        .meta({
          description:
            "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
        })
        .exactOptional(),
    }),
  ),
  ExtraParameterParametersSchema,
)

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const DescriptionSchema = z
  .string()
  .max(255)
  .meta({
    description:
      'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    examples: ['Chess Board'],
  })

export type Description = z.infer<typeof DescriptionSchema>

export const RedirectUrlSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
    examples: ['https://example.org/redirect'],
  })

export type RedirectUrl = z.infer<typeof RedirectUrlSchema>

export const CancelUrlSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
    examples: ['https://example.org/cancel'],
  })

export type CancelUrl = z.infer<typeof CancelUrlSchema>

export const WebhookUrlSchema = z
  .string()
  .nullable()
  .meta({
    description:
      "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
    examples: ['https://example.org/webhooks'],
  })

export type WebhookUrl = z.infer<typeof WebhookUrlSchema>

export const MethodRequestSchema = z
  .xor([MethodSchema, z.array(MethodSchema)])
  .meta({
    description:
      "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  })

export type MethodRequest = z.infer<typeof MethodRequestSchema>

export const Locale2Schema = LocaleSchema.nullable().meta({
  description:
    'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
})

export type Locale2 = z.infer<typeof Locale2Schema>

export const DueDateSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
    examples: ['2025-01-01'],
    writeOnly: true,
  })

export type DueDate = z.infer<typeof DueDateSchema>

export const RestrictPaymentMethodsToCountrySchema = z
  .string()
  .nullable()
  .meta({
    description:
      "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
    examples: ['NL'],
  })

export type RestrictPaymentMethodsToCountry = z.infer<typeof RestrictPaymentMethodsToCountrySchema>

export const IssuerSchema = z
  .string()
  .nullable()
  .meta({
    description:
      '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
    examples: ['ideal_INGBNL2A'],
    writeOnly: true,
  })

export type Issuer = z.infer<typeof IssuerSchema>

export const BillingAddressSchema = z
  .intersection(
    PaymentAddressSchema,
    z.object({
      organizationName: z
        .any()
        .meta({
          description:
            'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
  })

export type BillingAddress = z.infer<typeof BillingAddressSchema>

export const ShippingAddressSchema = PaymentAddressSchema.meta({
  description:
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
})

export type ShippingAddress = z.infer<typeof ShippingAddressSchema>

export const ProfileIdSchema = ProfileTokenSchema.meta({
  description:
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
})

export type ProfileId = z.infer<typeof ProfileIdSchema>

export const UnmatchedCreditTransferTokenSchema = z
  .string()
  .regex(/^uct_.+$/)
  .meta({ examples: ['uct_abcDEFghij123456789'] })

export type UnmatchedCreditTransferToken = z.infer<typeof UnmatchedCreditTransferTokenSchema>

export const UnmatchedCreditTransferStatusSchema = z
  .enum(['received', 'matched', 'returned', 'expired'])
  .meta({ examples: ['received'] })

export type UnmatchedCreditTransferStatus = z.infer<typeof UnmatchedCreditTransferStatusSchema>

export const EntityUnmatchedCreditTransferSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      examples: ['unmatched-credit-transfer'],
      readOnly: true,
    }),
  id: UnmatchedCreditTransferTokenSchema.meta({
    description: 'The identifier uniquely referring to this unmatched credit transfer.',
    readOnly: true,
  }),
  profileId: ProfileTokenSchema.meta({ readOnly: true }),
  amount: AmountSchema,
  source: z
    .object({
      format: z
        .string()
        .meta({
          description: 'The format of the source account. Currently always `iban`.',
          examples: ['iban'],
        }),
      accountHolderName: z
        .string()
        .meta({
          description: 'The name of the account holder who sent the unmatched credit transfer.',
          examples: ['Jan Jansen'],
        }),
      iban: z
        .string()
        .meta({
          description: "The IBAN of the sender's bank account.",
          examples: ['NL91ABNA0417164300'],
        }),
      bic: z
        .string()
        .meta({ description: "The BIC of the sender's bank.", examples: ['ABNANL2A'] }),
    })
    .meta({ description: 'Details about the sender of the credit transfer.', readOnly: true }),
  remittanceInformation: z
    .object({
      unstructured: z
        .string()
        .meta({
          description:
            'Unstructured remittance information, such as a free-text payment description.',
          examples: [''],
        })
        .exactOptional(),
      references: z
        .object({
          creditorReference: z
            .string()
            .nullable()
            .meta({ description: 'The creditor reference.', examples: ['RF33678094651239'] })
            .exactOptional(),
          endToEndId: z
            .string()
            .meta({ description: 'The end-to-end identifier.', examples: ['NOTPROVIDED'] })
            .exactOptional(),
        })
        .meta({ description: 'Structured references provided with the unmatched credit transfer.' })
        .exactOptional(),
    })
    .meta({
      description: 'Remittance information provided with the unmatched credit transfer.',
      readOnly: true,
    }),
  status: UnmatchedCreditTransferStatusSchema.meta({
    description: 'The status of the unmatched credit transfer.',
  }),
  createdAt: CreatedAtSchema,
  expiresAt: z
    .string()
    .meta({
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-22T09:13:37+00:00'],
      readOnly: true,
    }),
  paymentIds: z
    .array(PaymentTokenSchema)
    .meta({
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
              ],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['application/hal+json'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to this unmatched credit transfer.' })
        .exactOptional(),
      documentation: z
        .object({
          href: z
            .string()
            .meta({ examples: ['https://docs.mollie.com/reference/get-unmatched-credit-transfer'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['text/html'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to the documentation of this endpoint.' })
        .exactOptional(),
    })
    .meta({ description: 'Links to related resources.', readOnly: true }),
})

export type EntityUnmatchedCreditTransfer = z.infer<typeof EntityUnmatchedCreditTransferSchema>

export const UnmatchedCreditTransferMatchRequestSchema = z.object({
  paymentIds: z
    .array(PaymentTokenSchema)
    .meta({
      description: 'The IDs of the payments to match against the unmatched credit transfer.',
    }),
})

export type UnmatchedCreditTransferMatchRequest = z.infer<
  typeof UnmatchedCreditTransferMatchRequestSchema
>

export const UnmatchedCreditTransferActionTokenSchema = z
  .string()
  .regex(/^uct-act_.+$/)
  .meta({ examples: ['uct-act_xyz789'] })

export type UnmatchedCreditTransferActionToken = z.infer<
  typeof UnmatchedCreditTransferActionTokenSchema
>

export const UnmatchedCreditTransferActionTypeSchema = z.enum(['match', 'return'])

export type UnmatchedCreditTransferActionType = z.infer<
  typeof UnmatchedCreditTransferActionTypeSchema
>

export const UnmatchedCreditTransferActionStatusSchema = z.literal('pending')

export type UnmatchedCreditTransferActionStatus = z.infer<
  typeof UnmatchedCreditTransferActionStatusSchema
>

export const EntityUnmatchedCreditTransferActionSchema = z.object({
  resource: z
    .string()
    .meta({
      description: 'The resource type of the object.',
      examples: ['unmatched-credit-transfer-action'],
      readOnly: true,
    })
    .exactOptional(),
  id: UnmatchedCreditTransferActionTokenSchema.meta({
    description: 'The identifier uniquely referring to this unmatched credit transfer action.',
    readOnly: true,
  }).exactOptional(),
  unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema.meta({
    description: 'The identifier of the unmatched credit transfer this action belongs to.',
    readOnly: true,
  }).exactOptional(),
  action: UnmatchedCreditTransferActionTypeSchema.meta({
    description: 'The action performed on the unmatched credit transfer.',
    readOnly: true,
  }).exactOptional(),
  status: UnmatchedCreditTransferActionStatusSchema.meta({
    description: 'The current status of the action.',
    readOnly: true,
  }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  details: z
    .object({
      paymentIds: z
        .array(PaymentTokenSchema)
        .meta({ description: 'The IDs of the payments matched to the unmatched credit transfer.' })
        .exactOptional(),
    })
    .meta({ description: 'Additional details about the action.', readOnly: true })
    .exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
              ],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['application/hal+json'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to this action.' })
        .exactOptional(),
      documentation: z
        .object({
          href: z
            .string()
            .meta({
              examples: ['https://docs.mollie.com/reference/match-unmatched-credit-transfer'],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['text/html'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to the documentation of this endpoint.' })
        .exactOptional(),
    })
    .meta({ description: 'Links to related resources.', readOnly: true })
    .exactOptional(),
})

export type EntityUnmatchedCreditTransferAction = z.infer<
  typeof EntityUnmatchedCreditTransferActionSchema
>

export const UnmatchedCreditTransferActionResponseSchema = z.intersection(
  EntityUnmatchedCreditTransferActionSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'resource',
        'id',
        'unmatchedCreditTransferId',
        'action',
        'status',
        'createdAt',
        '_links',
      ].every((key) => key in val),
    ),
)

export type UnmatchedCreditTransferActionResponse = z.infer<
  typeof UnmatchedCreditTransferActionResponseSchema
>

export const SessionTokenSchema = z
  .string()
  .regex(/^sess_.+$/)
  .meta({ examples: ['sess_82jFYDTrLcCQV68NLDvMJ'] })

export type SessionToken = z.infer<typeof SessionTokenSchema>

export const SessionStatusSchema = z
  .enum(['open', 'completed', 'expired'])
  .meta({ description: "The Checkout Session's status.", examples: ['open'], readOnly: true })

export type SessionStatus = z.infer<typeof SessionStatusSchema>

export const SessionLineItemSchema = z.object({
  type: PaymentLineTypeResponseSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  quantityUnit: z
    .string()
    .meta({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      examples: ['pcs'],
    })
    .exactOptional(),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: AmountSchema.meta({
    description:
      'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  }).exactOptional(),
  totalAmount: AmountSchema.meta({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: z
    .string()
    .meta({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      examples: ['21.00'],
    })
    .exactOptional(),
  vatAmount: AmountSchema.meta({
    description:
      'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  }).exactOptional(),
  sku: z
    .string()
    .max(64)
    .meta({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      examples: ['9780241661628'],
    })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({
      description: 'A link pointing to an image of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
  productUrl: z
    .string()
    .meta({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
})

export type SessionLineItem = z.infer<typeof SessionLineItemSchema>

export const SessionRequiredCustomerDetailsSchema = z
  .enum(['email', 'billing-address', 'shipping-address'])
  .meta({
    description: 'Customer details that should be collected during checkout.',
    examples: ['billing-address'],
  })

export type SessionRequiredCustomerDetails = z.infer<typeof SessionRequiredCustomerDetailsSchema>

export const SessionSequenceTypeSchema = z.enum(['oneoff', 'first']).meta({ examples: ['oneoff'] })

export type SessionSequenceType = z.infer<typeof SessionSequenceTypeSchema>

export const EntitySessionSchema = z.object({
  resource: z
    .string()
    .meta({
      description: 'The resource type of the object.',
      examples: ['session'],
      readOnly: true,
    })
    .exactOptional(),
  id: SessionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  clientAccessToken: z
    .string()
    .meta({
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      examples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
      readOnly: true,
    })
    .exactOptional(),
  status: SessionStatusSchema.meta({ readOnly: true }).exactOptional(),
  amount: AmountSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      examples: ['Order #12345'],
    })
    .exactOptional(),
  lines: z
    .array(SessionLineItemSchema)
    .meta({
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    })
    .exactOptional(),
  redirectUrl: z
    .string()
    .meta({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      examples: ['https://example.org/redirect'],
    })
    .exactOptional(),
  requiredCustomerDetails: z
    .array(SessionRequiredCustomerDetailsSchema)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    })
    .exactOptional(),
  billingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
  }).exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
  }).exactOptional(),
  shipping: z
    .xor([z.any(), z.any()])
    .meta({
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.nullable()
    .meta({
      description:
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    })
    .exactOptional(),
  sequenceType: SessionSequenceTypeSchema.meta({
    description:
      '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
  }).exactOptional(),
  metadata: z
    .any()
    .meta({
      description:
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
    })
    .exactOptional(),
  payment: z
    .object({
      webhookUrl: z
        .string()
        .meta({
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          examples: ['https://example.org/webhook'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  }).exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  expiredAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      examples: ['2024-03-20T10:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  completedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      examples: ['2024-03-20T11:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntitySession = z.infer<typeof EntitySessionSchema>

export const SessionRequestSchema = z.intersection(
  EntitySessionSchema,
  z
    .looseObject({})
    .refine((val) => ['amount', 'description', 'lines', 'redirectUrl'].every((key) => key in val)),
)

export type SessionRequest = z.infer<typeof SessionRequestSchema>

export const SessionLineItemResponseSchema = z.object({
  type: PaymentLineTypeResponseSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
  quantity: z
    .int()
    .min(1)
    .meta({ description: 'The number of items.', examples: [1] }),
  quantityUnit: z
    .string()
    .meta({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      examples: ['pcs'],
    })
    .exactOptional(),
  unitPrice: AmountSchema.meta({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: AmountSchema.meta({
    description:
      'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  }).exactOptional(),
  totalAmount: AmountSchema.meta({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: z
    .string()
    .meta({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      examples: ['21.00'],
    })
    .exactOptional(),
  vatAmount: AmountSchema.meta({
    description:
      'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  }).exactOptional(),
  sku: z
    .string()
    .max(64)
    .meta({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      examples: ['9780241661628'],
    })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({
      description: 'A link pointing to an image of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
  productUrl: z
    .string()
    .meta({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      examples: ['https://...'],
    })
    .exactOptional(),
})

export type SessionLineItemResponse = z.infer<typeof SessionLineItemResponseSchema>

export const SessionRequiredCustomerDetailsResponseSchema = z
  .enum(['email', 'billing-address', 'shipping-address'])
  .meta({
    description: 'Customer details that should be collected during checkout.',
    examples: ['billing-address'],
  })

export type SessionRequiredCustomerDetailsResponse = z.infer<
  typeof SessionRequiredCustomerDetailsResponseSchema
>

export const SessionSequenceTypeResponseSchema = z
  .enum(['oneoff', 'first'])
  .meta({ examples: ['oneoff'] })

export type SessionSequenceTypeResponse = z.infer<typeof SessionSequenceTypeResponseSchema>

export const EntitySessionResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description: 'The resource type of the object.',
      examples: ['session'],
      readOnly: true,
    })
    .exactOptional(),
  id: SessionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  clientAccessToken: z
    .string()
    .meta({
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      examples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
      readOnly: true,
    })
    .exactOptional(),
  status: SessionStatusSchema.meta({ readOnly: true }).exactOptional(),
  amount: AmountSchema.exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      examples: ['Order #12345'],
    })
    .exactOptional(),
  lines: z
    .array(SessionLineItemResponseSchema)
    .meta({
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    })
    .exactOptional(),
  redirectUrl: z
    .string()
    .meta({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      examples: ['https://example.org/redirect'],
    })
    .exactOptional(),
  requiredCustomerDetails: z
    .array(SessionRequiredCustomerDetailsResponseSchema)
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    })
    .exactOptional(),
  billingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
  }).exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
  }).exactOptional(),
  shipping: z
    .xor([z.any(), z.any()])
    .meta({
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.nullable()
    .meta({
      description:
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    })
    .exactOptional(),
  sequenceType: SessionSequenceTypeResponseSchema.meta({
    description:
      '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
  }).exactOptional(),
  metadata: z
    .any()
    .meta({
      description:
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
    })
    .exactOptional(),
  payment: z
    .object({
      webhookUrl: z
        .string()
        .meta({
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          examples: ['https://example.org/webhook'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  }).exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  expiredAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      examples: ['2024-03-20T10:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  completedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      examples: ['2024-03-20T11:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntitySessionResponse = z.infer<typeof EntitySessionResponseSchema>

export const SessionResponseSchema = z.intersection(
  EntitySessionResponseSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type SessionResponse = z.infer<typeof SessionResponseSchema>

export const MethodResourceParameterSchema = z
  .enum(['payments', 'orders'])
  .meta({ examples: ['payments'] })

export type MethodResourceParameter = z.infer<typeof MethodResourceParameterSchema>

export const MethodIncludeWalletsParameterSchema = z
  .enum(['applepay', 'googlepay'])
  .meta({ examples: ['applepay'] })

export type MethodIncludeWalletsParameter = z.infer<typeof MethodIncludeWalletsParameterSchema>

export const MethodIdSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
    examples: ['ideal'],
  })

export type MethodId = z.infer<typeof MethodIdSchema>

export const MethodStatusSchema = z
  .enum(['activated', 'pending-boarding', 'pending-review', 'pending-external', 'rejected'])
  .nullable()
  .meta({
    description: "The payment method's activation status for this profile.",
    examples: ['activated'],
  })

export type MethodStatus = z.infer<typeof MethodStatusSchema>

export const EntityMethodSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      examples: ['method'],
      readOnly: true,
    }),
  id: MethodIdSchema.meta({
    description:
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    examples: ['ideal'],
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      examples: ['iDeal'],
      readOnly: true,
    }),
  minimumAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({ description: 'The minimum payment amount required to use this payment method.' }),
    )
    .meta({ readOnly: true }),
  maximumAmount: AmountNullableSchema.meta({
    description:
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    readOnly: true,
  }),
  image: z
    .object({
      size1x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
          examples: ['https://...'],
        }),
      size2x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
          examples: ['https://...'],
        }),
      svg: z
        .string()
        .meta({
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          examples: ['https://...'],
        }),
    })
    .meta({ description: 'URLs of images representing the payment method.', readOnly: true }),
  status: MethodStatusSchema,
  issuers: z
    .array(
      z
        .object({
          resource: z.string().meta({ examples: ['issuer'] }),
          id: z.string().meta({ examples: ['ideal_ABNANL2A'] }),
          name: z
            .string()
            .meta({ description: 'The full name of the issuer.', examples: ['ING Bank'] }),
          image: z
            .object({
              size1x: z
                .string()
                .meta({
                  description: 'The URL pointing to an icon of 32 by 24 pixels.',
                  examples: ['https://...'],
                })
                .exactOptional(),
              size2x: z
                .string()
                .meta({
                  description: 'The URL pointing to an icon of 64 by 48 pixels.',
                  examples: ['https://...'],
                })
                .exactOptional(),
              svg: z
                .string()
                .meta({
                  description:
                    'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                  examples: ['https://...'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
            }),
        })
        .meta({ readOnly: true }),
    )
    .meta({
      description:
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityMethod = z.infer<typeof EntityMethodSchema>

export const EntityMethodAllSchema = z.intersection(
  EntityMethodSchema,
  z.object({
    pricing: z
      .array(
        z.object({
          description: z
            .string()
            .meta({
              description:
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              examples: ['The Netherlands'],
            }),
          fixed: AmountSchema.meta({ description: 'The fixed price charged per payment.' }),
          variable: z
            .string()
            .meta({
              description: 'The variable price charged per payment, as a percentage string.',
              examples: [0],
            }),
          feeRegion: z
            .string()
            .nullable()
            .meta({
              description:
                'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              examples: ['other'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type EntityMethodAll = z.infer<typeof EntityMethodAllSchema>

export const EntityMethodGetSchema = z.intersection(
  EntityMethodSchema,
  z.object({
    id: MethodIdSchema.meta({
      description:
        'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
      examples: ['ideal'],
      readOnly: true,
    }).exactOptional(),
  }),
)

export type EntityMethodGet = z.infer<typeof EntityMethodGetSchema>

export const MethodIdWithIssuerSchema = z
  .enum(['voucher', 'giftcard'])
  .meta({ examples: ['voucher'] })

export type MethodIdWithIssuer = z.infer<typeof MethodIdWithIssuerSchema>

export const MethodIssuerStatusSchema = z
  .enum(['activated', 'pending-issuer'])
  .meta({
    description:
      'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
    examples: ['activated'],
  })

export type MethodIssuerStatus = z.infer<typeof MethodIssuerStatusSchema>

export const GiftcardSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      examples: ['issuer'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the payment method issuer.',
      examples: ['festivalcadeau'],
      readOnly: true,
    }),
  description: z
    .string()
    .meta({
      description: 'The full name of the payment method issuer.',
      examples: ['FestivalCadeau Giftcard'],
      readOnly: true,
    }),
  status: MethodIssuerStatusSchema.meta({ readOnly: true }),
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type Giftcard = z.infer<typeof GiftcardSchema>

export const VoucherSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      examples: ['issuer'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the payment method issuer.',
      examples: ['edenred-belgium-eco'],
      readOnly: true,
    }),
  name: z
    .string()
    .meta({
      description: 'The full name of the payment method issuer.',
      examples: ['Edenred Eco'],
      readOnly: true,
    }),
  image: z
    .object({
      size1x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
          examples: ['https://...'],
        })
        .exactOptional(),
      size2x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
          examples: ['https://...'],
        })
        .exactOptional(),
      svg: z
        .string()
        .meta({
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          examples: ['https://...'],
        })
        .exactOptional(),
    })
    .meta({
      description: 'URLs of images representing the payment method issuer.',
      readOnly: true,
    }),
  status: MethodIssuerStatusSchema.meta({ readOnly: true }),
  contractor: z
    .object({
      id: z
        .string()
        .meta({ examples: ['Apetiz'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Apetiz'] })
        .exactOptional(),
      contractId: z
        .string()
        .meta({ examples: ['someContractId'] })
        .exactOptional(),
    })
    .meta({
      description: 'Information regarding the *contractor*. Only relevant for `voucher` issuers.',
      readOnly: true,
    }),
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type Voucher = z.infer<typeof VoucherSchema>

export const RefundRequestSchema = z.intersection(
  EntityRefundSchema,
  z.looseObject({}).refine((val) => ['amount'].every((key) => key in val)),
)

export type RefundRequest = z.infer<typeof RefundRequestSchema>

export const EntitySession2Schema = z.looseObject({})

export type EntitySession2 = z.infer<typeof EntitySession2Schema>

export const TestmodeSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
    examples: [false],
    writeOnly: true,
  })

export type Testmode = z.infer<typeof TestmodeSchema>

export const TerminalTokenSchema = z
  .string()
  .regex(/^term_.+$/)
  .meta({ examples: ['term_vytxeTZskVKR7C7WgdSP3d'] })

export type TerminalToken = z.infer<typeof TerminalTokenSchema>

export const TerminalStatusSchema = z
  .enum(['pending', 'active', 'inactive'])
  .meta({ description: 'The status of the terminal.', examples: ['active'] })

export type TerminalStatus = z.infer<typeof TerminalStatusSchema>

export const TerminalBrandSchema = z
  .enum(['PAX', 'Tap'])
  .nullable()
  .meta({ description: 'The brand of the terminal.', examples: ['PAX'] })

export type TerminalBrand = z.infer<typeof TerminalBrandSchema>

export const TerminalModelSchema = z
  .enum(['A35', 'A77', 'A920', 'A920Pro', 'IM30', 'Tap'])
  .nullable()
  .meta({
    description:
      "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
    examples: ['A920'],
  })

export type TerminalModel = z.infer<typeof TerminalModelSchema>

export const EntityTerminalSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      examples: ['terminal'],
      readOnly: true,
    }),
  id: TerminalTokenSchema.meta({
    description:
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  description: z
    .string()
    .max(255)
    .meta({
      description:
        'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
      examples: ['Main Terminal'],
    }),
  status: TerminalStatusSchema.meta({ readOnly: true }),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The serial number of the terminal. The serial number is provided at terminal creation time.',
      examples: ['1234567890'],
    }),
  currency: z
    .string()
    .meta({
      description:
        'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
      examples: ['EUR'],
    }),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  }),
  createdAt: CreatedAtSchema,
  updatedAt: z
    .string()
    .meta({
      description:
        "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2025-03-20T09:13:37+00:00'],
    }),
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityTerminal = z.infer<typeof EntityTerminalSchema>

export const TerminalPairingCodeTokenSchema = z
  .string()
  .meta({ examples: ['termpc_R7gX5Ea9bC4DkFj3G'] })

export type TerminalPairingCodeToken = z.infer<typeof TerminalPairingCodeTokenSchema>

export const PairingCodeStatusSchema = z
  .enum(['active', 'expired', 'revoked'])
  .meta({ description: 'The status of the pairing code.', examples: ['active'] })

export type PairingCodeStatus = z.infer<typeof PairingCodeStatusSchema>

export const EntityPairingCodeSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
      examples: ['terminal-pairing-code'],
      readOnly: true,
    }),
  id: TerminalPairingCodeTokenSchema.meta({
    description: 'The unique identifier of the pairing code. Example: `termpc_R7gX5Ea9bC4DkFj3G`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  code: z
    .string()
    .meta({
      description:
        'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
      examples: ['20eb5ca1f78b48ae9e2b'],
      readOnly: true,
    }),
  profileId: z
    .string()
    .meta({
      description: 'The ID of the profile the terminal is being paired with.',
      examples: ['pfl_jA9bC4DkFj3G'],
    }),
  status: PairingCodeStatusSchema.meta({ readOnly: true }),
  details: z
    .object({
      qrCode: z
        .object({
          height: z
            .number()
            .meta({ examples: [256] })
            .exactOptional(),
          width: z
            .number()
            .meta({ examples: [256] })
            .exactOptional(),
          src: z
            .string()
            .meta({ examples: ['data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w...'] })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'The QR code representation of the pairing code.', readOnly: true })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'Additional pairing code data, present only when requested via the `include` parameter.',
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .meta({
      description:
        'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
      examples: ['2025-12-10T10:15:00+00:00'],
      readOnly: true,
    }),
  revokedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
      examples: ['2025-12-10T10:03:23+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  _links: z
    .object({
      self: UrlSchema,
      profile: UrlSchema.meta({
        description: 'A link to the profile resource that the terminal will be paired with.',
      }),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntityPairingCode = z.infer<typeof EntityPairingCodeSchema>

export const ResourceSchema = z
  .string()
  .meta({
    description:
      'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
    examples: ['dispute'],
    readOnly: true,
  })

export type Resource = z.infer<typeof ResourceSchema>

export const IdSchema = DisputeTokenSchema.meta({ readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The timestamp of the latest accepted update to the dispute.',
    examples: ['2026-01-15T10:30:00Z'],
    readOnly: true,
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const ResponseDueBeforeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    examples: ['2024-02-12T12:13:35.0Z'],
    readOnly: true,
  })

export type ResponseDueBefore = z.infer<typeof ResponseDueBeforeSchema>

export const ReasonSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'The reason code received from the payment method provider.',
        examples: ['4855'],
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the dispute reason.',
        examples: ['Goods or services not provided or not as described'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the dispute reason.', readOnly: true })

export type Reason = z.infer<typeof ReasonSchema>

export const StatusSchema = DisputeStatusSchema.meta({ readOnly: true })

export type Status = z.infer<typeof StatusSchema>

export const PaymentIdSchema = PaymentTokenSchema.meta({ readOnly: true })

export type PaymentId = z.infer<typeof PaymentIdSchema>

export const DisputeResolutionTokenSchema = z
  .string()
  .meta({ examples: ['dspr_5B8cwPMGnU6qLbRvo7qEZo'] })

export type DisputeResolutionToken = z.infer<typeof DisputeResolutionTokenSchema>

export const ResolutionTypeSchema = z
  .literal('loss-accepted')
  .meta({
    description: 'The type of resolution applied to the dispute.',
    examples: ['loss-accepted'],
  })

export type ResolutionType = z.infer<typeof ResolutionTypeSchema>

export const ResolutionOutcomeSchema = z
  .enum(['WON', 'LOST'])
  .meta({ description: 'The canonical outcome of the resolution.', examples: ['LOST'] })

export type ResolutionOutcome = z.infer<typeof ResolutionOutcomeSchema>

export const ResolutionTypeResponseSchema = z
  .literal('loss-accepted')
  .meta({
    description: 'The type of resolution applied to the dispute.',
    examples: ['loss-accepted'],
  })

export type ResolutionTypeResponse = z.infer<typeof ResolutionTypeResponseSchema>

export const EntityDisputeResolutionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
      examples: ['dispute-resolution'],
      readOnly: true,
    }),
  id: DisputeResolutionTokenSchema.meta({ readOnly: true }),
  type: ResolutionTypeResponseSchema.meta({ readOnly: true }),
  outcome: ResolutionOutcomeSchema.meta({ readOnly: true }).exactOptional(),
  outcomeDetails: z
    .string()
    .nullable()
    .meta({
      description: 'Additional outcome details from the payment provider or card scheme.',
      examples: ['The dispute was resolved in favor of the merchant.'],
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
})

export type EntityDisputeResolution = z.infer<typeof EntityDisputeResolutionSchema>

export const LinksSchema = z
  .object({
    self: UrlSchema.exactOptional(),
    payment: UrlSchema.exactOptional(),
    defenses: UrlSchema.exactOptional(),
    documentation: UrlSchema.exactOptional(),
  })
  .meta({
    description:
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  })

export type Links = z.infer<typeof LinksSchema>

export const EntityDisputeEmbeddedSchema = z.object({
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
  _embedded: z
    .object({
      evidence: z
        .array(
          z.object({
            resource: z
              .string()
              .meta({
                description:
                  'Indicates the item is an evidence object. Will always contain the string `evidence`.',
                examples: ['evidence'],
                readOnly: true,
              }),
            type: z.string().meta({ description: 'Evidence item type.', examples: ['file'] }),
            id: z
              .string()
              .meta({
                description: 'The identifier uniquely referring to this evidence item.',
                examples: ['dspe_abc123'],
                readOnly: true,
              }),
            fileId: FileTokenSchema.meta({ readOnly: true }),
            description: z
              .string()
              .nullable()
              .meta({
                description: 'A description supplied by the customer or payment provider.',
                examples: ['Screenshot of the delivery confirmation'],
                readOnly: true,
              })
              .exactOptional(),
            _links: z.object({
              download: z.object({
                href: z
                  .string()
                  .meta({
                    examples: [
                      'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
                    ],
                    readOnly: true,
                  }),
                type: z.string().meta({ examples: ['application/pdf'], readOnly: true }),
                expiresAt: z.iso
                  .datetime({ offset: true })
                  .meta({ examples: ['2026-01-15T10:40:00Z'], readOnly: true }),
              }),
            }),
          }),
        )
        .meta({
          description:
            'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
        })
        .exactOptional(),
      resolution: z
        .intersection(
          EntityDisputeResolutionSchema,
          z
            .any()
            .meta({
              description:
                'The latest resolution. Present only when `embed=resolution` is requested and a resolution exists.',
            }),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
      readOnly: true,
    })
    .exactOptional(),
  _links: LinksSchema,
})

export type EntityDisputeEmbedded = z.infer<typeof EntityDisputeEmbeddedSchema>

export const DisputeSortResponseDueBeforeSchema = z
  .literal('desc')
  .nullable()
  .meta({
    description: 'Sort direction for disputes ordered by response deadline.',
    examples: ['desc'],
  })

export type DisputeSortResponseDueBefore = z.infer<typeof DisputeSortResponseDueBeforeSchema>

export const DisputeSortUpdatedAtSchema = z
  .literal('asc')
  .nullable()
  .meta({
    description: 'Sort direction for disputes ordered by their latest update.',
    examples: ['asc'],
  })

export type DisputeSortUpdatedAt = z.infer<typeof DisputeSortUpdatedAtSchema>

export const DisputeEmbedSchema = z
  .enum(['evidence', 'resolution'])
  .nullable()
  .meta({
    description: 'Related resources to include in the dispute response.',
    examples: ['evidence'],
  })

export type DisputeEmbed = z.infer<typeof DisputeEmbedSchema>

export const DisputeDefenseTokenSchema = z
  .string()
  .meta({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })

export type DisputeDefenseToken = z.infer<typeof DisputeDefenseTokenSchema>

export const DefenseSubmitterSchema = z
  .enum(['customer', 'payment-method', 'me'])
  .meta({ description: 'Indicates who submitted the dispute defense.', examples: ['me'] })

export type DefenseSubmitter = z.infer<typeof DefenseSubmitterSchema>

export const DefenseStatusSchema = z
  .enum(['pending', 'submitted', 'completed'])
  .meta({ description: 'The processing state of the defense submission.', examples: ['pending'] })

export type DefenseStatus = z.infer<typeof DefenseStatusSchema>

export const EvidenceTypeSchema = z
  .enum([
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ])
  .meta({
    description: 'The type of evidence attached to a dispute defense.',
    examples: ['shipping-proof'],
  })

export type EvidenceType = z.infer<typeof EvidenceTypeSchema>

export const EvidenceTypeResponseSchema = z
  .enum([
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ])
  .meta({
    description: 'The type of evidence attached to a dispute defense.',
    examples: ['shipping-proof'],
  })

export type EvidenceTypeResponse = z.infer<typeof EvidenceTypeResponseSchema>

export const EntityDisputeDefenseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      examples: ['dispute-defense'],
      readOnly: true,
    }),
  id: DisputeDefenseTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema.meta({ readOnly: true }),
  status: DefenseStatusSchema.meta({ readOnly: true }),
  description: z
    .string()
    .max(2000)
    .nullable()
    .meta({
      description: 'Additional information provided with the defense.',
      examples: ['Customer received the product and used it for several weeks'],
    })
    .exactOptional(),
  evidence: z
    .array(
      z.object({
        fileId: z.intersection(
          FileTokenSchema,
          z.any().meta({ description: 'The ID of the uploaded file.' }),
        ),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'Description of the evidence.',
            examples: ['Shipping confirmation'],
          })
          .exactOptional(),
        type: EvidenceTypeResponseSchema,
      }),
    )
    .max(50)
    .meta({
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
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
  _links: z
    .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
      readOnly: true,
    }),
})

export type EntityDisputeDefense = z.infer<typeof EntityDisputeDefenseSchema>

export const CreateDefenseRequestSchema = z.object({
  description: z
    .string()
    .max(2000)
    .nullable()
    .meta({
      description: 'Additional information about the defense.',
      examples: ['Customer received the product and used it before disputing.'],
    })
    .exactOptional(),
  evidence: z
    .array(
      z.object({
        fileId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'The ID of an uploaded evidence file.',
            examples: ['file_1A2B3C4D5E'],
          }),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'A short description of the evidence.',
            examples: ['Shipping confirmation'],
          })
          .exactOptional(),
        type: EvidenceTypeSchema,
      }),
    )
    .max(50)
    .meta({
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
})

export type CreateDefenseRequest = z.infer<typeof CreateDefenseRequestSchema>

export const ConnectRouteTokenSchema = z
  .string()
  .regex(/^crt_.+$/)
  .meta({ examples: ['crt_dyARQ3JzCgtPDhU2Pbq3J'] })

export type ConnectRouteToken = z.infer<typeof ConnectRouteTokenSchema>

export const EntityRouteSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    })
    .exactOptional(),
  id: ConnectRouteTokenSchema.meta({
    description:
      'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
    readOnly: true,
  }).exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the route.\nThat amount that will be routed to the specified destination.',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description: 'The description of the route. This description is shown in the reports.',
      examples: ['Payment for Order #12345'],
    })
    .exactOptional(),
  destination: z
    .object({
      type: RouteDestinationTypeResponseSchema,
      organizationId: OrganizationTokenSchema.meta({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    })
    .meta({ description: 'The destination of the route.' })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  _links: z
    .object({ self: UrlSchema, documentation: UrlSchema, payment: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityRoute = z.infer<typeof EntityRouteSchema>

export const RouteGetResponseSchema = z.intersection(
  EntityRouteSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'resource',
        'id',
        'paymentId',
        'amount',
        'description',
        'destination',
        'createdAt',
        '_links',
      ].every((key) => key in val),
    ),
)

export type RouteGetResponse = z.infer<typeof RouteGetResponseSchema>

export const RouteCreateRequestSchema = z
  .object({
    amount: AmountSchema.meta({ description: 'The amount to be routed.' }),
    destination: z
      .object({
        type: RouteDestinationTypeSchema,
        organizationId: OrganizationTokenSchema.meta({
          description:
            'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
        }),
      })
      .meta({ description: 'The destination of the route.' }),
    description: z
      .string()
      .max(255)
      .meta({
        description: 'Description shown in reports.',
        examples: ['Payment for Order #12345'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload to create a new delayed route for a payment.' })

export type RouteCreateRequest = z.infer<typeof RouteCreateRequestSchema>

export const RouteCreateResponseSchema = z.intersection(
  EntityRouteSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['resource', 'id', 'paymentId', 'amount', 'destination', 'createdAt', '_links'].every(
        (key) => key in val,
      ),
    ),
)

export type RouteCreateResponse = z.infer<typeof RouteCreateResponseSchema>

export const EntityCustomerSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      examples: ['customer'],
      readOnly: true,
    })
    .exactOptional(),
  id: CustomerTokenSchema.meta({
    description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The full name of the customer.', examples: ['John Doe'] })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['example@email.com'],
    })
    .exactOptional(),
  locale: LocaleResponseSchema.nullable()
    .meta({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
      }).exactOptional(),
      mandates: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
      }).exactOptional(),
      subscriptions: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityCustomer = z.infer<typeof EntityCustomerSchema>

export const EntityCustomerResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      examples: ['customer'],
      readOnly: true,
    })
    .exactOptional(),
  id: CustomerTokenSchema.meta({
    description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The full name of the customer.', examples: ['John Doe'] })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['example@email.com'],
    })
    .exactOptional(),
  locale: LocaleResponseSchema.nullable()
    .meta({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
      }).exactOptional(),
      mandates: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
      }).exactOptional(),
      subscriptions: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityCustomerResponse = z.infer<typeof EntityCustomerResponseSchema>

export const CustomerResponseSchema = z.intersection(
  EntityCustomerResponseSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type CustomerResponse = z.infer<typeof CustomerResponseSchema>

export const MandateScopesSchema = z
  .enum(['customer-present', 'customer-not-present'])
  .meta({
    description:
      'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
    examples: ['customer-present'],
  })

export type MandateScopes = z.infer<typeof MandateScopesSchema>

export const MandateMethodSchema = z
  .enum(['creditcard', 'directdebit', 'paypal'])
  .meta({
    description:
      'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
    examples: ['directdebit'],
  })

export type MandateMethod = z.infer<typeof MandateMethodSchema>

export const MandateDetailsCardLabelSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      "The card's label. Available for card mandates, if the card label could be detected.",
    examples: ['Visa'],
  })

export type MandateDetailsCardLabel = z.infer<typeof MandateDetailsCardLabelSchema>

export const MandateStatusSchema = z
  .enum(['valid', 'pending', 'invalid'])
  .meta({
    description:
      'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
    examples: ['valid'],
  })

export type MandateStatus = z.infer<typeof MandateStatusSchema>

export const EntityMandateSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      examples: ['mandate'],
      readOnly: true,
    })
    .exactOptional(),
  id: MandateTokenSchema.meta({
    description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  method: MandateMethodSchema.exactOptional(),
  consumerName: z
    .string()
    .meta({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true })
    .exactOptional(),
  consumerAccount: z
    .string()
    .nullable()
    .meta({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      examples: ['NL55INGB0000000000'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerBic: z
    .string()
    .nullable()
    .meta({
      description: "The BIC of the customer's bank.",
      examples: ['BANKBIC'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerEmail: z
    .string()
    .nullable()
    .meta({
      description: "The customer's email address. Required for PayPal mandates.",
      examples: ['example@email.com'],
      writeOnly: true,
    })
    .exactOptional(),
  details: z
    .object({
      consumerName: z
        .string()
        .nullable()
        .meta({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      consumerAccount: z
        .string()
        .nullable()
        .meta({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['NL55INGB0000000000'],
        })
        .exactOptional(),
      consumerBic: z
        .string()
        .nullable()
        .meta({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          examples: ['BANKBIC'],
        })
        .exactOptional(),
      cardHolder: z
        .string()
        .nullable()
        .meta({
          description: "The card holder's name. Available for card mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      cardNumber: z
        .string()
        .nullable()
        .meta({
          description: 'The last four digits of the card number. Available for card mandates.',
          examples: [3240],
        })
        .exactOptional(),
      cardExpiryDate: z
        .string()
        .nullable()
        .meta({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          examples: ['2025-01-01'],
        })
        .exactOptional(),
      cardLabel: MandateDetailsCardLabelSchema.exactOptional(),
      cardFingerprint: z
        .string()
        .nullable()
        .meta({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          examples: ['d3290e932k02f'],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  signatureDate: z
    .string()
    .nullable()
    .meta({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    })
    .exactOptional(),
  mandateReference: z
    .string()
    .nullable()
    .meta({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      examples: ['ID-1023892'],
    })
    .exactOptional(),
  paypalBillingAgreementId: z
    .string()
    .nullable()
    .meta({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      examples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    })
    .exactOptional(),
  payPalVaultId: z
    .string()
    .nullable()
    .meta({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      examples: ['8kk8451t'],
      writeOnly: true,
    })
    .exactOptional(),
  scopes: z
    .array(MandateScopesSchema)
    .nullable()
    .meta({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    })
    .exactOptional(),
  status: MandateStatusSchema.meta({ readOnly: true }).exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description:
      'The identifier referring to the [customer](get-customer) this mandate was linked to.',
    readOnly: true,
  }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityMandate = z.infer<typeof EntityMandateSchema>

export const MandateMethodResponseSchema = z
  .enum(['creditcard', 'directdebit', 'paypal'])
  .meta({
    description:
      'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
    examples: ['directdebit'],
  })

export type MandateMethodResponse = z.infer<typeof MandateMethodResponseSchema>

export const MandateDetailsCardLabelResponseSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      "The card's label. Available for card mandates, if the card label could be detected.",
    examples: ['Visa'],
  })

export type MandateDetailsCardLabelResponse = z.infer<typeof MandateDetailsCardLabelResponseSchema>

export const MandateScopesResponseSchema = z
  .enum(['customer-present', 'customer-not-present'])
  .meta({
    description:
      'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
    examples: ['customer-present'],
  })

export type MandateScopesResponse = z.infer<typeof MandateScopesResponseSchema>

export const MandateStatusResponseSchema = z
  .enum(['valid', 'pending', 'invalid'])
  .meta({
    description:
      'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
    examples: ['valid'],
  })

export type MandateStatusResponse = z.infer<typeof MandateStatusResponseSchema>

export const EntityMandateResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      examples: ['mandate'],
      readOnly: true,
    })
    .exactOptional(),
  id: MandateTokenSchema.meta({
    description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  method: MandateMethodResponseSchema.exactOptional(),
  consumerName: z
    .string()
    .meta({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true })
    .exactOptional(),
  consumerAccount: z
    .string()
    .nullable()
    .meta({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      examples: ['NL55INGB0000000000'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerBic: z
    .string()
    .nullable()
    .meta({
      description: "The BIC of the customer's bank.",
      examples: ['BANKBIC'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerEmail: z
    .string()
    .nullable()
    .meta({
      description: "The customer's email address. Required for PayPal mandates.",
      examples: ['example@email.com'],
      writeOnly: true,
    })
    .exactOptional(),
  details: z
    .object({
      consumerName: z
        .string()
        .nullable()
        .meta({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      consumerAccount: z
        .string()
        .nullable()
        .meta({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['NL55INGB0000000000'],
        })
        .exactOptional(),
      consumerBic: z
        .string()
        .nullable()
        .meta({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          examples: ['BANKBIC'],
        })
        .exactOptional(),
      cardHolder: z
        .string()
        .nullable()
        .meta({
          description: "The card holder's name. Available for card mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      cardNumber: z
        .string()
        .nullable()
        .meta({
          description: 'The last four digits of the card number. Available for card mandates.',
          examples: [3240],
        })
        .exactOptional(),
      cardExpiryDate: z
        .string()
        .nullable()
        .meta({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          examples: ['2025-01-01'],
        })
        .exactOptional(),
      cardLabel: MandateDetailsCardLabelResponseSchema.exactOptional(),
      cardFingerprint: z
        .string()
        .nullable()
        .meta({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          examples: ['d3290e932k02f'],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  signatureDate: z
    .string()
    .nullable()
    .meta({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    })
    .exactOptional(),
  mandateReference: z
    .string()
    .nullable()
    .meta({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      examples: ['ID-1023892'],
    })
    .exactOptional(),
  paypalBillingAgreementId: z
    .string()
    .nullable()
    .meta({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      examples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    })
    .exactOptional(),
  payPalVaultId: z
    .string()
    .nullable()
    .meta({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      examples: ['8kk8451t'],
      writeOnly: true,
    })
    .exactOptional(),
  scopes: z
    .array(MandateScopesResponseSchema)
    .nullable()
    .meta({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    })
    .exactOptional(),
  status: MandateStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description:
      'The identifier referring to the [customer](get-customer) this mandate was linked to.',
    readOnly: true,
  }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type EntityMandateResponse = z.infer<typeof EntityMandateResponseSchema>

export const MandateResponseSchema = z.intersection(
  EntityMandateResponseSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type MandateResponse = z.infer<typeof MandateResponseSchema>

export const MandateRequestSchema = z.intersection(
  EntityMandateSchema,
  z.looseObject({}).refine((val) => ['method', 'consumerName'].every((key) => key in val)),
)

export type MandateRequest = z.infer<typeof MandateRequestSchema>

export const SubscriptionStatusSchema = z
  .enum(['pending', 'active', 'canceled', 'suspended', 'completed'])
  .meta({
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    examples: ['active'],
  })

export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>

export const SubscriptionMethodSchema = z
  .enum(['creditcard', 'directdebit', 'paypal'])
  .nullable()
  .meta({
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
    examples: ['paypal'],
  })

export type SubscriptionMethod = z.infer<typeof SubscriptionMethodSchema>

export const SubscriptionStatusResponseSchema = z
  .enum(['pending', 'active', 'canceled', 'suspended', 'completed'])
  .meta({
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    examples: ['active'],
  })

export type SubscriptionStatusResponse = z.infer<typeof SubscriptionStatusResponseSchema>

export const SubscriptionMethodResponseSchema = z
  .enum(['creditcard', 'directdebit', 'paypal'])
  .nullable()
  .meta({
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
    examples: ['paypal'],
  })

export type SubscriptionMethodResponse = z.infer<typeof SubscriptionMethodResponseSchema>

export const EntitySubscriptionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      examples: ['subscription'],
      readOnly: true,
    }),
  id: SubscriptionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema.meta({ readOnly: true }),
  amount: AmountSchema.meta({
    description:
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  }),
  times: z
    .int()
    .nullable()
    .meta({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      examples: [6],
    })
    .exactOptional(),
  timesRemaining: z
    .int()
    .nullable()
    .meta({
      description: 'Number of payments left for the subscription.',
      examples: [5],
      readOnly: true,
    })
    .exactOptional(),
  interval: z
    .string()
    .regex(/^\d+ (days?|weeks?|months?)$/)
    .meta({
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['2 days'],
    }),
  startDate: z
    .string()
    .meta({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    }),
  nextPaymentDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      examples: ['2025-01-01'],
      readOnly: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      examples: ['Subscription of streaming channel'],
    })
    .exactOptional(),
  method: SubscriptionMethodResponseSchema.exactOptional(),
  applicationFee: z
    .object({ amount: AmountSchema, description: z.string().meta({ examples: ['Platform fee'] }) })
    .meta({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    })
    .exactOptional(),
  metadata: MetadataSchema.meta({
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  }).exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description: 'The customer this subscription belongs to.',
    readOnly: true,
  }),
  mandateId: MandateTokenSchema.nullable()
    .meta({ description: 'The mandate used for this subscription, if any.' })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      examples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  })
    .meta({ writeOnly: true })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
      }),
      mandate: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
      }).exactOptional(),
      profile: UrlSchema.meta({
        description:
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
      }),
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type EntitySubscription = z.infer<typeof EntitySubscriptionSchema>

export const SubscriptionResponseSchema = z.intersection(
  EntitySubscriptionSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type SubscriptionResponse = z.infer<typeof SubscriptionResponseSchema>

export const SubscriptionRequestSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      examples: ['subscription'],
      readOnly: true,
    })
    .exactOptional(),
  id: SubscriptionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  status: SubscriptionStatusSchema.meta({ readOnly: true }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  }).exactOptional(),
  times: z
    .int()
    .nullable()
    .meta({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      examples: [6],
    })
    .exactOptional(),
  timesRemaining: z
    .int()
    .nullable()
    .meta({
      description: 'Number of payments left for the subscription.',
      examples: [5],
      readOnly: true,
    })
    .exactOptional(),
  interval: z
    .string()
    .regex(/^\d+ (days?|weeks?|months?)$/)
    .meta({
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['2 days'],
    })
    .exactOptional(),
  startDate: z
    .string()
    .meta({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    })
    .exactOptional(),
  nextPaymentDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      examples: ['2025-01-01'],
      readOnly: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      examples: ['Subscription of streaming channel'],
    })
    .exactOptional(),
  method: SubscriptionMethodSchema.exactOptional(),
  applicationFee: z
    .object({ amount: AmountSchema, description: z.string().meta({ examples: ['Platform fee'] }) })
    .meta({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    })
    .exactOptional(),
  metadata: MetadataSchema.meta({
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  }).exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description: 'The customer this subscription belongs to.',
    readOnly: true,
  }).exactOptional(),
  mandateId: MandateTokenSchema.nullable()
    .meta({ description: 'The mandate used for this subscription, if any.' })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      examples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  })
    .meta({ writeOnly: true })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
      }),
      mandate: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
      }).exactOptional(),
      profile: UrlSchema.meta({
        description:
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
      }),
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
      }).exactOptional(),
      documentation: UrlSchema,
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const SalesInvoiceStatusSchema = z
  .enum(['draft', 'issued', 'paid'])
  .meta({
    description:
      'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
    examples: ['draft'],
  })

export type SalesInvoiceStatus = z.infer<typeof SalesInvoiceStatusSchema>

export const SalesInvoiceRequestSchema = z.intersection(
  z.intersection(
    EntitySalesInvoiceSchema,
    z
      .looseObject({})
      .refine((val) =>
        ['status', 'recipientIdentifier', 'recipient', 'lines'].every((key) => key in val),
      ),
  ),
  z.object({
    status: SalesInvoiceStatusSchema.exactOptional(),
    paymentDetails: SalesInvoicePaymentDetailsSchema.meta({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    }).exactOptional(),
  }),
)

export type SalesInvoiceRequest = z.infer<typeof SalesInvoiceRequestSchema>

export const DeleteValuesSalesInvoiceSchema = z.object({ testmode: TestmodeSchema.exactOptional() })

export type DeleteValuesSalesInvoice = z.infer<typeof DeleteValuesSalesInvoiceSchema>

export const SalesInvoiceStatusUpdateSchema = z
  .enum(['draft', 'issued', 'paid', 'cancelled', 'payment-reversed'])
  .meta({
    description:
      'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
    examples: ['draft'],
  })

export type SalesInvoiceStatusUpdate = z.infer<typeof SalesInvoiceStatusUpdateSchema>

export const UpdateValuesSalesInvoiceSchema = z.object({
  testmode: TestmodeSchema.exactOptional(),
  status: SalesInvoiceStatusUpdateSchema.meta({
    description:
      'The status for the invoice to end up in.\n\nDependent parameters: `paymentDetails` for `paid`, `emailDetails` for `issued` and `paid`.\n\nTo cancel a `paid` invoice, first set the status to `payment-reversed`, then set it to `cancelled`.',
  }).exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      examples: ['An updated memo!'],
    })
    .exactOptional(),
  paymentTerm: SalesInvoicePaymentTermSchema.exactOptional(),
  paymentDetails: SalesInvoicePaymentDetailsSchema.meta({
    description:
      'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
  }).exactOptional(),
  emailDetails: SalesInvoiceEmailDetailsSchema.meta({
    description:
      'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  }).exactOptional(),
  recipientIdentifier: z
    .string()
    .meta({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      examples: ['customer-xyz-0123'],
    })
    .exactOptional(),
  recipient: SalesInvoiceRecipientSchema.meta({
    description:
      'The recipient object should contain all the information relevant to create an invoice for an intended\nrecipient. This data will be stored, updated, and re-used as appropriate, based on the `recipientIdentifier`.',
  }).exactOptional(),
  lines: z
    .array(SalesInvoiceLineItemSchema)
    .nullable()
    .meta({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    })
    .exactOptional(),
  discount: SalesInvoiceDiscountSchema.meta({
    description:
      'The discount to be applied to the entire invoice, possibly on top of the line item discounts.',
  }).exactOptional(),
  isEInvoice: z
    .boolean()
    .meta({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
      examples: [false],
    })
    .exactOptional(),
})

export type UpdateValuesSalesInvoice = z.infer<typeof UpdateValuesSalesInvoiceSchema>

export const AccountCurrencySchema = z
  .literal('EUR')
  .meta({
    description:
      "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
    examples: ['EUR'],
  })

export type AccountCurrency = z.infer<typeof AccountCurrencySchema>

export const TransactionTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
    examples: ['bank-transfer'],
    readOnly: true,
  })

export type TransactionType = z.infer<typeof TransactionTypeSchema>

export const CounterpartySchema = z
  .object({
    identifier: z
      .string()
      .meta({
        description: 'The account identifier (e.g. IBAN) of the counterparty.',
        examples: ['NL02ABNA0123456789'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the counterparty.', examples: ['Beneficiary Name'] })
      .exactOptional(),
  })
  .meta({
    description:
      'The counterparty involved in the transaction, including their name and account identifier.',
  })

export type Counterparty = z.infer<typeof CounterpartySchema>

export const AfterBalanceSchema = z
  .object({
    total: AmountSchema.meta({
      description: 'The total balance of the business account after this transaction.',
    }),
  })
  .meta({
    description: 'The balance of the business account after this transaction was processed.',
  })

export type AfterBalance = z.infer<typeof AfterBalanceSchema>

export const EntityTransactionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
      examples: ['business-account-transaction'],
      readOnly: true,
    })
    .exactOptional(),
  id: BusinessAccountTransactionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this transaction. Mollie assigns this identifier at transaction creation\ntime.',
    readOnly: true,
  }).exactOptional(),
  businessAccountId: BusinessAccountTokenSchema.meta({
    description: 'The identifier of the business account this transaction belongs to.',
    readOnly: true,
  }).exactOptional(),
  creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
  type: TransactionTypeSchema.exactOptional(),
  amount: AmountSchema.meta({
    description: 'The amount of the transaction, e.g. `{"currency":"EUR", "value":"100.00"}`.',
  }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'A short description of the transaction.',
      examples: ['Payment for services'],
    })
    .exactOptional(),
  counterparty: CounterpartySchema.meta({
    description: 'The counterparty involved in this transaction.',
  }).exactOptional(),
  afterBalance: AfterBalanceSchema.meta({
    description: 'The balance of the business account after this transaction was processed.',
  }).exactOptional(),
  processedAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time when the transaction was processed, in ISO 8601 format.',
      examples: ['2025-02-26T08:00:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
})

export type EntityTransaction = z.infer<typeof EntityTransactionSchema>

export const TransactionResponseSchema = z.intersection(
  EntityTransactionSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'resource',
        'id',
        'businessAccountId',
        'mode',
        'creditDebitIndicator',
        'type',
        'amount',
        'createdAt',
      ].every((key) => key in val),
    ),
)

export type TransactionResponse = z.infer<typeof TransactionResponseSchema>

export const TransferRequestSchema = z.intersection(
  EntityTransferSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['debtorIban', 'creditor', 'amount', 'transferScheme'].every((key) => key in val),
    ),
)

export type TransferRequest = z.infer<typeof TransferRequestSchema>

export const AccountNumberFormatSchema = z
  .literal('iban')
  .meta({ description: 'The format of the account number.', examples: ['iban'] })

export type AccountNumberFormat = z.infer<typeof AccountNumberFormatSchema>

export const CreditorBankAccountSchema = z
  .object({
    accountHolderName: z
      .string()
      .meta({
        description: 'The full name of the creditor account holder to verify against bank records.',
        examples: ['Jan Jansen'],
      }),
    format: AccountNumberFormatSchema.meta({
      description: 'The format of the bank account details provided.',
    }),
    accountNumber: z
      .string()
      .meta({
        description: 'The bank account details of the creditor.',
        examples: ['NL02ABNA0123456789'],
      }),
  })
  .meta({
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  })

export type CreditorBankAccount = z.infer<typeof CreditorBankAccountSchema>

export const VerificationOfPayeeRequestSchema = z
  .object({
    creditorBankAccount: CreditorBankAccountSchema.meta({
      description: 'The bank account details of the creditor (recipient) to verify.',
    }),
    testmode: TestmodeCreateSchema.exactOptional(),
  })
  .meta({
    description:
      'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
  })

export type VerificationOfPayeeRequest = z.infer<typeof VerificationOfPayeeRequestSchema>

export const VerificationResultSchema = z
  .enum(['match', 'no-match', 'close-match', 'not-available'])
  .meta({
    description: 'The result of the Verification of Payee check.',
    examples: ['matched'],
    readOnly: true,
  })

export type VerificationResult = z.infer<typeof VerificationResultSchema>

export const AccountNumberFormatResponseSchema = z
  .literal('iban')
  .meta({ description: 'The format of the account number.', examples: ['iban'] })

export type AccountNumberFormatResponse = z.infer<typeof AccountNumberFormatResponseSchema>

export const CreditorBankAccountResponseSchema = z
  .object({
    accountHolderName: z
      .string()
      .meta({
        description: 'The full name of the creditor account holder to verify against bank records.',
        examples: ['Jan Jansen'],
      }),
    format: AccountNumberFormatResponseSchema.meta({
      description: 'The format of the bank account details provided.',
    }),
    accountNumber: z
      .string()
      .meta({
        description: 'The bank account details of the creditor.',
        examples: ['NL02ABNA0123456789'],
      }),
  })
  .meta({
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  })

export type CreditorBankAccountResponse = z.infer<typeof CreditorBankAccountResponseSchema>

export const VerificationOfPayeeResponseSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
        examples: ['business-account-payee-verification'],
        readOnly: true,
      }),
    mode: ModeSchema,
    creditorBankAccount: CreditorBankAccountResponseSchema.meta({
      description: 'The bank account details of the creditor that were verified.',
    }),
    verificationResult: z.object({
      outcome: VerificationResultSchema,
      accountHolderName: z
        .string()
        .meta({
          description: 'The corrected name if the verification result is `close_match`.',
          examples: ['Jan Jansen'],
          readOnly: true,
        })
        .exactOptional(),
    }),
    createdAt: CreatedAtSchema,
  })
  .meta({
    description:
      "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
  })

export type VerificationOfPayeeResponse = z.infer<typeof VerificationOfPayeeResponseSchema>

export const CreateDraftTransferRequestSchema = z.intersection(
  EntityDraftTransferSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['debtorIban', 'creditor', 'amount', 'description'].every((key) => key in val),
    ),
)

export type CreateDraftTransferRequest = z.infer<typeof CreateDraftTransferRequestSchema>

export const PayoutRequestSchema = z.intersection(
  EntityPayoutSchema,
  z.looseObject({}).refine((val) => ['balanceId'].every((key) => key in val)),
)

export type PayoutRequest = z.infer<typeof PayoutRequestSchema>

export const ListEntityBalanceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      examples: ['balance'],
      readOnly: true,
    }),
  id: BalanceTokenSchema.meta({
    description: 'The identifier uniquely referring to this balance.',
    readOnly: true,
  }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.meta({
    description: "The balance's ISO 4217 currency code.",
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      examples: ['Balance description'],
      readOnly: true,
    }),
  status: BalanceStatusSchema.meta({ readOnly: true }),
  transferFrequency: BalanceTransferFrequencySchema.meta({ readOnly: true }).exactOptional(),
  transferThreshold: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  transferReference: z
    .string()
    .nullable()
    .meta({
      description:
        'The transfer reference set to be included in all the transfers for this balance.',
      examples: ['RF12-3456-7890-1234'],
      readOnly: true,
    })
    .exactOptional(),
  transferDestination: z
    .object({
      type: BalanceTransferDestinationTypeSchema.exactOptional(),
      bankAccount: z
        .string()
        .meta({
          description:
            'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
          examples: [123456],
        })
        .exactOptional(),
      beneficiaryName: z
        .string()
        .meta({
          description:
            'The full name of the beneficiary the balance amount is to be transferred to.',
          examples: ['John Doe'],
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      readOnly: true,
    })
    .exactOptional(),
  availableAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        }),
    )
    .meta({ readOnly: true }),
  pendingAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        }),
    )
    .meta({ readOnly: true }),
  _links: z
    .object({ self: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityBalance = z.infer<typeof ListEntityBalanceSchema>

export const ListEntityPaymentSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      examples: ['payment'],
      readOnly: true,
    })
    .exactOptional(),
  id: PaymentTokenSchema.meta({
    description:
      'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      examples: ['Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  }).exactOptional(),
  amountRefunded: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountRemaining: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountCaptured: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  amountChargedBack: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
        }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  redirectUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      examples: ['https://example.org/redirect'],
    })
    .exactOptional(),
  cancelUrl: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      examples: ['https://example.org/cancel'],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      examples: ['https://example.org/webhooks'],
    })
    .exactOptional(),
  lines: z
    .array(
      z.intersection(
        PaymentLineItemResponseSchema,
        z.object({
          recurring: RecurringLineItemSchema.meta({
            description:
              'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          }).exactOptional(),
        }),
      ),
    )
    .nullable()
    .meta({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    })
    .exactOptional(),
  billingAddress: z
    .intersection(
      PaymentAddressSchema,
      z.object({
        organizationName: z
          .any()
          .meta({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    })
    .exactOptional(),
  shippingAddress: PaymentAddressSchema.meta({
    description:
      "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  }).exactOptional(),
  locale: LocaleResponseSchema.nullable()
    .meta({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    })
    .exactOptional(),
  countryCode: z
    .string()
    .length(2)
    .nullable()
    .meta({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      examples: ['BE'],
      readOnly: true,
    })
    .exactOptional(),
  method: z.any().exactOptional(),
  issuer: z
    .string()
    .nullable()
    .meta({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      examples: ['ideal_INGBNL2A'],
      writeOnly: true,
    })
    .exactOptional(),
  restrictPaymentMethodsToCountry: z
    .string()
    .nullable()
    .meta({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      examples: ['NL'],
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  captureMode: CaptureModeResponseSchema.exactOptional(),
  captureDelay: z
    .string()
    .regex(/^\d+ (hours?|days?)$/)
    .nullable()
    .meta({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      examples: ['8 hours'],
    })
    .exactOptional(),
  captureBefore: z
    .string()
    .nullable()
    .meta({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  applicationFee: z
    .object({
      amount: AmountSchema.meta({
        description:
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      }),
      description: z
        .string()
        .max(255)
        .meta({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          examples: ['Platform fee'],
        }),
    })
    .nullable()
    .meta({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    })
    .exactOptional(),
  routing: z
    .array(EntityPaymentRouteResponseSchema)
    .nullable()
    .meta({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    })
    .exactOptional(),
  sequenceType: SequenceTypeResponseSchema.meta({
    description:
      "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  }).exactOptional(),
  subscriptionId: SubscriptionTokenSchema.nullable()
    .meta({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    })
    .exactOptional(),
  mandateId: MandateTokenSchema.nullable()
    .meta({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.nullable()
    .meta({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    })
    .exactOptional(),
  orderId: OrderTokenSchema.nullable()
    .meta({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    })
    .exactOptional(),
  status: PaymentStatusSchema.meta({ readOnly: true }).exactOptional(),
  statusReason: StatusReasonSchema.exactOptional(),
  isCancelable: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  details: PaymentDetailsSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  authorizedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  expiredAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  failedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      examples: ['2025-01-01'],
      writeOnly: true,
    })
    .exactOptional(),
  storeCredentials: z
    .boolean()
    .meta({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      examples: [true],
      writeOnly: true,
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      checkout: UrlSchema.meta({
        description:
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
      }).exactOptional(),
      mobileAppCheckout: UrlSchema.meta({
        description:
          'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
      }).exactOptional(),
      changePaymentState: UrlNullableSchema.meta({
        description:
          'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
      }).exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: UrlSchema.meta({
        description:
          'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description:
          'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
      }).exactOptional(),
      captures: UrlSchema.meta({
        description:
          'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
      }).exactOptional(),
      settlement: UrlSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
      }).exactOptional(),
      customer: UrlSchema.meta({
        description: 'The API resource URL of the [customer](get-customer).',
      }).exactOptional(),
      mandate: UrlSchema.meta({
        description: 'The API resource URL of the [mandate](get-mandate).',
      }).exactOptional(),
      subscription: UrlSchema.meta({
        description: 'The API resource URL of the [subscription](get-subscription).',
      }).exactOptional(),
      order: UrlSchema.meta({
        description:
          'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
      }).exactOptional(),
      terminal: UrlSchema.meta({
        description:
          'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
      }).exactOptional(),
      status: UrlSchema.meta({
        description:
          'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
      }).exactOptional(),
      payOnline: UrlSchema.meta({
        description:
          'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityPayment = z.infer<typeof ListEntityPaymentSchema>

export const ListPaymentResponseSchema = z.intersection(
  ListEntityPaymentSchema,
  z.object({
    method: MethodResponseSchema.meta({
      description:
        'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
    }).exactOptional(),
  }),
)

export type ListPaymentResponse = z.infer<typeof ListPaymentResponseSchema>

export const ListSettlementPaymentResponseSchema = z.intersection(
  ListPaymentResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementPaymentStatusSchema.exactOptional(),
    settlementAmount: z
      .intersection(
        AmountSchema,
        z
          .any()
          .meta({
            description:
              'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
          }),
      )
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type ListSettlementPaymentResponse = z.infer<typeof ListSettlementPaymentResponseSchema>

export const ListEntityCaptureSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      examples: ['capture'],
      readOnly: true,
    })
    .exactOptional(),
  id: CaptureTokenSchema.meta({
    description:
      'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'The description of the capture.', examples: ['Capture for cart #12345'] })
    .exactOptional(),
  amount: AmountNullableSchema.meta({
    description:
      'The amount captured. If no amount is provided, the full authorized amount is captured.',
  }).exactOptional(),
  status: CaptureStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  shipmentId: ShipmentTokenSchema.nullable()
    .meta({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    })
    .exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
      }).exactOptional(),
      shipment: UrlNullableSchema.meta({
        description:
          "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityCapture = z.infer<typeof ListEntityCaptureSchema>

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export type ListCaptureResponse = z.infer<typeof ListCaptureResponseSchema>

export const ListSettlementCaptureResponseSchema = z.intersection(
  ListCaptureResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementCaptureStatusSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount settled to your account for this capture, converted to the currency your account is settled in.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type ListSettlementCaptureResponse = z.infer<typeof ListSettlementCaptureResponseSchema>

export const ListEntityRefundSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      examples: ['refund'],
      readOnly: true,
    })
    .exactOptional(),
  id: RefundTokenSchema.meta({
    description:
      'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      examples: ['Refunding a Chess Board'],
    })
    .exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  }).exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  status: RefundStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  externalReference: z
    .object({
      type: RefundExternalReferenceTypeResponseSchema.exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Unique reference from the payment provider',
          examples: [123456789012345],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  reverseRouting: z
    .boolean()
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      examples: [false],
      writeOnly: true,
    })
    .exactOptional(),
  routingReversals: z
    .array(
      z.object({
        amount: AmountSchema.meta({
          description: 'The amount that will be pulled back.',
        }).exactOptional(),
        source: z
          .object({
            type: RefundRoutingReversalsSourceTypeResponseSchema.meta({
              writeOnly: true,
            }).exactOptional(),
            organizationId: OrganizationTokenSchema.meta({
              description:
                'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
            }).exactOptional(),
          })
          .meta({ description: 'Where the funds will be pulled back from.' })
          .exactOptional(),
      }),
    )
    .nullable()
    .meta({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityRefund = z.infer<typeof ListEntityRefundSchema>

export const ListRefundResponseSchema = ListEntityRefundSchema

export type ListRefundResponse = z.infer<typeof ListRefundResponseSchema>

export const ListSettlementRefundResponseSchema = z.intersection(
  ListRefundResponseSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    status: SettlementRefundStatusSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type ListSettlementRefundResponse = z.infer<typeof ListSettlementRefundResponseSchema>

export const ListEntityChargebackSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      examples: ['chargeback'],
      readOnly: true,
    }),
  id: ChargebackTokenSchema.meta({
    description: 'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
    readOnly: true,
  }),
  amount: AmountSchema.meta({ description: 'The amount charged back by the customer.' }),
  reason: z
    .object({
      code: z
        .string()
        .meta({ description: 'Technical code provided by the bank.', examples: ['AC01'] }),
      description: z
        .string()
        .meta({
          description: 'A more detailed human-friendly description.',
          examples: ['Account identifier incorrect (i.e. invalid IBAN)'],
        }),
    })
    .nullable()
    .meta({
      description:
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      readOnly: true,
    })
    .exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }),
  settlementId: SettlementTokenSchema.nullable()
    .meta({
      description:
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  reversedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-21T09:13:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      payment: UrlSchema.meta({
        description:
          'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
      }),
      settlement: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityChargeback = z.infer<typeof ListEntityChargebackSchema>

export const ListSettlementChargebackResponseSchema = z.intersection(
  ListEntityChargebackSchema,
  z.object({
    mode: SettlementModeSchema.exactOptional(),
    settlementAmount: AmountNullableSchema.meta({
      description:
        'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
      readOnly: true,
    }).exactOptional(),
  }),
)

export type ListSettlementChargebackResponse = z.infer<
  typeof ListSettlementChargebackResponseSchema
>

export const ListEntityInvoiceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      examples: ['invoice'],
      readOnly: true,
    }),
  id: InvoiceTokenSchema.meta({ readOnly: true }),
  reference: z
    .string()
    .meta({
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      examples: ['2024.10000'],
      readOnly: true,
    }),
  vatNumber: z
    .string()
    .nullable()
    .meta({
      description: 'The VAT number to which the invoice was issued to, if applicable.',
      examples: ['NL123456789B01'],
      readOnly: true,
    }),
  status: InvoiceStatusSchema.meta({ readOnly: true }),
  netAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'Total amount of the invoice, excluding VAT.' }),
    )
    .meta({ readOnly: true }),
  vatAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        }),
    )
    .meta({ readOnly: true }),
  grossAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'Total amount of the invoice, including VAT.' }),
    )
    .meta({ readOnly: true }),
  lines: z
    .array(
      z.object({
        period: z
          .string()
          .meta({
            description:
              'The administrative period in `YYYY-MM` on which the line should be booked.',
            examples: ['2024-01'],
          }),
        description: z
          .string()
          .meta({ description: 'Description of the product.', examples: ['Product #1'] }),
        count: z
          .int()
          .meta({
            description: 'Number of products invoiced. For example, the number of payments.',
            examples: [3],
          }),
        vatPercentage: z
          .int()
          .meta({
            description: 'VAT percentage rate that applies to this product.',
            examples: [21],
          }),
        amount: AmountSchema.meta({ description: 'Line item amount excluding VAT.' }),
      }),
    )
    .meta({ description: 'The collection of products which make up the invoice.', readOnly: true }),
  issuedAt: z
    .string()
    .meta({
      description: 'The invoice date in `YYYY-MM-DD` format.',
      examples: ['2024-01-15'],
      readOnly: true,
    }),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      examples: ['2024-01-20'],
      readOnly: true,
    })
    .exactOptional(),
  dueAt: z
    .string()
    .nullable()
    .meta({
      description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
      examples: ['2024-01-30'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.meta({ description: 'URL to the current invoice resource.' }).exactOptional(),
      pdf: UrlSchema.meta({
        description: 'URL to a downloadable PDF of the invoice.',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityInvoice = z.infer<typeof ListEntityInvoiceSchema>

export const ListEntityPermissionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      examples: ['permission'],
      readOnly: true,
    }),
  id: PermissionTokenSchema.meta({
    description: 'The identifier uniquely referring to this permission. Example: `payments.read`.',
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description: 'A short description of what kind of access the permission enables.',
      examples: ['View your payments'],
      readOnly: true,
    }),
  granted: z
    .boolean()
    .meta({
      description: 'Whether this permission is granted to the app by the organization.',
      examples: [true],
      readOnly: true,
    }),
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityPermission = z.infer<typeof ListEntityPermissionSchema>

export const ListEntityProfileSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      examples: ['profile'],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      examples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema.meta({ examples: ['live'] }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      examples: ['My website name'],
    })
    .exactOptional(),
  website: z
    .string()
    .max(255)
    .meta({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      examples: ['https://example.com'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      examples: ['test@mollie.com'],
    })
    .exactOptional(),
  phone: z
    .string()
    .meta({
      description: "The phone number associated with the profile's trade name or brand.",
      examples: ['+31208202070'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(500)
    .meta({
      description: "The products or services offered by the profile's website or application.",
      examples: ['My website description'],
    })
    .exactOptional(),
  countriesOfActivity: z
    .array(z.string())
    .meta({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      examples: [['NL', 'GB']],
    })
    .exactOptional(),
  businessCategory: z
    .string()
    .nullable()
    .meta({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      examples: ['OTHER_MERCHANDISE'],
    })
    .exactOptional(),
  status: ProfileStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  review: z
    .object({ status: ProfileReviewStatusResponseSchema.exactOptional() })
    .meta({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      examples: [{ status: 'pending' }],
      readOnly: true,
    })
    .exactOptional(),
  createdAt: CreatedAtSchema.meta({ examples: ['2022-01-19T12:30:22+00:00'] }).exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      dashboard: UrlSchema.meta({
        description: 'Link to the profile in the Mollie dashboard.',
      }).exactOptional(),
      chargebacks: UrlSchema.meta({
        description: 'The API resource URL of the chargebacks that belong to this profile.',
      }).exactOptional(),
      methods: UrlSchema.meta({
        description: 'The API resource URL of the methods that are enabled for this profile.',
      }).exactOptional(),
      payments: UrlSchema.meta({
        description: 'The API resource URL of the payments that belong to this profile.',
      }).exactOptional(),
      refunds: UrlSchema.meta({
        description: 'The API resource URL of the refunds that belong to this profile.',
      }).exactOptional(),
      checkoutPreviewUrl: UrlSchema.meta({
        description:
          'The hosted checkout preview URL. You need to be logged in to access this page.',
      }).exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type ListEntityProfile = z.infer<typeof ListEntityProfileSchema>

export const ListProfileResponseSchema = z.intersection(
  ListEntityProfileSchema,
  z
    .looseObject({ businessCategory: BusinessCategorySchema.nullable() })
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type ListProfileResponse = z.infer<typeof ListProfileResponseSchema>

export const ListEntityClientSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      examples: ['client'],
      readOnly: true,
    }),
  id: OrganizationTokenSchema.meta({
    description: 'The identifier uniquely referring to this client. Example: `org_12345678`.',
    readOnly: true,
  }),
  commission: z
    .object({
      count: z
        .int()
        .meta({ description: 'The commission count.', examples: [10] })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'The commission object.' })
    .exactOptional(),
  organizationCreatedAt: z
    .string()
    .meta({
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      organization: UrlSchema.meta({
        description: "The API resource URL of the client's organization.",
      }).exactOptional(),
      onboarding: UrlSchema.meta({
        description: "The API resource URL of the client's onboarding status.",
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityClient = z.infer<typeof ListEntityClientSchema>

export const ListEntityWebhookSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
  url: z
    .string()
    .meta({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier uniquely referring to the profile that created the subscription.',
      examples: ['pfl_YyoaNFjtHc'],
      readOnly: true,
    }),
  createdAt: z
    .string()
    .meta({
      description: "The subscription's date time of creation.",
      examples: ['2023-03-15T10:00:00+00:00'],
      readOnly: true,
    }),
  name: z
    .string()
    .meta({ description: "The subscription's name.", examples: ['Profile Updates Webhook'] }),
  eventTypes: z
    .array(WebhookEventTypesResponseSchema)
    .meta({
      description: 'The events types that are subscribed.',
      examples: [['profile.create', 'profile.blocked']],
    }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityWebhook = z.infer<typeof ListEntityWebhookSchema>

export const ListEntityUnmatchedCreditTransferSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      examples: ['unmatched-credit-transfer'],
      readOnly: true,
    }),
  id: UnmatchedCreditTransferTokenSchema.meta({
    description: 'The identifier uniquely referring to this unmatched credit transfer.',
    readOnly: true,
  }),
  profileId: ProfileTokenSchema.meta({ readOnly: true }),
  amount: AmountSchema,
  source: z
    .object({
      format: z
        .string()
        .meta({
          description: 'The format of the source account. Currently always `iban`.',
          examples: ['iban'],
        }),
      accountHolderName: z
        .string()
        .meta({
          description: 'The name of the account holder who sent the unmatched credit transfer.',
          examples: ['Jan Jansen'],
        }),
      iban: z
        .string()
        .meta({
          description: "The IBAN of the sender's bank account.",
          examples: ['NL91ABNA0417164300'],
        }),
      bic: z
        .string()
        .meta({ description: "The BIC of the sender's bank.", examples: ['ABNANL2A'] }),
    })
    .meta({ description: 'Details about the sender of the credit transfer.', readOnly: true }),
  remittanceInformation: z
    .object({
      unstructured: z
        .string()
        .meta({
          description:
            'Unstructured remittance information, such as a free-text payment description.',
          examples: [''],
        })
        .exactOptional(),
      references: z
        .object({
          creditorReference: z
            .string()
            .nullable()
            .meta({ description: 'The creditor reference.', examples: ['RF33678094651239'] })
            .exactOptional(),
          endToEndId: z
            .string()
            .meta({ description: 'The end-to-end identifier.', examples: ['NOTPROVIDED'] })
            .exactOptional(),
        })
        .meta({ description: 'Structured references provided with the unmatched credit transfer.' })
        .exactOptional(),
    })
    .meta({
      description: 'Remittance information provided with the unmatched credit transfer.',
      readOnly: true,
    }),
  status: UnmatchedCreditTransferStatusSchema.meta({
    description: 'The status of the unmatched credit transfer.',
  }),
  createdAt: CreatedAtSchema,
  expiresAt: z
    .string()
    .meta({
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-22T09:13:37+00:00'],
      readOnly: true,
    }),
  paymentIds: z
    .array(PaymentTokenSchema)
    .meta({
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
              ],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['application/hal+json'] })
            .exactOptional(),
        })
        .meta({ description: 'The URL to this unmatched credit transfer.' })
        .exactOptional(),
    })
    .meta({ description: 'Links to related resources.', readOnly: true }),
})

export type ListEntityUnmatchedCreditTransfer = z.infer<
  typeof ListEntityUnmatchedCreditTransferSchema
>

export const ListEntityMethodSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      examples: ['method'],
      readOnly: true,
    }),
  id: MethodIdSchema.meta({
    description:
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    examples: ['ideal'],
    readOnly: true,
  }),
  description: z
    .string()
    .meta({
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      examples: ['iDeal'],
      readOnly: true,
    }),
  minimumAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({ description: 'The minimum payment amount required to use this payment method.' }),
    )
    .meta({ readOnly: true }),
  maximumAmount: AmountNullableSchema.meta({
    description:
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    readOnly: true,
  }),
  image: z
    .object({
      size1x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
          examples: ['https://...'],
        }),
      size2x: z
        .string()
        .meta({
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
          examples: ['https://...'],
        }),
      svg: z
        .string()
        .meta({
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          examples: ['https://...'],
        }),
    })
    .meta({ description: 'URLs of images representing the payment method.', readOnly: true }),
  status: MethodStatusSchema,
  issuers: z
    .array(
      z
        .object({
          resource: z.string().meta({ examples: ['issuer'] }),
          id: z.string().meta({ examples: ['ideal_ABNANL2A'] }),
          name: z
            .string()
            .meta({ description: 'The full name of the issuer.', examples: ['ING Bank'] }),
          image: z
            .object({
              size1x: z
                .string()
                .meta({
                  description: 'The URL pointing to an icon of 32 by 24 pixels.',
                  examples: ['https://...'],
                })
                .exactOptional(),
              size2x: z
                .string()
                .meta({
                  description: 'The URL pointing to an icon of 64 by 48 pixels.',
                  examples: ['https://...'],
                })
                .exactOptional(),
              svg: z
                .string()
                .meta({
                  description:
                    'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                  examples: ['https://...'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
            }),
        })
        .meta({ readOnly: true }),
    )
    .meta({
      description:
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityMethod = z.infer<typeof ListEntityMethodSchema>

export const ListEntityMethodAllSchema = z.intersection(
  ListEntityMethodSchema,
  z.object({
    pricing: z
      .array(
        z.object({
          description: z
            .string()
            .meta({
              description:
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              examples: ['The Netherlands'],
            }),
          fixed: AmountSchema.meta({ description: 'The fixed price charged per payment.' }),
          variable: z
            .string()
            .meta({
              description: 'The variable price charged per payment, as a percentage string.',
              examples: [0],
            }),
          feeRegion: z
            .string()
            .nullable()
            .meta({
              description:
                'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              examples: ['other'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type ListEntityMethodAll = z.infer<typeof ListEntityMethodAllSchema>

export const ListEntityTerminalSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      examples: ['terminal'],
      readOnly: true,
    }),
  id: TerminalTokenSchema.meta({
    description:
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  description: z
    .string()
    .max(255)
    .meta({
      description:
        'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
      examples: ['Main Terminal'],
    }),
  status: TerminalStatusSchema.meta({ readOnly: true }),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: z
    .string()
    .nullable()
    .meta({
      description:
        'The serial number of the terminal. The serial number is provided at terminal creation time.',
      examples: ['1234567890'],
    }),
  currency: z
    .string()
    .meta({
      description:
        'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
      examples: ['EUR'],
    }),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  }),
  createdAt: CreatedAtSchema,
  updatedAt: z
    .string()
    .meta({
      description:
        "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2025-03-20T09:13:37+00:00'],
    }),
  _links: z
    .object({ self: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityTerminal = z.infer<typeof ListEntityTerminalSchema>

export const ListEntityDisputeSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      examples: ['dispute'],
      readOnly: true,
    }),
  id: DisputeTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp of the latest accepted update to the dispute.',
      examples: ['2026-01-15T10:30:00Z'],
      readOnly: true,
    }),
  responseDueBefore: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
  reason: z
    .object({
      code: z
        .string()
        .meta({
          description: 'The reason code received from the payment method provider.',
          examples: ['4855'],
          readOnly: true,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'A human-readable description of the dispute reason.',
          examples: ['Goods or services not provided or not as described'],
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'Details about the dispute reason.', readOnly: true }),
  status: DisputeStatusSchema.meta({ readOnly: true }),
  amount: AmountSchema,
  paymentId: PaymentTokenSchema.meta({ readOnly: true }),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      payment: UrlSchema.exactOptional(),
      defenses: UrlSchema.exactOptional(),
    })
    .meta({
      description:
        'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
      readOnly: true,
    }),
})

export type ListEntityDispute = z.infer<typeof ListEntityDisputeSchema>

export const ListEntityDisputeDefenseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      examples: ['dispute-defense'],
      readOnly: true,
    }),
  id: DisputeDefenseTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema.meta({ readOnly: true }),
  status: DefenseStatusSchema.meta({ readOnly: true }),
  description: z
    .string()
    .max(2000)
    .nullable()
    .meta({
      description: 'Additional information provided with the defense.',
      examples: ['Customer received the product and used it for several weeks'],
    })
    .exactOptional(),
  evidence: z
    .array(
      z.object({
        fileId: z.intersection(
          FileTokenSchema,
          z.any().meta({ description: 'The ID of the uploaded file.' }),
        ),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'Description of the evidence.',
            examples: ['Shipping confirmation'],
          })
          .exactOptional(),
        type: EvidenceTypeResponseSchema,
      }),
    )
    .max(50)
    .meta({
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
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
  _links: z
    .object({ self: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
      readOnly: true,
    }),
})

export type ListEntityDisputeDefense = z.infer<typeof ListEntityDisputeDefenseSchema>

export const ListEntityFileSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      examples: ['file'],
      readOnly: true,
    }),
  id: FileTokenSchema.meta({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: z
    .string()
    .meta({
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
  filename: z
    .string()
    .meta({
      description: 'The original filename.',
      examples: ['shipping-receipt.pdf'],
      readOnly: true,
    }),
  sizeInBytes: z
    .int()
    .meta({ description: 'File size in bytes.', examples: [8429], readOnly: true }),
  purpose: FilePurposeResponseSchema.meta({ readOnly: true }),
  profileId: z
    .string()
    .meta({
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      examples: ['pfl_5B8cwPMGnU'],
      readOnly: true,
    })
    .exactOptional(),
  status: FileStatusSchema.meta({ readOnly: true }),
  statusReason: z
    .string()
    .nullable()
    .meta({
      description:
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      examples: ['The file has been accepted as valid evidence.'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({ self: UrlSchema.exactOptional() })
    .meta({
      description:
        'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
      readOnly: true,
    }),
})

export type ListEntityFile = z.infer<typeof ListEntityFileSchema>

export const ListEntityRouteSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    })
    .exactOptional(),
  id: ConnectRouteTokenSchema.meta({
    description:
      'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
    readOnly: true,
  }).exactOptional(),
  paymentId: PaymentTokenSchema.meta({
    description:
      'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }).exactOptional(),
  amount: AmountSchema.meta({
    description:
      'The amount of the route.\nThat amount that will be routed to the specified destination.',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({
      description: 'The description of the route. This description is shown in the reports.',
      examples: ['Payment for Order #12345'],
    })
    .exactOptional(),
  destination: z
    .object({
      type: RouteDestinationTypeResponseSchema,
      organizationId: OrganizationTokenSchema.meta({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    })
    .meta({ description: 'The destination of the route.' })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  _links: z
    .object({ self: UrlSchema, payment: UrlSchema })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityRoute = z.infer<typeof ListEntityRouteSchema>

export const ListRouteGetResponseSchema = z.intersection(
  ListEntityRouteSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'resource',
        'id',
        'paymentId',
        'amount',
        'description',
        'destination',
        'createdAt',
        '_links',
      ].every((key) => key in val),
    ),
)

export type ListRouteGetResponse = z.infer<typeof ListRouteGetResponseSchema>

export const ListEntityCustomerSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      examples: ['customer'],
      readOnly: true,
    })
    .exactOptional(),
  id: CustomerTokenSchema.meta({
    description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The full name of the customer.', examples: ['John Doe'] })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['example@email.com'],
    })
    .exactOptional(),
  locale: LocaleResponseSchema.nullable()
    .meta({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
      }).exactOptional(),
      mandates: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
      }).exactOptional(),
      subscriptions: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityCustomer = z.infer<typeof ListEntityCustomerSchema>

export const ListCustomerResponseSchema = z.intersection(
  ListEntityCustomerSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type ListCustomerResponse = z.infer<typeof ListCustomerResponseSchema>

export const ListEntityMandateSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      examples: ['mandate'],
      readOnly: true,
    })
    .exactOptional(),
  id: MandateTokenSchema.meta({
    description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  method: MandateMethodResponseSchema.exactOptional(),
  consumerName: z
    .string()
    .meta({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true })
    .exactOptional(),
  consumerAccount: z
    .string()
    .nullable()
    .meta({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      examples: ['NL55INGB0000000000'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerBic: z
    .string()
    .nullable()
    .meta({
      description: "The BIC of the customer's bank.",
      examples: ['BANKBIC'],
      writeOnly: true,
    })
    .exactOptional(),
  consumerEmail: z
    .string()
    .nullable()
    .meta({
      description: "The customer's email address. Required for PayPal mandates.",
      examples: ['example@email.com'],
      writeOnly: true,
    })
    .exactOptional(),
  details: z
    .object({
      consumerName: z
        .string()
        .nullable()
        .meta({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      consumerAccount: z
        .string()
        .nullable()
        .meta({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          examples: ['NL55INGB0000000000'],
        })
        .exactOptional(),
      consumerBic: z
        .string()
        .nullable()
        .meta({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          examples: ['BANKBIC'],
        })
        .exactOptional(),
      cardHolder: z
        .string()
        .nullable()
        .meta({
          description: "The card holder's name. Available for card mandates.",
          examples: ['John Doe'],
        })
        .exactOptional(),
      cardNumber: z
        .string()
        .nullable()
        .meta({
          description: 'The last four digits of the card number. Available for card mandates.',
          examples: [3240],
        })
        .exactOptional(),
      cardExpiryDate: z
        .string()
        .nullable()
        .meta({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          examples: ['2025-01-01'],
        })
        .exactOptional(),
      cardLabel: MandateDetailsCardLabelResponseSchema.exactOptional(),
      cardFingerprint: z
        .string()
        .nullable()
        .meta({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          examples: ['d3290e932k02f'],
        })
        .exactOptional(),
    })
    .meta({ readOnly: true })
    .exactOptional(),
  signatureDate: z
    .string()
    .nullable()
    .meta({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    })
    .exactOptional(),
  mandateReference: z
    .string()
    .nullable()
    .meta({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      examples: ['ID-1023892'],
    })
    .exactOptional(),
  paypalBillingAgreementId: z
    .string()
    .nullable()
    .meta({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      examples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    })
    .exactOptional(),
  payPalVaultId: z
    .string()
    .nullable()
    .meta({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      examples: ['8kk8451t'],
      writeOnly: true,
    })
    .exactOptional(),
  scopes: z
    .array(MandateScopesResponseSchema)
    .nullable()
    .meta({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    })
    .exactOptional(),
  status: MandateStatusResponseSchema.meta({ readOnly: true }).exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description:
      'The identifier referring to the [customer](get-customer) this mandate was linked to.',
    readOnly: true,
  }).exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityMandate = z.infer<typeof ListEntityMandateSchema>

export const ListMandateResponseSchema = z.intersection(
  ListEntityMandateSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type ListMandateResponse = z.infer<typeof ListMandateResponseSchema>

export const ListEntitySubscriptionSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      examples: ['subscription'],
      readOnly: true,
    }),
  id: SubscriptionTokenSchema.meta({
    description:
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema.meta({ readOnly: true }),
  amount: AmountSchema.meta({
    description:
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  }),
  times: z
    .int()
    .nullable()
    .meta({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      examples: [6],
    })
    .exactOptional(),
  timesRemaining: z
    .int()
    .nullable()
    .meta({
      description: 'Number of payments left for the subscription.',
      examples: [5],
      readOnly: true,
    })
    .exactOptional(),
  interval: z
    .string()
    .regex(/^\d+ (days?|weeks?|months?)$/)
    .meta({
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['2 days'],
    }),
  startDate: z
    .string()
    .meta({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    }),
  nextPaymentDate: z
    .string()
    .nullable()
    .meta({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      examples: ['2025-01-01'],
      readOnly: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      examples: ['Subscription of streaming channel'],
    })
    .exactOptional(),
  method: SubscriptionMethodResponseSchema.exactOptional(),
  applicationFee: z
    .object({ amount: AmountSchema, description: z.string().meta({ examples: ['Platform fee'] }) })
    .meta({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    })
    .exactOptional(),
  metadata: MetadataSchema.meta({
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  }).exactOptional(),
  webhookUrl: z
    .string()
    .nullable()
    .meta({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  customerId: CustomerTokenSchema.meta({
    description: 'The customer this subscription belongs to.',
    readOnly: true,
  }),
  mandateId: MandateTokenSchema.nullable()
    .meta({ description: 'The mandate used for this subscription, if any.' })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      examples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: ProfileTokenSchema.meta({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  })
    .meta({ writeOnly: true })
    .exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({
      self: UrlSchema,
      customer: UrlSchema.meta({
        description:
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
      }),
      mandate: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
      }).exactOptional(),
      profile: UrlSchema.meta({
        description:
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
      }),
      payments: UrlNullableSchema.meta({
        description:
          'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
      }).exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
})

export type ListEntitySubscription = z.infer<typeof ListEntitySubscriptionSchema>

export const ListSubscriptionResponseSchema = z.intersection(
  ListEntitySubscriptionSchema,
  z
    .looseObject({})
    .refine((val) =>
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
      ].every((key) => key in val),
    ),
)

export type ListSubscriptionResponse = z.infer<typeof ListSubscriptionResponseSchema>

export const ListEntitySalesInvoiceSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      examples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
  id: SalesInvoiceTokenSchema.meta({
    description:
      'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
    readOnly: true,
  }).exactOptional(),
  mode: ModeSchema.exactOptional(),
  testmode: TestmodeCreateSchema.exactOptional(),
  invoiceNumber: z
    .string()
    .nullable()
    .meta({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      examples: ['INV-0000001'],
      readOnly: true,
    })
    .exactOptional(),
  profileId: z
    .string()
    .nullable()
    .meta({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      examples: ['pfl_QkEhN94Ba'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['draft'] })
    .exactOptional(),
  eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema.exactOptional(),
  vatScheme: SalesInvoiceVatSchemeResponseSchema.exactOptional(),
  vatMode: SalesInvoiceVatModeResponseSchema.exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      examples: ['This is a memo!'],
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    })
    .exactOptional(),
  paymentTerm: SalesInvoicePaymentTermResponseSchema.exactOptional(),
  paymentDetails: z
    .any()
    .meta({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    })
    .exactOptional(),
  emailDetails: SalesInvoiceEmailDetailsSchema.meta({
    description:
      'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  }).exactOptional(),
  customerId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['cst_8wmqcHMN4U'],
    })
    .exactOptional(),
  mandateId: z
    .string()
    .meta({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      examples: ['mdt_pWUnw6pkBN'],
    })
    .exactOptional(),
  recipientIdentifier: z
    .string()
    .meta({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      examples: ['customer-xyz-0123'],
    })
    .exactOptional(),
  recipient: SalesInvoiceRecipientResponseSchema.exactOptional(),
  lines: z
    .array(SalesInvoiceLineItemResponseSchema)
    .nullable()
    .meta({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    })
    .exactOptional(),
  discount: SalesInvoiceDiscountResponseSchema.meta({
    description:
      'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  }).exactOptional(),
  isEInvoice: z
    .boolean()
    .meta({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      examples: [false],
    })
    .exactOptional(),
  amountDue: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The amount that is left to be paid.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  subtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT before discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  totalAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total amount with VAT.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  totalVatAmount: z
    .intersection(AmountSchema, z.any().meta({ description: 'The total VAT amount.' }))
    .meta({ readOnly: true })
    .exactOptional(),
  discountedSubtotalAmount: z
    .intersection(
      AmountSchema,
      z.any().meta({ description: 'The total amount without VAT after discounts.' }),
    )
    .meta({ readOnly: true })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
  issuedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  paidAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  dueAt: z
    .string()
    .nullable()
    .meta({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      examples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .object({
      self: UrlSchema.exactOptional(),
      invoicePayment: UrlSchema.meta({
        description:
          'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
      }).exactOptional(),
      pdfLink: UrlSchema.nullable()
        .meta({ description: 'The URL the invoice is available at, if generated.' })
        .exactOptional(),
      next: UrlSchema.nullable().exactOptional(),
      previous: UrlSchema.nullable().exactOptional(),
    })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    })
    .exactOptional(),
})

export type ListEntitySalesInvoice = z.infer<typeof ListEntitySalesInvoiceSchema>

export const ListSalesInvoiceResponseSchema = z.intersection(
  ListEntitySalesInvoiceSchema,
  z.object({
    status: SalesInvoiceStatusResponseSchema.exactOptional(),
    paymentDetails: z
      .array(SalesInvoicePaymentDetailsResponseSchema)
      .meta({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      })
      .exactOptional(),
  }),
)

export type ListSalesInvoiceResponse = z.infer<typeof ListSalesInvoiceResponseSchema>

export const ListBusinessAccountResponseSchema = z.intersection(
  EntityBusinessAccountSchema,
  z.object({
    _links: z
      .object({
        self: UrlSchema.meta({ description: 'The URL to this business account.' }),
        documentation: UrlSchema.meta({
          description: 'The URL to the business account endpoint documentation.',
        }),
      })
      .meta({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type ListBusinessAccountResponse = z.infer<typeof ListBusinessAccountResponseSchema>

export const ListEntityPayoutSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
  balanceId: z
    .string()
    .meta({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
  amount: AmountNullableSchema.meta({
    description:
      'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'The description that will appear on the bank statement for this payout.',
      examples: ['My payout description'],
    })
    .exactOptional(),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      examples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  completedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      examples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  canceledAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      examples: [null],
      readOnly: true,
    })
    .exactOptional(),
  mode: ModeSchema,
  testmode: TestmodeCreateSchema.exactOptional(),
  _links: z
    .object({ self: UrlSchema.meta({ description: 'The URL to the current resource.' }) })
    .meta({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    })
    .exactOptional(),
})

export type ListEntityPayout = z.infer<typeof ListEntityPayoutSchema>

export const BalanceTransferPartyTypeResponseSchema = z
  .literal('organization')
  .meta({
    description: 'Defines the type of the party. At the moment, only `organization` is supported.',
    examples: ['organization'],
  })

export type BalanceTransferPartyTypeResponse = z.infer<
  typeof BalanceTransferPartyTypeResponseSchema
>

export const EntityBalanceTransferPartyResponseSchema = z
  .object({
    type: BalanceTransferPartyTypeResponseSchema,
    id: OrganizationTokenSchema.meta({
      description:
        'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
    }),
    description: z
      .string()
      .max(255)
      .meta({
        description:
          'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
        examples: ['Invoice fee'],
      }),
  })
  .meta({
    description: 'A party involved in the balance transfer, either the sender or the receiver.',
  })

export type EntityBalanceTransferPartyResponse = z.infer<
  typeof EntityBalanceTransferPartyResponseSchema
>

export const BalanceTransferStatusReasonResponseSchema = z
  .enum([
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ])
  .meta({
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    examples: ['insufficient_funds'],
  })

export type BalanceTransferStatusReasonResponse = z.infer<
  typeof BalanceTransferStatusReasonResponseSchema
>

export const BalanceTransferCategoryResponseSchema = z
  .enum([
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ])
  .meta({
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    examples: ['invoice_collection'],
  })

export type BalanceTransferCategoryResponse = z.infer<typeof BalanceTransferCategoryResponseSchema>

export const EntityBalanceTransferResponseSchema = z.object({
  resource: z
    .string()
    .meta({
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      examples: ['connect-balance-transfer'],
      readOnly: true,
    }),
  id: ConnectBalanceTransferTokenSchema.meta({
    description:
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    readOnly: true,
  }),
  amount: AmountSchema.meta({
    description:
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  }),
  source: EntityBalanceTransferPartyResponseSchema,
  destination: EntityBalanceTransferPartyResponseSchema,
  description: z
    .string()
    .max(255)
    .meta({
      description: 'The transfer description for initiating party.',
      examples: ['Invoice fee'],
    }),
  status: BalanceTransferStatusSchema,
  statusReason: z
    .object({
      code: BalanceTransferStatusReasonResponseSchema,
      message: z
        .string()
        .meta({
          description: 'A description of the status reason, localized according to the transfer.',
          examples: ['Insufficient funds in the source balance.'],
        }),
    })
    .meta({
      description: 'The reason for the current status of the transfer, if applicable.',
      readOnly: true,
    }),
  category: BalanceTransferCategoryResponseSchema.exactOptional(),
  metadata: z
    .any()
    .meta({
      description:
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      examples: [{ order_id: 12345, customer_id: 9876 }],
    })
    .exactOptional(),
  createdAt: CreatedAtSchema,
  executedAt: z
    .string()
    .nullable()
    .meta({
      description:
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      examples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    })
    .exactOptional(),
  testmode: OauthTestmodeCreateSchema.exactOptional(),
  mode: ModeSchema,
})

export type EntityBalanceTransferResponse = z.infer<typeof EntityBalanceTransferResponseSchema>

export const ListFromParamsSchema = z.string().nullable()
export const ListLimitParamsSchema = z.preprocess(
  (val) => (val === 'null' ? null : val),
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(250),
    )
    .nullable()
    .meta({ examples: [50] }),
)
export const OauthTestmodeParamsSchema = z.stringbool().meta({ examples: [false] })
export const ParentBalanceIdParamsSchema = BalanceTokenSchema
export const ParentReportIdParamsSchema = ReportTokenSchema
export const ParentSettlementIdParamsSchema = SettlementTokenSchema
export const ListSortParamsSchema = SortingSchema
export const ProfileIdParamsSchema = ProfileTokenSchema
export const EmbedParamsSchema = z.string().nullable()
export const TestmodeParamsSchema = z.stringbool().meta({ examples: [false] })
export const ParentInvoiceIdParamsSchema = InvoiceTokenSchema
export const ParentPermissionIdParamsSchema = PermissionTokenSchema
export const ParentOrganizationIdParamsSchema = OrganizationTokenSchema
export const ParentProfileIdParamsSchema = ProfileTokenSchema
export const ParentWebhookIdParamsSchema = WebhookTokenSchema
export const ParentWebhookEventIdParamsSchema = WebhookEventTokenSchema
export const ParentConnectBalanceTransferIdParamsSchema = ConnectBalanceTransferTokenSchema
export const IncludeParamsSchema = z.string().nullable()
export const ParentPaymentIdParamsSchema = PaymentTokenSchema
export const ParentUnmatchedCreditTransferIdParamsSchema = UnmatchedCreditTransferTokenSchema
export const ParentSessionIdParamsSchema = SessionTokenSchema
export const LocaleParamsSchema = LocaleSchema
export const ParentMethodIdParamsSchema = MethodIdSchema
export const ParentProfileAndMeIdParamsSchema = ProfileTokenSchema
export const ParentMethodWithIssuerIdParamsSchema = MethodIdWithIssuerSchema
export const ParentIssuerIdParamsSchema = z
  .string()
  .min(1)
  .meta({ examples: ['edenred-france-sports'] })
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
export const BalanceIdParamsSchema = z
  .string()
  .regex(/^bal_.+/)
  .nullable()
  .meta({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })
export const ParentPayoutIdParamsSchema = z
  .string()
  .meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })
export const IdempotencyKeyParamsSchema = z
  .string()
  .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
export const XClientSignatureParamsSchema = z.string().meta({ examples: ['MEUCIQDx8sJvK3z...'] })
export const XClientSignedAtParamsSchema = z.string().meta({ examples: ['2025-01-01T12:00:00Z'] })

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
  header: z.object({
    authorization: z.string(),
    'content-type': z.string().exactOptional(),
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
  }),
  json: z.object({
    grant_type: OauthGrantTypeSchema.meta({
      description:
        'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
    }),
    code: z
      .string()
      .meta({
        description:
          'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
        examples: ['auth_...'],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
        examples: ['refresh_...'],
      })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({
        description:
          'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
        examples: ['https://example.com/redirect'],
      })
      .exactOptional(),
  }),
  response: z.object({
    access_token: z
      .string()
      .meta({
        description:
          "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
        examples: ['access_...'],
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
        examples: ['refresh_...'],
      })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({
        description:
          'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
        examples: [3600],
      })
      .exactOptional(),
    token_type: z
      .string()
      .meta({
        description:
          'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
        examples: ['bearer'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description:
          'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
        examples: ['payments.read'],
      })
      .exactOptional(),
  }),
})

export const deleteOauth2TokensHandler = defineHandler({
  header: z.object({
    authorization: z.string(),
    'content-type': z.string().exactOptional(),
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
  }),
  json: z.object({
    token_type_hint: OauthTokenTypeHintSchema.meta({
      description: 'The type of token you want to revoke.',
    }),
    token: z
      .string()
      .meta({ description: 'The token you want to revoke.', examples: ['access_...'] }),
  }),
})

export const getV2BalancesHandler = defineHandler({
  query: z.object({
    currency: z
      .string()
      .nullable()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      balances: z
        .array(ListEntityBalanceSchema)
        .meta({
          description:
            'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
        }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2BalancesBalanceIdHandler = defineHandler({
  param: z.object({ balanceId: BalanceTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityBalanceSchema,
})

export const getV2BalancesPrimaryHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityBalanceSchema,
})

export const getV2BalancesBalanceIdReportHandler = defineHandler({
  param: z.object({ balanceId: BalanceTokenSchema }),
  query: z.object({
    from: z.string().meta({ examples: ['2024-01-01'] }),
    until: z.string().meta({ examples: ['2024-02-01'] }),
    grouping: BalanceReportGroupingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityBalanceReportSchema,
})

export const getV2BalancesBalanceIdTransactionsHandler = defineHandler({
  param: z.object({ balanceId: BalanceTokenSchema }),
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      balance_transactions: z
        .array(EntityBalanceTransactionSchema)
        .meta({ description: 'An array of balance transaction objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ReportsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: CreateReportRequestSchema,
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: z.object({ reportId: ReportTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityReportSchema,
})

export const getV2SettlementsHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    balanceId: BalanceTokenSchema.nullable().exactOptional(),
    year: z
      .string()
      .nullable()
      .meta({ examples: ['2025'] })
      .exactOptional(),
    month: z
      .string()
      .nullable()
      .meta({ examples: ['1'] })
      .exactOptional(),
    currencies: CurrenciesSchema.nullable()
      .meta({ examples: ['EUR', 'EUR,GBP'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      settlements: z
        .array(EntitySettlementSchema)
        .meta({
          description:
            'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
        }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdHandler = defineHandler({
  param: z.object({ settlementId: SettlementTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntitySettlementSchema,
})

export const getV2SettlementsOpenHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.intersection(
    EntitySettlementBaseSchema,
    z.object({
      id: OpenSettlementIdSchema.exactOptional(),
      _links: SettlementConvenienceLinksSchema.exactOptional(),
    }),
  ),
})

export const getV2SettlementsNextHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.intersection(
    EntitySettlementBaseSchema,
    z.object({
      id: NextSettlementIdSchema.exactOptional(),
      _links: SettlementConvenienceLinksSchema.exactOptional(),
    }),
  ),
})

export const getV2SettlementsSettlementIdPaymentsHandler = defineHandler({
  param: z.object({ settlementId: SettlementTokenSchema }),
  query: z.object({
    from: PaymentTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payments: z
        .array(ListSettlementPaymentResponseSchema)
        .meta({ description: 'An array of payment objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdCapturesHandler = defineHandler({
  param: z.object({ settlementId: SettlementTokenSchema }),
  query: z.object({
    from: CaptureTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      captures: z
        .array(ListSettlementCaptureResponseSchema)
        .meta({ description: 'An array of capture objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdRefundsHandler = defineHandler({
  param: z.object({ settlementId: SettlementTokenSchema }),
  query: z.object({
    from: RefundTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      refunds: z
        .array(ListSettlementRefundResponseSchema)
        .meta({ description: 'An array of refund objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdChargebacksHandler = defineHandler({
  param: z.object({ settlementId: SettlementTokenSchema }),
  query: z.object({
    from: ChargebackTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      chargebacks: z
        .array(ListSettlementChargebackResponseSchema)
        .meta({ description: 'A list of chargeback objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2InvoicesHandler = defineHandler({
  query: z.object({
    reference: z
      .string()
      .nullable()
      .meta({ examples: ['2024.10000'] })
      .exactOptional(),
    year: z
      .string()
      .nullable()
      .meta({ examples: [2024] })
      .exactOptional(),
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      invoices: z
        .array(ListEntityInvoiceSchema)
        .meta({
          description:
            'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
        }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2InvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ invoiceId: InvoiceTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityInvoiceSchema,
})

export const getV2PermissionsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      permissions: z
        .array(ListEntityPermissionSchema)
        .meta({ description: 'An array of permission objects.' }),
    }),
    _links: z
      .object({
        self: UrlSchema.meta({ description: 'The URL to the current set of items.' }),
        documentation: UrlSchema,
      })
      .meta({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      }),
  }),
})

export const getV2PermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permissionId: PermissionTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityPermissionSchema,
})

export const getV2OrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: OrganizationTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityOrganizationSchema,
})

export const getV2OrganizationsMeHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityOrganizationSchema,
})

export const getV2OrganizationsMePartnerHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    resource: z
      .string()
      .meta({
        description:
          'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
        examples: ['partner'],
        readOnly: true,
      }),
    partnerType: z
      .enum(['oauth', 'signuplink', 'useragent'])
      .nullable()
      .meta({
        description:
          'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
        examples: ['oauth'],
        readOnly: true,
      }),
    isCommissionPartner: z
      .boolean()
      .meta({
        description: 'Whether the current organization is receiving commissions.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    userAgentTokens: z
      .array(
        z.object({
          token: z
            .string()
            .meta({ description: 'The unique User-Agent token.', examples: ['...'] })
            .exactOptional(),
          startsAt: z
            .string()
            .meta({
              description: 'The date from which the token is active, in ISO 8601 format.',
              examples: ['2024-01-01T00:00:00+00:00'],
            })
            .exactOptional(),
          endsAt: z
            .string()
            .nullable()
            .meta({
              description:
                'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
              examples: ['2024-12-31T23:59:59+00:00'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
        readOnly: true,
      })
      .exactOptional(),
    partnerContractSignedAt: z
      .string()
      .nullable()
      .meta({
        description:
          'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
        examples: ['2024-01-15T10:00:00+00:00'],
        readOnly: true,
      })
      .exactOptional(),
    partnerContractUpdateAvailable: z
      .boolean()
      .meta({
        description:
          "Whether an update to the partner contract is available and requiring the organization's agreement.",
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    partnerContractExpiresAt: z
      .string()
      .meta({
        description:
          'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
        examples: ['2025-01-15T10:00:00+00:00'],
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .object({
        self: UrlSchema.exactOptional(),
        signuplink: UrlSchema.meta({
          description:
            'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
        }).exactOptional(),
        documentation: UrlSchema.exactOptional(),
      })
      .meta({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      })
      .exactOptional(),
  }),
})

export const getV2ProfilesHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      profiles: z
        .array(ListProfileResponseSchema)
        .meta({ description: 'An array of profile objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ProfilesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: ProfileRequestSchema,
  response: ProfileResponseSchema,
})

export const getV2ProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: ProfileTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: ProfileResponseSchema,
})

export const deleteV2ProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: ProfileTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
})

export const patchV2ProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: ProfileTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .nullable()
      .meta({
        description:
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        examples: ['My new website name'],
      })
      .exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({
        description:
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
        examples: ['https://example.com'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        examples: ['test@mollie.com'],
      })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({
        description: "The phone number associated with the profile's trade name or brand.",
        examples: ['+31208202071'],
      })
      .exactOptional(),
    description: z
      .string()
      .max(500)
      .nullable()
      .meta({
        description: "The products or services offered by the profile's website or application.",
        examples: ['My website description'],
      })
      .exactOptional(),
    countriesOfActivity: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        examples: [['NL', 'GB']],
      })
      .exactOptional(),
    businessCategory: z
      .string()
      .nullable()
      .meta({
        description:
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        examples: ['OTHER_MERCHANDISE'],
      })
      .exactOptional(),
    mode: ModeSchema.meta({
      description:
        'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
    }).exactOptional(),
  }),
  response: ProfileResponseSchema,
})

export const getV2ProfilesMeHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: ProfileResponseSchema,
})

export const getV2OnboardingMeHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityOnboardingStatusSchema,
})

export const postV2OnboardingMeHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    organization: z
      .object({
        name: z
          .string()
          .meta({ description: 'The name of the organization.', examples: ['Mollie B.V.'] })
          .exactOptional(),
        address: AddressSchema.meta({
          description: 'The address of the organization.',
        }).exactOptional(),
        registrationNumber: z
          .string()
          .meta({
            description:
              'The registration number of the organization at their local chamber of commerce.',
            examples: ['30204462'],
          })
          .exactOptional(),
        vatNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
            examples: ['NL815839091B01'],
          })
          .exactOptional(),
        vatRegulation: OnboardingVatRegulationSchema.exactOptional(),
      })
      .exactOptional(),
    profile: z
      .object({
        name: z
          .string()
          .meta({
            description:
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
            examples: ['Mollie'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
            examples: ['https://www.mollie.com'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
            examples: ['info@mollie.com'],
          })
          .exactOptional(),
        phone: z
          .string()
          .meta({
            description: "The phone number associated with the profile's trade name or brand.",
            examples: ['+31208202070'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              "The products or services offered by the profile's website or application.",
            examples: ['Payment service provider'],
          })
          .exactOptional(),
        businessCategory: z
          .string()
          .meta({
            description:
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
            examples: ['MONEY_SERVICES'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV2CapabilitiesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z.int().meta({ description: 'The number of items in this result set.', examples: [2] }),
    _embedded: z.object({ capabilities: z.array(EntityCapabilitySchema) }),
    _links: z.object({ documentation: UrlSchema.exactOptional() }),
  }),
})

export const getV2ClientsHandler = defineHandler({
  query: z.object({
    embed: z.string().nullable().exactOptional(),
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    _embedded: z
      .object({
        clients: z
          .array(
            z.intersection(
              ListEntityClientSchema,
              z.object({
                _embedded: z
                  .object({
                    organization: EntityOrganizationSchema.exactOptional(),
                    onboarding: EntityOnboardingStatusSchema.exactOptional(),
                    capabilities: z.array(EntityCapabilitySchema).exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: ListLinksSchema.exactOptional(),
  }),
})

export const getV2ClientsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: OrganizationTokenSchema }),
  query: z.object({ embed: z.string().nullable().exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.intersection(
    EntityClientSchema,
    z.object({
      _embedded: z
        .object({
          organization: EntityOrganizationSchema.exactOptional(),
          onboarding: EntityOnboardingStatusSchema.exactOptional(),
          capabilities: z.array(EntityCapabilitySchema).exactOptional(),
        })
        .exactOptional(),
    }),
  ),
})

export const postV2ClientLinksHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: ClientLinkRequestSchema,
  response: ClientLinkResponseSchema,
})

export const getV2WebhooksHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    eventTypes: WebhookEventTypesSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      webhooks: z.array(ListEntityWebhookSchema).meta({ description: 'A list of webhooks.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2WebhooksHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] }),
    url: z
      .string()
      .meta({
        description:
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        examples: ['https://mollie.com/'],
      }),
    eventTypes: z.xor([
      z
        .array(WebhookEventTypesSchema)
        .meta({
          description:
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
        }),
      WebhookEventTypesSchema,
    ]),
    testmode: OauthTestmodeCreateSchema.exactOptional(),
  }),
  response: CreateWebhookSchema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: WebhookTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityWebhookSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: WebhookTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: OauthTestmodeSchema.exactOptional() }),
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: WebhookTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        examples: ['https://mollie.com/'],
      })
      .exactOptional(),
    eventTypes: z
      .xor([
        z
          .array(WebhookEventTypesSchema)
          .meta({
            description:
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          }),
        WebhookEventTypesSchema,
      ])
      .exactOptional(),
    testmode: TestmodePatchSchema.exactOptional(),
  }),
  response: EntityWebhookSchema,
})

export const postV2WebhooksWebhookIdPingHandler = defineHandler({
  param: z.object({ webhookId: WebhookTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: OauthTestmodeSchema.exactOptional() }),
})

export const getV2EventsWebhookEventIdHandler = defineHandler({
  param: z.object({ webhookEventId: WebhookEventTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityWebhookEventSchema,
})

export const getV2ConnectBalanceTransfersHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      connect_balance_transfers: z
        .array(EntityBalanceTransferResponseSchema)
        .meta({ description: 'A list of Connect balance transfers.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ConnectBalanceTransfersHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: EntityBalanceTransferSchema,
  response: EntityBalanceTransferResponseSchema,
})

export const getV2ConnectBalanceTransfersBalanceTransferIdHandler = defineHandler({
  param: z.object({ balanceTransferId: ConnectBalanceTransferTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityBalanceTransferResponseSchema,
})

export const getV2PaymentsHandler = defineHandler({
  query: z.object({
    from: PaymentTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payments: z
        .array(ListPaymentResponseSchema)
        .meta({ description: 'An array of payment objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsHandler = defineHandler({
  query: z.object({ include: z.string().nullable().exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: PaymentRequestSchema,
  response: PaymentResponseSchema,
})

export const getV2PaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    include: z.string().nullable().exactOptional(),
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: PaymentResponseSchema,
})

export const deleteV2PaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeCreateSchema.exactOptional() }),
  response: PaymentResponseSchema,
})

export const patchV2PaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    description: DescriptionSchema.exactOptional(),
    redirectUrl: RedirectUrlSchema.exactOptional(),
    cancelUrl: CancelUrlSchema.exactOptional(),
    webhookUrl: WebhookUrlSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    method: MethodRequestSchema.exactOptional(),
    locale: Locale2Schema.exactOptional(),
    dueDate: DueDateSchema.exactOptional(),
    restrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema.exactOptional(),
    testmode: TestmodePatchSchema.exactOptional(),
    issuer: IssuerSchema.exactOptional(),
    billingAddress: BillingAddressSchema.exactOptional(),
    shippingAddress: ShippingAddressSchema.exactOptional(),
    billingEmail: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
  }),
  response: PaymentResponseSchema,
})

export const postV2PaymentsPaymentIdReleaseAuthorizationHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    profileId: ProfileIdSchema.exactOptional(),
    testmode: TestmodeCreateSchema.exactOptional(),
  }),
})

export const getV2UnmatchedCreditTransfersHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      'unmatched-credit-transfers': z
        .array(ListEntityUnmatchedCreditTransferSchema)
        .meta({ description: 'An array of unmatched credit transfer objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler = defineHandler({
  param: z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityUnmatchedCreditTransferSchema,
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler = defineHandler({
  param: z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: UnmatchedCreditTransferMatchRequestSchema,
  response: UnmatchedCreditTransferActionResponseSchema,
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler = defineHandler({
  param: z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: UnmatchedCreditTransferActionResponseSchema,
})

export const postV2SessionsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: SessionRequestSchema,
  response: SessionResponseSchema,
})

export const getV2SessionsSessionIdHandler = defineHandler({
  param: z.object({ sessionId: SessionTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: SessionResponseSchema,
})

export const getV2MethodsHandler = defineHandler({
  query: z.object({
    sequenceType: SequenceTypeSchema.exactOptional(),
    locale: LocaleSchema.exactOptional(),
    amount: AmountSchema.exactOptional(),
    resource: MethodResourceParameterSchema.exactOptional(),
    billingCountry: z
      .string()
      .meta({ examples: ['DE'] })
      .exactOptional(),
    includeWallets: MethodIncludeWalletsParameterSchema.exactOptional(),
    orderLineCategories: LineCategoriesSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    include: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({
        description:
          'The number of payment method objects in this result set.\nResults are **not** paginated.',
        examples: [5],
      }),
    _embedded: z.object({
      methods: z
        .array(ListEntityMethodSchema)
        .meta({
          description:
            'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
        }),
    }),
    _links: z.object({ self: UrlSchema, documentation: UrlSchema }),
  }),
})

export const getV2MethodsAllHandler = defineHandler({
  query: z.object({
    locale: LocaleSchema.exactOptional(),
    amount: AmountSchema.exactOptional(),
    include: z.string().nullable().exactOptional(),
    sequenceType: SequenceTypeSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: z
      .int()
      .meta({
        description:
          'The number of payment method objects in this result set. Results are **not** paginated.',
        examples: [5],
      }),
    _embedded: z.object({
      methods: z
        .array(ListEntityMethodAllSchema)
        .meta({
          description:
            'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
        }),
    }),
    _links: z.object({ self: UrlSchema, documentation: UrlSchema }),
  }),
})

export const getV2MethodsMethodIdHandler = defineHandler({
  param: z.object({ methodId: MethodIdSchema }),
  query: z.object({
    locale: LocaleSchema.exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    include: z.string().nullable().exactOptional(),
    sequenceType: SequenceTypeSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityMethodGetSchema,
})

export const postV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityMethodGetSchema,
})

export const deleteV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
})

export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: z.object({
    profileId: ProfileTokenSchema,
    methodId: MethodIdWithIssuerSchema,
    issuerId: z
      .string()
      .min(1)
      .meta({ examples: ['edenred-france-sports'] }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    contractId: z
      .string()
      .nullable()
      .meta({
        description:
          'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
        examples: ['ideal'],
      })
      .exactOptional(),
  }),
  response: z.xor([GiftcardSchema, VoucherSchema]),
})

export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: z.object({
    profileId: ProfileTokenSchema,
    methodId: MethodIdWithIssuerSchema,
    issuerId: z
      .string()
      .min(1)
      .meta({ examples: ['edenred-france-sports'] }),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
})

export const getV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    from: RefundTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      refunds: z
        .array(ListRefundResponseSchema)
        .meta({ description: 'An array of refund objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: RefundRequestSchema,
  response: RefundResponseSchema,
})

export const getV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  query: z.object({
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: RefundResponseSchema,
})

export const deleteV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
})

export const getV2RefundsHandler = defineHandler({
  query: z.object({
    from: RefundTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    embed: z.string().nullable().exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      refunds: z
        .array(ListRefundResponseSchema)
        .meta({ description: 'An array of refund objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdChargebacksHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    from: ChargebackTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      chargebacks: z
        .array(ListEntityChargebackSchema)
        .meta({ description: 'A list of chargeback objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdChargebacksChargebackIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
  query: z.object({
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityChargebackSchema,
})

export const getV2ChargebacksHandler = defineHandler({
  query: z.object({
    from: ChargebackTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: ProfileTokenSchema.nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      chargebacks: z
        .array(ListEntityChargebackSchema)
        .meta({ description: 'A list of chargeback objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    from: CaptureTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      captures: z
        .array(ListCaptureResponseSchema)
        .meta({ description: 'An array of capture objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: EntityCaptureSchema,
  response: CaptureResponseSchema,
})

export const getV2PaymentsPaymentIdCapturesCaptureIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema }),
  query: z.object({
    embed: z.string().nullable().exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: CaptureResponseSchema,
})

export const postV2WalletsApplepaySessionsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    validationUrl: z
      .string()
      .meta({
        description:
          'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
        examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
      }),
    domain: z
      .string()
      .meta({
        description:
          "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
        examples: ['pay.myshop.com'],
      }),
    profileId: ProfileTokenSchema.nullable()
      .meta({
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
      })
      .exactOptional(),
  }),
  response: EntitySession2Schema,
})

export const getV2PaymentLinksHandler = defineHandler({
  query: z.object({
    from: PaymentLinkTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payment_links: z
        .array(PaymentLinkResponseSchema)
        .meta({ description: 'An array of payment link objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentLinksHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    resource: z
      .string()
      .meta({
        description:
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        examples: ['payment-link'],
        readOnly: true,
      })
      .exactOptional(),
    id: PaymentLinkTokenSchema.meta({
      description:
        'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
      readOnly: true,
    }).exactOptional(),
    mode: ModeSchema.exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({
        description:
          "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
        examples: ['Chess Board'],
      }),
    amount: AmountNullableSchema.meta({
      description:
        'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
    }).exactOptional(),
    minimumAmount: AmountNullableSchema.meta({
      description:
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
        examples: ['https://webshop.example.org/payment-links/redirect/'],
      })
      .exactOptional(),
    webhookUrl: z
      .string()
      .nullable()
      .meta({
        description:
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
        examples: ['https://webshop.example.org/payment-links/webhook/'],
      })
      .exactOptional(),
    lines: z
      .array(PaymentLineItemSchema)
      .nullable()
      .meta({
        description:
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
      })
      .exactOptional(),
    billingAddress: PaymentAddressSchema.meta({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
    }).exactOptional(),
    shippingAddress: PaymentAddressSchema.meta({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }).exactOptional(),
    profileId: z
      .string()
      .nullable()
      .meta({
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        examples: ['pfl_QkEhN94Ba'],
      })
      .exactOptional(),
    reusable: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
        examples: [false],
      })
      .exactOptional(),
    createdAt: CreatedAtSchema.exactOptional(),
    paidAt: z
      .string()
      .nullable()
      .meta({
        description: 'The date and time the payment link became paid, in ISO 8601 format.',
        examples: ['2025-12-24T11:00:16+00:00'],
        readOnly: true,
      })
      .exactOptional(),
    expiresAt: z
      .string()
      .nullable()
      .meta({
        description:
          'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
        examples: ['2025-12-24T11:00:16+00:00'],
      })
      .exactOptional(),
    allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
    applicationFee: z
      .object({
        amount: AmountSchema.meta({
          description:
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
        }),
        description: z
          .string()
          .max(255)
          .meta({
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            examples: ['Platform fee'],
          }),
      })
      .meta({
        description:
          "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
      })
      .exactOptional(),
    sequenceType: PaymentLinkSequenceTypeSchema.meta({
      description:
        'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
    }).exactOptional(),
    customerId: z
      .string()
      .nullable()
      .meta({
        description:
          '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
        examples: ['cst_XimFHuaEzd'],
      })
      .exactOptional(),
    testmode: TestmodeCreateSchema.exactOptional(),
    _links: z
      .object({
        self: UrlSchema,
        paymentLink: UrlSchema.meta({
          description:
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
        }),
      })
      .meta({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      })
      .exactOptional(),
  }),
  response: PaymentLinkResponseSchema,
})

export const getV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: PaymentLinkTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: PaymentLinkResponseSchema,
})

export const deleteV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: PaymentLinkTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeSchema.exactOptional() }),
})

export const patchV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: PaymentLinkTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .max(255)
      .meta({
        description:
          "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
        examples: ['Chess Board'],
      })
      .exactOptional(),
    minimumAmount: AmountSchema.meta({
      description:
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
        examples: [false],
      })
      .exactOptional(),
    allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
    lines: z
      .array(PaymentLineItemSchema)
      .nullable()
      .meta({
        description:
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
      })
      .exactOptional(),
    billingAddress: PaymentAddressSchema.meta({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
    }).exactOptional(),
    shippingAddress: PaymentAddressSchema.meta({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }).exactOptional(),
    testmode: TestmodePatchSchema.exactOptional(),
  }),
  response: PaymentLinkResponseSchema,
})

export const getV2PaymentLinksPaymentLinkIdPaymentsHandler = defineHandler({
  param: z.object({ paymentLinkId: PaymentLinkTokenSchema }),
  query: z.object({
    from: PaymentTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payments: z
        .array(ListPaymentResponseSchema)
        .meta({ description: 'An array of payment objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2TerminalsHandler = defineHandler({
  query: z.object({
    from: TerminalTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      terminals: z
        .array(ListEntityTerminalSchema)
        .meta({ description: 'An array of terminal objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2TerminalsTerminalIdHandler = defineHandler({
  param: z.object({ terminalId: TerminalTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityTerminalSchema,
})

export const getV2TerminalsPairingCodesHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: z
      .string()
      .meta({ examples: ['pfl_QkEhN94Ba'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    _embedded: z
      .object({
        'terminal-pairing-codes': z
          .array(z.object({}))
          .meta({
            description:
              'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: ListLinksSchema.exactOptional(),
  }),
})

export const postV2TerminalsPairingCodesHandler = defineHandler({
  query: z.object({ include: z.string().nullable().exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    profileId: z
      .string()
      .meta({
        description: 'The ID of the profile to pair the terminal with.',
        examples: ['pfl_jA9bC4DkFj3G'],
      }),
  }),
  response: EntityPairingCodeSchema,
})

export const getV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: z.object({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  query: z.object({ include: z.string().nullable().exactOptional() }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityPairingCodeSchema,
})

export const deleteV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: z.object({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityPairingCodeSchema,
})

export const getV2PaymentsPaymentIdDisputesHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    from: z
      .string()
      .nullable()
      .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [10] }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    _embedded: z
      .object({ disputes: z.array(EntityDisputeEmbeddedSchema).exactOptional() })
      .exactOptional(),
    _links: ListLinksSchema.exactOptional(),
  }),
})

export const getV2DisputesHandler = defineHandler({
  query: z.object({
    from: z
      .string()
      .nullable()
      .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [10] }),
      )
      .exactOptional(),
    status: DisputeStatusSchema.exactOptional(),
    paymentId: PaymentTokenSchema.exactOptional(),
    'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema.exactOptional(),
    'sort[updatedAt]': DisputeSortUpdatedAtSchema.exactOptional(),
    updatedSince: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2026-01-15T10:30:00Z'] })
      .exactOptional(),
    cursor: z
      .string()
      .nullable()
      .meta({ examples: ['opaque-cursor-value'] })
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    updatedUntil: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
        examples: ['2026-01-15T11:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    _embedded: z
      .object({
        disputes: z
          .array(ListEntityDisputeSchema)
          .meta({ description: 'An array of dispute objects.' })
          .exactOptional(),
      })
      .exactOptional(),
    _links: ListLinksSchema.exactOptional(),
  }),
})

export const getV2DisputesDisputeIdHandler = defineHandler({
  param: z.object({ disputeId: DisputeTokenSchema }),
  query: z.object({
    embed: DisputeEmbedSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityDisputeEmbeddedSchema,
})

export const getV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: z.object({ disputeId: DisputeTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
    from: z
      .string()
      .nullable()
      .meta({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [10] }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    _embedded: z
      .object({
        disputeDefenses: z
          .array(ListEntityDisputeDefenseSchema)
          .meta({ description: 'An array of dispute defense objects.' })
          .exactOptional(),
      })
      .exactOptional(),
    _links: ListLinksSchema.exactOptional(),
  }),
})

export const postV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: z.object({ disputeId: DisputeTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(64)
      .nullable()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: CreateDefenseRequestSchema,
})

export const postV2DisputesDisputeIdResolutionsHandler = defineHandler({
  param: z.object({ disputeId: DisputeTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(64)
      .nullable()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ type: ResolutionTypeSchema }),
})

export const getV2DisputesDisputeIdDefensesDefenseIdHandler = defineHandler({
  param: z.object({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityDisputeDefenseSchema,
})

export const getV2FilesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    from: z.string().nullable().exactOptional(),
    purpose: FilePurposeSchema.exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    _embedded: z.object({ files: z.array(ListEntityFileSchema).exactOptional() }).exactOptional(),
    count: ListCountSchema.exactOptional(),
    _links: z
      .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
      .exactOptional(),
  }),
})

export const postV2FilesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
        examples: ['shipping-receipt.pdf'],
      }),
    purpose: FilePurposeSchema,
    profileId: z
      .string()
      .meta({
        description:
          'The identifier referring to the [profile](get-profile) this entity will belong to.',
        examples: ['pfl_5B8cwPMGnU'],
      })
      .exactOptional(),
  }),
  response: EntityFileSchema,
})

export const getV2FilesFileIdHandler = defineHandler({
  param: z.object({ fileId: FileTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityFileSchema,
})

export const getV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      routes: z
        .array(ListRouteGetResponseSchema)
        .meta({ description: 'An array of route objects.' }),
    }),
    _links: z
      .object({
        self: UrlSchema.meta({
          description: 'The URL to the current set of items.',
        }).exactOptional(),
        documentation: UrlSchema.exactOptional(),
      })
      .meta({
        description:
          'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
      }),
  }),
})

export const postV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: RouteCreateRequestSchema,
  response: RouteCreateResponseSchema,
})

export const getV2PaymentsPaymentIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: RouteGetResponseSchema,
})

export const getV2CustomersHandler = defineHandler({
  query: z.object({
    from: CustomerTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      customers: z
        .array(ListCustomerResponseSchema)
        .meta({ description: 'An array of customer objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: EntityCustomerSchema,
  response: CustomerResponseSchema,
})

export const getV2CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: CustomerResponseSchema,
})

export const deleteV2CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeSchema.exactOptional() }),
})

export const patchV2CustomersCustomerIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.intersection(
    EntityCustomerSchema,
    z.object({ testmode: TestmodePatchSchema.exactOptional() }),
  ),
  response: CustomerResponseSchema,
})

export const getV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  query: z.object({
    from: PaymentTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payments: z
        .array(ListPaymentResponseSchema)
        .meta({ description: 'An array of payment objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: PaymentRequestSchema,
  response: PaymentResponseSchema,
})

export const getV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  query: z.object({
    from: MandateTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    scopes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(MandateScopesSchema),
      )
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      mandates: z
        .array(ListMandateResponseSchema)
        .meta({ description: 'An array of mandate objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: MandateRequestSchema,
  response: MandateResponseSchema,
})

export const getV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: MandateResponseSchema,
})

export const deleteV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeSchema.exactOptional() }),
})

export const getV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  query: z.object({
    from: SubscriptionTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      subscriptions: z
        .array(ListSubscriptionResponseSchema)
        .meta({ description: 'An array of subscription objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: SubscriptionRequestSchema,
  response: SubscriptionResponseSchema,
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: SubscriptionResponseSchema,
})

export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeSchema.exactOptional() }),
  response: SubscriptionResponseSchema,
})

export const patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    amount: AmountSchema.meta({
      description: 'Update the amount for future payments of this subscription.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        examples: ['Subscription of streaming channel'],
      })
      .exactOptional(),
    interval: z
      .string()
      .regex(/^\d+ (days?|weeks?|months?)$/)
      .meta({
        description:
          'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
        examples: ['1 months'],
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description: 'The start date of the subscription in `YYYY-MM-DD` format.',
        examples: ['2025-01-01'],
      })
      .exactOptional(),
    times: z
      .int()
      .meta({
        description:
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
        examples: [6],
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description:
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
    }).exactOptional(),
    webhookUrl: z
      .string()
      .meta({
        description:
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
        examples: ['https://example.com/webhook'],
      })
      .exactOptional(),
    mandateId: MandateTokenSchema.meta({
      description: 'The mandate used for this subscription, if any.',
    }).exactOptional(),
    testmode: TestmodePatchSchema.exactOptional(),
  }),
  response: SubscriptionResponseSchema,
})

export const getV2SubscriptionsHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    profileId: z
      .string()
      .nullable()
      .meta({ examples: ['pfl_QkEhN94Ba'] })
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      subscriptions: z
        .array(ListSubscriptionResponseSchema)
        .meta({ description: 'A list of subscription objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler = defineHandler({
  param: z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  query: z.object({
    from: PaymentTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    profileId: ProfileTokenSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payments: z
        .array(ListPaymentResponseSchema)
        .meta({ description: 'An array of payment objects.' })
        .exactOptional(),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SalesInvoicesHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema.exactOptional(),
    _embedded: z
      .object({
        invoices: z
          .array(ListSalesInvoiceResponseSchema)
          .meta({
            description:
              'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: ListLinksSchema.meta({ readOnly: true, writeOnly: false }).exactOptional(),
  }),
})

export const postV2SalesInvoicesHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: SalesInvoiceRequestSchema,
  response: SalesInvoiceResponseSchema,
})

export const getV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: z.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: SalesInvoiceResponseSchema,
})

export const deleteV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: z.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: DeleteValuesSalesInvoiceSchema,
})

export const patchV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: z.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.intersection(
    UpdateValuesSalesInvoiceSchema,
    z.object({ testmode: TestmodePatchSchema.exactOptional() }),
  ),
  response: SalesInvoiceResponseSchema,
})

export const getV2BusinessAccountsAccountsHandler = defineHandler({
  query: z.object({
    iban: z
      .string()
      .meta({ examples: ['NL95MLLE1234567890'] })
      .exactOptional(),
    from: BusinessAccountTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      businessAccounts: z
        .array(ListBusinessAccountResponseSchema)
        .meta({ description: 'An array of business account objects.' })
        .exactOptional(),
    }),
  }),
})

export const postV2BusinessAccountsAccountsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z.string().exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(80)
      .meta({
        description: 'The name of the business account, as shown to the account holder.',
        examples: ['Main Checking Account'],
      }),
    currency: AccountCurrencySchema,
    testmode: OauthTestmodeCreateSchema.exactOptional(),
  }),
  response: BusinessAccountResponseSchema,
})

export const getV2BusinessAccountsAccountsBusinessAccountIdHandler = defineHandler({
  param: z.object({ businessAccountId: BusinessAccountTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: BusinessAccountResponseSchema,
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler = defineHandler({
  param: z.object({ businessAccountId: BusinessAccountTokenSchema }),
  query: z.object({
    creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
    processedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-01T00:00:00+00:00'] })
      .exactOptional(),
    processedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-26T23:59:59+00:00'] })
      .exactOptional(),
    from: BusinessAccountTransactionTokenSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      transactions: z
        .array(TransactionResponseSchema)
        .meta({ description: 'An array of transaction objects.' })
        .exactOptional(),
    }),
  }),
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: z.object({
      businessAccountId: BusinessAccountTokenSchema,
      transactionId: BusinessAccountTransactionTokenSchema,
    }),
    query: z.object({
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
    header: z.object({
      'idempotency-key': z
        .string()
        .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
        .exactOptional(),
      'x-client-signature': z
        .string()
        .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
        .exactOptional(),
      'x-client-signed-at': z
        .string()
        .meta({ examples: ['2025-01-01T12:00:00Z'] })
        .exactOptional(),
    }),
    response: TransactionResponseSchema,
  })

export const postV2BusinessAccountsTransfersHandler = defineHandler({
  header: z.object({
    'x-client-signature': z.string(),
    'x-client-signed-at': z.string(),
    'idempotency-key': z.string(),
  }),
  json: TransferRequestSchema,
  response: TransferResponseSchema,
})

export const getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler = defineHandler({
  param: z.object({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: TransferResponseSchema,
})

export const postV2BusinessAccountsPayeeVerificationsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: VerificationOfPayeeRequestSchema,
  response: VerificationOfPayeeResponseSchema,
})

export const getV2BusinessAccountsDraftTransfersHandler = defineHandler({
  query: z.object({
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    status: DraftTransferStatusSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      draft_transfers: z
        .array(DraftTransferResponseSchema)
        .meta({ description: 'An array of draft transfer objects.' }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2BusinessAccountsDraftTransfersHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: CreateDraftTransferRequestSchema,
  response: DraftTransferResponseSchema,
})

export const getV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: z.object({ draftTransferId: DraftTransferTokenSchema }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: DraftTransferResponseSchema,
})

export const deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: z.object({ draftTransferId: DraftTransferTokenSchema }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: z.object({ testmode: TestmodeSchema.exactOptional() }),
  response: DraftTransferResponseSchema,
})

export const getV2PayoutsHandler = defineHandler({
  query: z.object({
    balanceId: z
      .string()
      .regex(/^bal_.+/)
      .nullable()
      .meta({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })
      .exactOptional(),
    from: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .nullable()
          .meta({ examples: [50] }),
      )
      .exactOptional(),
    sort: SortingSchema.exactOptional(),
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: z.object({
    count: ListCountSchema,
    _embedded: z.object({
      payouts: z
        .array(ListEntityPayoutSchema)
        .meta({
          description:
            'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
        }),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PayoutsHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  json: PayoutRequestSchema,
  response: EntityPayoutResponseSchema,
})

export const getV2PayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityPayoutResponseSchema,
})

export const deleteV2PayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
  query: z.object({
    testmode: z
      .stringbool()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
      .exactOptional(),
    'x-client-signature': z
      .string()
      .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
      .exactOptional(),
    'x-client-signed-at': z
      .string()
      .meta({ examples: ['2025-01-01T12:00:00Z'] })
      .exactOptional(),
  }),
  response: EntityPayoutResponseSchema,
})
