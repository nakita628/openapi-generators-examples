import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CurrencySchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description('The three letter code for the currency.'),
        v.metadata({ examples: ['EUR'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The name of the currency'),
        v.metadata({ examples: ['Euro'] }),
      ),
    }),
  ),
  v.description('The currency.'),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const AccountSchema = v.partial(
  v.object({
    ican: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('identifier for the fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [42] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('the name the user gives to the account to help them identify it.'),
      v.metadata({ examples: ['Main Account'] }),
    ),
    colour: v.pipe(
      v.string(),
      v.description('Internal Use'),
      v.metadata({ examples: ['ORANGE'], deprecated: true }),
    ),
    currency: CurrencySchema,
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      ),
      v.metadata({ examples: [23950] }),
    ),
    status: v.pipe(
      v.picklist(['LIVE', 'BREXIT_MIGRATED']),
      v.description(
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      ),
    ),
    cbic: v.pipe(
      v.string(),
      v.description('the BIC of the account (provided if currency is EUR).'),
      v.metadata({ examples: ['CPAYIE2D'] }),
    ),
    ciban: v.pipe(
      v.string(),
      v.description('the IBAN of the account (provided if currency is EUR).'),
      v.metadata({ examples: ['IE54CPAY99119911111111'] }),
    ),
    cnsc: v.pipe(
      v.string(),
      v.description('the Sort Code of the account.'),
      v.metadata({ examples: ['232221'] }),
    ),
    ccan: v.pipe(
      v.string(),
      v.description('the Account Number of the account.'),
      v.metadata({ examples: ['11111111'] }),
    ),
    defaultAccount: v.pipe(
      v.boolean(),
      v.description(
        'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      ),
      v.metadata({ examples: [true] }),
    ),
    directDebitsAllowed: v.pipe(
      v.boolean(),
      v.description('Whether or not direct debits can be set up on this account.'),
      v.metadata({ examples: [false] }),
    ),
    fopOnly: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const NewAccountSchema = v.partial(
  v.object({
    accountName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Name to give the new account'),
      v.metadata({ examples: ['Operating Account'] }),
    ),
    currency: v.pipe(v.picklist(['EUR', 'GBP']), v.description('The currency of the new account')),
    acceptFeesAndCharges: v.pipe(
      v.boolean(),
      v.description('a field to indicate you accept the fee for a new account'),
    ),
  }),
)

export type NewAccount = v.InferOutput<typeof NewAccountSchema>

export const RelatedCardSchema = v.pipe(
  v.partial(
    v.object({
      cardId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      provider: v.string(),
      alias: v.string(),
      maskedPan: v.string(),
      embossCardName: v.string(),
      embossBusinessName: v.string(),
      expiryDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Details of the card used (if applicable)'),
)

export type RelatedCard = v.InferOutput<typeof RelatedCardSchema>

export const FxTradeSchema = v.pipe(
  v.partial(
    v.object({
      buyCurrency: v.pipe(
        v.string(),
        v.description('currency which is being bought'),
        v.metadata({ examples: ['GBP'] }),
      ),
      sellCurrency: v.pipe(
        v.string(),
        v.description('currency which is being sold'),
        v.metadata({ examples: ['EUR'] }),
      ),
      fixedSide: v.pipe(
        v.string(),
        v.description('type of trade - BUY or SELL'),
        v.metadata({ examples: ['SELL'] }),
      ),
      buyAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('amount of buyCurrency being bought'),
        v.metadata({ examples: [359] }),
      ),
      sellAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('amount of sellCurrency being sold'),
        v.metadata({ examples: [500] }),
      ),
      rate4d: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('exchange rate'),
        v.metadata({ examples: [7180] }),
      ),
      provider: v.pipe(
        v.string(),
        v.description('The FX provider used to make the trade.'),
        v.metadata({ examples: ['TCC'] }),
      ),
    }),
  ),
  v.description('Details of the FX trade (if applicable)'),
)

export type FxTrade = v.InferOutput<typeof FxTradeSchema>

export const BatchItemDetailsSchema = v.pipe(
  v.partial(
    v.object({
      batchPublicUuid: v.pipe(
        v.string(),
        v.description('The UUID for this batch.'),
        v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
      ),
      batchItemPublicUuid: v.pipe(
        v.string(),
        v.description('The UUID for this item in the batch.'),
        v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
      ),
      batchName: v.pipe(
        v.string(),
        v.description('The optional name given to the batch at creation time.'),
        v.metadata({ examples: ['Payroll 2022-11'] }),
      ),
      jobNumber: v.pipe(
        v.string(),
        v.description('The optional job number given to the batch to link it to your own system.'),
        v.metadata({ examples: ['2018-01-PR'] }),
      ),
    }),
  ),
  v.description('Details of the batch run if this transaction was part of a batch.'),
)

export type BatchItemDetails = v.InferOutput<typeof BatchItemDetailsSchema>

export const DirectDebitDetailsSchema = v.pipe(
  v.partial(
    v.object({
      directDebitUuid: v.pipe(
        v.string(),
        v.description('The UUID for the direct debit payment'),
        v.metadata({ examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'] }),
      ),
      mandateUUid: v.pipe(
        v.string(),
        v.description('The UUID for the mandate'),
        v.metadata({ examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'] }),
      ),
      originatorReference: v.pipe(
        v.string(),
        v.description('Set by party who sets up the direct debit.'),
        v.metadata({ examples: ['VODA-123456'] }),
      ),
      originatorName: v.pipe(
        v.string(),
        v.description('The creator of the party who sets up the direct debit.'),
        v.metadata({ examples: ['Vodafone PLC'] }),
      ),
      originatorAlias: v.pipe(
        v.string(),
        v.description('The Alias of the party who sets up the direct debit.'),
        v.metadata({ examples: ['Three'] }),
      ),
      directDebitReference: v.pipe(
        v.string(),
        v.description('The direct debit reference.'),
        v.metadata({ examples: ['VODA-ABC453-1'] }),
      ),
      originatorLogoUrlSmall: v.pipe(
        v.string(),
        v.description('URL pointing to a small version of the Originator Logo (if available)'),
        v.metadata({
          examples: [
            'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
          ],
        }),
      ),
      originatorLogoUrlLarge: v.pipe(
        v.string(),
        v.description('URL pointing to a large version of the Originator Logo (if available)'),
        v.metadata({
          examples: [
            'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
          ],
        }),
      ),
      mandateReference: v.pipe(
        v.string(),
        v.description('the reference of the mandate'),
        v.metadata({ examples: ['CRZ-102190123'] }),
      ),
      mandateUuid: v.pipe(
        v.string(),
        v.description('The UUID for the mandate'),
        v.metadata({ examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'] }),
      ),
    }),
  ),
  v.description('Details of the direct debit (if applicable)'),
)

export type DirectDebitDetails = v.InferOutput<typeof DirectDebitDetailsSchema>

export const ProprietarySchemeDetailsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
          ),
          v.metadata({ examples: ['SCT'] }),
        ),
        data: v.pipe(
          v.string(),
          v.description(
            'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
          ),
          v.metadata({
            examples: [
              'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
            ],
          }),
        ),
      }),
    ),
  ),
  v.description(
    'Extra details about the transaction based on the scheme used to make the payment.',
  ),
)

export type ProprietarySchemeDetails = v.InferOutput<typeof ProprietarySchemeDetailsSchema>

export const RelatedPartyFireAccountSchema = v.partial(
  v.object({
    type: v.literal('FIRE_ACCOUNT'),
    account: v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('identifier for the fire.com account (assigned by fire.com)'),
          v.metadata({ examples: [42] }),
        ),
        alias: v.pipe(
          v.string(),
          v.description('the name the user gives to the account to help them identify it.'),
          v.metadata({ examples: ['Main Account'] }),
        ),
        bic: v.pipe(
          v.string(),
          v.description('the BIC of the account (provided if currency is EUR).'),
          v.metadata({ examples: ['CPAYIE2D'] }),
        ),
        iban: v.pipe(
          v.string(),
          v.description('the IBAN of the account (provided if currency is EUR).'),
          v.metadata({ examples: ['IE54CPAY99119911111111'] }),
        ),
        nsc: v.pipe(
          v.string(),
          v.description('the Sort Code of the account.'),
          v.metadata({ examples: ['232221'] }),
        ),
        accountNumber: v.pipe(
          v.string(),
          v.description('the Account Number of the account.'),
          v.metadata({ examples: ['11111111'] }),
        ),
      }),
    ),
  }),
)

export type RelatedPartyFireAccount = v.InferOutput<typeof RelatedPartyFireAccountSchema>

export const RelatedPartyExternalAccountSchema = v.partial(
  v.object({
    type: v.literal('EXTERNAL_ACCOUNT'),
    account: v.partial(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        alias: v.pipe(
          v.string(),
          v.description('the name the user gives to the account to help them identify it.'),
          v.metadata({ examples: ['Main Account'] }),
        ),
        nsc: v.pipe(
          v.string(),
          v.description('the Sort Code of the account.'),
          v.metadata({ examples: ['232221'] }),
        ),
        accountNumber: v.pipe(
          v.string(),
          v.description('the Account Number of the account.'),
          v.metadata({ examples: ['11111111'] }),
        ),
        bic: v.pipe(
          v.string(),
          v.description('the BIC of the account (provided if currency is EUR).'),
          v.metadata({ examples: ['CPAYIE2D'] }),
        ),
        iban: v.pipe(
          v.string(),
          v.description('the IBAN of the account (provided if currency is EUR).'),
          v.metadata({ examples: ['IE54CPAY99119911111111'] }),
        ),
      }),
    ),
  }),
)

export type RelatedPartyExternalAccount = v.InferOutput<typeof RelatedPartyExternalAccountSchema>

export const RelatedPartyPayeeSchema = v.partial(
  v.object({
    type: v.literal('WITHDRAWAL_ACCOUNT'),
    account: v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the payee.'),
          v.metadata({ examples: [123] }),
        ),
        alias: v.pipe(
          v.string(),
          v.description('The name of the payee.'),
          v.metadata({ examples: ['Smyth and Co.'] }),
        ),
        nsc: v.pipe(
          v.string(),
          v.description('The sort code of the payee (for GBP payments)'),
          v.metadata({ examples: ['991199'] }),
        ),
        accountNumber: v.pipe(
          v.string(),
          v.description('The account number of the payee (for GBP payments)'),
          v.metadata({ examples: ['00000000'] }),
        ),
        bic: v.pipe(
          v.string(),
          v.description('The BIC of the payee (for EUR payments)'),
          v.metadata({ examples: ['CPAYIE2D'] }),
        ),
        iban: v.pipe(
          v.string(),
          v.description('The IBAN of the payee (for EUR payments)'),
          v.metadata({ examples: ['IE76CPAY99119900000000'] }),
        ),
      }),
    ),
  }),
)

export type RelatedPartyPayee = v.InferOutput<typeof RelatedPartyPayeeSchema>

export const RelatedPartyCardPaymentSchema = v.partial(
  v.object({
    type: v.picklist(['CARD_MERCHANT', 'CARD_ATM']),
    cardMerchant: v.partial(
      v.object({
        acquirerIdDe32: v.pipe(v.string(), v.metadata({ examples: [6011329] })),
        additionalAmtDe54: v.string(),
        authCodeDe38: v.pipe(v.string(), v.metadata({ examples: ['177449'] })),
        billAmt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [-1000] }),
        ),
        billCcy: v.pipe(v.string(), v.metadata({ examples: ['978'] })),
        expiryDate: v.string(),
        mccCode: v.pipe(v.string(), v.metadata({ examples: ['5521'] })),
        merchIdDe42: v.pipe(v.string(), v.metadata({ examples: [13152429] })),
        merchNameDe43: v.pipe(v.string(), v.metadata({ examples: ['ABC Coffee Shop'] })),
        posDataDe61: v.pipe(v.string(), v.metadata({ examples: [1000030037299999] })),
        posTermnlDe41: v.pipe(v.string(), v.metadata({ examples: ['80266721'] })),
        posDataDe22: v.pipe(v.string(), v.metadata({ examples: ['051'] })),
        procCode: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
        respCodeDe39: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
        retRefNoDe37: v.pipe(v.string(), v.metadata({ examples: [10900006720] })),
        statusCode: v.pipe(v.string(), v.metadata({ examples: ['00'] })),
        token: v.pipe(v.string(), v.metadata({ examples: ['976307363'] })),
        txnAmt4d: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1000] }),
        ),
        txnCcy: v.pipe(v.string(), v.metadata({ examples: ['978'] })),
        txnCtry: v.pipe(v.string(), v.metadata({ examples: ['IRL'] })),
        txnDesc: v.pipe(v.string(), v.metadata({ examples: ['ABC Coffee Shop'] })),
        txnStatCode: v.pipe(v.string(), v.metadata({ examples: ['A'] })),
        txnType: v.pipe(v.string(), v.metadata({ examples: ['A'] })),
        additionalDataDe48: v.pipe(v.string(), v.metadata({ examples: ['010X610500000'] })),
        authorisedByGps: v.pipe(v.string(), v.metadata({ examples: ['N'] })),
        avsResult: v.pipe(v.string(), v.metadata({ examples: ['N'] })),
        mtId: v.pipe(v.string(), v.metadata({ examples: ['0100'] })),
        recordDataDe120: v.string(),
        additionalDataDe124: v.string(),
      }),
    ),
  }),
)

export type RelatedPartyCardPayment = v.InferOutput<typeof RelatedPartyCardPaymentSchema>

export const RelatedPartySchema = v.pipe(
  v.union([
    RelatedPartyFireAccountSchema,
    RelatedPartyExternalAccountSchema,
    RelatedPartyPayeeSchema,
    RelatedPartyCardPaymentSchema,
  ]),
  v.description('Details of the related third party involved in the transaction.'),
)

export type RelatedParty = v.InferOutput<typeof RelatedPartySchema>

export const TransactionSchema = v.partial(
  v.object({
    txnId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
      ),
      v.metadata({ examples: [30157] }),
    ),
    refId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The id of the transaction.'),
      v.metadata({ examples: [26774] }),
    ),
    ican: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
      ),
      v.metadata({ examples: [1951] }),
    ),
    currency: CurrencySchema,
    amountBeforeCharges: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Amount of the transaction before the fees and taxes were applied.'),
      v.metadata({ examples: [5000] }),
    ),
    feeAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of the fee, if any.'),
      v.metadata({ examples: [0] }),
    ),
    taxAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of the tax, if any (e.g. Stamp duty for ATM transactions)'),
      v.metadata({ examples: [0] }),
    ),
    amountAfterCharges: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Net amount lodged or taken from the account after fees and charges were applied.',
      ),
      v.metadata({ examples: [5000] }),
    ),
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      ),
      v.metadata({ examples: [8500] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description('The comment/reference on the transaction'),
      v.metadata({ examples: ['Transfer to main account'] }),
    ),
    yourRef: v.pipe(
      v.string(),
      v.description(
        'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
      ),
      v.metadata({ examples: ['From John Smith'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of the transaction'),
      v.metadata({ examples: ['2021-04-13T11:06:32.437Z'] }),
    ),
    paymentRequestPublicCode: v.pipe(
      v.string(),
      v.description('(FOP payments only) The FOP Payment Code that was used to make this payment.'),
      v.metadata({ examples: ['1abcdefg'] }),
    ),
    card: RelatedCardSchema,
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
      ),
      v.metadata({ examples: ['WITHDRAWAL'] }),
    ),
    dateAcknowledged: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2021-04-13T11:06:32.437Z'] }),
    ),
    fxTradeDetails: FxTradeSchema,
    batchItemDetails: BatchItemDetailsSchema,
    directDebitDetails: DirectDebitDetailsSchema,
    proprietarySchemeDetails: ProprietarySchemeDetailsSchema,
    relatedParty: RelatedPartySchema,
    eventUuid: v.pipe(
      v.string(),
      v.description('An internal Fire reference for the transaction (UUID)'),
      v.metadata({ examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'] }),
    ),
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const AccessTokenSchema = v.partial(
  v.object({
    businessId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The business ID for the business.'),
      v.metadata({ examples: [248] }),
    ),
    apiApplicationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the application you are using.'),
      v.metadata({ examples: [433] }),
    ),
    expiry: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiry date and time for this token (ISO-8601).'),
      v.metadata({ examples: ['2020-10-22T07:48:56.460Z'] }),
    ),
    permissions: v.pipe(
      v.array(v.string()),
      v.description(
        'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
      ),
      v.metadata({
        examples: [['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS']],
      }),
    ),
    accessToken: v.pipe(
      v.string(),
      v.description('The App Bearer Access Token you can use in further API calls.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const ApplicationSchema = v.partial(
  v.object({
    applicationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the ID number of the API application'),
      v.metadata({ examples: [2404] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('This is the name given to the API application by the fire.com user'),
      v.metadata({ examples: ['Account Information Test'] }),
    ),
    clientId: v.pipe(
      v.string(),
      v.description('This is the ID of client associated with the application'),
      v.metadata({ examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'] }),
    ),
    refreshToken: v.pipe(
      v.string(),
      v.description('This is the refresh token associated with the application'),
      v.metadata({ examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('This is whether or not the application is enabled for usage'),
    ),
    numberOfApprovalsRequired: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
      ),
      v.metadata({ examples: [1] }),
    ),
    numberOfPaymentApprovalsRequired: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
      ),
      v.metadata({ examples: [1] }),
    ),
    numberOfPayeeApprovalsRequired: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
      ),
      v.metadata({ examples: [1] }),
    ),
    isPayeeCheckEnabled: v.pipe(
      v.boolean(),
      v.description(
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      ),
    ),
  }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const AspspSchema = v.partial(
  v.object({
    aspspUuid: v.pipe(
      v.string(),
      v.description('The UUID associated with the ASPSP / bank.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    alias: v.pipe(
      v.string(),
      v.description('The name of the ASPSP / bank.'),
      v.metadata({ examples: ['Demo Bank'] }),
    ),
    logoUrl: v.pipe(
      v.string(),
      v.description("A link to the ASPSP / bank's logo in SVG format."),
      v.metadata({ examples: ['https://assets.fire.com/pisp/demo.svg'] }),
    ),
    country: v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('The 2-letter code for the country - e.g. `IE`, `GP`...'),
          v.metadata({ examples: ['GB'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The name of the country'),
          v.metadata({ examples: ['United Kingdom'] }),
        ),
      }),
    ),
    currency: v.pipe(
      v.partial(
        v.object({
          code: v.pipe(
            v.string(),
            v.description('The three letter code for the currency.'),
            v.metadata({ examples: ['EUR'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('The name of the currency'),
            v.metadata({ examples: ['Euro'] }),
          ),
        }),
      ),
      v.description('The currency.'),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the ASPSP / bank was created.'),
      v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the ASPSP / bank was last updated.'),
      v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
    ),
  }),
)

export type Aspsp = v.InferOutput<typeof AspspSchema>

export const NewBatchItemResponseSchema = v.partial(
  v.object({
    batchItemUuid: v.pipe(
      v.string(),
      v.description(
        'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
      ),
      v.metadata({ examples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'] }),
    ),
  }),
)

export type NewBatchItemResponse = v.InferOutput<typeof NewBatchItemResponseSchema>

export const ApiErrorSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error Code'),
      v.metadata({ examples: [50051] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message'),
      v.metadata({ examples: ['Sorry, we are unable to proceed with your request.'] }),
    ),
  }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const BatchApproverSchema = v.partial(
  v.object({
    approvals: v.array(
      v.partial(
        v.object({
          userId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('User id assigned by fire.com'),
            v.metadata({ examples: [3138] }),
          ),
          emailAddress: v.pipe(
            v.string(),
            v.description('User email address'),
            v.metadata({ examples: ['jane.doe@example.com'] }),
          ),
          firstName: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
          lastName: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
          mobileNumber: v.pipe(v.string(), v.metadata({ examples: [353871234567] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['PENDING_APPROVAL'] })),
          lastUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
            ),
            v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
          ),
        }),
      ),
    ),
  }),
)

export type BatchApprover = v.InferOutput<typeof BatchApproverSchema>

export const AuthenticationDataSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.string(),
      v.description('The Client ID for this API Application'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    refreshToken: v.pipe(
      v.string(),
      v.description('The Refresh Token for this API Application'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    nonce: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
      ),
      v.metadata({ examples: [728345638475] }),
    ),
    grantType: v.pipe(
      v.literal('AccessToken'),
      v.description(
        'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
      ),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description(
        'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
      ),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
)

export type AuthenticationData = v.InferOutput<typeof AuthenticationDataSchema>

export const BatchItemBankTransferSchema = v.partial(
  v.object({
    batchItemUuid: v.pipe(
      v.string(),
      v.description('A UUID for this item.'),
      v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
    ),
    status: v.picklist(['Submitted', 'Removed', 'Suceeded', 'Failed']),
    result: v.pipe(
      v.partial(
        v.object({
          code: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [500001] }),
          ),
          message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        }),
      ),
      v.description('The outcome of the attempted transaction.'),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    icanFrom: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Fire account ID of the source account.'),
      v.metadata({ examples: [2150] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of funds to send. In cent or pence'),
      v.metadata({ examples: [10000] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description('The reference on the transaction.'),
      v.metadata({ examples: ['Testing a transfer via batch'] }),
    ),
    yourRef: v.pipe(
      v.string(),
      v.description('The reference on the transaction.'),
      v.metadata({ examples: ['Testing a transfer via batch'] }),
    ),
    refId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      ),
      v.metadata({ examples: [123782] }),
    ),
    payeeType: v.pipe(
      v.picklist(['ACCOUNT_DETAILS', 'PAYEE_ID']),
      v.description('The type of payee information'),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID for the named payee'),
      v.metadata({ examples: [1234567] }),
    ),
    destIban: v.pipe(
      v.string(),
      v.description("The IBAN for the payee's account"),
      v.metadata({ examples: ['IE63CPAYXXXXXXX792562'] }),
    ),
    destAccountHolderName: v.pipe(
      v.string(),
      v.description("The payee's name"),
      v.metadata({ examples: ['John Doe'] }),
    ),
    payeeCheckStatus: v.pipe(
      v.picklist(['FULL_MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNABLE_TO_MATCH']),
      v.description('The status of the VoP check for this payee'),
    ),
    payeeCheckPartialMatchName: v.pipe(
      v.string(),
      v.description(
        'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
      ),
      v.metadata({ examples: ['John do'] }),
    ),
  }),
)

export type BatchItemBankTransfer = v.InferOutput<typeof BatchItemBankTransferSchema>

export const PayeeCheckSchema = v.partial(
  v.object({
    countFullMatch: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    countPartialMatch: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    countNoMatch: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    countUnableToMatch: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of payees on which a VoP check was not completed'),
      v.metadata({ examples: [1] }),
    ),
    countPending: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of payees awaiting a VoP check result'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type PayeeCheck = v.InferOutput<typeof PayeeCheckSchema>

export const BatchSchema = v.partial(
  v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('A UUID for this item.'),
      v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
    ),
    type: v.pipe(
      v.picklist(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE']),
      v.description('The type of the batch - can be one of the listed enums'),
    ),
    status: v.pipe(
      v.picklist([
        'PENDING_APPROVAL',
        'REJECTED',
        'COMPLETE',
        'OPEN',
        'CANCELLED',
        'PENDING_PARENT_BATCH_APPROVAL',
        'READY_FOR_PROCESSING',
        'PROCESSING',
      ]),
      v.description('status of the batch object'),
      v.metadata({ examples: ['COMPLETE'] }),
    ),
    sourceName: v.pipe(
      v.string(),
      v.description(
        'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
      ),
      v.metadata({ examples: ['Payment API'] }),
    ),
    batchName: v.pipe(
      v.string(),
      v.description('An optional name you give to the batch at creation time'),
      v.metadata({ examples: ['January 2018 Payroll'] }),
    ),
    jobNumber: v.pipe(
      v.string(),
      v.description(
        'An optional job number you can give to the batch to help link it to your own system.',
      ),
      v.metadata({ examples: ['2018-01-PR'] }),
    ),
    callbackUrl: v.pipe(
      v.string(),
      v.description('An optional POST URL that all events for this batch will be sent to.'),
      v.metadata({ examples: ['https://my.webserver.com/cb/payroll'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('All payments in the batch must be the same currency.'),
      v.metadata({ examples: ['EUR, GBP, USD'] }),
    ),
    numberOfItemsSubmitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A count of the number of items in the batch'),
      v.metadata({ examples: [1] }),
    ),
    valueOfItemsSubmitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A sum of the value of items in the batch. Specified in pence or cent.'),
      v.metadata({ examples: [10000] }),
    ),
    numberOfItemsFailed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Once processed, a count of the number of items that didn’t process successfully.',
      ),
      v.metadata({ examples: [0] }),
    ),
    valueOfItemsFailed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
      ),
      v.metadata({ examples: [0] }),
    ),
    numberOfItemsSucceeded: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Once processed, a count of the number of items that processed successfully.'),
      v.metadata({ examples: [1] }),
    ),
    valueOfItemsSucceeded: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
      ),
      v.metadata({ examples: [10000] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    payeeChecks: PayeeCheckSchema,
  }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const NewCardResponseSchema = v.partial(
  v.object({
    cardId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [51] }),
    ),
    maskedPan: v.pipe(v.string(), v.metadata({ examples: ['537455******1111'] })),
    expiryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-01-31T00:00:00.000Z'] }),
    ),
    status: v.pipe(
      v.picklist(['CREATED_ACTIVE', 'CREATED_INACTIVE']),
      v.metadata({ examples: ['CREATED_ACTIVE'] }),
    ),
  }),
)

export type NewCardResponse = v.InferOutput<typeof NewCardResponseSchema>

export const NewCardSchema = v.partial(
  v.object({
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [3245] }),
    ),
    cardPin: v.pipe(v.string(), v.metadata({ examples: [5345] })),
    eurIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [2150] }),
    ),
    gbpIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [2152] }),
    ),
    addressType: v.pipe(v.picklist(['HOME', 'BUSINESS']), v.metadata({ examples: ['BUSINESS'] })),
    acceptFeesAndCharges: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
)

export type NewCard = v.InferOutput<typeof NewCardSchema>

export const CardSchema = v.partial(
  v.object({
    blocked: v.pipe(
      v.boolean(),
      v.description('Whether the card is blocked or not'),
      v.metadata({ examples: [false] }),
    ),
    cardId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('card id assigned by fire.com'),
      v.metadata({ examples: [51] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date-time the card was created'),
      v.metadata({ examples: ['2017-01-19T16:38:15.803Z'] }),
    ),
    emailAddress: v.pipe(
      v.string(),
      v.description('card user email address'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    expiryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('card expiry date'),
      v.metadata({ examples: ['2019-01-31T00:00:00.000Z'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('card user first name'),
      v.metadata({ examples: ['John'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('card user last name'),
      v.metadata({ examples: ['Doe'] }),
    ),
    eurIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('identifier for the eur fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [2150] }),
    ),
    gbpIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('identifier for the gbp fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [2152] }),
    ),
    maskedPan: v.pipe(
      v.string(),
      v.description('card number (masked)'),
      v.metadata({ examples: ['537455******1111'] }),
    ),
    provider: v.pipe(
      v.literal('MASTERCARD'),
      v.description('card provider'),
      v.metadata({ examples: ['MASTERCARD'] }),
    ),
    status: v.pipe(
      v.picklist(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED']),
      v.description('card status'),
      v.metadata({ examples: ['LIVE'] }),
    ),
    statusReason: v.pipe(
      v.picklist(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED']),
      v.description('reason for card status'),
      v.metadata({ examples: ['LOST_CARD'] }),
    ),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('card user id assigned by fire.com'),
      v.metadata({ examples: [3138] }),
    ),
  }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CountrySchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The 2-letter code for the country - e.g. `IE`, `GP`...'),
      v.metadata({ examples: ['GB'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The name of the country'),
      v.metadata({ examples: ['United Kingdom'] }),
    ),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const DirectDebitSchema = v.partial(
  v.object({
    directDebitUuid: v.pipe(
      v.string(),
      v.description('The UUID for the direct debit payment'),
      v.metadata({ examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'] }),
    ),
    currency: CurrencySchema,
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
      ),
      v.metadata({ examples: ['RECEIVED'] }),
    ),
    type: v.pipe(
      v.picklist([
        'FIRST_COLLECTION',
        'ONGOING_COLLECTION',
        'REPRESENTED_COLLECTION',
        'FINAL_COLLECTION',
      ]),
      v.description('The type of the direct debit.'),
      v.metadata({ examples: ['FIRST_COLLECTION'] }),
    ),
    mandateUUid: v.pipe(
      v.string(),
      v.description('The UUID for the mandate'),
      v.metadata({ examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'] }),
    ),
    originatorReference: v.pipe(
      v.string(),
      v.description('Set by party who sets up the direct debit.'),
      v.metadata({ examples: ['VODA-123456'] }),
    ),
    originatorName: v.pipe(
      v.string(),
      v.description('The creator of the party who sets up the direct debit.'),
      v.metadata({ examples: ['Vodafone PLC'] }),
    ),
    originatorAlias: v.pipe(
      v.string(),
      v.description('The Alias of the party who sets up the direct debit.'),
      v.metadata({ examples: ['Three'] }),
    ),
    directDebitReference: v.pipe(
      v.string(),
      v.description('The direct debit reference.'),
      v.metadata({ examples: ['VODA-ABC453-1'] }),
    ),
    targetIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ican of your fire account that the money was taken from'),
      v.metadata({ examples: [42] }),
    ),
    targetPayeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The payee that was created when the DD was processed'),
      v.metadata({ examples: [12] }),
    ),
    isDDIC: v.pipe(
      v.boolean(),
      v.description(
        'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
      ),
      v.metadata({ examples: [false] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Value of the payment'),
      v.metadata({ examples: [100] }),
    ),
    schemeRejectReason: v.pipe(
      v.string(),
      v.description('Reason why rejected'),
      v.metadata({ examples: ['eg. Instruction cancelled by payer'] }),
    ),
    schemeRejectReasonCode: v.pipe(
      v.picklist(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B']),
      v.description(
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      ),
      v.metadata({ examples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was created. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
  }),
)

export type DirectDebit = v.InferOutput<typeof DirectDebitSchema>

export const DirectDebitByMandateUUIDSchema = v.partial(
  v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The UUID for the mandate'),
      v.metadata({ examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'] }),
    ),
    currency: CurrencySchema,
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
      ),
      v.metadata({ examples: ['RECEIVED'] }),
    ),
    originatorReference: v.pipe(
      v.string(),
      v.description('Set by party who sets up the direct debit.'),
      v.metadata({ examples: ['VODA-123456'] }),
    ),
    originatorName: v.pipe(
      v.string(),
      v.description('The creator of the party who sets up the direct debit.'),
      v.metadata({ examples: ['Vodafone PLC'] }),
    ),
    originatorAlias: v.pipe(
      v.string(),
      v.description('The alias of the party who sets up the direct debit.'),
      v.metadata({ examples: ['Vodafone PLC Alias'] }),
    ),
    originatorLogoUrlSmall: v.pipe(
      v.string(),
      v.description('Logo url from party who sets up the direct debit.'),
      v.metadata({ examples: ['originatorLogoSmall'] }),
    ),
    originatorLogoUrlLarge: v.pipe(
      v.string(),
      v.description('Logo url from party who sets up the direct debit.'),
      v.metadata({ examples: ['originatorLogoLarge'] }),
    ),
    mandateReference: v.pipe(
      v.string(),
      v.description('the reference of the mandate'),
      v.metadata({ examples: ['CRZ-102190123'] }),
    ),
    alias: v.pipe(
      v.string(),
      v.description('The name of the alias'),
      v.metadata({ examples: ['Vodaphone'] }),
    ),
    targetIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier for the fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [1] }),
    ),
    numberOfDirectDebitCollected: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of direct debits collected'),
      v.metadata({ examples: [2] }),
    ),
    valueOfDirectDebitCollected: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value of direct debits collected'),
      v.metadata({ examples: [2] }),
    ),
    latestDirectDebitAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value of largest direct debit collected'),
      v.metadata({ examples: [2] }),
    ),
    latestDirectDebitDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date of latest direct debit collected'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    fireRejectionReason: v.pipe(
      v.picklist([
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
      ]),
      v.description('Rejection reason if transaction is rejected'),
      v.metadata({ examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'] }),
    ),
    schemeRejectReason: v.pipe(
      v.string(),
      v.description('Reason why rejected'),
      v.metadata({ examples: ['eg. Instruction cancelled by payer'] }),
    ),
    schemeRejectReasonCode: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
        v.literal('B'),
        v.literal('C'),
        v.literal('F'),
        v.literal('G'),
        v.literal('H'),
        v.literal('O'),
        v.literal('K'),
      ]),
      v.description(
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      ),
      v.metadata({ examples: ['for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K'] }),
    ),
    fireCancelReason: v.pipe(
      v.picklist([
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
      ]),
      v.description('Reason why canceled'),
      v.metadata({ examples: ['REFRER_TO_CUSTOMER'] }),
    ),
    schemeCancelReason: v.pipe(
      v.string(),
      v.description('Reason for cancelation'),
      v.metadata({ examples: ['e.g. Instruction cancelled by payer'] }),
    ),
    schemeCancelReasonCode: v.pipe(
      v.string(),
      v.description(
        'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      ),
      v.metadata({ examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was created. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateRejected: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was rejected. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCompleted: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was completed. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCancelled: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was canceled. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
  }),
)

export type DirectDebitByMandateUUID = v.InferOutput<typeof DirectDebitByMandateUUIDSchema>

export const InternalTransferBatchItemSchema = v.partial(
  v.object({
    icanFrom: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account ID for the fire.com account the funds are taken from'),
      v.metadata({ examples: [2001] }),
    ),
    icanTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account ID for the fire.com account the funds are directed to'),
      v.metadata({ examples: [3221] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [10000] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('The reference on the transaction'),
      v.metadata({ examples: ['Moving funds to Operating Account'] }),
    ),
  }),
)

export type InternalTransferBatchItem = v.InferOutput<typeof InternalTransferBatchItemSchema>

export const InternationalTransferBatchItemSchema = v.partial(
  v.object({
    icanFrom: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Fire account ID for the fire.com account the funds are taken from.'),
      v.metadata({ examples: [2001] }),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the existing payee'),
      v.metadata({ examples: [15002] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [500] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description(
        'The reference on the transaction for your records - not shown to the beneficiary.',
      ),
      v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
    ),
    yourRef: v.pipe(
      v.string(),
      v.description(
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      ),
      v.metadata({ examples: ['ACME LTD - INV 23434'] }),
    ),
    paymentReason: v.pipe(
      v.string(),
      v.description(
        'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      ),
      v.metadata({ examples: ['Invoice Payment, Salary/Dividend Payment'] }),
    ),
  }),
)

export type InternationalTransferBatchItem = v.InferOutput<
  typeof InternationalTransferBatchItemSchema
>

export const MandateSchema = v.partial(
  v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The UUID for the mandate'),
      v.metadata({ examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'] }),
    ),
    currency: CurrencySchema,
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
      ),
      v.metadata({ examples: ['RECIEVED'] }),
    ),
    originatorReference: v.pipe(
      v.string(),
      v.description('Set by party who sets up the direct debit.'),
      v.metadata({ examples: ['VODA-123456'] }),
    ),
    originatorName: v.pipe(
      v.string(),
      v.description('The creator of the party who sets up the direct debit.'),
      v.metadata({ examples: ['Vodafone PLC'] }),
    ),
    originatorAlias: v.pipe(
      v.string(),
      v.description('The name of the alias'),
      v.metadata({ examples: ['Vodaphone PLC'] }),
    ),
    originatorLogoUrlSmall: v.pipe(
      v.string(),
      v.description('Logo url from party who sets up the direct debit.'),
      v.metadata({ examples: ['originatorLogoSmall'] }),
    ),
    originatorLogoUrlLarge: v.pipe(
      v.string(),
      v.description('Logo url from party who sets up the direct debit.'),
      v.metadata({ examples: ['originatorLogoLarge'] }),
    ),
    mandateReference: v.pipe(
      v.string(),
      v.description('the reference of the mandate'),
      v.metadata({ examples: ['CRZ-102190123'] }),
    ),
    alias: v.pipe(
      v.string(),
      v.description('The name of the alias'),
      v.metadata({ examples: ['Vodaphone'] }),
    ),
    targetIcan: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier for the fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [1] }),
    ),
    numberOfDirectDebitCollected: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of direct debits collected'),
      v.metadata({ examples: [2] }),
    ),
    valueOfDirectDebitCollected: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value of direct debits collected'),
      v.metadata({ examples: [2] }),
    ),
    latestDirectDebitAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value of largest direct debit collected'),
      v.metadata({ examples: [2] }),
    ),
    latestDirectDebitDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date of latest direct debit collected'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    fireRejectionReason: v.pipe(
      v.picklist([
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
      ]),
      v.description('Rejection reason if transaction is rejected'),
      v.metadata({ examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'] }),
    ),
    schemeCancelReason: v.pipe(
      v.string(),
      v.description('Reason for cancelation'),
      v.metadata({ examples: ['e.g. Instruction cancelled by payer'] }),
    ),
    schemeCancelReasonCode: v.pipe(
      v.string(),
      v.description(
        'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      ),
      v.metadata({ examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was created. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCompleted: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was completed. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
    dateCancelled: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the direct debit was canceled. Milliseconds since the epoch (1970).'),
      v.metadata({ examples: ['2016-12-15T22:56:05.937Z'] }),
    ),
  }),
)

export type Mandate = v.InferOutput<typeof MandateSchema>

export const MobileApplicationSchema = v.partial(
  v.object({
    businessUserId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Business user ID'),
      v.metadata({ examples: ['14059'] }),
    ),
    mobileApplicationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Mobile application id for user.'),
      v.metadata({ examples: ['18967'] }),
    ),
    clientID: v.pipe(
      v.string(),
      v.description('Client ID of user.'),
      v.metadata({ examples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'] }),
    ),
    status: v.pipe(
      v.picklist(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT']),
      v.description('Status of user'),
    ),
    deviceName: v.pipe(
      v.picklist(['iPhone', 'Android', 'Other']),
      v.description('type of device.'),
    ),
    OS: v.pipe(
      v.picklist(['Android', 'IOS', 'OTHER']),
      v.description('Operating system of device.'),
    ),
    deviceOSVersion: v.pipe(
      v.string(),
      v.description('OS version for device.'),
      v.metadata({ examples: ['14.4'] }),
    ),
  }),
)

export type MobileApplication = v.InferOutput<typeof MobileApplicationSchema>

export const NewApiApplicationSchema = v.partial(
  v.object({
    applicationName: v.pipe(
      v.string(),
      v.description('A name for the API Application to help you identify it'),
      v.metadata({ examples: ['Batch Processing API'] }),
    ),
    numberOfPaymentApprovalsRequired: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of approvals required to process a payment in a batch'),
      v.metadata({ examples: [1] }),
    ),
    numberOfPayeeApprovalsRequired: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of approvals required to create a payee in a batch'),
      v.metadata({ examples: [1] }),
    ),
    isPayeeCheckEnabled: v.pipe(
      v.boolean(),
      v.description(
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      ),
    ),
    permissions: v.pipe(
      v.array(v.string()),
      v.description('The list of permissions required'),
      v.metadata({
        examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
      }),
    ),
  }),
)

export type NewApiApplication = v.InferOutput<typeof NewApiApplicationSchema>

export const NewBatchResponseSchema = v.partial(
  v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('A UUID for this item.'),
      v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
    ),
  }),
)

export type NewBatchResponse = v.InferOutput<typeof NewBatchResponseSchema>

export const NewBatchSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['BANK_TRANSFER', 'INTERNAL_TRANSFER', 'INTERNATIONAL_TRANSFER']),
      v.description('The type of the batch - can be one of the listed 3'),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
    batchName: v.pipe(
      v.string(),
      v.description('An optional name you give to the batch at creation time.'),
      v.metadata({ examples: ['January 2018 Payroll'] }),
    ),
    jobNumber: v.pipe(
      v.string(),
      v.description(
        'An optional job number you can give to the batch to help link it to your own system.',
      ),
      v.metadata({ examples: ['2022-01-PR'] }),
    ),
    callbackUrl: v.pipe(
      v.string(),
      v.description('An optional POST URL that all events for this batch will be sent to.'),
      v.metadata({ examples: ['https://my.webserver.com/cb/payroll'] }),
    ),
    isInstant: v.pipe(
      v.boolean(),
      v.description(
        'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type NewBatch = v.InferOutput<typeof NewBatchSchema>

export const OrderDetailsSchema = v.partial(
  v.object({
    merchantNumber: v.pipe(
      v.string(),
      v.description('Your Merchant Number (if applicable).'),
      v.metadata({ examples: ['1234567'] }),
    ),
    orderId: v.pipe(
      v.string(),
      v.description(
        'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
      ),
      v.metadata({ examples: ['6c28a47d-4502-4111'] }),
    ),
    productId: v.pipe(
      v.string(),
      v.description('Use this field to store a product id for the transaction (for example).'),
      v.metadata({ examples: ['ZFDAA-1221'] }),
    ),
    customerNumber: v.pipe(
      v.string(),
      v.description('Use this field to store a customer number for the transaction (for example).'),
      v.metadata({ examples: ['123645'] }),
    ),
    variableReference: v.pipe(
      v.string(),
      v.description(
        'Use this field to store any other reference for the transaction (for example, a phone number).',
      ),
      v.metadata({ examples: ['John Doe'] }),
    ),
    comment1: v.pipe(
      v.string(),
      v.description('This is your own comment for the transaction.'),
      v.metadata({ examples: ['Additional comments about the transaction'] }),
    ),
    comment2: v.pipe(
      v.string(),
      v.description('This is your own comment for the transaction.'),
      v.metadata({ examples: ['Additional comments about the transaction'] }),
    ),
    merchantCustomerIdentification: v.pipe(
      v.string(),
      v.description('This is a reference you use to uniquely identify each of your customers.'),
      v.metadata({ examples: ['CustNum-303863544'] }),
    ),
    deliveryAddressLine1: v.pipe(
      v.string(),
      v.description('The first line of the delivery address.'),
      v.metadata({ examples: ['12 The Street'] }),
    ),
    deliveryAddressLine2: v.pipe(
      v.string(),
      v.description('The second line of the delivery address.'),
      v.metadata({ examples: ['The Way'] }),
    ),
    deliveryCity: v.pipe(
      v.string(),
      v.description('Delivery address city'),
      v.metadata({ examples: ['London'] }),
    ),
    deliveryPostCode: v.pipe(
      v.string(),
      v.description('Delivery address post code'),
      v.metadata({ examples: ['EC15155'] }),
    ),
    deliveryCountry: v.pipe(
      v.string(),
      v.description('2-digit code for the country'),
      v.metadata({ examples: ['GB'] }),
    ),
  }),
)

export type OrderDetails = v.InferOutput<typeof OrderDetailsSchema>

export const NewPaymentRequestSchema = v.object({
  currency: v.pipe(
    v.picklist(['EUR', 'GBP']),
    v.description(
      'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
    ),
  ),
  type: v.pipe(v.literal('OTHER'), v.description('The type of Fire Open Payment that was created')),
  icanTo: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
    ),
    v.metadata({ examples: [42] }),
  ),
  amount: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [1000] }),
    ),
  ),
  myRef: v.pipe(
    v.string(),
    v.description('An internal description of the request.'),
    v.metadata({ examples: ['Fees'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
    ),
    v.metadata({ examples: ['Gym Fees Oct 2020'] }),
  ),
  maxNumberPayments: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  expiry: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'This is the expiry of the payment request. After this time, the payment cannot be paid.',
      ),
      v.metadata({ examples: ['2020-10-22T07:48:56.460Z'] }),
    ),
  ),
  returnUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
      ),
      v.metadata({ examples: ['https://example.com/callback'] }),
    ),
  ),
  orderDetails: v.optional(OrderDetailsSchema),
  collectFields: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      ),
      v.metadata({ examples: ['ADDRESS|REFERENCE|COMMENT1'] }),
    ),
  ),
  mandatoryFields: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      ),
      v.metadata({ examples: ['ADDRESS|REFERENCE|COMMENT1'] }),
    ),
  ),
  additionalFields: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
      ),
      v.metadata({ examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'] }),
    ),
  ),
})

export type NewPaymentRequest = v.InferOutput<typeof NewPaymentRequestSchema>

export const PayeeSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier for the fire.com payee bank account (assigned by fire.com).'),
      v.metadata({ examples: [742] }),
    ),
    currency: CurrencySchema,
    status: v.pipe(
      v.picklist(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED']),
      v.description(
        "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
      ),
      v.metadata({ examples: ['LIVE'] }),
    ),
    accountName: v.pipe(
      v.string(),
      v.description(
        'The alias attributed to the payee, usually set by the user when creating the payee.',
      ),
      v.metadata({ examples: ['Joe'] }),
    ),
    accountHolderName: v.pipe(
      v.string(),
      v.description('The name on the payee bank account.'),
      v.metadata({ examples: ['Joe Bloggs'] }),
    ),
    bic: v.pipe(
      v.string(),
      v.description('The BIC of the account if currency is EUR.'),
      v.metadata({ examples: ['BOFIIE2DXXX'] }),
    ),
    iban: v.pipe(
      v.string(),
      v.description('The IBAN of the account if currency is EUR.'),
      v.metadata({ examples: ['IE86BOFI90535211111111'] }),
    ),
    nsc: v.pipe(
      v.string(),
      v.description('The Sort Code of the account if currency is GBP.'),
      v.metadata({ examples: ['998822'] }),
    ),
    accountNumber: v.pipe(
      v.string(),
      v.description('The Account Number of the account if currency is GBP.'),
      v.metadata({ examples: ['12345678'] }),
    ),
    combinedAccountNumbers: v.pipe(
      v.string(),
      v.description('BIC and IBAN for domestic payees. Account numbers for international payees'),
    ),
    createdBy: v.pipe(
      v.picklist([
        'CUSTOMER',
        'LODGEMENT',
        'DIRECT_DEBIT',
        'OPEN_BANKING',
        'FIRE_OPEN_PAYMENT',
        'FIRE_DIRECT',
        'PAYMENT_ORIGINATING_OVERSEAS',
      ]),
      v.description('The creation source of the payee.'),
      v.metadata({ examples: ['CUSTOMER'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the payee was created. ISO Date Time.'),
      v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
    ),
    sepaInstReachable: v.pipe(
      v.boolean(),
      v.description(
        "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
      ),
    ),
  }),
)

export type Payee = v.InferOutput<typeof PayeeSchema>

export const ToSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['FIRE_ACCOUNT', 'WITHDRAWAL_ACCOUNT']),
      v.description('the type of destination account.'),
      v.metadata({ examples: ['FIRE_ACCOUNT'] }),
    ),
    account: RelatedPartyFireAccountSchema,
  }),
)

export type To = v.InferOutput<typeof ToSchema>

export const PaymentRequestPaymentSchema = v.partial(
  v.object({
    type: v.pipe(
      v.literal('OTHER'),
      v.description('The type of Fire Open Payment that was created'),
    ),
    paymentRequestCode: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('The code that was returned when you created the payment request.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
    transactionType: v.pipe(
      v.picklist(['REFUND_REQUEST', 'PAYMENT']),
      v.description('The type of payment request payment'),
    ),
    endToEndId: v.pipe(
      v.string(),
      v.description('The unique Open Banking payment ID assigned to this payment.'),
      v.metadata({ examples: ['FIRE1234567890'] }),
    ),
    paymentUuid: v.pipe(
      v.string(),
      v.description('A unique id for the transaction.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    relatedPaymentUuid: v.pipe(
      v.string(),
      v.description('The original payment that this payment is linked to'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    status: v.pipe(
      v.picklist([
        'AWAITING_AUTHORISATION',
        'AUTHORISED',
        'AWAITING_MULTI_AUTHORISATION',
        'NOT_AUTHORISED',
        'SETTLED',
        'REJECTED',
        'ACCEPTED',
        'RECEIVED',
        'FUNDS_CONFIRMED',
      ]),
      v.description('The status of the transaction'),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason for the refund.'),
      v.metadata({ examples: ['Gym Closed for repairs.'] }),
    ),
    amountBeforeCharges: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [1000] }),
    ),
    feeAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The fee for the payment'),
      v.metadata({ examples: [1000] }),
    ),
    amountAfterCharges: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [1000] }),
    ),
    currency: CurrencySchema,
    myRef: v.pipe(
      v.string(),
      v.description('An internal description of the request.'),
      v.metadata({ examples: ['Fees'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      ),
      v.metadata({ examples: ['Gym Fees Oct 2020'] }),
    ),
    returnUrl: v.pipe(
      v.string(),
      v.description(
        'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
      ),
      v.metadata({ examples: ['https://example.com/callback'] }),
    ),
    webhookUrl: v.pipe(
      v.string(),
      v.description(
        'A URL to be called in the background with the details of the payment after the payment is complete',
      ),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    relatedAccountTxnId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the related transaction in your fire account.'),
      v.metadata({ examples: [41234] }),
    ),
    relatedPayeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the payee making the payment.'),
      v.metadata({ examples: [41234] }),
    ),
    dateFundsReceived: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the funds were received into your fire account.'),
      v.metadata({ examples: ['2020-10-22T07:48:56.460Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('This is the date the payment was initiated.'),
      v.metadata({ examples: ['2020-10-22T07:48:56.460Z'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date payment was last updated.'),
      v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
    ),
    orderDetails: OrderDetailsSchema,
    to: ToSchema,
    bank: AspspSchema,
    domesticPaymentId: v.pipe(
      v.string(),
      v.description('The ID assigned by the ASPSP to this payment.'),
      v.metadata({ examples: ['sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf'] }),
    ),
    allowFopReceipt: v.pipe(
      v.boolean(),
      v.description('whether or not a receipt option was offered to the payer.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type PaymentRequestPayment = v.InferOutput<typeof PaymentRequestPaymentSchema>

export const PaymentRequestResponseSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description(
        'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
      ),
      v.metadata({ examples: ['1234abcd'] }),
    ),
    type: v.pipe(
      v.literal('OTHER'),
      v.description('The type of Fire Open Payment that was created.'),
    ),
  }),
)

export type PaymentRequestResponse = v.InferOutput<typeof PaymentRequestResponseSchema>

export const PaymentRequestSchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The code of the payment request called'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of Payment Request'),
      v.metadata({ examples: ['OTHER'] }),
    ),
    direction: v.pipe(
      v.string(),
      v.description('The direction of the payment request'),
      v.metadata({ examples: ['SENT'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the payment request'),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency the payment request was sent in'),
      v.metadata({ examples: ['GBP'] }),
    ),
    accountName: v.pipe(
      v.string(),
      v.description('The account associated with the payment request'),
      v.metadata({ examples: ['Sterling Account'] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount of funds associated with the payment request'),
      v.metadata({ examples: [1000] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description added to the payment request'),
      v.metadata({ examples: ['test'] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description('The reference added to the payment request'),
      v.metadata({ examples: ['test'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date that the payment request was created'),
      v.metadata({ examples: ['2019-08-22T07:48:56.460Z'] }),
    ),
    icanTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ican associated with the payment request'),
      v.metadata({ examples: [1234] }),
    ),
    orderDetails: OrderDetailsSchema,
    countTimesViewedPaymentDetailsPage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the Payment Details page was viewed'),
    ),
    countTimesViewedSelectBankPage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the Select Bank page was viewed'),
    ),
    countTimesViewedConsentPage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the Consent page was viewed'),
    ),
    countTimesViewedResponsePage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the Response page was viewed'),
    ),
    countTimesConsented: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the payment request was consented to'),
    ),
    countTimesAuthorised: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the payment request was authorised'),
    ),
    totalAmountAuthorised: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount the payment request was authorised for'),
    ),
    countTimesPaid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The count of the times the payment request was paid'),
    ),
    totalAmountPaid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total amount paid via the payment request'),
    ),
  }),
)

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const PermissionSchema = v.partial(
  v.object({
    name: v.pipe(
      v.picklist([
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
      ]),
      v.description('Name of Permission allowed'),
    ),
    requiresElevatedPrivilege: v.boolean(),
  }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const UserSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The User ID for this User'),
      v.metadata({ examples: [14059] }),
    ),
    emailAddress: v.pipe(
      v.string(),
      v.description('email address for user'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('User first name'),
      v.metadata({ examples: ['Colm'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('User second name'),
      v.metadata({ examples: ['User'] }),
    ),
    mobileNumber: v.pipe(
      v.string(),
      v.description('User mobile number'),
      v.metadata({ examples: ['+353871234567'] }),
    ),
    role: v.pipe(
      v.picklist([
        'ADMIN',
        'FULL_USER',
        'PAYMENT_ONLY_USER',
        'PAYEE_MANAGEMENT',
        'READ_ONLY',
        'CARD_ONLY',
      ]),
      v.description('User role'),
    ),
    status: v.pipe(
      v.picklist(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT']),
      v.description('Status of user'),
    ),
    lastlogin: v.pipe(
      v.string(),
      v.description('Timestamp on when user last logged in.'),
      v.metadata({ examples: ['2012-01-20T11:21:35.000Z'] }),
    ),
    userCvl: v.pipe(
      v.string(),
      v.description('Users Cvl type ID (shows up when status is LIVE)'),
      v.metadata({ examples: ['FULL'] }),
    ),
    mobileApplicationDetails: MobileApplicationSchema,
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const NewWebhookSchema = v.partial(
  v.object({
    webhookUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://example.com/callback'] }),
    ),
    webhookEvents: v.array(
      v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['LODGEMENT'] }),
      ),
    ),
  }),
)

export type NewWebhook = v.InferOutput<typeof NewWebhookSchema>

export const AccountConfigurationSchema = v.partial(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('This is the name the account will be updated to.'),
      v.metadata({ examples: ['John Doe'] }),
    ),
  }),
)

export type AccountConfiguration = v.InferOutput<typeof AccountConfigurationSchema>

export const ActivitySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Identifier for the fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [7448413] }),
    ),
    userId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('User id assigned by fire.com'),
      v.metadata({ examples: [3138] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the activity'),
    ),
    description: v.pipe(
      v.string(),
      v.description('String describing activity'),
      v.metadata({ examples: ['You paid John Doe'] }),
    ),
    relatedIp: v.pipe(
      v.string(),
      v.description('IP address related to acivity'),
      v.metadata({ examples: ['“89.101.154.45”'] }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.description('Date activity was created'),
      v.metadata({ examples: ['“2024-09-10T09:40:54.190Z”'] }),
    ),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const AddressSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist(['HOME', 'BUSINESS']),
      v.description('The type of address this is for the user'),
    ),
    address1: v.pipe(
      v.string(),
      v.description('This is the 1st line of the address'),
      v.metadata({ examples: ['1, Road 1'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('This is the city listed for the address'),
      v.metadata({ examples: ['Dublin'] }),
    ),
    country: CountrySchema,
    postcode: v.pipe(
      v.string(),
      v.description('This is the postcode listed for the address'),
      v.metadata({ examples: ['D01 E100'] }),
    ),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const BusinessAddressSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('This is the type of account the sender holds'),
      v.metadata({ examples: ['BUSINESS'] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description('This is the address of the sender'),
      v.metadata({ examples: ['1, 1 street, Dublin'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('This is the city the sender lives in'),
      v.metadata({ examples: ['Dublin 1'] }),
    ),
    country: CountrySchema,
  }),
)

export type BusinessAddress = v.InferOutput<typeof BusinessAddressSchema>

export const FeeRuleFixedAmountSchema = v.partial(
  v.object({
    feeRuleId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the rule'),
      v.metadata({ examples: [25816] }),
    ),
    fixedAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the fixed amount for the fee for each event'),
      v.metadata({ examples: [29] }),
    ),
  }),
)

export type FeeRuleFixedAmount = v.InferOutput<typeof FeeRuleFixedAmountSchema>

export const FeeRuleMaxMinSchema = v.partial(
  v.object({
    feeRuleId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the rule'),
      v.metadata({ examples: [25816] }),
    ),
    minimumAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the minimum fee amount that can be charged for an event'),
      v.metadata({ examples: [10] }),
    ),
    maximumAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the maximum fee amount that can be charged for an event'),
      v.metadata({ examples: [29] }),
    ),
    fixedPercentage4d: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the fixed % amount of a transaction the fee can be'),
      v.metadata({ examples: [1000] }),
    ),
  }),
)

export type FeeRuleMaxMin = v.InferOutput<typeof FeeRuleMaxMinSchema>

export const FeeRuleSchema = v.pipe(
  v.union([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema]),
  v.description('The rules around the fee being applied'),
)

export type FeeRule = v.InferOutput<typeof FeeRuleSchema>

export const BusinessServiceSchema = v.partial(
  v.object({
    service: v.pipe(
      v.picklist([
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
      ]),
      v.description('The service type of the action'),
    ),
    currency: CurrencySchema,
    feeRule: FeeRuleSchema,
  }),
)

export type BusinessService = v.InferOutput<typeof BusinessServiceSchema>

export const FxRateSchema = v.partial(
  v.object({
    provider: v.pipe(
      v.string(),
      v.description('The FX transfer provider'),
      v.metadata({ examples: ['TCC'] }),
    ),
    buyCurrency: v.pipe(
      v.string(),
      v.description('The currency the funds will be exchanged to'),
      v.metadata({ examples: ['GBP'] }),
    ),
    sellCurrency: v.pipe(
      v.string(),
      v.description('The currency the funds are currently in'),
      v.metadata({ examples: ['EUR'] }),
    ),
    fixedSide: v.pipe(
      v.string(),
      v.description('The fixed side of the FX transfer'),
      v.metadata({ examples: ['SELL'] }),
    ),
    buyAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Amount to buy (in buy currency)'),
    ),
    sellAmount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Amount to sell (in sell currency)'),
    ),
    rate4d: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [8381] }),
    ),
  }),
)

export type FxRate = v.InferOutput<typeof FxRateSchema>

export const ItemSchema = v.partial(
  v.object({
    batchItemUuid: v.pipe(
      v.string(),
      v.description('A UUID for this item'),
      v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
    ),
    status: v.pipe(
      v.picklist(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']),
      v.description('status of the batch'),
      v.metadata({ examples: ['SUCCEEDED'] }),
    ),
    result: v.partial(
      v.object({
        code: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('This is the code returned indicating response type'),
          v.metadata({ examples: [510001] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('This is the message indicating whether the call was a success'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    iban: v.pipe(
      v.string(),
      v.description('International Banking Account number belonging to the new Payees'),
      v.metadata({ examples: ['IE81AIBK96735642764123'] }),
    ),
    accountName: v.pipe(
      v.string(),
      v.description('The name on the account of the new payee'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    accountHolderName: v.pipe(
      v.string(),
      v.description('The name of the new payee'),
      v.metadata({ examples: ['John Doe'] }),
    ),
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Level Type (always "SERVICE")'),
        v.metadata({ examples: ['SERVICE'] }),
      ),
      service: v.pipe(
        v.string(),
        v.description('The service type for the limit'),
        v.metadata({ examples: ['CREATE_CARD'] }),
      ),
    }),
  ),
  v.description('Utilisation Level Type'),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceGroupSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('This is the service group type'),
      v.metadata({ examples: ['BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('This is a description of the service group type'),
      v.metadata({ examples: ['BUSINESS_WITHDRAWAL'] }),
    ),
  }),
)

export type ServiceGroup = v.InferOutput<typeof ServiceGroupSchema>

export const LevelSchema = v.pipe(
  v.union([ServiceSchema, ServiceGroupSchema]),
  v.description('Details of the level used for the limit'),
)

export type Level = v.InferOutput<typeof LevelSchema>

export const LimitSchema = v.partial(
  v.object({
    limitType: v.pipe(
      v.picklist([
        'STATIC_MONETARY',
        'STATIC_COUNT',
        'DAILY_MONETARY',
        'DAILY_COUNT',
        'TOTAL_MONETARY',
        'TOTAL_COUNT',
      ]),
      v.description('This is type of the limit itself'),
    ),
    level: LevelSchema,
    country: CountrySchema,
    currency: CurrencySchema,
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This the total availability based on the limit type defined'),
    ),
    remainingValue: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the remaining availability based on the limit type defined'),
    ),
  }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const NewPayeesBatchSchema = v.partial(
  v.object({
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of new Payees'),
      v.metadata({ examples: [1] }),
    ),
    items: v.array(ItemSchema),
  }),
)

export type NewPayeesBatch = v.InferOutput<typeof NewPayeesBatchSchema>

export const PaymentRequestReportSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('Currency payment request was sent in'),
      v.metadata({ examples: ['EUR'] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Amount in payment request'),
    ),
    numberOfTimes: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Payments made for this amount and currency'),
    ),
  }),
)

export type PaymentRequestReport = v.InferOutput<typeof PaymentRequestReportSchema>

export const PaymentRequestSummarySchema = v.partial(
  v.object({
    accountName: v.pipe(
      v.string(),
      v.description('Name on the Account'),
      v.metadata({ examples: ['Euro Account'] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Amount of the transaction'),
    ),
    code: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('The code that was returned when you created the payment request'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('Currency transaction was completed in'),
      v.metadata({ examples: ['EUR'] }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.description('This is the date the payment was initiated.'),
      v.metadata({ examples: ['2024-09-12T14:55:03.857Z'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      ),
      v.metadata({ examples: ['FIRE/John Doe'] }),
    ),
    direction: v.pipe(
      v.string(),
      v.description('Payment direction'),
      v.metadata({ examples: ['SENT'] }),
    ),
    icanTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      ),
      v.metadata({ examples: [66204] }),
    ),
    maxNumberPayments: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      ),
      v.metadata({ examples: [1] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description('An internal description of the request.'),
      v.metadata({ examples: ['Terminal'] }),
    ),
    orderDetails: OrderDetailsSchema,
    status: v.pipe(
      v.picklist([
        'AWAITING_AUTHORISATION',
        'AUTHORISED',
        'AWAITING_MULTI_AUTHORISATION',
        'NOT_AUTHORISED',
        'SETTLED',
        'REJECTED',
        'ACCEPTED',
        'RECEIVED',
        'FUNDS_CONFIRMED',
      ]),
      v.description('The status of the transaction'),
    ),
    type: v.pipe(
      v.picklist([
        'OTHER',
        'DIRECT',
        'SHAREABLE',
        'PARTY_TO_PARTY',
        'BILL_PAYMENT',
        'ECOMMERCE_GOODS',
        'ECOMMERCE_SERVICES',
      ]),
      v.description('The type of Fire Open Payment that was created'),
    ),
  }),
)

export type PaymentRequestSummary = v.InferOutput<typeof PaymentRequestSummarySchema>

export const PaymentRequestsSentSchema = v.partial(
  v.object({
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of payment request payments in the list.'),
      v.metadata({ examples: [3] }),
    ),
    dateRangeTo: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Date Range'),
      v.metadata({ examples: [1726571260003] }),
    ),
    paymentRequests: v.array(PaymentRequestSummarySchema),
  }),
)

export type PaymentRequestsSent = v.InferOutput<typeof PaymentRequestsSentSchema>

export const SenderSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('This is the type of account the sender holds'),
      v.metadata({ examples: ['BUSINESS'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('This is the name of the sender'),
      v.metadata({ examples: ['johndoe'] }),
    ),
    businessAddress: BusinessAddressSchema,
  }),
)

export type Sender = v.InferOutput<typeof SenderSchema>

export const PublicPaymentRequestSchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('This is the payment request code'),
      v.metadata({ examples: ['abcdefgh'] }),
    ),
    pisp: v.pipe(
      v.string(),
      v.description('Payment Initiation Service Provider'),
      v.metadata({ examples: ['FIRE'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('This is the status of the payment request'),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
    currency: CurrencySchema,
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The amount sent in the payment request'),
    ),
    description: v.pipe(
      v.string(),
      v.description('This is the reference description that was added to the payment request'),
      v.metadata({ examples: ['test'] }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.description('This is the date the payment was initiated.'),
      v.metadata({ examples: ['2024-09-12T14:55:03.857Z'] }),
    ),
    mandatoryFields: v.pipe(
      v.string(),
      v.description(
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
      ),
      v.metadata({ examples: ['REFERNCE'] }),
    ),
    sender: SenderSchema,
  }),
)

export type PublicPaymentRequest = v.InferOutput<typeof PublicPaymentRequestSchema>

export const ResultSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the code returned indicating response type'),
      v.metadata({ examples: [510001] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('This is the message indicating whether the call was a success'),
      v.metadata({ examples: ['SUCCESS'] }),
    ),
  }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const WebhookTokenSchema = v.partial(
  v.object({
    tokenId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the token ID'),
      v.metadata({ examples: [271] }),
    ),
    publicToken: v.pipe(
      v.string(),
      v.description('This is the public token (key) shared with the client'),
      v.metadata({ examples: ['1287bbbd-e8a8-4ffe-94e3-911896cafd61'] }),
    ),
    privateToken: v.pipe(
      v.string(),
      v.description('This is the private token that Fire keeps'),
      v.metadata({ examples: ['d48c6590-dea2-46bf-b8e1-f715de144aca'] }),
    ),
    active: v.pipe(
      v.boolean(),
      v.description('This is whether or not the webhook token is active'),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-11-09T15:57:15.710Z'] }),
    ),
  }),
)

export type WebhookToken = v.InferOutput<typeof WebhookTokenSchema>

export const WebhookSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the ID for the webhook created'),
      v.metadata({ examples: [411] }),
    ),
    businessId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('This is the associated ID for the business using the webhook'),
      v.metadata({ examples: [543] }),
    ),
    webhookUrl: v.pipe(
      v.string(),
      v.description('This is the URL where the webhook is embedded'),
      v.metadata({ examples: ['https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99'] }),
    ),
    failedSendingCounter: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'This is the counter of the number of times the webhook has failed, for any reason',
      ),
      v.metadata({ examples: [24] }),
    ),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const EventsSchema = v.array(
  v.pipe(
    v.picklist([
      'LODGEMENT_RECEIVED',
      'PAYMENT_RECEIVED',
      'PAYMENT_REQUEST_PAYMENT_RECEIVED',
      'ACCOUNT_CREATED',
      'CARD_CREATED',
      'CARD_AUTHORISATION',
      'CARD_SETTLEMENT',
      'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
      'PIS_LODGEMENT_RECEIVE',
    ]),
    v.metadata({ examples: ['CARD_AUTHORISATION'] }),
  ),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const WebhookEventSchema = v.partial(
  v.object({ webhook: WebhookSchema, events: EventsSchema }),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const BatchItemBankTransferMode1Schema = v.partial(
  v.object({
    icanFrom: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Fire account ID for the fire.com account the funds are taken from.'),
      v.metadata({ examples: [2001] }),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the existing or automatically created payee'),
      v.metadata({ examples: [15002] }),
    ),
    payeeType: v.pipe(
      v.literal('PAYEE_ID'),
      v.description('Use PAYEE_ID if you are paying existing approved payees (Mode 1).'),
      v.metadata({ examples: ['PAYEE_ID'] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [500] }),
    ),
    myRef: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The reference on the transaction for your records - not shown to the beneficiary.',
      ),
      v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
    ),
    yourRef: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      ),
      v.metadata({ examples: ['ACME LTD - INV 23434'] }),
    ),
  }),
)

export type BatchItemBankTransferMode1 = v.InferOutput<typeof BatchItemBankTransferMode1Schema>

export const BatchItemBankTransferMode2Schema = v.partial(
  v.object({
    icanFrom: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Fire account ID for the fire.com account the funds are taken from.'),
      v.metadata({ examples: [2001] }),
    ),
    payeeType: v.pipe(
      v.literal('ACCOUNT_DETAILS'),
      v.description(
        'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
      ),
      v.metadata({ examples: ['ACCOUNT_DETAILS'] }),
    ),
    destIban: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(34)),
      v.description('The destination IBAN if a Euro Bank transfer'),
      v.metadata({ examples: ['IE00AIBK93123412341234'] }),
    ),
    destNsc: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(6)),
      v.description('The destination Nsc if a GBP bank transfer'),
      v.metadata({ examples: ['123456'] }),
    ),
    destAccountNumber: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(8)),
      v.description('The destination Account Number if a GBP bank transfer'),
      v.metadata({ examples: ['12345678'] }),
    ),
    destAccountHolderName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(70)),
      v.description('The destination account holder name'),
      v.metadata({ examples: ['John Smith'] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      ),
      v.metadata({ examples: [500] }),
    ),
    myRef: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The reference on the transaction for your records - not shown to the beneficiary.',
      ),
      v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
    ),
    yourRef: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      ),
      v.metadata({ examples: ['ACME LTD - INV 23434'] }),
    ),
  }),
)

export type BatchItemBankTransferMode2 = v.InferOutput<typeof BatchItemBankTransferMode2Schema>

export const BankPayRefundRequestSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.picklist(['EUR', 'GBP']),
      v.description('Must correspond to the currency of the original payment'),
    ),
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The amount to refund. Must be within a certain percentage of the original payment.',
      ),
      v.metadata({ examples: [1000] }),
    ),
    myRef: v.pipe(
      v.string(),
      v.description('An internal description of the refund request.'),
      v.metadata({ examples: ['Fees Refunded'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('A public facing description of the refund request.'),
      v.metadata({ examples: ['Gym Fees Refunded Oct 2020'] }),
    ),
    orderDetails: v.partial(
      v.object({
        merchantNumber: v.pipe(
          v.string(),
          v.description('Your Merchant Number (if applicable).'),
          v.metadata({ examples: ['1234567'] }),
        ),
      }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('A reason for the refund.'),
      v.metadata({ examples: ['Gym Closed for repairs.'] }),
    ),
  }),
)

export type BankPayRefundRequest = v.InferOutput<typeof BankPayRefundRequestSchema>

export const BankPayRefundResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.picklist(['REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'REJECTED', 'RECEIVED']),
      v.description('Status of the refund request.'),
    ),
    refundRequestUuid: v.pipe(
      v.string(),
      v.description('The unique id for the refund request'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    paymentUuid: v.pipe(
      v.string(),
      v.description('The unique id for the original payment.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
)

export type BankPayRefundResponse = v.InferOutput<typeof BankPayRefundResponseSchema>

export const AppCreatedSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.string(),
      v.description('This is the ID of client associated with the application'),
      v.metadata({ examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'] }),
    ),
    refreshToken: v.pipe(
      v.string(),
      v.description('This is the refresh token associated with the application'),
      v.metadata({ examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'] }),
    ),
    clientKey: v.pipe(
      v.string(),
      v.description('The Client Key of the new API Application'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
)

export type AppCreated = v.InferOutput<typeof AppCreatedSchema>

export const ApiErrorV2Schema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error Code'),
      v.metadata({ examples: [50051] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message'),
      v.metadata({ examples: ['Sorry, we are unable to proceed with your request.'] }),
    ),
  }),
)

export type ApiErrorV2 = v.InferOutput<typeof ApiErrorV2Schema>

export const ApiErrorV3Schema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Error Code'),
      v.metadata({ examples: [50051] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message'),
      v.metadata({ examples: ['Sorry, we are unable to proceed with your request.'] }),
    ),
  }),
)

export type ApiErrorV3 = v.InferOutput<typeof ApiErrorV3Schema>

export const WebhookEventsSchema = v.any()

export type WebhookEvents = v.InferOutput<typeof WebhookEventsSchema>

export const BatchRequestSchema = v.partial(
  v.object({
    batchItemUuid: v.pipe(
      v.string(),
      v.description('A UUID for this item.'),
      v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
    ),
    type: v.pipe(
      v.picklist([
        'INTERNAL_TRANSFER',
        'BANK_TRANSFER',
        'NEW_PAYEE',
        'DEPRECATED_LOGIN',
        'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE',
        'DEPRECATED_NEW_USER',
        'INTERNATIONAL_TRANSFER',
      ]),
      v.description('The type of batch'),
    ),
    status: v.pipe(
      v.picklist([
        'PENDING_APPROVAL',
        'REJECTED',
        'COMPLETE',
        'OPEN',
        'CANCELLED',
        'PENDING_PARENT_BATCH_APPROVAL',
        'READY_FOR_PROCESSING',
      ]),
      v.description('Status of the batch'),
    ),
    sourceName: v.pipe(
      v.string(),
      v.description('Source name'),
      v.metadata({ examples: ['Account Information Test'] }),
    ),
    batchName: v.pipe(
      v.string(),
      v.description('The name assigned to the batch'),
      v.metadata({ examples: ['Test Batch'] }),
    ),
    jobNumber: v.pipe(
      v.string(),
      v.description('A name assigned to identiy the batch job executed'),
      v.metadata({ examples: ['1234optional'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency the batch job is executed in'),
      v.metadata({ examples: ['EUR'] }),
    ),
    numberOfItemsSubmitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of payments in the batch'),
      v.metadata({ examples: [1] }),
    ),
    valueOfItemsSubmitted: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total value of the payments in the batch'),
      v.metadata({ examples: [100] }),
    ),
    numberOfItemsFailed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of payments in the batch that failed'),
      v.metadata({ examples: [1] }),
    ),
    valueOfItemsFailed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total value of failed payments in the batch'),
      v.metadata({ examples: [100] }),
    ),
    numberOfItemsSucceeded: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of payments in the batch that succeeded'),
      v.metadata({ examples: [0] }),
    ),
    valueOfItemsSucceeded: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total value of successful payments in the batch'),
      v.metadata({ examples: [0] }),
    ),
    lastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      ),
      v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
    ),
  }),
)

export type BatchRequest = v.InferOutput<typeof BatchRequestSchema>

export const BatchItemInternalTransferSchema = v.pipe(
  v.partial(
    v.object({
      batchItemUuid: v.pipe(
        v.string(),
        v.description('A UUID for this item.'),
        v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
      ),
      status: v.pipe(
        v.picklist(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']),
        v.description('status of the batch if internal trasnfer'),
        v.metadata({ examples: ['SUCCEEDED'] }),
      ),
      result: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [500001] }),
            ),
            message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          }),
        ),
        v.description('The outcome of the attempted transaction.'),
      ),
      dateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        ),
        v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
      ),
      lastUpdated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        ),
        v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
      ),
      feeAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The fee charged by fire.com for the payment. In pence or cent.'),
        v.metadata({ examples: [0] }),
      ),
      taxAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        ),
        v.metadata({ examples: [0] }),
      ),
      amountAfterCharges: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The amount of the transfer after fees and taxes. in pence or cent.'),
        v.metadata({ examples: [10000] }),
      ),
      icanFrom: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Fire account ID of the source account.'),
        v.metadata({ examples: [2150] }),
      ),
      icanTo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Fire account ID for the fire.com account the funds are sent to.'),
        v.metadata({ examples: [1002] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The amount of funds to send. In cent or pence'),
        v.metadata({ examples: [10000] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('The reference on the transaction.'),
        v.metadata({ examples: ['Testing a transfer via batch'] }),
      ),
      refId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        ),
        v.metadata({ examples: [123782] }),
      ),
    }),
  ),
  v.description('The items contained in an internal transfer batch'),
)

export type BatchItemInternalTransfer = v.InferOutput<typeof BatchItemInternalTransferSchema>

export const BatchItemInternationalTransferSchema = v.pipe(
  v.partial(
    v.object({
      batchItemUuid: v.pipe(
        v.string(),
        v.description('A UUID for this item.'),
        v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
      ),
      status: v.pipe(
        v.picklist(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']),
        v.description('status of the batch if internal trasnfer'),
        v.metadata({ examples: ['SUCCEEDED'] }),
      ),
      result: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [500001] }),
            ),
            message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
          }),
        ),
        v.description('The outcome of the attempted transaction.'),
      ),
      dateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        ),
        v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
      ),
      lastUpdated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        ),
        v.metadata({ examples: ['2021-04-04T10:48:53.540Z'] }),
      ),
      feeAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The fee charged by fire.com for the payment. In pence or cent.'),
        v.metadata({ examples: [0] }),
      ),
      taxAmount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        ),
        v.metadata({ examples: [0] }),
      ),
      amountAfterCharges: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The amount of the transfer after fees and taxes. in pence or cent.'),
        v.metadata({ examples: [10000] }),
      ),
      icanFrom: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Fire account ID of the source account.'),
        v.metadata({ examples: [2150] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the payee'),
        v.metadata({ examples: [1234] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The amount of funds to send. In cent or pence'),
        v.metadata({ examples: [10000] }),
      ),
      paymentReason: v.pipe(
        v.string(),
        v.description('Reason for sending'),
        v.metadata({ examples: ['Other'] }),
      ),
      myRef: v.pipe(
        v.string(),
        v.description('The reference on the transaction.'),
        v.metadata({ examples: ['Testing a transfer via batch'] }),
      ),
      yourRef: v.pipe(
        v.string(),
        v.description('Reference on payee account'),
        v.metadata({ examples: ['Testing payee ref'] }),
      ),
    }),
  ),
  v.description('The items contained in an internal transfer batch'),
)

export type BatchItemInternationalTransfer = v.InferOutput<
  typeof BatchItemInternationalTransferSchema
>

export const AliasSchema = v.partial(
  v.object({
    alias: v.pipe(
      v.string(),
      v.description('The alias of the mandate'),
      v.metadata({ examples: ['Mandate1'] }),
    ),
  }),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const LocalDetailsSchema = v.partial(
  v.object({
    nsc: v.pipe(
      v.string(),
      v.description('the Sort Code of the account'),
      v.metadata({ examples: ['232221'] }),
    ),
    accountNumber: v.pipe(
      v.string(),
      v.description('the account number of the account'),
      v.metadata({ examples: ['86449007'] }),
    ),
    bic: v.pipe(
      v.string(),
      v.description('the BIC of the account'),
      v.metadata({ examples: ['CPAYIE2D'] }),
    ),
    iban: v.pipe(
      v.string(),
      v.description('the IBAN of the account'),
      v.metadata({ examples: ['IE93CPAY99119986449007'] }),
    ),
  }),
)

export type LocalDetails = v.InferOutput<typeof LocalDetailsSchema>

export const InternationalDetailsSchema = v.partial(
  v.object({
    status: v.pipe(
      v.picklist(['NONE', 'REQUESTED', 'LIVE']),
      v.description('The status associated with the request for international account details.'),
    ),
    swiftCode: v.pipe(
      v.string(),
      v.description(
        'The SWIFT reachable BIC on the account (if it has international account details)',
      ),
      v.metadata({ examples: ['TCCLGB2BXXX'] }),
    ),
    iban: v.pipe(
      v.string(),
      v.description(
        'The SWIFT reachable IBAN on the account (if it has international account details)',
      ),
      v.metadata({ examples: ['GB12TCCL1234567887654321'] }),
    ),
  }),
)

export type InternationalDetails = v.InferOutput<typeof InternationalDetailsSchema>

export const AccountDetailsSchema = v.partial(
  v.object({ localDetails: LocalDetailsSchema, internationalDetails: InternationalDetailsSchema }),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const AccountV2Schema = v.partial(
  v.object({
    ican: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('identifier for the fire.com account (assigned by fire.com)'),
      v.metadata({ examples: [42] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('the name the user gives to the account to help them identify it.'),
      v.metadata({ examples: ['Main Account'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the account'),
      v.metadata({ examples: ['EUR'] }),
    ),
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      ),
      v.metadata({ examples: [23950] }),
    ),
    status: v.pipe(
      v.picklist(['LIVE', 'BREXIT_MIGRATED']),
      v.description(
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      ),
    ),
    accountDetails: AccountDetailsSchema,
    defaultAccount: v.pipe(
      v.boolean(),
      v.description(
        'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      ),
      v.metadata({ examples: [true] }),
    ),
    directDebitsAllowed: v.pipe(
      v.boolean(),
      v.description('Whether or not direct debits can be set up on this account.'),
      v.metadata({ examples: [false] }),
    ),
    fopOnly: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type AccountV2 = v.InferOutput<typeof AccountV2Schema>

export const StatusSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status to update the payment request to'),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
  }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OrderParamParamsSchema = v.picklist(['ASC', 'DESC'])
export const OrderByParamParamsSchema = v.literal('DATE')
export const LimitParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(200),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const OffsetParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)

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
  response: v.partial(v.object({ accounts: v.array(AccountSchema) })),
})

export const postV1AccountsHandler = defineHandler({
  json: NewAccountSchema,
  response: AccountSchema,
})

export const getV1AccountsIcanHandler = defineHandler({
  param: v.object({
    ican: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The ican of the account to retrieve',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The ican of the account to retrieve'),
    ),
  }),
  response: AccountSchema,
})

export const getV1CardsHandler = defineHandler({
  response: v.partial(v.object({ cards: v.array(CardSchema) })),
})

export const postV1CardsHandler = defineHandler({
  json: NewCardSchema,
  response: NewCardResponseSchema,
})

export const getV1MeCardsCardIdTransactionsHandler = defineHandler({
  param: v.object({
    cardId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The cardid of the card to retrieve the associated transactions',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The cardid of the card to retrieve the associated transactions'),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return'),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The page of records to return',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The page of records to return'),
      ),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        total: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of card transactions in the list.'),
          v.metadata({ examples: [1] }),
        ),
        dateRangeTo: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('milisecond timestamp of date range to value.'),
          v.metadata({ examples: [1547744156603] }),
        ),
        transactions: v.array(TransactionSchema),
      }),
    ),
  ),
})

export const postV1MeCardsCardIdBlockHandler = defineHandler({
  param: v.object({
    cardId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The cardid of the card to block',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The cardid of the card to block'),
    ),
  }),
})

export const postV1MeCardsCardIdUnblockHandler = defineHandler({
  param: v.object({
    cardId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The cardid of the card to unblock',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The cardid of the card to unblock'),
    ),
  }),
})

export const postV1PaymentrequestsHandler = defineHandler({
  json: NewPaymentRequestSchema,
  response: PaymentRequestResponseSchema,
})

export const getV1PaymentrequestsPaymentRequestCodeHandler = defineHandler({
  param: v.object({
    paymentRequestCode: v.pipe(
      v.string(),
      v.description('The unique 8-character code identifying the payment request.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
  }),
  response: PaymentRequestSchema,
})

export const getV1AspspsHandler = defineHandler({
  query: v.partial(v.object({ currency: v.string() })),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of ASPSPs in the list.'),
        v.metadata({ examples: [10] }),
      ),
      aspsps: v.array(AspspSchema),
    }),
  ),
})

export const getV1UsersHandler = defineHandler({ response: v.array(UserSchema) })

export const getV1UsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'Lists a specific User',
          examples: [14059],
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Lists a specific User'),
      v.metadata({ examples: [14059] }),
    ),
  }),
  response: UserSchema,
})

export const getV1AppsHandler = defineHandler({
  response: v.partial(v.object({ applications: v.array(ApplicationSchema) })),
})

export const postV1AppsHandler = defineHandler({
  json: NewApiApplicationSchema,
  response: AppCreatedSchema,
})

export const getV1AppsApplicationIdPermissionsHandler = defineHandler({
  param: v.object({
    applicationId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The number associated with the app to retrieve the associated permissions',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The number associated with the app to retrieve the associated permissions'),
    ),
  }),
  response: v.partial(v.object({ permissions: v.array(PermissionSchema) })),
})

export const getV1AppsPermissionsHandler = defineHandler({
  response: v.partial(v.object({ permissions: v.array(PermissionSchema) })),
})

export const getV1PayeesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of payees in the list.'),
        v.metadata({ examples: [1] }),
      ),
      fundingSources: v.array(PayeeSchema),
    }),
  ),
})

export const getV1PayeesPayeeIdHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The unique ID of the payee.',
          examples: [346748],
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The unique ID of the payee.'),
      v.metadata({ examples: [346748] }),
    ),
  }),
  response: PayeeSchema,
})

export const getV1PayeesPayeeIdTransactionsHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The unique ID of the payee.',
          examples: [346748],
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The unique ID of the payee.'),
      v.metadata({ examples: [346748] }),
    ),
  }),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of card transactions in the list.'),
        v.metadata({ examples: [1] }),
      ),
      dateRangeTo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('milisecond timestamp of date range to value.'),
        v.metadata({ examples: [1547744156603] }),
      ),
      transactions: v.array(TransactionSchema),
    }),
  ),
})

export const getV1DirectdebitsHandler = defineHandler({
  query: v.object({ mandateUuid: v.string() }),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of direct debits found'),
        v.metadata({ examples: [1] }),
      ),
      directdebits: v.array(DirectDebitSchema),
    }),
  ),
})

export const getV1DirectdebitsDirectDebitUuidHandler = defineHandler({
  param: v.object({
    directDebitUuid: v.pipe(
      v.string(),
      v.description('The uuid of the direct debit to retrieve.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  response: DirectDebitSchema,
})

export const postV1DirectdebitsDirectDebitUuidRejectHandler = defineHandler({
  param: v.object({
    directDebitUuid: v.pipe(
      v.string(),
      v.description('The uuid of the direct debit to retrieve.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const getV1MandatesHandler = defineHandler({
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of direct debits found'),
        v.metadata({ examples: [1] }),
      ),
      mandates: v.array(MandateSchema),
    }),
  ),
})

export const getV1MandatesMandateUuidHandler = defineHandler({
  param: v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The uuid of the mandate to retrieve.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  response: MandateSchema,
})

export const putV1MandatesMandateUuidHandler = defineHandler({
  param: v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The uuid of the mandate to update.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  json: AliasSchema,
})

export const postV1MandatesMandateUuidCancelHandler = defineHandler({
  param: v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The uuid of the mandate to cancel.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const postV1MandatesMandateUuidActivateHandler = defineHandler({
  param: v.object({
    mandateUuid: v.pipe(
      v.string(),
      v.description('The uuid of the mandate to activate.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const getV1BatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      batchTypes: v.pipe(
        v.picklist(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE']),
        v.description('The type of the batch. Can be one of the listed enums.'),
        v.metadata({ examples: ['INTERNAL_TRANSFER'] }),
      ),
      orderBy: v.pipe(
        v.literal('DATE'),
        v.description('You can order the batches by date. No other options at this time'),
        v.metadata({ examples: ['DATE'] }),
      ),
      order: v.pipe(
        v.picklist(['DESC', 'ASC']),
        v.description('You can order the batches by ascending or descending order.'),
        v.metadata({ examples: ['DESC'] }),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
        v.metadata({ examples: ['10'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of batches returned'),
        v.metadata({ examples: [1] }),
      ),
      batchRequests: v.array(BatchRequestSchema),
    }),
  ),
})

export const postV1BatchesHandler = defineHandler({
  json: NewBatchSchema,
  response: NewBatchResponseSchema,
})

export const getV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
        v.metadata({ examples: ['10'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of batches returned'),
        v.metadata({ examples: [1] }),
      ),
      items: v.array(BatchItemInternalTransferSchema),
    }),
  ),
})

export const postV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  json: v.partial(
    v.object({
      icanFrom: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The account ID for the fire.com account the funds are taken from'),
        v.metadata({ examples: [2001] }),
      ),
      icanTo: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The account ID for the fire.com account the funds are directed to'),
        v.metadata({ examples: [3221] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        ),
        v.metadata({ examples: [10000] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('The reference on the transaction'),
        v.metadata({ examples: ['Moving funds to Operating Account'] }),
      ),
    }),
  ),
  response: NewBatchItemResponseSchema,
})

export const getV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
        v.metadata({ examples: ['10'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of batches returned'),
        v.metadata({ examples: [1] }),
      ),
      items: v.array(BatchItemBankTransferSchema),
    }),
  ),
})

export const postV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  json: v.union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
  response: NewBatchItemResponseSchema,
})

export const deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    itemUuid: v.pipe(
      v.string(),
      v.description('The uuid of the item to remove.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const deleteV1BatchesBatchUuidBanktransfersItemUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
  }),
})

export const getV1BatchesBatchUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  response: BatchSchema,
})

export const putV1BatchesBatchUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const deleteV1BatchesBatchUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
})

export const getV1BatchesBatchUuidApprovalsHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  response: BatchApproverSchema,
})

export const getV2AccountsHandler = defineHandler({
  response: v.partial(v.object({ activities: v.array(AccountV2Schema) })),
})

export const getV2AccountsIcanHandler = defineHandler({
  param: v.object({
    ican: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The ican of the account to retrieve',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The ican of the account to retrieve'),
    ),
  }),
  response: AccountV2Schema,
})

export const putV2AccountsIcanHandler = defineHandler({
  param: v.object({
    ican: v.pipe(
      v.string(),
      v.description('The unique id for the account'),
      v.metadata({ examples: ['12345'] }),
    ),
  }),
  json: AccountConfigurationSchema,
})

export const putV2AccountsIcanInternationaldetailsHandler = defineHandler({
  param: v.object({
    ican: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The ican of the account to retrieve',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The ican of the account to retrieve'),
    ),
  }),
})

export const getV2ActivitiesHandler = defineHandler({
  response: v.partial(v.object({ activities: v.array(ActivitySchema) })),
})

export const getV2PaymentrequestsPaymentRequestCodePaymentsHandler = defineHandler({
  param: v.object({
    paymentRequestCode: v.pipe(
      v.string(),
      v.description('The unique 8-character code identifying the payment request.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
  }),
  response: PaymentRequestPaymentSchema,
})

export const getV2PaymentrequestsPaymentRequestCodeReportsHandler = defineHandler({
  param: v.object({
    paymentRequestCode: v.pipe(
      v.string(),
      v.description('The unique 8-character code identifying the payment request.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
  }),
  response: PaymentRequestReportSchema,
})

export const getV2PaymentrequestsSentHandler = defineHandler({
  response: PaymentRequestsSentSchema,
})

export const getV2PaymentrequestsPaymentRequestCodePublicHandler = defineHandler({
  param: v.object({
    paymentRequestCode: v.pipe(
      v.string(),
      v.description('The unique 8-character code identifying the payment request.'),
      v.metadata({ examples: ['1234abcd'] }),
    ),
  }),
  response: PublicPaymentRequestSchema,
})

export const getV2FxRateHandler = defineHandler({
  query: v.object({
    sellCurrency: v.pipe(v.string(), v.description('The currency the money is currently in')),
    buyCurrency: v.pipe(v.string(), v.description('The currency the money is being converted to')),
  }),
  response: FxRateSchema,
})

export const getV2LimitsHandler = defineHandler({ response: LimitSchema })

export const getV2WebhooksWebhookIdEventsEventTestHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The ID of the webhook to test',
          examples: [32],
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The ID of the webhook to test'),
      v.metadata({ examples: [32] }),
    ),
    event: v.pipe(
      v.picklist([
        'LODGEMENT_RECEIVED',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_AUTHORISATION',
        'CARD_SETTLEMENT',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PIS_LODGEMENT_RECEIVED',
      ]),
      v.description(
        'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
      ),
      v.metadata({ examples: ['CARD_AUTHORISATION'] }),
    ),
  }),
})

export const getV2WebhooksHandler = defineHandler({ response: v.any() })

export const getV2BatchesBatchUuidNewpayeesHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The UUID for the batch'),
      v.metadata({ examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'] }),
    ),
  }),
  response: NewPayeesBatchSchema,
})

export const getV2PaymentsPaymentUuidHandler = defineHandler({
  param: v.object({
    paymentUuid: v.pipe(
      v.string(),
      v.description('The unique id for the transaction.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  response: PaymentRequestPaymentSchema,
})

export const getV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
        v.metadata({ examples: ['10'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of batches returned'),
        v.metadata({ examples: [1] }),
      ),
      items: v.array(BatchItemInternationalTransferSchema),
    }),
  ),
})

export const postV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
  }),
  json: v.partial(
    v.object({
      icanFrom: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Fire account ID for the fire.com account the funds are taken from.'),
        v.metadata({ examples: [2001] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the existing payee'),
        v.metadata({ examples: [15002] }),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        ),
        v.metadata({ examples: [500] }),
      ),
      myRef: v.pipe(
        v.string(),
        v.description(
          'The reference on the transaction for your records - not shown to the beneficiary.',
        ),
        v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
      ),
      yourRef: v.pipe(
        v.string(),
        v.description(
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        ),
        v.metadata({ examples: ['ACME LTD - INV 23434'] }),
      ),
      paymentReason: v.pipe(
        v.string(),
        v.description(
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
        ),
        v.metadata({ examples: ['Invoice Payment, Salary/Dividend Payment'] }),
      ),
    }),
  ),
  response: NewBatchItemResponseSchema,
})

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler = defineHandler({
  param: v.object({
    batchUuid: v.pipe(
      v.string(),
      v.description('The uuid of the batch.'),
      v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
    ),
    itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
  }),
})

export const getV2UsersUserIdAddressHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'Lists a specific User',
          examples: [14059],
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Lists a specific User'),
      v.metadata({ examples: [14059] }),
    ),
  }),
  response: AddressSchema,
})

export const getV2ServicesHandler = defineHandler({ response: v.array(BusinessServiceSchema) })

export const putV2PaymentrequestsPaymentRequestCodeStatusHandler = defineHandler({
  param: v.object({
    paymentRequestCode: v.pipe(
      v.string(),
      v.description('The code of the payment request to update'),
      v.metadata({ examples: ['xyzabcde'] }),
    ),
  }),
  json: StatusSchema,
})

export const getV3AccountsIcanTransactionsHandler = defineHandler({
  param: v.object({
    ican: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({
          type: 'integer',
          format: 'int64',
          description: 'The ican of the account to retrieve',
        }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The ican of the account to retrieve'),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number of records to return. Defaults to 10 - max is 200.'),
      ),
      dateRangeFrom: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('A millisecond epoch time specifying the date range start date.'),
      ),
      dateRangeTo: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('A millisecond epoch time specifying the date range end date.'),
      ),
      startAfter: v.pipe(
        v.string(),
        v.description(
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      links: v.array(
        v.partial(
          v.object({
            rel: v.pipe(
              v.string(),
              v.description(
                'The relationship of this link to the current object - self, next, prev page.',
              ),
              v.metadata({ examples: ['self'] }),
            ),
            href: v.pipe(
              v.string(),
              v.description('The URL of the linked page'),
              v.metadata({
                examples: [
                  'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                ],
              }),
            ),
          }),
        ),
      ),
      content: v.array(TransactionSchema),
    }),
  ),
})
