import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CurrencySchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The three letter code for the currency.', examples: ['EUR'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The name of the currency', examples: ['Euro'] })
      .exactOptional(),
  })
  .meta({ description: 'The currency.' })

export type Currency = z.infer<typeof CurrencySchema>

export const AccountSchema = z.object({
  ican: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier for the fire.com account (assigned by fire.com)',
      examples: [42],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'the name the user gives to the account to help them identify it.',
      examples: ['Main Account'],
    })
    .exactOptional(),
  colour: z
    .string()
    .meta({ description: 'Internal Use', examples: ['ORANGE'], deprecated: true })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  balance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      examples: [23950],
    })
    .exactOptional(),
  status: z
    .enum(['LIVE', 'BREXIT_MIGRATED'])
    .meta({
      description:
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
    })
    .exactOptional(),
  cbic: z
    .string()
    .meta({
      description: 'the BIC of the account (provided if currency is EUR).',
      examples: ['CPAYIE2D'],
    })
    .exactOptional(),
  ciban: z
    .string()
    .meta({
      description: 'the IBAN of the account (provided if currency is EUR).',
      examples: ['IE54CPAY99119911111111'],
    })
    .exactOptional(),
  cnsc: z
    .string()
    .meta({ description: 'the Sort Code of the account.', examples: ['232221'] })
    .exactOptional(),
  ccan: z
    .string()
    .meta({ description: 'the Account Number of the account.', examples: ['11111111'] })
    .exactOptional(),
  defaultAccount: z
    .boolean()
    .meta({
      description:
        'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      examples: [true],
    })
    .exactOptional(),
  directDebitsAllowed: z
    .boolean()
    .meta({
      description: 'Whether or not direct debits can be set up on this account.',
      examples: [false],
    })
    .exactOptional(),
  fopOnly: z
    .boolean()
    .meta({
      description:
        'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      examples: [false],
    })
    .exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const NewAccountSchema = z.object({
  accountName: z
    .string()
    .max(50)
    .meta({ description: 'Name to give the new account', examples: ['Operating Account'] })
    .exactOptional(),
  currency: z
    .enum(['EUR', 'GBP'])
    .meta({ description: 'The currency of the new account' })
    .exactOptional(),
  acceptFeesAndCharges: z
    .boolean()
    .meta({ description: 'a field to indicate you accept the fee for a new account' })
    .exactOptional(),
})

export type NewAccount = z.infer<typeof NewAccountSchema>

export const RelatedCardSchema = z
  .object({
    cardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    provider: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    maskedPan: z.string().exactOptional(),
    embossCardName: z.string().exactOptional(),
    embossBusinessName: z.string().exactOptional(),
    expiryDate: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Details of the card used (if applicable)' })

export type RelatedCard = z.infer<typeof RelatedCardSchema>

export const FxTradeSchema = z
  .object({
    buyCurrency: z
      .string()
      .meta({ description: 'currency which is being bought', examples: ['GBP'] })
      .exactOptional(),
    sellCurrency: z
      .string()
      .meta({ description: 'currency which is being sold', examples: ['EUR'] })
      .exactOptional(),
    fixedSide: z
      .string()
      .meta({ description: 'type of trade - BUY or SELL', examples: ['SELL'] })
      .exactOptional(),
    buyAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'amount of buyCurrency being bought', examples: [359] })
      .exactOptional(),
    sellAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'amount of sellCurrency being sold', examples: [500] })
      .exactOptional(),
    rate4d: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'exchange rate', examples: [7180] })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The FX provider used to make the trade.', examples: ['TCC'] })
      .exactOptional(),
  })
  .meta({ description: 'Details of the FX trade (if applicable)' })

export type FxTrade = z.infer<typeof FxTradeSchema>

export const BatchItemDetailsSchema = z
  .object({
    batchPublicUuid: z
      .string()
      .meta({
        description: 'The UUID for this batch.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      })
      .exactOptional(),
    batchItemPublicUuid: z
      .string()
      .meta({
        description: 'The UUID for this item in the batch.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      })
      .exactOptional(),
    batchName: z
      .string()
      .meta({
        description: 'The optional name given to the batch at creation time.',
        examples: ['Payroll 2022-11'],
      })
      .exactOptional(),
    jobNumber: z
      .string()
      .meta({
        description: 'The optional job number given to the batch to link it to your own system.',
        examples: ['2018-01-PR'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the batch run if this transaction was part of a batch.' })

export type BatchItemDetails = z.infer<typeof BatchItemDetailsSchema>

export const DirectDebitDetailsSchema = z
  .object({
    directDebitUuid: z
      .string()
      .meta({
        description: 'The UUID for the direct debit payment',
        examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
      })
      .exactOptional(),
    mandateUUid: z
      .string()
      .meta({
        description: 'The UUID for the mandate',
        examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
      })
      .exactOptional(),
    originatorReference: z
      .string()
      .meta({
        description: 'Set by party who sets up the direct debit.',
        examples: ['VODA-123456'],
      })
      .exactOptional(),
    originatorName: z
      .string()
      .meta({
        description: 'The creator of the party who sets up the direct debit.',
        examples: ['Vodafone PLC'],
      })
      .exactOptional(),
    originatorAlias: z
      .string()
      .meta({
        description: 'The Alias of the party who sets up the direct debit.',
        examples: ['Three'],
      })
      .exactOptional(),
    directDebitReference: z
      .string()
      .meta({ description: 'The direct debit reference.', examples: ['VODA-ABC453-1'] })
      .exactOptional(),
    originatorLogoUrlSmall: z
      .string()
      .meta({
        description: 'URL pointing to a small version of the Originator Logo (if available)',
        examples: [
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        ],
      })
      .exactOptional(),
    originatorLogoUrlLarge: z
      .string()
      .meta({
        description: 'URL pointing to a large version of the Originator Logo (if available)',
        examples: [
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        ],
      })
      .exactOptional(),
    mandateReference: z
      .string()
      .meta({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] })
      .exactOptional(),
    mandateUuid: z
      .string()
      .meta({
        description: 'The UUID for the mandate',
        examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the direct debit (if applicable)' })

export type DirectDebitDetails = z.infer<typeof DirectDebitDetailsSchema>

export const ProprietarySchemeDetailsSchema = z
  .array(
    z.object({
      type: z
        .string()
        .meta({
          description:
            'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
          examples: ['SCT'],
        })
        .exactOptional(),
      data: z
        .string()
        .meta({
          description:
            'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
          examples: ['remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Extra details about the transaction based on the scheme used to make the payment.',
  })

export type ProprietarySchemeDetails = z.infer<typeof ProprietarySchemeDetailsSchema>

export const RelatedPartyFireAccountSchema = z.object({
  type: z.literal('FIRE_ACCOUNT').exactOptional(),
  account: z
    .object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'identifier for the fire.com account (assigned by fire.com)',
          examples: [42],
        })
        .exactOptional(),
      alias: z
        .string()
        .meta({
          description: 'the name the user gives to the account to help them identify it.',
          examples: ['Main Account'],
        })
        .exactOptional(),
      bic: z
        .string()
        .meta({
          description: 'the BIC of the account (provided if currency is EUR).',
          examples: ['CPAYIE2D'],
        })
        .exactOptional(),
      iban: z
        .string()
        .meta({
          description: 'the IBAN of the account (provided if currency is EUR).',
          examples: ['IE54CPAY99119911111111'],
        })
        .exactOptional(),
      nsc: z
        .string()
        .meta({ description: 'the Sort Code of the account.', examples: ['232221'] })
        .exactOptional(),
      accountNumber: z
        .string()
        .meta({ description: 'the Account Number of the account.', examples: ['11111111'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RelatedPartyFireAccount = z.infer<typeof RelatedPartyFireAccountSchema>

export const RelatedPartyExternalAccountSchema = z.object({
  type: z.literal('EXTERNAL_ACCOUNT').exactOptional(),
  account: z
    .object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      alias: z
        .string()
        .meta({
          description: 'the name the user gives to the account to help them identify it.',
          examples: ['Main Account'],
        })
        .exactOptional(),
      nsc: z
        .string()
        .meta({ description: 'the Sort Code of the account.', examples: ['232221'] })
        .exactOptional(),
      accountNumber: z
        .string()
        .meta({ description: 'the Account Number of the account.', examples: ['11111111'] })
        .exactOptional(),
      bic: z
        .string()
        .meta({
          description: 'the BIC of the account (provided if currency is EUR).',
          examples: ['CPAYIE2D'],
        })
        .exactOptional(),
      iban: z
        .string()
        .meta({
          description: 'the IBAN of the account (provided if currency is EUR).',
          examples: ['IE54CPAY99119911111111'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RelatedPartyExternalAccount = z.infer<typeof RelatedPartyExternalAccountSchema>

export const RelatedPartyPayeeSchema = z.object({
  type: z.literal('WITHDRAWAL_ACCOUNT').exactOptional(),
  account: z
    .object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The ID of the payee.', examples: [123] })
        .exactOptional(),
      alias: z
        .string()
        .meta({ description: 'The name of the payee.', examples: ['Smyth and Co.'] })
        .exactOptional(),
      nsc: z
        .string()
        .meta({
          description: 'The sort code of the payee (for GBP payments)',
          examples: ['991199'],
        })
        .exactOptional(),
      accountNumber: z
        .string()
        .meta({
          description: 'The account number of the payee (for GBP payments)',
          examples: ['00000000'],
        })
        .exactOptional(),
      bic: z
        .string()
        .meta({ description: 'The BIC of the payee (for EUR payments)', examples: ['CPAYIE2D'] })
        .exactOptional(),
      iban: z
        .string()
        .meta({
          description: 'The IBAN of the payee (for EUR payments)',
          examples: ['IE76CPAY99119900000000'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type RelatedPartyPayee = z.infer<typeof RelatedPartyPayeeSchema>

export const RelatedPartyCardPaymentSchema = z.object({
  type: z.enum(['CARD_MERCHANT', 'CARD_ATM']).exactOptional(),
  cardMerchant: z
    .object({
      acquirerIdDe32: z
        .string()
        .meta({ examples: [6011329] })
        .exactOptional(),
      additionalAmtDe54: z.string().exactOptional(),
      authCodeDe38: z
        .string()
        .meta({ examples: ['177449'] })
        .exactOptional(),
      billAmt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [-1000] })
        .exactOptional(),
      billCcy: z
        .string()
        .meta({ examples: ['978'] })
        .exactOptional(),
      expiryDate: z.string().exactOptional(),
      mccCode: z
        .string()
        .meta({ examples: ['5521'] })
        .exactOptional(),
      merchIdDe42: z
        .string()
        .meta({ examples: [13152429] })
        .exactOptional(),
      merchNameDe43: z
        .string()
        .meta({ examples: ['ABC Coffee Shop'] })
        .exactOptional(),
      posDataDe61: z
        .string()
        .meta({ examples: [1000030037299999] })
        .exactOptional(),
      posTermnlDe41: z
        .string()
        .meta({ examples: ['80266721'] })
        .exactOptional(),
      posDataDe22: z
        .string()
        .meta({ examples: ['051'] })
        .exactOptional(),
      procCode: z
        .string()
        .meta({ examples: ['000000'] })
        .exactOptional(),
      respCodeDe39: z
        .string()
        .meta({ examples: ['00'] })
        .exactOptional(),
      retRefNoDe37: z
        .string()
        .meta({ examples: [10900006720] })
        .exactOptional(),
      statusCode: z
        .string()
        .meta({ examples: ['00'] })
        .exactOptional(),
      token: z
        .string()
        .meta({ examples: ['976307363'] })
        .exactOptional(),
      txnAmt4d: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1000] })
        .exactOptional(),
      txnCcy: z
        .string()
        .meta({ examples: ['978'] })
        .exactOptional(),
      txnCtry: z
        .string()
        .meta({ examples: ['IRL'] })
        .exactOptional(),
      txnDesc: z
        .string()
        .meta({ examples: ['ABC Coffee Shop'] })
        .exactOptional(),
      txnStatCode: z
        .string()
        .meta({ examples: ['A'] })
        .exactOptional(),
      txnType: z
        .string()
        .meta({ examples: ['A'] })
        .exactOptional(),
      additionalDataDe48: z
        .string()
        .meta({ examples: ['010X610500000'] })
        .exactOptional(),
      authorisedByGps: z
        .string()
        .meta({ examples: ['N'] })
        .exactOptional(),
      avsResult: z
        .string()
        .meta({ examples: ['N'] })
        .exactOptional(),
      mtId: z
        .string()
        .meta({ examples: ['0100'] })
        .exactOptional(),
      recordDataDe120: z.string().exactOptional(),
      additionalDataDe124: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type RelatedPartyCardPayment = z.infer<typeof RelatedPartyCardPaymentSchema>

export const RelatedPartySchema = z
  .xor([
    RelatedPartyFireAccountSchema,
    RelatedPartyExternalAccountSchema,
    RelatedPartyPayeeSchema,
    RelatedPartyCardPaymentSchema,
  ])
  .meta({ description: 'Details of the related third party involved in the transaction.' })

export type RelatedParty = z.infer<typeof RelatedPartySchema>

export const TransactionSchema = z.object({
  txnId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
      examples: [30157],
    })
    .exactOptional(),
  refId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the transaction.', examples: [26774] })
    .exactOptional(),
  ican: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
      examples: [1951],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  amountBeforeCharges: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Amount of the transaction before the fees and taxes were applied.',
      examples: [5000],
    })
    .exactOptional(),
  feeAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount of the fee, if any.', examples: [0] })
    .exactOptional(),
  taxAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
      examples: [0],
    })
    .exactOptional(),
  amountAfterCharges: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Net amount lodged or taken from the account after fees and charges were applied.',
      examples: [5000],
    })
    .exactOptional(),
  balance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      examples: [8500],
    })
    .exactOptional(),
  myRef: z
    .string()
    .meta({
      description: 'The comment/reference on the transaction',
      examples: ['Transfer to main account'],
    })
    .exactOptional(),
  yourRef: z
    .string()
    .meta({
      description:
        'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
      examples: ['From John Smith'],
    })
    .exactOptional(),
  date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date of the transaction', examples: ['2021-04-13T11:06:32.437Z'] })
    .exactOptional(),
  paymentRequestPublicCode: z
    .string()
    .meta({
      description: '(FOP payments only) The FOP Payment Code that was used to make this payment.',
      examples: ['1abcdefg'],
    })
    .exactOptional(),
  card: RelatedCardSchema.exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
      examples: ['WITHDRAWAL'],
    })
    .exactOptional(),
  dateAcknowledged: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2021-04-13T11:06:32.437Z'] })
    .exactOptional(),
  fxTradeDetails: FxTradeSchema.exactOptional(),
  batchItemDetails: BatchItemDetailsSchema.exactOptional(),
  directDebitDetails: DirectDebitDetailsSchema.exactOptional(),
  proprietarySchemeDetails: ProprietarySchemeDetailsSchema.exactOptional(),
  relatedParty: RelatedPartySchema.exactOptional(),
  eventUuid: z
    .string()
    .meta({
      description: 'An internal Fire reference for the transaction (UUID)',
      examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
    })
    .exactOptional(),
})

export type Transaction = z.infer<typeof TransactionSchema>

export const AccessTokenSchema = z.object({
  businessId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The business ID for the business.', examples: [248] })
    .exactOptional(),
  apiApplicationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the application you are using.', examples: [433] })
    .exactOptional(),
  expiry: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The expiry date and time for this token (ISO-8601).',
      examples: ['2020-10-22T07:48:56.460Z'],
    })
    .exactOptional(),
  permissions: z
    .array(z.string())
    .meta({
      description:
        'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
      examples: [['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS']],
    })
    .exactOptional(),
  accessToken: z
    .string()
    .meta({
      description: 'The App Bearer Access Token you can use in further API calls.',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
})

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const ApplicationSchema = z.object({
  applicationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the ID number of the API application', examples: [2404] })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'This is the name given to the API application by the fire.com user',
      examples: ['Account Information Test'],
    })
    .exactOptional(),
  clientId: z
    .string()
    .meta({
      description: 'This is the ID of client associated with the application',
      examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
    })
    .exactOptional(),
  refreshToken: z
    .string()
    .meta({
      description: 'This is the refresh token associated with the application',
      examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'This is whether or not the application is enabled for usage' })
    .exactOptional(),
  numberOfApprovalsRequired: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
      examples: [1],
    })
    .exactOptional(),
  numberOfPaymentApprovalsRequired: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
      examples: [1],
    })
    .exactOptional(),
  numberOfPayeeApprovalsRequired: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
      examples: [1],
    })
    .exactOptional(),
  isPayeeCheckEnabled: z
    .boolean()
    .meta({
      description:
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
    })
    .exactOptional(),
})

export type Application = z.infer<typeof ApplicationSchema>

export const AspspSchema = z.object({
  aspspUuid: z
    .string()
    .meta({
      description: 'The UUID associated with the ASPSP / bank.',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  alias: z
    .string()
    .meta({ description: 'The name of the ASPSP / bank.', examples: ['Demo Bank'] })
    .exactOptional(),
  logoUrl: z
    .string()
    .meta({
      description: "A link to the ASPSP / bank's logo in SVG format.",
      examples: ['https://assets.fire.com/pisp/demo.svg'],
    })
    .exactOptional(),
  country: z
    .object({
      code: z
        .string()
        .meta({
          description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
          examples: ['GB'],
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'The name of the country', examples: ['United Kingdom'] })
        .exactOptional(),
    })
    .exactOptional(),
  currency: z
    .object({
      code: z
        .string()
        .meta({ description: 'The three letter code for the currency.', examples: ['EUR'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'The name of the currency', examples: ['Euro'] })
        .exactOptional(),
    })
    .meta({ description: 'The currency.' })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date the ASPSP / bank was created.',
      examples: ['2019-08-22T07:48:56.460Z'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date the ASPSP / bank was last updated.',
      examples: ['2019-08-22T07:48:56.460Z'],
    })
    .exactOptional(),
})

export type Aspsp = z.infer<typeof AspspSchema>

export const NewBatchItemResponseSchema = z.object({
  batchItemUuid: z
    .string()
    .meta({
      description:
        'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
      examples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
    })
    .exactOptional(),
})

export type NewBatchItemResponse = z.infer<typeof NewBatchItemResponseSchema>

export const ApiErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error Code', examples: [50051] })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message',
      examples: ['Sorry, we are unable to proceed with your request.'],
    })
    .exactOptional(),
})

export type ApiError = z.infer<typeof ApiErrorSchema>

export const BatchApproverSchema = z.object({
  approvals: z
    .array(
      z.object({
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'User id assigned by fire.com', examples: [3138] })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({ description: 'User email address', examples: ['jane.doe@example.com'] })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        mobileNumber: z
          .string()
          .meta({ examples: [353871234567] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['PENDING_APPROVAL'] })
          .exactOptional(),
        lastUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
            examples: ['2021-04-04T10:48:53.540Z'],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type BatchApprover = z.infer<typeof BatchApproverSchema>

export const AuthenticationDataSchema = z.object({
  clientId: z
    .string()
    .meta({
      description: 'The Client ID for this API Application',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  refreshToken: z
    .string()
    .meta({
      description: 'The Refresh Token for this API Application',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  nonce: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
      examples: [728345638475],
    })
    .exactOptional(),
  grantType: z
    .literal('AccessToken')
    .meta({
      description:
        'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
    })
    .exactOptional(),
  clientSecret: z
    .string()
    .meta({
      description:
        'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
})

export type AuthenticationData = z.infer<typeof AuthenticationDataSchema>

export const BatchItemBankTransferSchema = z.object({
  batchItemUuid: z
    .string()
    .meta({
      description: 'A UUID for this item.',
      examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    })
    .exactOptional(),
  status: z.enum(['Submitted', 'Removed', 'Suceeded', 'Failed']).exactOptional(),
  result: z
    .object({
      code: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [500001] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['SUCCESS'] })
        .exactOptional(),
    })
    .meta({ description: 'The outcome of the attempted transaction.' })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  icanFrom: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Fire account ID of the source account.', examples: [2150] })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount of funds to send. In cent or pence', examples: [10000] })
    .exactOptional(),
  myRef: z
    .string()
    .meta({
      description: 'The reference on the transaction.',
      examples: ['Testing a transfer via batch'],
    })
    .exactOptional(),
  yourRef: z
    .string()
    .meta({
      description: 'The reference on the transaction.',
      examples: ['Testing a transfer via batch'],
    })
    .exactOptional(),
  refId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      examples: [123782],
    })
    .exactOptional(),
  payeeType: z
    .enum(['ACCOUNT_DETAILS', 'PAYEE_ID'])
    .meta({ description: 'The type of payee information' })
    .exactOptional(),
  payeeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID for the named payee', examples: [1234567] })
    .exactOptional(),
  destIban: z
    .string()
    .meta({ description: "The IBAN for the payee's account", examples: ['IE63CPAYXXXXXXX792562'] })
    .exactOptional(),
  destAccountHolderName: z
    .string()
    .meta({ description: "The payee's name", examples: ['John Doe'] })
    .exactOptional(),
  payeeCheckStatus: z
    .enum(['FULL_MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNABLE_TO_MATCH'])
    .meta({ description: 'The status of the VoP check for this payee' })
    .exactOptional(),
  payeeCheckPartialMatchName: z
    .string()
    .meta({
      description:
        'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
      examples: ['John do'],
    })
    .exactOptional(),
})

export type BatchItemBankTransfer = z.infer<typeof BatchItemBankTransferSchema>

export const PayeeCheckSchema = z.object({
  countFullMatch: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  countPartialMatch: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  countNoMatch: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  countUnableToMatch: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The number of payees on which a VoP check was not completed',
      examples: [1],
    })
    .exactOptional(),
  countPending: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of payees awaiting a VoP check result', examples: [1] })
    .exactOptional(),
})

export type PayeeCheck = z.infer<typeof PayeeCheckSchema>

export const BatchSchema = z.object({
  batchUuid: z
    .string()
    .meta({
      description: 'A UUID for this item.',
      examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    })
    .exactOptional(),
  type: z
    .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'])
    .meta({ description: 'The type of the batch - can be one of the listed enums' })
    .exactOptional(),
  status: z
    .enum([
      'PENDING_APPROVAL',
      'REJECTED',
      'COMPLETE',
      'OPEN',
      'CANCELLED',
      'PENDING_PARENT_BATCH_APPROVAL',
      'READY_FOR_PROCESSING',
      'PROCESSING',
    ])
    .meta({ description: 'status of the batch object', examples: ['COMPLETE'] })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({
      description:
        'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
      examples: ['Payment API'],
    })
    .exactOptional(),
  batchName: z
    .string()
    .meta({
      description: 'An optional name you give to the batch at creation time',
      examples: ['January 2018 Payroll'],
    })
    .exactOptional(),
  jobNumber: z
    .string()
    .meta({
      description:
        'An optional job number you can give to the batch to help link it to your own system.',
      examples: ['2018-01-PR'],
    })
    .exactOptional(),
  callbackUrl: z
    .string()
    .meta({
      description: 'An optional POST URL that all events for this batch will be sent to.',
      examples: ['https://my.webserver.com/cb/payroll'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description: 'All payments in the batch must be the same currency.',
      examples: ['EUR, GBP, USD'],
    })
    .exactOptional(),
  numberOfItemsSubmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'A count of the number of items in the batch', examples: [1] })
    .exactOptional(),
  valueOfItemsSubmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'A sum of the value of items in the batch. Specified in pence or cent.',
      examples: [10000],
    })
    .exactOptional(),
  numberOfItemsFailed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Once processed, a count of the number of items that didn’t process successfully.',
      examples: [0],
    })
    .exactOptional(),
  valueOfItemsFailed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
      examples: [0],
    })
    .exactOptional(),
  numberOfItemsSucceeded: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Once processed, a count of the number of items that processed successfully.',
      examples: [1],
    })
    .exactOptional(),
  valueOfItemsSucceeded: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
      examples: [10000],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  payeeChecks: PayeeCheckSchema.exactOptional(),
})

export type Batch = z.infer<typeof BatchSchema>

export const NewCardResponseSchema = z.object({
  cardId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [51] })
    .exactOptional(),
  maskedPan: z
    .string()
    .meta({ examples: ['537455******1111'] })
    .exactOptional(),
  expiryDate: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2019-01-31T00:00:00.000Z'] })
    .exactOptional(),
  status: z
    .enum(['CREATED_ACTIVE', 'CREATED_INACTIVE'])
    .meta({ examples: ['CREATED_ACTIVE'] })
    .exactOptional(),
})

export type NewCardResponse = z.infer<typeof NewCardResponseSchema>

export const NewCardSchema = z.object({
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [3245] })
    .exactOptional(),
  cardPin: z
    .string()
    .meta({ examples: [5345] })
    .exactOptional(),
  eurIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [2150] })
    .exactOptional(),
  gbpIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [2152] })
    .exactOptional(),
  addressType: z
    .enum(['HOME', 'BUSINESS'])
    .meta({ examples: ['BUSINESS'] })
    .exactOptional(),
  acceptFeesAndCharges: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type NewCard = z.infer<typeof NewCardSchema>

export const CardSchema = z.object({
  blocked: z
    .boolean()
    .meta({ description: 'Whether the card is blocked or not', examples: [false] })
    .exactOptional(),
  cardId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'card id assigned by fire.com', examples: [51] })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date-time the card was created',
      examples: ['2017-01-19T16:38:15.803Z'],
    })
    .exactOptional(),
  emailAddress: z
    .string()
    .meta({ description: 'card user email address', examples: ['user@example.com'] })
    .exactOptional(),
  expiryDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'card expiry date', examples: ['2019-01-31T00:00:00.000Z'] })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ description: 'card user first name', examples: ['John'] })
    .exactOptional(),
  lastName: z
    .string()
    .meta({ description: 'card user last name', examples: ['Doe'] })
    .exactOptional(),
  eurIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier for the eur fire.com account (assigned by fire.com)',
      examples: [2150],
    })
    .exactOptional(),
  gbpIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier for the gbp fire.com account (assigned by fire.com)',
      examples: [2152],
    })
    .exactOptional(),
  maskedPan: z
    .string()
    .meta({ description: 'card number (masked)', examples: ['537455******1111'] })
    .exactOptional(),
  provider: z
    .literal('MASTERCARD')
    .meta({ description: 'card provider', examples: ['MASTERCARD'] })
    .exactOptional(),
  status: z
    .enum(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED'])
    .meta({ description: 'card status', examples: ['LIVE'] })
    .exactOptional(),
  statusReason: z
    .enum(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED'])
    .meta({ description: 'reason for card status', examples: ['LOST_CARD'] })
    .exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'card user id assigned by fire.com', examples: [3138] })
    .exactOptional(),
})

export type Card = z.infer<typeof CardSchema>

export const CountrySchema = z.object({
  code: z
    .string()
    .meta({
      description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
      examples: ['GB'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The name of the country', examples: ['United Kingdom'] })
    .exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const DirectDebitSchema = z.object({
  directDebitUuid: z
    .string()
    .meta({
      description: 'The UUID for the direct debit payment',
      examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
      examples: ['RECEIVED'],
    })
    .exactOptional(),
  type: z
    .enum(['FIRST_COLLECTION', 'ONGOING_COLLECTION', 'REPRESENTED_COLLECTION', 'FINAL_COLLECTION'])
    .meta({ description: 'The type of the direct debit.', examples: ['FIRST_COLLECTION'] })
    .exactOptional(),
  mandateUUid: z
    .string()
    .meta({
      description: 'The UUID for the mandate',
      examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
    })
    .exactOptional(),
  originatorReference: z
    .string()
    .meta({ description: 'Set by party who sets up the direct debit.', examples: ['VODA-123456'] })
    .exactOptional(),
  originatorName: z
    .string()
    .meta({
      description: 'The creator of the party who sets up the direct debit.',
      examples: ['Vodafone PLC'],
    })
    .exactOptional(),
  originatorAlias: z
    .string()
    .meta({
      description: 'The Alias of the party who sets up the direct debit.',
      examples: ['Three'],
    })
    .exactOptional(),
  directDebitReference: z
    .string()
    .meta({ description: 'The direct debit reference.', examples: ['VODA-ABC453-1'] })
    .exactOptional(),
  targetIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The ican of your fire account that the money was taken from',
      examples: [42],
    })
    .exactOptional(),
  targetPayeeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The payee that was created when the DD was processed', examples: [12] })
    .exactOptional(),
  isDDIC: z
    .boolean()
    .meta({
      description:
        'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
      examples: [false],
    })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Value of the payment', examples: [100] })
    .exactOptional(),
  schemeRejectReason: z
    .string()
    .meta({ description: 'Reason why rejected', examples: ['eg. Instruction cancelled by payer'] })
    .exactOptional(),
  schemeRejectReasonCode: z
    .enum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B'])
    .meta({
      description:
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      examples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
})

export type DirectDebit = z.infer<typeof DirectDebitSchema>

export const DirectDebitByMandateUUIDSchema = z.object({
  mandateUuid: z
    .string()
    .meta({
      description: 'The UUID for the mandate',
      examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
      examples: ['RECEIVED'],
    })
    .exactOptional(),
  originatorReference: z
    .string()
    .meta({ description: 'Set by party who sets up the direct debit.', examples: ['VODA-123456'] })
    .exactOptional(),
  originatorName: z
    .string()
    .meta({
      description: 'The creator of the party who sets up the direct debit.',
      examples: ['Vodafone PLC'],
    })
    .exactOptional(),
  originatorAlias: z
    .string()
    .meta({
      description: 'The alias of the party who sets up the direct debit.',
      examples: ['Vodafone PLC Alias'],
    })
    .exactOptional(),
  originatorLogoUrlSmall: z
    .string()
    .meta({
      description: 'Logo url from party who sets up the direct debit.',
      examples: ['originatorLogoSmall'],
    })
    .exactOptional(),
  originatorLogoUrlLarge: z
    .string()
    .meta({
      description: 'Logo url from party who sets up the direct debit.',
      examples: ['originatorLogoLarge'],
    })
    .exactOptional(),
  mandateReference: z
    .string()
    .meta({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] })
    .exactOptional(),
  alias: z
    .string()
    .meta({ description: 'The name of the alias', examples: ['Vodaphone'] })
    .exactOptional(),
  targetIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Identifier for the fire.com account (assigned by fire.com)',
      examples: [1],
    })
    .exactOptional(),
  numberOfDirectDebitCollected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of direct debits collected', examples: [2] })
    .exactOptional(),
  valueOfDirectDebitCollected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value of direct debits collected', examples: [2] })
    .exactOptional(),
  latestDirectDebitAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value of largest direct debit collected', examples: [2] })
    .exactOptional(),
  latestDirectDebitDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date of latest direct debit collected',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  fireRejectionReason: z
    .enum([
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
    ])
    .meta({
      description: 'Rejection reason if transaction is rejected',
      examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
    })
    .exactOptional(),
  schemeRejectReason: z
    .string()
    .meta({ description: 'Reason why rejected', examples: ['eg. Instruction cancelled by payer'] })
    .exactOptional(),
  schemeRejectReasonCode: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
      z.literal('B'),
      z.literal('C'),
      z.literal('F'),
      z.literal('G'),
      z.literal('H'),
      z.literal('O'),
      z.literal('K'),
    ])
    .meta({
      description:
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      examples: ['for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K'],
    })
    .exactOptional(),
  fireCancelReason: z
    .enum([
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
    ])
    .meta({ description: 'Reason why canceled', examples: ['REFRER_TO_CUSTOMER'] })
    .exactOptional(),
  schemeCancelReason: z
    .string()
    .meta({
      description: 'Reason for cancelation',
      examples: ['e.g. Instruction cancelled by payer'],
    })
    .exactOptional(),
  schemeCancelReasonCode: z
    .string()
    .meta({
      description:
        'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateRejected: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was rejected. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCompleted: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCancelled: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
})

export type DirectDebitByMandateUUID = z.infer<typeof DirectDebitByMandateUUIDSchema>

export const InternalTransferBatchItemSchema = z.object({
  icanFrom: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The account ID for the fire.com account the funds are taken from',
      examples: [2001],
    })
    .exactOptional(),
  icanTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The account ID for the fire.com account the funds are directed to',
      examples: [3221],
    })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [10000],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'The reference on the transaction',
      examples: ['Moving funds to Operating Account'],
    })
    .exactOptional(),
})

export type InternalTransferBatchItem = z.infer<typeof InternalTransferBatchItemSchema>

export const InternationalTransferBatchItemSchema = z.object({
  icanFrom: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The Fire account ID for the fire.com account the funds are taken from.',
      examples: [2001],
    })
    .exactOptional(),
  payeeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the existing payee', examples: [15002] })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [500],
    })
    .exactOptional(),
  myRef: z
    .string()
    .meta({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      examples: ['Payment to John Smith for Consultancy in device.'],
    })
    .exactOptional(),
  yourRef: z
    .string()
    .meta({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      examples: ['ACME LTD - INV 23434'],
    })
    .exactOptional(),
  paymentReason: z
    .string()
    .meta({
      description:
        'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      examples: ['Invoice Payment, Salary/Dividend Payment'],
    })
    .exactOptional(),
})

export type InternationalTransferBatchItem = z.infer<typeof InternationalTransferBatchItemSchema>

export const MandateSchema = z.object({
  mandateUuid: z
    .string()
    .meta({
      description: 'The UUID for the mandate',
      examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
      examples: ['RECIEVED'],
    })
    .exactOptional(),
  originatorReference: z
    .string()
    .meta({ description: 'Set by party who sets up the direct debit.', examples: ['VODA-123456'] })
    .exactOptional(),
  originatorName: z
    .string()
    .meta({
      description: 'The creator of the party who sets up the direct debit.',
      examples: ['Vodafone PLC'],
    })
    .exactOptional(),
  originatorAlias: z
    .string()
    .meta({ description: 'The name of the alias', examples: ['Vodaphone PLC'] })
    .exactOptional(),
  originatorLogoUrlSmall: z
    .string()
    .meta({
      description: 'Logo url from party who sets up the direct debit.',
      examples: ['originatorLogoSmall'],
    })
    .exactOptional(),
  originatorLogoUrlLarge: z
    .string()
    .meta({
      description: 'Logo url from party who sets up the direct debit.',
      examples: ['originatorLogoLarge'],
    })
    .exactOptional(),
  mandateReference: z
    .string()
    .meta({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] })
    .exactOptional(),
  alias: z
    .string()
    .meta({ description: 'The name of the alias', examples: ['Vodaphone'] })
    .exactOptional(),
  targetIcan: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Identifier for the fire.com account (assigned by fire.com)',
      examples: [1],
    })
    .exactOptional(),
  numberOfDirectDebitCollected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of direct debits collected', examples: [2] })
    .exactOptional(),
  valueOfDirectDebitCollected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value of direct debits collected', examples: [2] })
    .exactOptional(),
  latestDirectDebitAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value of largest direct debit collected', examples: [2] })
    .exactOptional(),
  latestDirectDebitDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date of latest direct debit collected',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  fireRejectionReason: z
    .enum([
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
    ])
    .meta({
      description: 'Rejection reason if transaction is rejected',
      examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
    })
    .exactOptional(),
  schemeCancelReason: z
    .string()
    .meta({
      description: 'Reason for cancelation',
      examples: ['e.g. Instruction cancelled by payer'],
    })
    .exactOptional(),
  schemeCancelReasonCode: z
    .string()
    .meta({
      description:
        'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCompleted: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
  dateCancelled: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      examples: ['2016-12-15T22:56:05.937Z'],
    })
    .exactOptional(),
})

export type Mandate = z.infer<typeof MandateSchema>

export const MobileApplicationSchema = z.object({
  businessUserId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Business user ID', examples: ['14059'] })
    .exactOptional(),
  mobileApplicationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Mobile application id for user.', examples: ['18967'] })
    .exactOptional(),
  clientID: z
    .string()
    .meta({ description: 'Client ID of user.', examples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'] })
    .exactOptional(),
  status: z
    .enum(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT'])
    .meta({ description: 'Status of user' })
    .exactOptional(),
  deviceName: z
    .enum(['iPhone', 'Android', 'Other'])
    .meta({ description: 'type of device.' })
    .exactOptional(),
  OS: z
    .enum(['Android', 'IOS', 'OTHER'])
    .meta({ description: 'Operating system of device.' })
    .exactOptional(),
  deviceOSVersion: z
    .string()
    .meta({ description: 'OS version for device.', examples: ['14.4'] })
    .exactOptional(),
})

export type MobileApplication = z.infer<typeof MobileApplicationSchema>

export const NewApiApplicationSchema = z.object({
  applicationName: z
    .string()
    .meta({
      description: 'A name for the API Application to help you identify it',
      examples: ['Batch Processing API'],
    })
    .exactOptional(),
  numberOfPaymentApprovalsRequired: z
    .int()
    .meta({
      description: 'Number of approvals required to process a payment in a batch',
      examples: [1],
    })
    .exactOptional(),
  numberOfPayeeApprovalsRequired: z
    .int()
    .meta({
      description: 'Number of approvals required to create a payee in a batch',
      examples: [1],
    })
    .exactOptional(),
  isPayeeCheckEnabled: z
    .boolean()
    .meta({
      description:
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
    })
    .exactOptional(),
  permissions: z
    .array(z.string())
    .meta({
      description: 'The list of permissions required',
      examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
    })
    .exactOptional(),
})

export type NewApiApplication = z.infer<typeof NewApiApplicationSchema>

export const NewBatchResponseSchema = z.object({
  batchUuid: z
    .string()
    .meta({
      description: 'A UUID for this item.',
      examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    })
    .exactOptional(),
})

export type NewBatchResponse = z.infer<typeof NewBatchResponseSchema>

export const NewBatchSchema = z.object({
  type: z
    .enum(['BANK_TRANSFER', 'INTERNAL_TRANSFER', 'INTERNATIONAL_TRANSFER'])
    .meta({ description: 'The type of the batch - can be one of the listed 3' })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
      examples: ['EUR'],
    })
    .exactOptional(),
  batchName: z
    .string()
    .meta({
      description: 'An optional name you give to the batch at creation time.',
      examples: ['January 2018 Payroll'],
    })
    .exactOptional(),
  jobNumber: z
    .string()
    .meta({
      description:
        'An optional job number you can give to the batch to help link it to your own system.',
      examples: ['2022-01-PR'],
    })
    .exactOptional(),
  callbackUrl: z
    .string()
    .meta({
      description: 'An optional POST URL that all events for this batch will be sent to.',
      examples: ['https://my.webserver.com/cb/payroll'],
    })
    .exactOptional(),
  isInstant: z
    .boolean()
    .meta({
      description:
        'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
      examples: [true],
    })
    .exactOptional(),
})

export type NewBatch = z.infer<typeof NewBatchSchema>

export const OrderDetailsSchema = z.object({
  merchantNumber: z
    .string()
    .meta({ description: 'Your Merchant Number (if applicable).', examples: ['1234567'] })
    .exactOptional(),
  orderId: z
    .string()
    .meta({
      description:
        'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
      examples: ['6c28a47d-4502-4111'],
    })
    .exactOptional(),
  productId: z
    .string()
    .meta({
      description: 'Use this field to store a product id for the transaction (for example).',
      examples: ['ZFDAA-1221'],
    })
    .exactOptional(),
  customerNumber: z
    .string()
    .meta({
      description: 'Use this field to store a customer number for the transaction (for example).',
      examples: ['123645'],
    })
    .exactOptional(),
  variableReference: z
    .string()
    .meta({
      description:
        'Use this field to store any other reference for the transaction (for example, a phone number).',
      examples: ['John Doe'],
    })
    .exactOptional(),
  comment1: z
    .string()
    .meta({
      description: 'This is your own comment for the transaction.',
      examples: ['Additional comments about the transaction'],
    })
    .exactOptional(),
  comment2: z
    .string()
    .meta({
      description: 'This is your own comment for the transaction.',
      examples: ['Additional comments about the transaction'],
    })
    .exactOptional(),
  merchantCustomerIdentification: z
    .string()
    .meta({
      description: 'This is a reference you use to uniquely identify each of your customers.',
      examples: ['CustNum-303863544'],
    })
    .exactOptional(),
  deliveryAddressLine1: z
    .string()
    .meta({ description: 'The first line of the delivery address.', examples: ['12 The Street'] })
    .exactOptional(),
  deliveryAddressLine2: z
    .string()
    .meta({ description: 'The second line of the delivery address.', examples: ['The Way'] })
    .exactOptional(),
  deliveryCity: z
    .string()
    .meta({ description: 'Delivery address city', examples: ['London'] })
    .exactOptional(),
  deliveryPostCode: z
    .string()
    .meta({ description: 'Delivery address post code', examples: ['EC15155'] })
    .exactOptional(),
  deliveryCountry: z
    .string()
    .meta({ description: '2-digit code for the country', examples: ['GB'] })
    .exactOptional(),
})

export type OrderDetails = z.infer<typeof OrderDetailsSchema>

export const NewPaymentRequestSchema = z.object({
  currency: z
    .enum(['EUR', 'GBP'])
    .meta({
      description:
        'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
    }),
  type: z.literal('OTHER').meta({ description: 'The type of Fire Open Payment that was created' }),
  icanTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      examples: [42],
    }),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [1000],
    })
    .exactOptional(),
  myRef: z
    .string()
    .meta({ description: 'An internal description of the request.', examples: ['Fees'] }),
  description: z
    .string()
    .meta({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      examples: ['Gym Fees Oct 2020'],
    }),
  maxNumberPayments: z
    .int()
    .meta({
      description:
        'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      examples: [1],
    })
    .exactOptional(),
  expiry: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'This is the expiry of the payment request. After this time, the payment cannot be paid.',
      examples: ['2020-10-22T07:48:56.460Z'],
    })
    .exactOptional(),
  returnUrl: z
    .string()
    .meta({
      description:
        'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
      examples: ['https://example.com/callback'],
    })
    .exactOptional(),
  orderDetails: OrderDetailsSchema.exactOptional(),
  collectFields: z
    .string()
    .meta({
      description:
        "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      examples: ['ADDRESS|REFERENCE|COMMENT1'],
    })
    .exactOptional(),
  mandatoryFields: z
    .string()
    .meta({
      description:
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      examples: ['ADDRESS|REFERENCE|COMMENT1'],
    })
    .exactOptional(),
  additionalFields: z
    .string()
    .meta({
      description:
        'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
      examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
    })
    .exactOptional(),
})

export type NewPaymentRequest = z.infer<typeof NewPaymentRequestSchema>

export const PayeeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Identifier for the fire.com payee bank account (assigned by fire.com).',
      examples: [742],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  status: z
    .enum(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED'])
    .meta({
      description:
        "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
      examples: ['LIVE'],
    })
    .exactOptional(),
  accountName: z
    .string()
    .meta({
      description:
        'The alias attributed to the payee, usually set by the user when creating the payee.',
      examples: ['Joe'],
    })
    .exactOptional(),
  accountHolderName: z
    .string()
    .meta({ description: 'The name on the payee bank account.', examples: ['Joe Bloggs'] })
    .exactOptional(),
  bic: z
    .string()
    .meta({ description: 'The BIC of the account if currency is EUR.', examples: ['BOFIIE2DXXX'] })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description: 'The IBAN of the account if currency is EUR.',
      examples: ['IE86BOFI90535211111111'],
    })
    .exactOptional(),
  nsc: z
    .string()
    .meta({ description: 'The Sort Code of the account if currency is GBP.', examples: ['998822'] })
    .exactOptional(),
  accountNumber: z
    .string()
    .meta({
      description: 'The Account Number of the account if currency is GBP.',
      examples: ['12345678'],
    })
    .exactOptional(),
  combinedAccountNumbers: z
    .string()
    .meta({
      description: 'BIC and IBAN for domestic payees. Account numbers for international payees',
    })
    .exactOptional(),
  createdBy: z
    .enum([
      'CUSTOMER',
      'LODGEMENT',
      'DIRECT_DEBIT',
      'OPEN_BANKING',
      'FIRE_OPEN_PAYMENT',
      'FIRE_DIRECT',
      'PAYMENT_ORIGINATING_OVERSEAS',
    ])
    .meta({ description: 'The creation source of the payee.', examples: ['CUSTOMER'] })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date the payee was created. ISO Date Time.',
      examples: ['2019-08-22T07:48:56.460Z'],
    })
    .exactOptional(),
  sepaInstReachable: z
    .boolean()
    .meta({
      description:
        "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
    })
    .exactOptional(),
})

export type Payee = z.infer<typeof PayeeSchema>

export const ToSchema = z.object({
  type: z
    .enum(['FIRE_ACCOUNT', 'WITHDRAWAL_ACCOUNT'])
    .meta({ description: 'the type of destination account.', examples: ['FIRE_ACCOUNT'] })
    .exactOptional(),
  account: RelatedPartyFireAccountSchema.exactOptional(),
})

export type To = z.infer<typeof ToSchema>

export const PaymentRequestPaymentSchema = z.object({
  type: z
    .literal('OTHER')
    .meta({ description: 'The type of Fire Open Payment that was created' })
    .exactOptional(),
  paymentRequestCode: z
    .string()
    .length(8)
    .meta({
      description: 'The code that was returned when you created the payment request.',
      examples: ['1234abcd'],
    })
    .exactOptional(),
  transactionType: z
    .enum(['REFUND_REQUEST', 'PAYMENT'])
    .meta({ description: 'The type of payment request payment' })
    .exactOptional(),
  endToEndId: z
    .string()
    .meta({
      description: 'The unique Open Banking payment ID assigned to this payment.',
      examples: ['FIRE1234567890'],
    })
    .exactOptional(),
  paymentUuid: z
    .string()
    .meta({
      description: 'A unique id for the transaction.',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  relatedPaymentUuid: z
    .string()
    .meta({
      description: 'The original payment that this payment is linked to',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  status: z
    .enum([
      'AWAITING_AUTHORISATION',
      'AUTHORISED',
      'AWAITING_MULTI_AUTHORISATION',
      'NOT_AUTHORISED',
      'SETTLED',
      'REJECTED',
      'ACCEPTED',
      'RECEIVED',
      'FUNDS_CONFIRMED',
    ])
    .meta({ description: 'The status of the transaction' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'The reason for the refund.', examples: ['Gym Closed for repairs.'] })
    .exactOptional(),
  amountBeforeCharges: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [1000],
    })
    .exactOptional(),
  feeAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The fee for the payment', examples: [1000] })
    .exactOptional(),
  amountAfterCharges: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [1000],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  myRef: z
    .string()
    .meta({ description: 'An internal description of the request.', examples: ['Fees'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      examples: ['Gym Fees Oct 2020'],
    })
    .exactOptional(),
  returnUrl: z
    .string()
    .meta({
      description:
        'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
      examples: ['https://example.com/callback'],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .meta({
      description:
        'A URL to be called in the background with the details of the payment after the payment is complete',
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  relatedAccountTxnId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The ID of the related transaction in your fire account.',
      examples: [41234],
    })
    .exactOptional(),
  relatedPayeeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the payee making the payment.', examples: [41234] })
    .exactOptional(),
  dateFundsReceived: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date the funds were received into your fire account.',
      examples: ['2020-10-22T07:48:56.460Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'This is the date the payment was initiated.',
      examples: ['2020-10-22T07:48:56.460Z'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date payment was last updated.',
      examples: ['2019-08-22T07:48:56.460Z'],
    })
    .exactOptional(),
  orderDetails: OrderDetailsSchema.exactOptional(),
  to: ToSchema.exactOptional(),
  bank: AspspSchema.exactOptional(),
  domesticPaymentId: z
    .string()
    .meta({
      description: 'The ID assigned by the ASPSP to this payment.',
      examples: ['sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf'],
    })
    .exactOptional(),
  allowFopReceipt: z
    .boolean()
    .meta({
      description: 'whether or not a receipt option was offered to the payer.',
      examples: [true],
    })
    .exactOptional(),
})

export type PaymentRequestPayment = z.infer<typeof PaymentRequestPaymentSchema>

export const PaymentRequestResponseSchema = z.object({
  code: z
    .string()
    .length(8)
    .meta({
      description:
        'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
      examples: ['1234abcd'],
    })
    .exactOptional(),
  type: z
    .literal('OTHER')
    .meta({ description: 'The type of Fire Open Payment that was created.' })
    .exactOptional(),
})

export type PaymentRequestResponse = z.infer<typeof PaymentRequestResponseSchema>

export const PaymentRequestSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The code of the payment request called', examples: ['1234abcd'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of Payment Request', examples: ['OTHER'] })
    .exactOptional(),
  direction: z
    .string()
    .meta({ description: 'The direction of the payment request', examples: ['SENT'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the payment request', examples: ['ACTIVE'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency the payment request was sent in', examples: ['GBP'] })
    .exactOptional(),
  accountName: z
    .string()
    .meta({
      description: 'The account associated with the payment request',
      examples: ['Sterling Account'],
    })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The amount of funds associated with the payment request',
      examples: [1000],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description added to the payment request', examples: ['test'] })
    .exactOptional(),
  myRef: z
    .string()
    .meta({ description: 'The reference added to the payment request', examples: ['test'] })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date that the payment request was created',
      examples: ['2019-08-22T07:48:56.460Z'],
    })
    .exactOptional(),
  icanTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ican associated with the payment request', examples: [1234] })
    .exactOptional(),
  orderDetails: OrderDetailsSchema.exactOptional(),
  countTimesViewedPaymentDetailsPage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the Payment Details page was viewed' })
    .exactOptional(),
  countTimesViewedSelectBankPage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the Select Bank page was viewed' })
    .exactOptional(),
  countTimesViewedConsentPage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the Consent page was viewed' })
    .exactOptional(),
  countTimesViewedResponsePage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the Response page was viewed' })
    .exactOptional(),
  countTimesConsented: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the payment request was consented to' })
    .exactOptional(),
  countTimesAuthorised: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the payment request was authorised' })
    .exactOptional(),
  totalAmountAuthorised: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount the payment request was authorised for' })
    .exactOptional(),
  countTimesPaid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of the times the payment request was paid' })
    .exactOptional(),
  totalAmountPaid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The total amount paid via the payment request' })
    .exactOptional(),
})

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const PermissionSchema = z.object({
  name: z
    .enum([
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
    ])
    .meta({ description: 'Name of Permission allowed' })
    .exactOptional(),
  requiresElevatedPrivilege: z.boolean().exactOptional(),
})

export type Permission = z.infer<typeof PermissionSchema>

export const UserSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The User ID for this User', examples: [14059] })
    .exactOptional(),
  emailAddress: z
    .string()
    .meta({ description: 'email address for user', examples: ['user@example.com'] })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ description: 'User first name', examples: ['Colm'] })
    .exactOptional(),
  lastName: z
    .string()
    .meta({ description: 'User second name', examples: ['User'] })
    .exactOptional(),
  mobileNumber: z
    .string()
    .meta({ description: 'User mobile number', examples: ['+353871234567'] })
    .exactOptional(),
  role: z
    .enum(['ADMIN', 'FULL_USER', 'PAYMENT_ONLY_USER', 'PAYEE_MANAGEMENT', 'READ_ONLY', 'CARD_ONLY'])
    .meta({ description: 'User role' })
    .exactOptional(),
  status: z
    .enum(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT'])
    .meta({ description: 'Status of user' })
    .exactOptional(),
  lastlogin: z
    .string()
    .meta({
      description: 'Timestamp on when user last logged in.',
      examples: ['2012-01-20T11:21:35.000Z'],
    })
    .exactOptional(),
  userCvl: z
    .string()
    .meta({ description: 'Users Cvl type ID (shows up when status is LIVE)', examples: ['FULL'] })
    .exactOptional(),
  mobileApplicationDetails: MobileApplicationSchema.exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const NewWebhookSchema = z.object({
  webhookUrl: z
    .url()
    .meta({ examples: ['https://example.com/callback'] })
    .exactOptional(),
  webhookEvents: z
    .array(
      z
        .enum([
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
        ])
        .meta({ examples: ['LODGEMENT'] }),
    )
    .exactOptional(),
})

export type NewWebhook = z.infer<typeof NewWebhookSchema>

export const AccountConfigurationSchema = z.object({
  accountName: z
    .string()
    .meta({
      description: 'This is the name the account will be updated to.',
      examples: ['John Doe'],
    })
    .exactOptional(),
})

export type AccountConfiguration = z.infer<typeof AccountConfigurationSchema>

export const ActivitySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Identifier for the fire.com account (assigned by fire.com)',
      examples: [7448413],
    })
    .exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'User id assigned by fire.com', examples: [3138] })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Type of the activity' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'String describing activity', examples: ['You paid John Doe'] })
    .exactOptional(),
  relatedIp: z
    .string()
    .meta({ description: 'IP address related to acivity', examples: ['“89.101.154.45”'] })
    .exactOptional(),
  dateCreated: z
    .string()
    .meta({ description: 'Date activity was created', examples: ['“2024-09-10T09:40:54.190Z”'] })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const AddressSchema = z.object({
  type: z
    .enum(['HOME', 'BUSINESS'])
    .meta({ description: 'The type of address this is for the user' })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'This is the 1st line of the address', examples: ['1, Road 1'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'This is the city listed for the address', examples: ['Dublin'] })
    .exactOptional(),
  country: CountrySchema.exactOptional(),
  postcode: z
    .string()
    .meta({ description: 'This is the postcode listed for the address', examples: ['D01 E100'] })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const BusinessAddressSchema = z.object({
  type: z
    .string()
    .meta({ description: 'This is the type of account the sender holds', examples: ['BUSINESS'] })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'This is the address of the sender', examples: ['1, 1 street, Dublin'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'This is the city the sender lives in', examples: ['Dublin 1'] })
    .exactOptional(),
  country: CountrySchema.exactOptional(),
})

export type BusinessAddress = z.infer<typeof BusinessAddressSchema>

export const FeeRuleFixedAmountSchema = z.object({
  feeRuleId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the rule', examples: [25816] })
    .exactOptional(),
  fixedAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the fixed amount for the fee for each event', examples: [29] })
    .exactOptional(),
})

export type FeeRuleFixedAmount = z.infer<typeof FeeRuleFixedAmountSchema>

export const FeeRuleMaxMinSchema = z.object({
  feeRuleId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the rule', examples: [25816] })
    .exactOptional(),
  minimumAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'This is the minimum fee amount that can be charged for an event',
      examples: [10],
    })
    .exactOptional(),
  maximumAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'This is the maximum fee amount that can be charged for an event',
      examples: [29],
    })
    .exactOptional(),
  fixedPercentage4d: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'This is the fixed % amount of a transaction the fee can be',
      examples: [1000],
    })
    .exactOptional(),
})

export type FeeRuleMaxMin = z.infer<typeof FeeRuleMaxMinSchema>

export const FeeRuleSchema = z
  .xor([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema])
  .meta({ description: 'The rules around the fee being applied' })

export type FeeRule = z.infer<typeof FeeRuleSchema>

export const BusinessServiceSchema = z.object({
  service: z
    .enum([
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
    ])
    .meta({ description: 'The service type of the action' })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  feeRule: FeeRuleSchema.exactOptional(),
})

export type BusinessService = z.infer<typeof BusinessServiceSchema>

export const FxRateSchema = z.object({
  provider: z
    .string()
    .meta({ description: 'The FX transfer provider', examples: ['TCC'] })
    .exactOptional(),
  buyCurrency: z
    .string()
    .meta({ description: 'The currency the funds will be exchanged to', examples: ['GBP'] })
    .exactOptional(),
  sellCurrency: z
    .string()
    .meta({ description: 'The currency the funds are currently in', examples: ['EUR'] })
    .exactOptional(),
  fixedSide: z
    .string()
    .meta({ description: 'The fixed side of the FX transfer', examples: ['SELL'] })
    .exactOptional(),
  buyAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Amount to buy (in buy currency)' })
    .exactOptional(),
  sellAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Amount to sell (in sell currency)' })
    .exactOptional(),
  rate4d: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [8381] })
    .exactOptional(),
})

export type FxRate = z.infer<typeof FxRateSchema>

export const ItemSchema = z.object({
  batchItemUuid: z
    .string()
    .meta({
      description: 'A UUID for this item',
      examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    })
    .exactOptional(),
  status: z
    .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
    .meta({ description: 'status of the batch', examples: ['SUCCEEDED'] })
    .exactOptional(),
  result: z
    .object({
      code: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'This is the code returned indicating response type',
          examples: [510001],
        })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'This is the message indicating whether the call was a success',
          examples: ['SUCCESS'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description: 'International Banking Account number belonging to the new Payees',
      examples: ['IE81AIBK96735642764123'],
    })
    .exactOptional(),
  accountName: z
    .string()
    .meta({ description: 'The name on the account of the new payee', examples: ['John Doe'] })
    .exactOptional(),
  accountHolderName: z
    .string()
    .meta({ description: 'The name of the new payee', examples: ['John Doe'] })
    .exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const ServiceSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Level Type (always "SERVICE")', examples: ['SERVICE'] })
      .exactOptional(),
    service: z
      .string()
      .meta({ description: 'The service type for the limit', examples: ['CREATE_CARD'] })
      .exactOptional(),
  })
  .meta({ description: 'Utilisation Level Type' })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceGroupSchema = z.object({
  type: z
    .string()
    .meta({
      description: 'This is the service group type',
      examples: ['BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'This is a description of the service group type',
      examples: ['BUSINESS_WITHDRAWAL'],
    })
    .exactOptional(),
})

export type ServiceGroup = z.infer<typeof ServiceGroupSchema>

export const LevelSchema = z
  .xor([ServiceSchema, ServiceGroupSchema])
  .meta({ description: 'Details of the level used for the limit' })

export type Level = z.infer<typeof LevelSchema>

export const LimitSchema = z.object({
  limitType: z
    .enum([
      'STATIC_MONETARY',
      'STATIC_COUNT',
      'DAILY_MONETARY',
      'DAILY_COUNT',
      'TOTAL_MONETARY',
      'TOTAL_COUNT',
    ])
    .meta({ description: 'This is type of the limit itself' })
    .exactOptional(),
  level: LevelSchema.exactOptional(),
  country: CountrySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This the total availability based on the limit type defined' })
    .exactOptional(),
  remainingValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the remaining availability based on the limit type defined' })
    .exactOptional(),
})

export type Limit = z.infer<typeof LimitSchema>

export const NewPayeesBatchSchema = z.object({
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The total number of new Payees', examples: [1] })
    .exactOptional(),
  items: z.array(ItemSchema).exactOptional(),
})

export type NewPayeesBatch = z.infer<typeof NewPayeesBatchSchema>

export const PaymentRequestReportSchema = z.object({
  currency: z
    .string()
    .meta({ description: 'Currency payment request was sent in', examples: ['EUR'] })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Amount in payment request' })
    .exactOptional(),
  numberOfTimes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Payments made for this amount and currency' })
    .exactOptional(),
})

export type PaymentRequestReport = z.infer<typeof PaymentRequestReportSchema>

export const PaymentRequestSummarySchema = z.object({
  accountName: z
    .string()
    .meta({ description: 'Name on the Account', examples: ['Euro Account'] })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Amount of the transaction' })
    .exactOptional(),
  code: z
    .string()
    .length(8)
    .meta({
      description: 'The code that was returned when you created the payment request',
      examples: ['1234abcd'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Currency transaction was completed in', examples: ['EUR'] })
    .exactOptional(),
  dateCreated: z
    .string()
    .meta({
      description: 'This is the date the payment was initiated.',
      examples: ['2024-09-12T14:55:03.857Z'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      examples: ['FIRE/John Doe'],
    })
    .exactOptional(),
  direction: z
    .string()
    .meta({ description: 'Payment direction', examples: ['SENT'] })
    .exactOptional(),
  icanTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      examples: [66204],
    })
    .exactOptional(),
  maxNumberPayments: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      examples: [1],
    })
    .exactOptional(),
  myRef: z
    .string()
    .meta({ description: 'An internal description of the request.', examples: ['Terminal'] })
    .exactOptional(),
  orderDetails: OrderDetailsSchema.exactOptional(),
  status: z
    .enum([
      'AWAITING_AUTHORISATION',
      'AUTHORISED',
      'AWAITING_MULTI_AUTHORISATION',
      'NOT_AUTHORISED',
      'SETTLED',
      'REJECTED',
      'ACCEPTED',
      'RECEIVED',
      'FUNDS_CONFIRMED',
    ])
    .meta({ description: 'The status of the transaction' })
    .exactOptional(),
  type: z
    .enum([
      'OTHER',
      'DIRECT',
      'SHAREABLE',
      'PARTY_TO_PARTY',
      'BILL_PAYMENT',
      'ECOMMERCE_GOODS',
      'ECOMMERCE_SERVICES',
    ])
    .meta({ description: 'The type of Fire Open Payment that was created' })
    .exactOptional(),
})

export type PaymentRequestSummary = z.infer<typeof PaymentRequestSummarySchema>

export const PaymentRequestsSentSchema = z.object({
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The total number of payment request payments in the list.',
      examples: [3],
    })
    .exactOptional(),
  dateRangeTo: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Date Range', examples: [1726571260003] })
    .exactOptional(),
  paymentRequests: z.array(PaymentRequestSummarySchema).exactOptional(),
})

export type PaymentRequestsSent = z.infer<typeof PaymentRequestsSentSchema>

export const SenderSchema = z.object({
  type: z
    .string()
    .meta({ description: 'This is the type of account the sender holds', examples: ['BUSINESS'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'This is the name of the sender', examples: ['johndoe'] })
    .exactOptional(),
  businessAddress: BusinessAddressSchema.exactOptional(),
})

export type Sender = z.infer<typeof SenderSchema>

export const PublicPaymentRequestSchema = z.object({
  code: z
    .string()
    .meta({ description: 'This is the payment request code', examples: ['abcdefgh'] })
    .exactOptional(),
  pisp: z
    .string()
    .meta({ description: 'Payment Initiation Service Provider', examples: ['FIRE'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'This is the status of the payment request', examples: ['ACTIVE'] })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The amount sent in the payment request' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'This is the reference description that was added to the payment request',
      examples: ['test'],
    })
    .exactOptional(),
  dateCreated: z
    .string()
    .meta({
      description: 'This is the date the payment was initiated.',
      examples: ['2024-09-12T14:55:03.857Z'],
    })
    .exactOptional(),
  mandatoryFields: z
    .string()
    .meta({
      description:
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
      examples: ['REFERNCE'],
    })
    .exactOptional(),
  sender: SenderSchema.exactOptional(),
})

export type PublicPaymentRequest = z.infer<typeof PublicPaymentRequestSchema>

export const ResultSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the code returned indicating response type', examples: [510001] })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'This is the message indicating whether the call was a success',
      examples: ['SUCCESS'],
    })
    .exactOptional(),
})

export type Result = z.infer<typeof ResultSchema>

export const WebhookTokenSchema = z.object({
  tokenId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the token ID', examples: [271] })
    .exactOptional(),
  publicToken: z
    .string()
    .meta({
      description: 'This is the public token (key) shared with the client',
      examples: ['1287bbbd-e8a8-4ffe-94e3-911896cafd61'],
    })
    .exactOptional(),
  privateToken: z
    .string()
    .meta({
      description: 'This is the private token that Fire keeps',
      examples: ['d48c6590-dea2-46bf-b8e1-f715de144aca'],
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({ description: 'This is whether or not the webhook token is active' })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2017-11-09T15:57:15.710Z'] })
    .exactOptional(),
})

export type WebhookToken = z.infer<typeof WebhookTokenSchema>

export const WebhookSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'This is the ID for the webhook created', examples: [411] })
    .exactOptional(),
  businessId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'This is the associated ID for the business using the webhook',
      examples: [543],
    })
    .exactOptional(),
  webhookUrl: z
    .string()
    .meta({
      description: 'This is the URL where the webhook is embedded',
      examples: ['https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99'],
    })
    .exactOptional(),
  failedSendingCounter: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'This is the counter of the number of times the webhook has failed, for any reason',
      examples: [24],
    })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const EventsSchema = z.array(
  z
    .enum([
      'LODGEMENT_RECEIVED',
      'PAYMENT_RECEIVED',
      'PAYMENT_REQUEST_PAYMENT_RECEIVED',
      'ACCOUNT_CREATED',
      'CARD_CREATED',
      'CARD_AUTHORISATION',
      'CARD_SETTLEMENT',
      'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
      'PIS_LODGEMENT_RECEIVE',
    ])
    .meta({ examples: ['CARD_AUTHORISATION'] }),
)

export type Events = z.infer<typeof EventsSchema>

export const WebhookEventSchema = z.object({
  webhook: WebhookSchema.exactOptional(),
  events: EventsSchema.exactOptional(),
})

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const BatchItemBankTransferMode1Schema = z.object({
  icanFrom: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The Fire account ID for the fire.com account the funds are taken from.',
      examples: [2001],
    })
    .exactOptional(),
  payeeId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The ID of the existing or automatically created payee',
      examples: [15002],
    })
    .exactOptional(),
  payeeType: z
    .literal('PAYEE_ID')
    .meta({
      description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
      examples: ['PAYEE_ID'],
    })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [500],
    })
    .exactOptional(),
  myRef: z
    .string()
    .max(50)
    .meta({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      examples: ['Payment to John Smith for Consultancy in device.'],
    })
    .exactOptional(),
  yourRef: z
    .string()
    .max(50)
    .meta({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      examples: ['ACME LTD - INV 23434'],
    })
    .exactOptional(),
})

export type BatchItemBankTransferMode1 = z.infer<typeof BatchItemBankTransferMode1Schema>

export const BatchItemBankTransferMode2Schema = z.object({
  icanFrom: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The Fire account ID for the fire.com account the funds are taken from.',
      examples: [2001],
    })
    .exactOptional(),
  payeeType: z
    .literal('ACCOUNT_DETAILS')
    .meta({
      description:
        'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
      examples: ['ACCOUNT_DETAILS'],
    })
    .exactOptional(),
  destIban: z
    .string()
    .max(34)
    .meta({
      description: 'The destination IBAN if a Euro Bank transfer',
      examples: ['IE00AIBK93123412341234'],
    })
    .exactOptional(),
  destNsc: z
    .string()
    .max(6)
    .meta({ description: 'The destination Nsc if a GBP bank transfer', examples: ['123456'] })
    .exactOptional(),
  destAccountNumber: z
    .string()
    .max(8)
    .meta({
      description: 'The destination Account Number if a GBP bank transfer',
      examples: ['12345678'],
    })
    .exactOptional(),
  destAccountHolderName: z
    .string()
    .max(70)
    .meta({ description: 'The destination account holder name', examples: ['John Smith'] })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      examples: [500],
    })
    .exactOptional(),
  myRef: z
    .string()
    .max(50)
    .meta({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      examples: ['Payment to John Smith for Consultancy in device.'],
    })
    .exactOptional(),
  yourRef: z
    .string()
    .max(50)
    .meta({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      examples: ['ACME LTD - INV 23434'],
    })
    .exactOptional(),
})

export type BatchItemBankTransferMode2 = z.infer<typeof BatchItemBankTransferMode2Schema>

export const BankPayRefundRequestSchema = z.object({
  currency: z
    .enum(['EUR', 'GBP'])
    .meta({ description: 'Must correspond to the currency of the original payment' })
    .exactOptional(),
  amount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The amount to refund. Must be within a certain percentage of the original payment.',
      examples: [1000],
    })
    .exactOptional(),
  myRef: z
    .string()
    .meta({
      description: 'An internal description of the refund request.',
      examples: ['Fees Refunded'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A public facing description of the refund request.',
      examples: ['Gym Fees Refunded Oct 2020'],
    })
    .exactOptional(),
  orderDetails: z
    .object({
      merchantNumber: z
        .string()
        .meta({ description: 'Your Merchant Number (if applicable).', examples: ['1234567'] })
        .exactOptional(),
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'A reason for the refund.', examples: ['Gym Closed for repairs.'] })
    .exactOptional(),
})

export type BankPayRefundRequest = z.infer<typeof BankPayRefundRequestSchema>

export const BankPayRefundResponseSchema = z.object({
  status: z
    .enum(['REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'REJECTED', 'RECEIVED'])
    .meta({ description: 'Status of the refund request.' })
    .exactOptional(),
  refundRequestUuid: z
    .string()
    .meta({
      description: 'The unique id for the refund request',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
  paymentUuid: z
    .string()
    .meta({
      description: 'The unique id for the original payment.',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
})

export type BankPayRefundResponse = z.infer<typeof BankPayRefundResponseSchema>

export const AppCreatedSchema = z.object({
  clientId: z
    .string()
    .meta({
      description: 'This is the ID of client associated with the application',
      examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
    })
    .exactOptional(),
  refreshToken: z
    .string()
    .meta({
      description: 'This is the refresh token associated with the application',
      examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
    })
    .exactOptional(),
  clientKey: z
    .string()
    .meta({
      description: 'The Client Key of the new API Application',
      examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    })
    .exactOptional(),
})

export type AppCreated = z.infer<typeof AppCreatedSchema>

export const ApiErrorV2Schema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error Code', examples: [50051] })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message',
      examples: ['Sorry, we are unable to proceed with your request.'],
    })
    .exactOptional(),
})

export type ApiErrorV2 = z.infer<typeof ApiErrorV2Schema>

export const ApiErrorV3Schema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error Code', examples: [50051] })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message',
      examples: ['Sorry, we are unable to proceed with your request.'],
    })
    .exactOptional(),
})

export type ApiErrorV3 = z.infer<typeof ApiErrorV3Schema>

export const WebhookEventsSchema = z.any()

export type WebhookEvents = z.infer<typeof WebhookEventsSchema>

export const BatchRequestSchema = z.object({
  batchItemUuid: z
    .string()
    .meta({
      description: 'A UUID for this item.',
      examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    })
    .exactOptional(),
  type: z
    .enum([
      'INTERNAL_TRANSFER',
      'BANK_TRANSFER',
      'NEW_PAYEE',
      'DEPRECATED_LOGIN',
      'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE',
      'DEPRECATED_NEW_USER',
      'INTERNATIONAL_TRANSFER',
    ])
    .meta({ description: 'The type of batch' })
    .exactOptional(),
  status: z
    .enum([
      'PENDING_APPROVAL',
      'REJECTED',
      'COMPLETE',
      'OPEN',
      'CANCELLED',
      'PENDING_PARENT_BATCH_APPROVAL',
      'READY_FOR_PROCESSING',
    ])
    .meta({ description: 'Status of the batch' })
    .exactOptional(),
  sourceName: z
    .string()
    .meta({ description: 'Source name', examples: ['Account Information Test'] })
    .exactOptional(),
  batchName: z
    .string()
    .meta({ description: 'The name assigned to the batch', examples: ['Test Batch'] })
    .exactOptional(),
  jobNumber: z
    .string()
    .meta({
      description: 'A name assigned to identiy the batch job executed',
      examples: ['1234optional'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency the batch job is executed in', examples: ['EUR'] })
    .exactOptional(),
  numberOfItemsSubmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of payments in the batch', examples: [1] })
    .exactOptional(),
  valueOfItemsSubmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total value of the payments in the batch', examples: [100] })
    .exactOptional(),
  numberOfItemsFailed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of payments in the batch that failed', examples: [1] })
    .exactOptional(),
  valueOfItemsFailed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total value of failed payments in the batch', examples: [100] })
    .exactOptional(),
  numberOfItemsSucceeded: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of payments in the batch that succeeded', examples: [0] })
    .exactOptional(),
  valueOfItemsSucceeded: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total value of successful payments in the batch', examples: [0] })
    .exactOptional(),
  lastUpdated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
  dateCreated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      examples: ['2021-04-04T10:48:53.540Z'],
    })
    .exactOptional(),
})

export type BatchRequest = z.infer<typeof BatchRequestSchema>

export const BatchItemInternalTransferSchema = z
  .object({
    batchItemUuid: z
      .string()
      .meta({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      })
      .exactOptional(),
    status: z
      .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'status of the batch if internal trasnfer', examples: ['SUCCEEDED'] })
      .exactOptional(),
    result: z
      .object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [500001] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SUCCESS'] })
          .exactOptional(),
      })
      .meta({ description: 'The outcome of the attempted transaction.' })
      .exactOptional(),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      })
      .exactOptional(),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      })
      .exactOptional(),
    feeAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        examples: [0],
      })
      .exactOptional(),
    taxAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        examples: [0],
      })
      .exactOptional(),
    amountAfterCharges: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
        examples: [10000],
      })
      .exactOptional(),
    icanFrom: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Fire account ID of the source account.', examples: [2150] })
      .exactOptional(),
    icanTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The Fire account ID for the fire.com account the funds are sent to.',
        examples: [1002],
      })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The amount of funds to send. In cent or pence', examples: [10000] })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      })
      .exactOptional(),
    refId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        examples: [123782],
      })
      .exactOptional(),
  })
  .meta({ description: 'The items contained in an internal transfer batch' })

export type BatchItemInternalTransfer = z.infer<typeof BatchItemInternalTransferSchema>

export const BatchItemInternationalTransferSchema = z
  .object({
    batchItemUuid: z
      .string()
      .meta({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      })
      .exactOptional(),
    status: z
      .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'status of the batch if internal trasnfer', examples: ['SUCCEEDED'] })
      .exactOptional(),
    result: z
      .object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [500001] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['SUCCESS'] })
          .exactOptional(),
      })
      .meta({ description: 'The outcome of the attempted transaction.' })
      .exactOptional(),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      })
      .exactOptional(),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      })
      .exactOptional(),
    feeAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        examples: [0],
      })
      .exactOptional(),
    taxAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        examples: [0],
      })
      .exactOptional(),
    amountAfterCharges: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
        examples: [10000],
      })
      .exactOptional(),
    icanFrom: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Fire account ID of the source account.', examples: [2150] })
      .exactOptional(),
    payeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the payee', examples: [1234] })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The amount of funds to send. In cent or pence', examples: [10000] })
      .exactOptional(),
    paymentReason: z
      .string()
      .meta({ description: 'Reason for sending', examples: ['Other'] })
      .exactOptional(),
    myRef: z
      .string()
      .meta({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      })
      .exactOptional(),
    yourRef: z
      .string()
      .meta({ description: 'Reference on payee account', examples: ['Testing payee ref'] })
      .exactOptional(),
  })
  .meta({ description: 'The items contained in an internal transfer batch' })

export type BatchItemInternationalTransfer = z.infer<typeof BatchItemInternationalTransferSchema>

export const AliasSchema = z.object({
  alias: z
    .string()
    .meta({ description: 'The alias of the mandate', examples: ['Mandate1'] })
    .exactOptional(),
})

export type Alias = z.infer<typeof AliasSchema>

export const LocalDetailsSchema = z.object({
  nsc: z
    .string()
    .meta({ description: 'the Sort Code of the account', examples: ['232221'] })
    .exactOptional(),
  accountNumber: z
    .string()
    .meta({ description: 'the account number of the account', examples: ['86449007'] })
    .exactOptional(),
  bic: z
    .string()
    .meta({ description: 'the BIC of the account', examples: ['CPAYIE2D'] })
    .exactOptional(),
  iban: z
    .string()
    .meta({ description: 'the IBAN of the account', examples: ['IE93CPAY99119986449007'] })
    .exactOptional(),
})

export type LocalDetails = z.infer<typeof LocalDetailsSchema>

export const InternationalDetailsSchema = z.object({
  status: z
    .enum(['NONE', 'REQUESTED', 'LIVE'])
    .meta({
      description: 'The status associated with the request for international account details.',
    })
    .exactOptional(),
  swiftCode: z
    .string()
    .meta({
      description:
        'The SWIFT reachable BIC on the account (if it has international account details)',
      examples: ['TCCLGB2BXXX'],
    })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description:
        'The SWIFT reachable IBAN on the account (if it has international account details)',
      examples: ['GB12TCCL1234567887654321'],
    })
    .exactOptional(),
})

export type InternationalDetails = z.infer<typeof InternationalDetailsSchema>

export const AccountDetailsSchema = z.object({
  localDetails: LocalDetailsSchema.exactOptional(),
  internationalDetails: InternationalDetailsSchema.exactOptional(),
})

export type AccountDetails = z.infer<typeof AccountDetailsSchema>

export const AccountV2Schema = z.object({
  ican: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'identifier for the fire.com account (assigned by fire.com)',
      examples: [42],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'the name the user gives to the account to help them identify it.',
      examples: ['Main Account'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency of the account', examples: ['EUR'] })
    .exactOptional(),
  balance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      examples: [23950],
    })
    .exactOptional(),
  status: z
    .enum(['LIVE', 'BREXIT_MIGRATED'])
    .meta({
      description:
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
    })
    .exactOptional(),
  accountDetails: AccountDetailsSchema.exactOptional(),
  defaultAccount: z
    .boolean()
    .meta({
      description:
        'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      examples: [true],
    })
    .exactOptional(),
  directDebitsAllowed: z
    .boolean()
    .meta({
      description: 'Whether or not direct debits can be set up on this account.',
      examples: [false],
    })
    .exactOptional(),
  fopOnly: z
    .boolean()
    .meta({
      description:
        'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      examples: [false],
    })
    .exactOptional(),
})

export type AccountV2 = z.infer<typeof AccountV2Schema>

export const StatusSchema = z.object({
  status: z
    .string()
    .meta({ description: 'The status to update the payment request to', examples: ['ACTIVE'] })
    .exactOptional(),
})

export type Status = z.infer<typeof StatusSchema>

export const OrderParamParamsSchema = z.enum(['ASC', 'DESC'])
export const OrderByParamParamsSchema = z.literal('DATE')
export const LimitParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(200),
  )
  .default(10)
export const OffsetParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Access Token',
}

export const UnauthorisedErrorResponse = { description: 'An error has occurred' }

export const postV1AppsAccesstokensHandler = defineHandler({
  json: AuthenticationDataSchema,
  response: AccessTokenSchema,
})

export const getV1AccountsHandler = defineHandler({
  response: z.object({ accounts: z.array(AccountSchema).exactOptional() }),
})

export const postV1AccountsHandler = defineHandler({
  json: NewAccountSchema,
  response: AccountSchema,
})

export const getV1AccountsIcanHandler = defineHandler({
  param: z.object({
    ican: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The ican of the account to retrieve' }),
  }),
  response: AccountSchema,
})

export const getV1CardsHandler = defineHandler({
  response: z.object({ cards: z.array(CardSchema).exactOptional() }),
})

export const postV1CardsHandler = defineHandler({
  json: NewCardSchema,
  response: NewCardResponseSchema,
})

export const getV1MeCardsCardIdTransactionsHandler = defineHandler({
  param: z.object({
    cardId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The cardid of the card to retrieve the associated transactions' }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The number of records to return' })
      .exactOptional(),
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The page of records to return' })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      total: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The total number of card transactions in the list.', examples: [1] })
        .exactOptional(),
      dateRangeTo: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'milisecond timestamp of date range to value.',
          examples: [1547744156603],
        })
        .exactOptional(),
      transactions: z.array(TransactionSchema).exactOptional(),
    }),
  ),
})

export const postV1MeCardsCardIdBlockHandler = defineHandler({
  param: z.object({
    cardId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The cardid of the card to block' }),
  }),
})

export const postV1MeCardsCardIdUnblockHandler = defineHandler({
  param: z.object({
    cardId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The cardid of the card to unblock' }),
  }),
})

export const postV1PaymentrequestsHandler = defineHandler({
  json: NewPaymentRequestSchema,
  response: PaymentRequestResponseSchema,
})

export const getV1PaymentrequestsPaymentRequestCodeHandler = defineHandler({
  param: z.object({
    paymentRequestCode: z
      .string()
      .meta({
        description: 'The unique 8-character code identifying the payment request.',
        examples: ['1234abcd'],
      }),
  }),
  response: PaymentRequestSchema,
})

export const getV1AspspsHandler = defineHandler({
  query: z.object({ currency: z.string().exactOptional() }),
  response: z.object({
    total: z
      .int()
      .meta({ description: 'The total number of ASPSPs in the list.', examples: [10] })
      .exactOptional(),
    aspsps: z.array(AspspSchema).exactOptional(),
  }),
})

export const getV1UsersHandler = defineHandler({ response: z.array(UserSchema) })

export const getV1UsersUserIdHandler = defineHandler({
  param: z.object({
    userId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'Lists a specific User', examples: [14059] }),
  }),
  response: UserSchema,
})

export const getV1AppsHandler = defineHandler({
  response: z.object({ applications: z.array(ApplicationSchema).exactOptional() }),
})

export const postV1AppsHandler = defineHandler({
  json: NewApiApplicationSchema,
  response: AppCreatedSchema,
})

export const getV1AppsApplicationIdPermissionsHandler = defineHandler({
  param: z.object({
    applicationId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'The number associated with the app to retrieve the associated permissions',
      }),
  }),
  response: z.object({ permissions: z.array(PermissionSchema).exactOptional() }),
})

export const getV1AppsPermissionsHandler = defineHandler({
  response: z.object({ permissions: z.array(PermissionSchema).exactOptional() }),
})

export const getV1PayeesHandler = defineHandler({
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
      .exactOptional(),
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .int()
      .meta({ description: 'The total number of payees in the list.', examples: [1] })
      .exactOptional(),
    fundingSources: z.array(PayeeSchema).exactOptional(),
  }),
})

export const getV1PayeesPayeeIdHandler = defineHandler({
  param: z.object({
    payeeId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The unique ID of the payee.', examples: [346748] }),
  }),
  response: PayeeSchema,
})

export const getV1PayeesPayeeIdTransactionsHandler = defineHandler({
  param: z.object({
    payeeId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The unique ID of the payee.', examples: [346748] }),
  }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of card transactions in the list.', examples: [1] })
      .exactOptional(),
    dateRangeTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'milisecond timestamp of date range to value.',
        examples: [1547744156603],
      })
      .exactOptional(),
    transactions: z.array(TransactionSchema).exactOptional(),
  }),
})

export const getV1DirectdebitsHandler = defineHandler({
  query: z.object({ mandateUuid: z.string() }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of direct debits found', examples: [1] })
      .exactOptional(),
    directdebits: z.array(DirectDebitSchema).exactOptional(),
  }),
})

export const getV1DirectdebitsDirectDebitUuidHandler = defineHandler({
  param: z.object({
    directDebitUuid: z
      .string()
      .meta({
        description: 'The uuid of the direct debit to retrieve.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  response: DirectDebitSchema,
})

export const postV1DirectdebitsDirectDebitUuidRejectHandler = defineHandler({
  param: z.object({
    directDebitUuid: z
      .string()
      .meta({
        description: 'The uuid of the direct debit to retrieve.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const getV1MandatesHandler = defineHandler({
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of direct debits found', examples: [1] })
      .exactOptional(),
    mandates: z.array(MandateSchema).exactOptional(),
  }),
})

export const getV1MandatesMandateUuidHandler = defineHandler({
  param: z.object({
    mandateUuid: z
      .string()
      .meta({
        description: 'The uuid of the mandate to retrieve.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  response: MandateSchema,
})

export const putV1MandatesMandateUuidHandler = defineHandler({
  param: z.object({
    mandateUuid: z
      .string()
      .meta({
        description: 'The uuid of the mandate to update.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  json: AliasSchema,
})

export const postV1MandatesMandateUuidCancelHandler = defineHandler({
  param: z.object({
    mandateUuid: z
      .string()
      .meta({
        description: 'The uuid of the mandate to cancel.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const postV1MandatesMandateUuidActivateHandler = defineHandler({
  param: z.object({
    mandateUuid: z
      .string()
      .meta({
        description: 'The uuid of the mandate to activate.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const getV1BatchesHandler = defineHandler({
  query: z.object({
    batchTypes: z
      .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'])
      .meta({
        description: 'The type of the batch. Can be one of the listed enums.',
        examples: ['INTERNAL_TRANSFER'],
      })
      .exactOptional(),
    orderBy: z
      .literal('DATE')
      .meta({
        description: 'You can order the batches by date. No other options at this time',
        examples: ['DATE'],
      })
      .exactOptional(),
    order: z
      .enum(['DESC', 'ASC'])
      .meta({
        description: 'You can order the batches by ascending or descending order.',
        examples: ['DESC'],
      })
      .exactOptional(),
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        examples: ['0'],
      })
      .exactOptional(),
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'The number of records to return. Defaults to 10 - max is 200.',
        examples: ['10'],
      })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total number of batches returned', examples: [1] })
      .exactOptional(),
    batchRequests: z.array(BatchRequestSchema).exactOptional(),
  }),
})

export const postV1BatchesHandler = defineHandler({
  json: NewBatchSchema,
  response: NewBatchResponseSchema,
})

export const getV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  query: z.object({
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        examples: ['0'],
      })
      .exactOptional(),
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'The number of records to return. Defaults to 10 - max is 200.',
        examples: ['10'],
      })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total number of batches returned', examples: [1] })
      .exactOptional(),
    items: z.array(BatchItemInternalTransferSchema).exactOptional(),
  }),
})

export const postV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  json: z.object({
    icanFrom: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The account ID for the fire.com account the funds are taken from',
        examples: [2001],
      })
      .exactOptional(),
    icanTo: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The account ID for the fire.com account the funds are directed to',
        examples: [3221],
      })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [10000],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'The reference on the transaction',
        examples: ['Moving funds to Operating Account'],
      })
      .exactOptional(),
  }),
  response: NewBatchItemResponseSchema,
})

export const getV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  query: z.object({
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        examples: ['0'],
      })
      .exactOptional(),
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'The number of records to return. Defaults to 10 - max is 200.',
        examples: ['10'],
      })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total number of batches returned', examples: [1] })
      .exactOptional(),
    items: z.array(BatchItemBankTransferSchema).exactOptional(),
  }),
})

export const postV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  json: z.xor([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
  response: NewBatchItemResponseSchema,
})

export const deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    itemUuid: z
      .string()
      .meta({
        description: 'The uuid of the item to remove.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const deleteV1BatchesBatchUuidBanktransfersItemUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    itemUuid: z.string().meta({ description: 'The uuid of the item to remove.' }),
  }),
})

export const getV1BatchesBatchUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  response: BatchSchema,
})

export const putV1BatchesBatchUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const deleteV1BatchesBatchUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
})

export const getV1BatchesBatchUuidApprovalsHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  response: BatchApproverSchema,
})

export const getV2AccountsHandler = defineHandler({
  response: z.object({ activities: z.array(AccountV2Schema).exactOptional() }),
})

export const getV2AccountsIcanHandler = defineHandler({
  param: z.object({
    ican: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The ican of the account to retrieve' }),
  }),
  response: AccountV2Schema,
})

export const putV2AccountsIcanHandler = defineHandler({
  param: z.object({
    ican: z.string().meta({ description: 'The unique id for the account', examples: ['12345'] }),
  }),
  json: AccountConfigurationSchema,
})

export const putV2AccountsIcanInternationaldetailsHandler = defineHandler({
  param: z.object({
    ican: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The ican of the account to retrieve' }),
  }),
})

export const getV2ActivitiesHandler = defineHandler({
  response: z.object({ activities: z.array(ActivitySchema).exactOptional() }),
})

export const getV2PaymentrequestsPaymentRequestCodePaymentsHandler = defineHandler({
  param: z.object({
    paymentRequestCode: z
      .string()
      .meta({
        description: 'The unique 8-character code identifying the payment request.',
        examples: ['1234abcd'],
      }),
  }),
  response: PaymentRequestPaymentSchema,
})

export const getV2PaymentrequestsPaymentRequestCodeReportsHandler = defineHandler({
  param: z.object({
    paymentRequestCode: z
      .string()
      .meta({
        description: 'The unique 8-character code identifying the payment request.',
        examples: ['1234abcd'],
      }),
  }),
  response: PaymentRequestReportSchema,
})

export const getV2PaymentrequestsSentHandler = defineHandler({
  response: PaymentRequestsSentSchema,
})

export const getV2PaymentrequestsPaymentRequestCodePublicHandler = defineHandler({
  param: z.object({
    paymentRequestCode: z
      .string()
      .meta({
        description: 'The unique 8-character code identifying the payment request.',
        examples: ['1234abcd'],
      }),
  }),
  response: PublicPaymentRequestSchema,
})

export const getV2FxRateHandler = defineHandler({
  query: z.object({
    sellCurrency: z.string().meta({ description: 'The currency the money is currently in' }),
    buyCurrency: z.string().meta({ description: 'The currency the money is being converted to' }),
  }),
  response: FxRateSchema,
})

export const getV2LimitsHandler = defineHandler({ response: LimitSchema })

export const getV2WebhooksWebhookIdEventsEventTestHandler = defineHandler({
  param: z.object({
    webhookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The ID of the webhook to test', examples: [32] }),
    event: z
      .enum([
        'LODGEMENT_RECEIVED',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_AUTHORISATION',
        'CARD_SETTLEMENT',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PIS_LODGEMENT_RECEIVED',
      ])
      .meta({
        description:
          'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
        examples: ['CARD_AUTHORISATION'],
      }),
  }),
})

export const getV2WebhooksHandler = defineHandler({ response: z.any() })

export const getV2BatchesBatchUuidNewpayeesHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The UUID for the batch',
        examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
      }),
  }),
  response: NewPayeesBatchSchema,
})

export const getV2PaymentsPaymentUuidHandler = defineHandler({
  param: z.object({
    paymentUuid: z
      .string()
      .meta({
        description: 'The unique id for the transaction.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  response: PaymentRequestPaymentSchema,
})

export const getV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  query: z.object({
    offset: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        examples: ['0'],
      })
      .exactOptional(),
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description: 'The number of records to return. Defaults to 10 - max is 200.',
        examples: ['10'],
      })
      .exactOptional(),
  }),
  response: z.object({
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total number of batches returned', examples: [1] })
      .exactOptional(),
    items: z.array(BatchItemInternationalTransferSchema).exactOptional(),
  }),
})

export const postV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
  }),
  json: z.object({
    icanFrom: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        examples: [2001],
      })
      .exactOptional(),
    payeeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the existing payee', examples: [15002] })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [500],
      })
      .exactOptional(),
    myRef: z
      .string()
      .meta({
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
        examples: ['Payment to John Smith for Consultancy in device.'],
      })
      .exactOptional(),
    yourRef: z
      .string()
      .meta({
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        examples: ['ACME LTD - INV 23434'],
      })
      .exactOptional(),
    paymentReason: z
      .string()
      .meta({
        description:
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
        examples: ['Invoice Payment, Salary/Dividend Payment'],
      })
      .exactOptional(),
  }),
  response: NewBatchItemResponseSchema,
})

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler = defineHandler({
  param: z.object({
    batchUuid: z
      .string()
      .meta({
        description: 'The uuid of the batch.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    itemUuid: z.string().meta({ description: 'The uuid of the item to remove.' }),
  }),
})

export const getV2UsersUserIdAddressHandler = defineHandler({
  param: z.object({
    userId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'Lists a specific User', examples: [14059] }),
  }),
  response: AddressSchema,
})

export const getV2ServicesHandler = defineHandler({ response: z.array(BusinessServiceSchema) })

export const putV2PaymentrequestsPaymentRequestCodeStatusHandler = defineHandler({
  param: z.object({
    paymentRequestCode: z
      .string()
      .meta({ description: 'The code of the payment request to update', examples: ['xyzabcde'] }),
  }),
  json: StatusSchema,
})

export const getV3AccountsIcanTransactionsHandler = defineHandler({
  param: z.object({
    ican: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The ican of the account to retrieve' }),
  }),
  query: z.object({
    limit: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
      .exactOptional(),
    dateRangeFrom: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'A millisecond epoch time specifying the date range start date.' })
      .exactOptional(),
    dateRangeTo: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'A millisecond epoch time specifying the date range end date.' })
      .exactOptional(),
    startAfter: z
      .string()
      .meta({
        description:
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      })
      .exactOptional(),
  }),
  response: z.object({
    links: z
      .array(
        z.object({
          rel: z
            .string()
            .meta({
              description:
                'The relationship of this link to the current object - self, next, prev page.',
              examples: ['self'],
            })
            .exactOptional(),
          href: z
            .string()
            .meta({
              description: 'The URL of the linked page',
              examples: [
                'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
              ],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    content: z.array(TransactionSchema).exactOptional(),
  }),
})
