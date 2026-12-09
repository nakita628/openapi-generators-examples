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

export const CurrencySchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The three letter code for the currency.', examples: ['EUR'] }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The name of the currency', examples: ['Euro'] }),
    ),
  },
  { ref: 'Currency', description: 'The currency.' },
)

export type Currency = Static<typeof CurrencySchema>

export const AccountSchema = Type.Object(
  {
    ican: Type.Optional(
      Type.Integer({
        description: 'identifier for the fire.com account (assigned by fire.com)',
        examples: [42],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'the name the user gives to the account to help them identify it.',
        examples: ['Main Account'],
      }),
    ),
    colour: Type.Optional(
      Type.String({ description: 'Internal Use', examples: ['ORANGE'], deprecated: true }),
    ),
    currency: Type.Optional(CurrencySchema),
    balance: Type.Optional(
      Type.Integer({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        examples: [23950],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('LIVE'), Type.Literal('BREXIT_MIGRATED')], {
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      }),
    ),
    cbic: Type.Optional(
      Type.String({
        description: 'the BIC of the account (provided if currency is EUR).',
        examples: ['CPAYIE2D'],
      }),
    ),
    ciban: Type.Optional(
      Type.String({
        description: 'the IBAN of the account (provided if currency is EUR).',
        examples: ['IE54CPAY99119911111111'],
      }),
    ),
    cnsc: Type.Optional(
      Type.String({ description: 'the Sort Code of the account.', examples: ['232221'] }),
    ),
    ccan: Type.Optional(
      Type.String({ description: 'the Account Number of the account.', examples: ['11111111'] }),
    ),
    defaultAccount: Type.Optional(
      Type.Boolean({
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
        examples: [true],
      }),
    ),
    directDebitsAllowed: Type.Optional(
      Type.Boolean({
        description: 'Whether or not direct debits can be set up on this account.',
        examples: [false],
      }),
    ),
    fopOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
        examples: [false],
      }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const NewAccountSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'Name to give the new account',
        examples: ['Operating Account'],
      }),
    ),
    currency: Type.Optional(
      Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
        description: 'The currency of the new account',
      }),
    ),
    acceptFeesAndCharges: Type.Optional(
      Type.Boolean({ description: 'a field to indicate you accept the fee for a new account' }),
    ),
  },
  { ref: 'NewAccount' },
)

export type NewAccount = Static<typeof NewAccountSchema>

export const RelatedCardSchema = Type.Object(
  {
    cardId: Type.Optional(Type.Integer()),
    provider: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    maskedPan: Type.Optional(Type.String()),
    embossCardName: Type.Optional(Type.String()),
    embossBusinessName: Type.Optional(Type.String()),
    expiryDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'RelatedCard', description: 'Details of the card used (if applicable)' },
)

export type RelatedCard = Static<typeof RelatedCardSchema>

export const FxTradeSchema = Type.Object(
  {
    buyCurrency: Type.Optional(
      Type.String({ description: 'currency which is being bought', examples: ['GBP'] }),
    ),
    sellCurrency: Type.Optional(
      Type.String({ description: 'currency which is being sold', examples: ['EUR'] }),
    ),
    fixedSide: Type.Optional(
      Type.String({ description: 'type of trade - BUY or SELL', examples: ['SELL'] }),
    ),
    buyAmount: Type.Optional(
      Type.Integer({ description: 'amount of buyCurrency being bought', examples: [359] }),
    ),
    sellAmount: Type.Optional(
      Type.Integer({ description: 'amount of sellCurrency being sold', examples: [500] }),
    ),
    rate4d: Type.Optional(Type.Integer({ description: 'exchange rate', examples: [7180] })),
    provider: Type.Optional(
      Type.String({ description: 'The FX provider used to make the trade.', examples: ['TCC'] }),
    ),
  },
  { ref: 'FxTrade', description: 'Details of the FX trade (if applicable)' },
)

export type FxTrade = Static<typeof FxTradeSchema>

export const BatchItemDetailsSchema = Type.Object(
  {
    batchPublicUuid: Type.Optional(
      Type.String({
        description: 'The UUID for this batch.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    batchItemPublicUuid: Type.Optional(
      Type.String({
        description: 'The UUID for this item in the batch.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    batchName: Type.Optional(
      Type.String({
        description: 'The optional name given to the batch at creation time.',
        examples: ['Payroll 2022-11'],
      }),
    ),
    jobNumber: Type.Optional(
      Type.String({
        description: 'The optional job number given to the batch to link it to your own system.',
        examples: ['2018-01-PR'],
      }),
    ),
  },
  {
    ref: 'BatchItemDetails',
    description: 'Details of the batch run if this transaction was part of a batch.',
  },
)

export type BatchItemDetails = Static<typeof BatchItemDetailsSchema>

export const DirectDebitDetailsSchema = Type.Object(
  {
    directDebitUuid: Type.Optional(
      Type.String({
        description: 'The UUID for the direct debit payment',
        examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
      }),
    ),
    mandateUUid: Type.Optional(
      Type.String({
        description: 'The UUID for the mandate',
        examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
      }),
    ),
    originatorReference: Type.Optional(
      Type.String({
        description: 'Set by party who sets up the direct debit.',
        examples: ['VODA-123456'],
      }),
    ),
    originatorName: Type.Optional(
      Type.String({
        description: 'The creator of the party who sets up the direct debit.',
        examples: ['Vodafone PLC'],
      }),
    ),
    originatorAlias: Type.Optional(
      Type.String({
        description: 'The Alias of the party who sets up the direct debit.',
        examples: ['Three'],
      }),
    ),
    directDebitReference: Type.Optional(
      Type.String({ description: 'The direct debit reference.', examples: ['VODA-ABC453-1'] }),
    ),
    originatorLogoUrlSmall: Type.Optional(
      Type.String({
        description: 'URL pointing to a small version of the Originator Logo (if available)',
        examples: [
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        ],
      }),
    ),
    originatorLogoUrlLarge: Type.Optional(
      Type.String({
        description: 'URL pointing to a large version of the Originator Logo (if available)',
        examples: [
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        ],
      }),
    ),
    mandateReference: Type.Optional(
      Type.String({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] }),
    ),
    mandateUuid: Type.Optional(
      Type.String({
        description: 'The UUID for the mandate',
        examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
      }),
    ),
  },
  { ref: 'DirectDebitDetails', description: 'Details of the direct debit (if applicable)' },
)

export type DirectDebitDetails = Static<typeof DirectDebitDetailsSchema>

export const ProprietarySchemeDetailsSchema = Type.Array(
  Type.Object({
    type: Type.Optional(
      Type.String({
        description: 'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
        examples: ['SCT'],
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
        examples: ['remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079'],
      }),
    ),
  }),
  {
    ref: 'ProprietarySchemeDetails',
    description:
      'Extra details about the transaction based on the scheme used to make the payment.',
  },
)

export type ProprietarySchemeDetails = Static<typeof ProprietarySchemeDetailsSchema>

export const RelatedPartyFireAccountSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('FIRE_ACCOUNT')),
    account: Type.Optional(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            description: 'identifier for the fire.com account (assigned by fire.com)',
            examples: [42],
          }),
        ),
        alias: Type.Optional(
          Type.String({
            description: 'the name the user gives to the account to help them identify it.',
            examples: ['Main Account'],
          }),
        ),
        bic: Type.Optional(
          Type.String({
            description: 'the BIC of the account (provided if currency is EUR).',
            examples: ['CPAYIE2D'],
          }),
        ),
        iban: Type.Optional(
          Type.String({
            description: 'the IBAN of the account (provided if currency is EUR).',
            examples: ['IE54CPAY99119911111111'],
          }),
        ),
        nsc: Type.Optional(
          Type.String({ description: 'the Sort Code of the account.', examples: ['232221'] }),
        ),
        accountNumber: Type.Optional(
          Type.String({
            description: 'the Account Number of the account.',
            examples: ['11111111'],
          }),
        ),
      }),
    ),
  },
  { ref: 'RelatedPartyFireAccount' },
)

export type RelatedPartyFireAccount = Static<typeof RelatedPartyFireAccountSchema>

export const RelatedPartyExternalAccountSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('EXTERNAL_ACCOUNT')),
    account: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer()),
        alias: Type.Optional(
          Type.String({
            description: 'the name the user gives to the account to help them identify it.',
            examples: ['Main Account'],
          }),
        ),
        nsc: Type.Optional(
          Type.String({ description: 'the Sort Code of the account.', examples: ['232221'] }),
        ),
        accountNumber: Type.Optional(
          Type.String({
            description: 'the Account Number of the account.',
            examples: ['11111111'],
          }),
        ),
        bic: Type.Optional(
          Type.String({
            description: 'the BIC of the account (provided if currency is EUR).',
            examples: ['CPAYIE2D'],
          }),
        ),
        iban: Type.Optional(
          Type.String({
            description: 'the IBAN of the account (provided if currency is EUR).',
            examples: ['IE54CPAY99119911111111'],
          }),
        ),
      }),
    ),
  },
  { ref: 'RelatedPartyExternalAccount' },
)

export type RelatedPartyExternalAccount = Static<typeof RelatedPartyExternalAccountSchema>

export const RelatedPartyPayeeSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('WITHDRAWAL_ACCOUNT')),
    account: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer({ description: 'The ID of the payee.', examples: [123] })),
        alias: Type.Optional(
          Type.String({ description: 'The name of the payee.', examples: ['Smyth and Co.'] }),
        ),
        nsc: Type.Optional(
          Type.String({
            description: 'The sort code of the payee (for GBP payments)',
            examples: ['991199'],
          }),
        ),
        accountNumber: Type.Optional(
          Type.String({
            description: 'The account number of the payee (for GBP payments)',
            examples: ['00000000'],
          }),
        ),
        bic: Type.Optional(
          Type.String({
            description: 'The BIC of the payee (for EUR payments)',
            examples: ['CPAYIE2D'],
          }),
        ),
        iban: Type.Optional(
          Type.String({
            description: 'The IBAN of the payee (for EUR payments)',
            examples: ['IE76CPAY99119900000000'],
          }),
        ),
      }),
    ),
  },
  { ref: 'RelatedPartyPayee' },
)

export type RelatedPartyPayee = Static<typeof RelatedPartyPayeeSchema>

export const RelatedPartyCardPaymentSchema = Type.Object(
  {
    type: Type.Optional(Type.Union([Type.Literal('CARD_MERCHANT'), Type.Literal('CARD_ATM')])),
    cardMerchant: Type.Optional(
      Type.Object({
        acquirerIdDe32: Type.Optional(Type.String({ examples: [6011329] })),
        additionalAmtDe54: Type.Optional(Type.String()),
        authCodeDe38: Type.Optional(Type.String({ examples: ['177449'] })),
        billAmt: Type.Optional(Type.Integer({ examples: [-1000] })),
        billCcy: Type.Optional(Type.String({ examples: ['978'] })),
        expiryDate: Type.Optional(Type.String()),
        mccCode: Type.Optional(Type.String({ examples: ['5521'] })),
        merchIdDe42: Type.Optional(Type.String({ examples: [13152429] })),
        merchNameDe43: Type.Optional(Type.String({ examples: ['ABC Coffee Shop'] })),
        posDataDe61: Type.Optional(Type.String({ examples: [1000030037299999] })),
        posTermnlDe41: Type.Optional(Type.String({ examples: ['80266721'] })),
        posDataDe22: Type.Optional(Type.String({ examples: ['051'] })),
        procCode: Type.Optional(Type.String({ examples: ['000000'] })),
        respCodeDe39: Type.Optional(Type.String({ examples: ['00'] })),
        retRefNoDe37: Type.Optional(Type.String({ examples: [10900006720] })),
        statusCode: Type.Optional(Type.String({ examples: ['00'] })),
        token: Type.Optional(Type.String({ examples: ['976307363'] })),
        txnAmt4d: Type.Optional(Type.Integer({ examples: [1000] })),
        txnCcy: Type.Optional(Type.String({ examples: ['978'] })),
        txnCtry: Type.Optional(Type.String({ examples: ['IRL'] })),
        txnDesc: Type.Optional(Type.String({ examples: ['ABC Coffee Shop'] })),
        txnStatCode: Type.Optional(Type.String({ examples: ['A'] })),
        txnType: Type.Optional(Type.String({ examples: ['A'] })),
        additionalDataDe48: Type.Optional(Type.String({ examples: ['010X610500000'] })),
        authorisedByGps: Type.Optional(Type.String({ examples: ['N'] })),
        avsResult: Type.Optional(Type.String({ examples: ['N'] })),
        mtId: Type.Optional(Type.String({ examples: ['0100'] })),
        recordDataDe120: Type.Optional(Type.String()),
        additionalDataDe124: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'RelatedPartyCardPayment' },
)

export type RelatedPartyCardPayment = Static<typeof RelatedPartyCardPaymentSchema>

export const RelatedPartySchema = Type.Union(
  [
    RelatedPartyFireAccountSchema,
    RelatedPartyExternalAccountSchema,
    RelatedPartyPayeeSchema,
    RelatedPartyCardPaymentSchema,
  ],
  {
    ref: 'RelatedParty',
    description: 'Details of the related third party involved in the transaction.',
  },
)

export type RelatedParty = Static<typeof RelatedPartySchema>

export const TransactionSchema = Type.Object(
  {
    txnId: Type.Optional(
      Type.Integer({
        description:
          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
        examples: [30157],
      }),
    ),
    refId: Type.Optional(
      Type.Integer({ description: 'The id of the transaction.', examples: [26774] }),
    ),
    ican: Type.Optional(
      Type.Integer({
        description:
          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
        examples: [1951],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    amountBeforeCharges: Type.Optional(
      Type.Integer({
        description: 'Amount of the transaction before the fees and taxes were applied.',
        examples: [5000],
      }),
    ),
    feeAmount: Type.Optional(
      Type.Integer({ description: 'The amount of the fee, if any.', examples: [0] }),
    ),
    taxAmount: Type.Optional(
      Type.Integer({
        description: 'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
        examples: [0],
      }),
    ),
    amountAfterCharges: Type.Optional(
      Type.Integer({
        description:
          'Net amount lodged or taken from the account after fees and charges were applied.',
        examples: [5000],
      }),
    ),
    balance: Type.Optional(
      Type.Integer({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        examples: [8500],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'The comment/reference on the transaction',
        examples: ['Transfer to main account'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({
        description:
          'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
        examples: ['From John Smith'],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date of the transaction',
        examples: ['2021-04-13T11:06:32.437Z'],
      }),
    ),
    paymentRequestPublicCode: Type.Optional(
      Type.String({
        description: '(FOP payments only) The FOP Payment Code that was used to make this payment.',
        examples: ['1abcdefg'],
      }),
    ),
    card: Type.Optional(RelatedCardSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
        examples: ['WITHDRAWAL'],
      }),
    ),
    dateAcknowledged: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-04-13T11:06:32.437Z'] }),
    ),
    fxTradeDetails: Type.Optional(FxTradeSchema),
    batchItemDetails: Type.Optional(BatchItemDetailsSchema),
    directDebitDetails: Type.Optional(DirectDebitDetailsSchema),
    proprietarySchemeDetails: Type.Optional(ProprietarySchemeDetailsSchema),
    relatedParty: Type.Optional(RelatedPartySchema),
    eventUuid: Type.Optional(
      Type.String({
        description: 'An internal Fire reference for the transaction (UUID)',
        examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
      }),
    ),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const AccessTokenSchema = Type.Object(
  {
    businessId: Type.Optional(
      Type.Integer({ description: 'The business ID for the business.', examples: [248] }),
    ),
    apiApplicationId: Type.Optional(
      Type.Integer({ description: 'The ID of the application you are using.', examples: [433] }),
    ),
    expiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiry date and time for this token (ISO-8601).',
        examples: ['2020-10-22T07:48:56.460Z'],
      }),
    ),
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
        examples: [['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS']],
      }),
    ),
    accessToken: Type.Optional(
      Type.String({
        description: 'The App Bearer Access Token you can use in further API calls.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
  },
  { ref: 'AccessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const ApplicationSchema = Type.Object(
  {
    applicationId: Type.Optional(
      Type.Integer({
        description: 'This is the ID number of the API application',
        examples: [2404],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'This is the name given to the API application by the fire.com user',
        examples: ['Account Information Test'],
      }),
    ),
    clientId: Type.Optional(
      Type.String({
        description: 'This is the ID of client associated with the application',
        examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
      }),
    ),
    refreshToken: Type.Optional(
      Type.String({
        description: 'This is the refresh token associated with the application',
        examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'This is whether or not the application is enabled for usage' }),
    ),
    numberOfApprovalsRequired: Type.Optional(
      Type.Integer({
        description:
          'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
        examples: [1],
      }),
    ),
    numberOfPaymentApprovalsRequired: Type.Optional(
      Type.Integer({
        description:
          'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
        examples: [1],
      }),
    ),
    numberOfPayeeApprovalsRequired: Type.Optional(
      Type.Integer({
        description:
          'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
        examples: [1],
      }),
    ),
    isPayeeCheckEnabled: Type.Optional(
      Type.Boolean({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
    ),
  },
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const AspspSchema = Type.Object(
  {
    aspspUuid: Type.Optional(
      Type.String({
        description: 'The UUID associated with the ASPSP / bank.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'The name of the ASPSP / bank.', examples: ['Demo Bank'] }),
    ),
    logoUrl: Type.Optional(
      Type.String({
        description: "A link to the ASPSP / bank's logo in SVG format.",
        examples: ['https://assets.fire.com/pisp/demo.svg'],
      }),
    ),
    country: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.String({
            description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
            examples: ['GB'],
          }),
        ),
        description: Type.Optional(
          Type.String({ description: 'The name of the country', examples: ['United Kingdom'] }),
        ),
      }),
    ),
    currency: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description: 'The three letter code for the currency.',
              examples: ['EUR'],
            }),
          ),
          description: Type.Optional(
            Type.String({ description: 'The name of the currency', examples: ['Euro'] }),
          ),
        },
        { description: 'The currency.' },
      ),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the ASPSP / bank was created.',
        examples: ['2019-08-22T07:48:56.460Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the ASPSP / bank was last updated.',
        examples: ['2019-08-22T07:48:56.460Z'],
      }),
    ),
  },
  { ref: 'Aspsp' },
)

export type Aspsp = Static<typeof AspspSchema>

export const NewBatchItemResponseSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description:
          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
        examples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
      }),
    ),
  },
  { ref: 'NewBatchItemResponse' },
)

export type NewBatchItemResponse = Static<typeof NewBatchItemResponseSchema>

export const ApiErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error Code', examples: [50051] })),
    message: Type.Optional(
      Type.String({
        description: 'The error message',
        examples: ['Sorry, we are unable to proceed with your request.'],
      }),
    ),
  },
  { ref: 'ApiError' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const BatchApproverSchema = Type.Object(
  {
    approvals: Type.Optional(
      Type.Array(
        Type.Object({
          userId: Type.Optional(
            Type.Integer({ description: 'User id assigned by fire.com', examples: [3138] }),
          ),
          emailAddress: Type.Optional(
            Type.String({ description: 'User email address', examples: ['jane.doe@example.com'] }),
          ),
          firstName: Type.Optional(Type.String({ examples: ['Jane'] })),
          lastName: Type.Optional(Type.String({ examples: ['Doe'] })),
          mobileNumber: Type.Optional(Type.String({ examples: [353871234567] })),
          status: Type.Optional(Type.String({ examples: ['PENDING_APPROVAL'] })),
          lastUpdated: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
              examples: ['2021-04-04T10:48:53.540Z'],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'BatchApprover' },
)

export type BatchApprover = Static<typeof BatchApproverSchema>

export const AuthenticationDataSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description: 'The Client ID for this API Application',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    refreshToken: Type.Optional(
      Type.String({
        description: 'The Refresh Token for this API Application',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    nonce: Type.Optional(
      Type.Integer({
        description:
          'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
        examples: [728345638475],
      }),
    ),
    grantType: Type.Optional(
      Type.Literal('AccessToken', {
        description:
          'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
  },
  { ref: 'AuthenticationData' },
)

export type AuthenticationData = Static<typeof AuthenticationDataSchema>

export const BatchItemBankTransferSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('Submitted'),
        Type.Literal('Removed'),
        Type.Literal('Suceeded'),
        Type.Literal('Failed'),
      ]),
    ),
    result: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.Integer({ examples: [500001] })),
          message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    icanFrom: Type.Optional(
      Type.Integer({ description: 'The Fire account ID of the source account.', examples: [2150] }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description: 'The amount of funds to send. In cent or pence',
        examples: [10000],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      }),
    ),
    refId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        examples: [123782],
      }),
    ),
    payeeType: Type.Optional(
      Type.Union([Type.Literal('ACCOUNT_DETAILS'), Type.Literal('PAYEE_ID')], {
        description: 'The type of payee information',
      }),
    ),
    payeeId: Type.Optional(
      Type.Integer({ description: 'The ID for the named payee', examples: [1234567] }),
    ),
    destIban: Type.Optional(
      Type.String({
        description: "The IBAN for the payee's account",
        examples: ['IE63CPAYXXXXXXX792562'],
      }),
    ),
    destAccountHolderName: Type.Optional(
      Type.String({ description: "The payee's name", examples: ['John Doe'] }),
    ),
    payeeCheckStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('FULL_MATCH'),
          Type.Literal('PARTIAL_MATCH'),
          Type.Literal('NO_MATCH'),
          Type.Literal('UNABLE_TO_MATCH'),
        ],
        { description: 'The status of the VoP check for this payee' },
      ),
    ),
    payeeCheckPartialMatchName: Type.Optional(
      Type.String({
        description:
          'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
        examples: ['John do'],
      }),
    ),
  },
  { ref: 'BatchItemBankTransfer' },
)

export type BatchItemBankTransfer = Static<typeof BatchItemBankTransferSchema>

export const PayeeCheckSchema = Type.Object(
  {
    countFullMatch: Type.Optional(Type.Integer({ examples: [1] })),
    countPartialMatch: Type.Optional(Type.Integer({ examples: [1] })),
    countNoMatch: Type.Optional(Type.Integer({ examples: [1] })),
    countUnableToMatch: Type.Optional(
      Type.Integer({
        description: 'The number of payees on which a VoP check was not completed',
        examples: [1],
      }),
    ),
    countPending: Type.Optional(
      Type.Integer({
        description: 'The number of payees awaiting a VoP check result',
        examples: [1],
      }),
    ),
  },
  { ref: 'PayeeCheck' },
)

export type PayeeCheck = Static<typeof PayeeCheckSchema>

export const BatchSchema = Type.Object(
  {
    batchUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERNAL_TRANSFER'),
          Type.Literal('BANK_TRANSFER'),
          Type.Literal('INTERNATIONAL_TRANSFER'),
          Type.Literal('NEW_PAYEE'),
        ],
        { description: 'The type of the batch - can be one of the listed enums' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING_APPROVAL'),
          Type.Literal('REJECTED'),
          Type.Literal('COMPLETE'),
          Type.Literal('OPEN'),
          Type.Literal('CANCELLED'),
          Type.Literal('PENDING_PARENT_BATCH_APPROVAL'),
          Type.Literal('READY_FOR_PROCESSING'),
          Type.Literal('PROCESSING'),
        ],
        { description: 'status of the batch object', examples: ['COMPLETE'] },
      ),
    ),
    sourceName: Type.Optional(
      Type.String({
        description:
          'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
        examples: ['Payment API'],
      }),
    ),
    batchName: Type.Optional(
      Type.String({
        description: 'An optional name you give to the batch at creation time',
        examples: ['January 2018 Payroll'],
      }),
    ),
    jobNumber: Type.Optional(
      Type.String({
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
        examples: ['2018-01-PR'],
      }),
    ),
    callbackUrl: Type.Optional(
      Type.String({
        description: 'An optional POST URL that all events for this batch will be sent to.',
        examples: ['https://my.webserver.com/cb/payroll'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'All payments in the batch must be the same currency.',
        examples: ['EUR, GBP, USD'],
      }),
    ),
    numberOfItemsSubmitted: Type.Optional(
      Type.Integer({ description: 'A count of the number of items in the batch', examples: [1] }),
    ),
    valueOfItemsSubmitted: Type.Optional(
      Type.Integer({
        description: 'A sum of the value of items in the batch. Specified in pence or cent.',
        examples: [10000],
      }),
    ),
    numberOfItemsFailed: Type.Optional(
      Type.Integer({
        description:
          'Once processed, a count of the number of items that didn’t process successfully.',
        examples: [0],
      }),
    ),
    valueOfItemsFailed: Type.Optional(
      Type.Integer({
        description:
          'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
        examples: [0],
      }),
    ),
    numberOfItemsSucceeded: Type.Optional(
      Type.Integer({
        description: 'Once processed, a count of the number of items that processed successfully.',
        examples: [1],
      }),
    ),
    valueOfItemsSucceeded: Type.Optional(
      Type.Integer({
        description:
          'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
        examples: [10000],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    payeeChecks: Type.Optional(PayeeCheckSchema),
  },
  { ref: 'Batch' },
)

export type Batch = Static<typeof BatchSchema>

export const NewCardResponseSchema = Type.Object(
  {
    cardId: Type.Optional(Type.Integer({ examples: [51] })),
    maskedPan: Type.Optional(Type.String({ examples: ['537455******1111'] })),
    expiryDate: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-31T00:00:00.000Z'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('CREATED_ACTIVE'), Type.Literal('CREATED_INACTIVE')], {
        examples: ['CREATED_ACTIVE'],
      }),
    ),
  },
  { ref: 'NewCardResponse' },
)

export type NewCardResponse = Static<typeof NewCardResponseSchema>

export const NewCardSchema = Type.Object(
  {
    userId: Type.Optional(Type.Integer({ examples: [3245] })),
    cardPin: Type.Optional(Type.String({ examples: [5345] })),
    eurIcan: Type.Optional(Type.Integer({ examples: [2150] })),
    gbpIcan: Type.Optional(Type.Integer({ examples: [2152] })),
    addressType: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('BUSINESS')], { examples: ['BUSINESS'] }),
    ),
    acceptFeesAndCharges: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'NewCard' },
)

export type NewCard = Static<typeof NewCardSchema>

export const CardSchema = Type.Object(
  {
    blocked: Type.Optional(
      Type.Boolean({ description: 'Whether the card is blocked or not', examples: [false] }),
    ),
    cardId: Type.Optional(
      Type.Integer({ description: 'card id assigned by fire.com', examples: [51] }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date-time the card was created',
        examples: ['2017-01-19T16:38:15.803Z'],
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({ description: 'card user email address', examples: ['user@example.com'] }),
    ),
    expiryDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'card expiry date',
        examples: ['2019-01-31T00:00:00.000Z'],
      }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'card user first name', examples: ['John'] }),
    ),
    lastName: Type.Optional(Type.String({ description: 'card user last name', examples: ['Doe'] })),
    eurIcan: Type.Optional(
      Type.Integer({
        description: 'identifier for the eur fire.com account (assigned by fire.com)',
        examples: [2150],
      }),
    ),
    gbpIcan: Type.Optional(
      Type.Integer({
        description: 'identifier for the gbp fire.com account (assigned by fire.com)',
        examples: [2152],
      }),
    ),
    maskedPan: Type.Optional(
      Type.String({ description: 'card number (masked)', examples: ['537455******1111'] }),
    ),
    provider: Type.Optional(
      Type.Literal('MASTERCARD', { description: 'card provider', examples: ['MASTERCARD'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIVE'),
          Type.Literal('CREATED_ACTIVE'),
          Type.Literal('CREATED_INACTIVE'),
          Type.Literal('DEACTIVATED'),
        ],
        { description: 'card status', examples: ['LIVE'] },
      ),
    ),
    statusReason: Type.Optional(
      Type.Union(
        [Type.Literal('LOST_CARD'), Type.Literal('STOLEN_CARD'), Type.Literal('CARD_DESTROYED')],
        { description: 'reason for card status', examples: ['LOST_CARD'] },
      ),
    ),
    userId: Type.Optional(
      Type.Integer({ description: 'card user id assigned by fire.com', examples: [3138] }),
    ),
  },
  { ref: 'Card' },
)

export type Card = Static<typeof CardSchema>

export const CountrySchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
        examples: ['GB'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The name of the country', examples: ['United Kingdom'] }),
    ),
  },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const DirectDebitSchema = Type.Object(
  {
    directDebitUuid: Type.Optional(
      Type.String({
        description: 'The UUID for the direct debit payment',
        examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECEIVED'),
          Type.Literal('REJECT_REQUESTED'),
          Type.Literal('REJECT_READY_FOR_PROCESSING'),
          Type.Literal('REJECT_RECORD_IN_PROGRESS'),
          Type.Literal('REJECT_RECORDED'),
          Type.Literal('REJECT_FILE_CREATED'),
          Type.Literal('REJECT_FILE_SENT'),
          Type.Literal('COLLECTED'),
          Type.Literal('REFUND_REQUESTED'),
          Type.Literal('REFUND_RECORD_IN_PROGRESS'),
          Type.Literal('REFUND_RECORDED'),
          Type.Literal('REFUND_FILE_CREATED'),
          Type.Literal('REFUND_FILE_SENT'),
        ],
        {
          description:
            "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
          examples: ['RECEIVED'],
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIRST_COLLECTION'),
          Type.Literal('ONGOING_COLLECTION'),
          Type.Literal('REPRESENTED_COLLECTION'),
          Type.Literal('FINAL_COLLECTION'),
        ],
        { description: 'The type of the direct debit.', examples: ['FIRST_COLLECTION'] },
      ),
    ),
    mandateUUid: Type.Optional(
      Type.String({
        description: 'The UUID for the mandate',
        examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
      }),
    ),
    originatorReference: Type.Optional(
      Type.String({
        description: 'Set by party who sets up the direct debit.',
        examples: ['VODA-123456'],
      }),
    ),
    originatorName: Type.Optional(
      Type.String({
        description: 'The creator of the party who sets up the direct debit.',
        examples: ['Vodafone PLC'],
      }),
    ),
    originatorAlias: Type.Optional(
      Type.String({
        description: 'The Alias of the party who sets up the direct debit.',
        examples: ['Three'],
      }),
    ),
    directDebitReference: Type.Optional(
      Type.String({ description: 'The direct debit reference.', examples: ['VODA-ABC453-1'] }),
    ),
    targetIcan: Type.Optional(
      Type.Integer({
        description: 'The ican of your fire account that the money was taken from',
        examples: [42],
      }),
    ),
    targetPayeeId: Type.Optional(
      Type.Integer({
        description: 'The payee that was created when the DD was processed',
        examples: [12],
      }),
    ),
    isDDIC: Type.Optional(
      Type.Boolean({
        description:
          'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
        examples: [false],
      }),
    ),
    amount: Type.Optional(Type.Integer({ description: 'Value of the payment', examples: [100] })),
    schemeRejectReason: Type.Optional(
      Type.String({
        description: 'Reason why rejected',
        examples: ['eg. Instruction cancelled by payer'],
      }),
    ),
    schemeRejectReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('A'),
          Type.Literal('B'),
        ],
        {
          description:
            'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
          examples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
        },
      ),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
  },
  { ref: 'DirectDebit' },
)

export type DirectDebit = Static<typeof DirectDebitSchema>

export const DirectDebitByMandateUUIDSchema = Type.Object(
  {
    mandateUuid: Type.Optional(
      Type.String({
        description: 'The UUID for the mandate',
        examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECEIVED'),
          Type.Literal('REJECT_REQUESTED'),
          Type.Literal('REJECT_READY_FOR_PROCESSING'),
          Type.Literal('REJECT_RECORD_IN_PROGRESS'),
          Type.Literal('REJECT_RECORDED'),
          Type.Literal('REJECT_FILE_CREATED'),
          Type.Literal('REJECT_FILE_SENT'),
          Type.Literal('COLLECTED'),
          Type.Literal('REFUND_REQUESTED'),
          Type.Literal('REFUND_RECORD_IN_PROGRESS'),
          Type.Literal('REFUND_RECORDED'),
          Type.Literal('REFUND_FILE_CREATED'),
          Type.Literal('REFUND_FILE_SENT'),
        ],
        {
          description:
            "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
          examples: ['RECEIVED'],
        },
      ),
    ),
    originatorReference: Type.Optional(
      Type.String({
        description: 'Set by party who sets up the direct debit.',
        examples: ['VODA-123456'],
      }),
    ),
    originatorName: Type.Optional(
      Type.String({
        description: 'The creator of the party who sets up the direct debit.',
        examples: ['Vodafone PLC'],
      }),
    ),
    originatorAlias: Type.Optional(
      Type.String({
        description: 'The alias of the party who sets up the direct debit.',
        examples: ['Vodafone PLC Alias'],
      }),
    ),
    originatorLogoUrlSmall: Type.Optional(
      Type.String({
        description: 'Logo url from party who sets up the direct debit.',
        examples: ['originatorLogoSmall'],
      }),
    ),
    originatorLogoUrlLarge: Type.Optional(
      Type.String({
        description: 'Logo url from party who sets up the direct debit.',
        examples: ['originatorLogoLarge'],
      }),
    ),
    mandateReference: Type.Optional(
      Type.String({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'The name of the alias', examples: ['Vodaphone'] }),
    ),
    targetIcan: Type.Optional(
      Type.Integer({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        examples: [1],
      }),
    ),
    numberOfDirectDebitCollected: Type.Optional(
      Type.Integer({ description: 'The number of direct debits collected', examples: [2] }),
    ),
    valueOfDirectDebitCollected: Type.Optional(
      Type.Integer({ description: 'The value of direct debits collected', examples: [2] }),
    ),
    latestDirectDebitAmount: Type.Optional(
      Type.Integer({ description: 'The value of largest direct debit collected', examples: [2] }),
    ),
    latestDirectDebitDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of latest direct debit collected',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    fireRejectionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'),
          Type.Literal('DDIC'),
          Type.Literal('ACCOUNT_NOT_FOUND'),
          Type.Literal('ACCOUNT_NOT_LIVE'),
          Type.Literal('CUSTOMER_NOT_FOUND'),
          Type.Literal('BUSINESS_NOT_LIVE'),
          Type.Literal('BUSINESS_NOT_FULL'),
          Type.Literal('PERSONAL_USER_NOT_LIVE'),
          Type.Literal('PERSONAL_USER_NOT_FULL'),
          Type.Literal('MANDATE_ALREADY_EXISTS'),
          Type.Literal('MANDATE_WITH_DIFERENT_ACCOUNT'),
          Type.Literal('NULL_MANDATE_REFERENCE'),
          Type.Literal('INVALID_ACCOUNT_CURRENCY'),
          Type.Literal('INVALID_MANDATE_REFERENCE'),
          Type.Literal('REQUESTED_BY_CUSTOMER_VIA_SUPPORT'),
          Type.Literal('CUSTOMER_ACCOUNT_CLOSED'),
          Type.Literal('CUSTOMER_DECEASED'),
          Type.Literal('ACCOUNT_TRANSFERRED'),
          Type.Literal('MANDATE_NOT_FOUND'),
          Type.Literal('ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'),
          Type.Literal('INVALID_ACCOUNT_TYPE'),
          Type.Literal('MANDATE_EXPIRED'),
          Type.Literal('MANDATE_CANCELLED'),
          Type.Literal('REQUESTED_BY_CUSTOMER'),
        ],
        {
          description: 'Rejection reason if transaction is rejected',
          examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
        },
      ),
    ),
    schemeRejectReason: Type.Optional(
      Type.String({
        description: 'Reason why rejected',
        examples: ['eg. Instruction cancelled by payer'],
      }),
    ),
    schemeRejectReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal('B'),
          Type.Literal('C'),
          Type.Literal('F'),
          Type.Literal('G'),
          Type.Literal('H'),
          Type.Literal('O'),
          Type.Literal('K'),
        ],
        {
          description:
            'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
          examples: ['for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K'],
        },
      ),
    ),
    fireCancelReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REFRER_TO_CUSTOMER'),
          Type.Literal('REQUESTED_BY_CUSTOMER_VIA_SUPPORT'),
          Type.Literal('CUSTOMER_DECEASED'),
          Type.Literal('CUSTOMER_ACCOUNT_CLOSED'),
          Type.Literal('ADVANCE_NOTICE_DISPUTED_VIA_SUPPORT'),
          Type.Literal('ACCOUNT_TRANSFERRED'),
          Type.Literal('ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'),
          Type.Literal('MANDATE_AMENDED'),
          Type.Literal('MANDATE_REINSTATED'),
          Type.Literal('REQUESTED_BY_CUSTOMER'),
        ],
        { description: 'Reason why canceled', examples: ['REFRER_TO_CUSTOMER'] },
      ),
    ),
    schemeCancelReason: Type.Optional(
      Type.String({
        description: 'Reason for cancelation',
        examples: ['e.g. Instruction cancelled by payer'],
      }),
    ),
    schemeCancelReasonCode: Type.Optional(
      Type.String({
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
        examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateRejected: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was rejected. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCancelled: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
  },
  { ref: 'DirectDebitByMandateUUID' },
)

export type DirectDebitByMandateUUID = Static<typeof DirectDebitByMandateUUIDSchema>

export const InternalTransferBatchItemSchema = Type.Object(
  {
    icanFrom: Type.Optional(
      Type.Integer({
        description: 'The account ID for the fire.com account the funds are taken from',
        examples: [2001],
      }),
    ),
    icanTo: Type.Optional(
      Type.Integer({
        description: 'The account ID for the fire.com account the funds are directed to',
        examples: [3221],
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [10000],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'The reference on the transaction',
        examples: ['Moving funds to Operating Account'],
      }),
    ),
  },
  { ref: 'InternalTransferBatchItem' },
)

export type InternalTransferBatchItem = Static<typeof InternalTransferBatchItemSchema>

export const InternationalTransferBatchItemSchema = Type.Object(
  {
    icanFrom: Type.Optional(
      Type.Integer({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        examples: [2001],
      }),
    ),
    payeeId: Type.Optional(
      Type.Integer({ description: 'The ID of the existing payee', examples: [15002] }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [500],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
        examples: ['Payment to John Smith for Consultancy in device.'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        examples: ['ACME LTD - INV 23434'],
      }),
    ),
    paymentReason: Type.Optional(
      Type.String({
        description:
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
        examples: ['Invoice Payment, Salary/Dividend Payment'],
      }),
    ),
  },
  { ref: 'InternationalTransferBatchItem' },
)

export type InternationalTransferBatchItem = Static<typeof InternationalTransferBatchItemSchema>

export const MandateSchema = Type.Object(
  {
    mandateUuid: Type.Optional(
      Type.String({
        description: 'The UUID for the mandate',
        examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATED'),
          Type.Literal('LIVE'),
          Type.Literal('REJECT_REQUESTED'),
          Type.Literal('REJECT_RECORD_IN_PROGRESS'),
          Type.Literal('REJECT_RECORDED'),
          Type.Literal('REJECT_FILE_CREATED'),
          Type.Literal('REJECT_FILE_SENT'),
          Type.Literal('CANCEL_REQUESTED'),
          Type.Literal('CANCEL_RECORD_IN_PROGRESS'),
          Type.Literal('CANCEL_RECORDED'),
          Type.Literal('CANCEL_FILE_CREATED'),
          Type.Literal('CANCEL_FILE_SENT'),
          Type.Literal('COMPLETE'),
          Type.Literal('DORMANT'),
        ],
        {
          description:
            "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
          examples: ['RECIEVED'],
        },
      ),
    ),
    originatorReference: Type.Optional(
      Type.String({
        description: 'Set by party who sets up the direct debit.',
        examples: ['VODA-123456'],
      }),
    ),
    originatorName: Type.Optional(
      Type.String({
        description: 'The creator of the party who sets up the direct debit.',
        examples: ['Vodafone PLC'],
      }),
    ),
    originatorAlias: Type.Optional(
      Type.String({ description: 'The name of the alias', examples: ['Vodaphone PLC'] }),
    ),
    originatorLogoUrlSmall: Type.Optional(
      Type.String({
        description: 'Logo url from party who sets up the direct debit.',
        examples: ['originatorLogoSmall'],
      }),
    ),
    originatorLogoUrlLarge: Type.Optional(
      Type.String({
        description: 'Logo url from party who sets up the direct debit.',
        examples: ['originatorLogoLarge'],
      }),
    ),
    mandateReference: Type.Optional(
      Type.String({ description: 'the reference of the mandate', examples: ['CRZ-102190123'] }),
    ),
    alias: Type.Optional(
      Type.String({ description: 'The name of the alias', examples: ['Vodaphone'] }),
    ),
    targetIcan: Type.Optional(
      Type.Integer({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        examples: [1],
      }),
    ),
    numberOfDirectDebitCollected: Type.Optional(
      Type.Integer({ description: 'The number of direct debits collected', examples: [2] }),
    ),
    valueOfDirectDebitCollected: Type.Optional(
      Type.Integer({ description: 'The value of direct debits collected', examples: [2] }),
    ),
    latestDirectDebitAmount: Type.Optional(
      Type.Integer({ description: 'The value of largest direct debit collected', examples: [2] }),
    ),
    latestDirectDebitDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of latest direct debit collected',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    fireRejectionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'),
          Type.Literal('DDIC'),
          Type.Literal('ACCOUNT_NOT_FOUND'),
          Type.Literal('ACCOUNT_NOT_LIVE'),
          Type.Literal('CUSTOMER_NOT_FOUND'),
          Type.Literal('BUSINESS_NOT_LIVE'),
          Type.Literal('BUSINESS_NOT_FULL'),
          Type.Literal('PERSONAL_USER_NOT_LIVE'),
          Type.Literal('PERSONAL_USER_NOT_FULL'),
          Type.Literal('MANDATE_ALREADY_EXISTS'),
          Type.Literal('MANDATE_WITH_DIFERENT_ACCOUNT'),
          Type.Literal('NULL_MANDATE_REFERENCE'),
          Type.Literal('INVALID_ACCOUNT_CURRENCY'),
          Type.Literal('INVALID_MANDATE_REFERENCE'),
          Type.Literal('REQUESTED_BY_CUSTOMER_VIA_SUPPORT'),
          Type.Literal('CUSTOMER_ACCOUNT_CLOSED'),
          Type.Literal('CUSTOMER_DECEASED'),
          Type.Literal('ACCOUNT_TRANSFERRED'),
          Type.Literal('MANDATE_NOT_FOUND'),
          Type.Literal('ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'),
          Type.Literal('INVALID_ACCOUNT_TYPE'),
          Type.Literal('MANDATE_EXPIRED'),
          Type.Literal('MANDATE_CANCELLED'),
          Type.Literal('REQUESTED_BY_CUSTOMER'),
        ],
        {
          description: 'Rejection reason if transaction is rejected',
          examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
        },
      ),
    ),
    schemeCancelReason: Type.Optional(
      Type.String({
        description: 'Reason for cancelation',
        examples: ['e.g. Instruction cancelled by payer'],
      }),
    ),
    schemeCancelReasonCode: Type.Optional(
      Type.String({
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
        examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCompleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
    dateCancelled: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
        examples: ['2016-12-15T22:56:05.937Z'],
      }),
    ),
  },
  { ref: 'Mandate' },
)

export type Mandate = Static<typeof MandateSchema>

export const MobileApplicationSchema = Type.Object(
  {
    businessUserId: Type.Optional(
      Type.Integer({ description: 'Business user ID', examples: ['14059'] }),
    ),
    mobileApplicationId: Type.Optional(
      Type.Integer({ description: 'Mobile application id for user.', examples: ['18967'] }),
    ),
    clientID: Type.Optional(
      Type.String({
        description: 'Client ID of user.',
        examples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIVE'),
          Type.Literal('CLOSED'),
          Type.Literal('LOCKED'),
          Type.Literal('SMS_SENT'),
        ],
        { description: 'Status of user' },
      ),
    ),
    deviceName: Type.Optional(
      Type.Union([Type.Literal('iPhone'), Type.Literal('Android'), Type.Literal('Other')], {
        description: 'type of device.',
      }),
    ),
    OS: Type.Optional(
      Type.Union([Type.Literal('Android'), Type.Literal('IOS'), Type.Literal('OTHER')], {
        description: 'Operating system of device.',
      }),
    ),
    deviceOSVersion: Type.Optional(
      Type.String({ description: 'OS version for device.', examples: ['14.4'] }),
    ),
  },
  { ref: 'MobileApplication' },
)

export type MobileApplication = Static<typeof MobileApplicationSchema>

export const NewApiApplicationSchema = Type.Object(
  {
    applicationName: Type.Optional(
      Type.String({
        description: 'A name for the API Application to help you identify it',
        examples: ['Batch Processing API'],
      }),
    ),
    numberOfPaymentApprovalsRequired: Type.Optional(
      Type.Integer({
        description: 'Number of approvals required to process a payment in a batch',
        examples: [1],
      }),
    ),
    numberOfPayeeApprovalsRequired: Type.Optional(
      Type.Integer({
        description: 'Number of approvals required to create a payee in a batch',
        examples: [1],
      }),
    ),
    isPayeeCheckEnabled: Type.Optional(
      Type.Boolean({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of permissions required',
        examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
      }),
    ),
  },
  { ref: 'NewApiApplication' },
)

export type NewApiApplication = Static<typeof NewApiApplicationSchema>

export const NewBatchResponseSchema = Type.Object(
  {
    batchUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
  },
  { ref: 'NewBatchResponse' },
)

export type NewBatchResponse = Static<typeof NewBatchResponseSchema>

export const NewBatchSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANK_TRANSFER'),
          Type.Literal('INTERNAL_TRANSFER'),
          Type.Literal('INTERNATIONAL_TRANSFER'),
        ],
        { description: 'The type of the batch - can be one of the listed 3' },
      ),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
        examples: ['EUR'],
      }),
    ),
    batchName: Type.Optional(
      Type.String({
        description: 'An optional name you give to the batch at creation time.',
        examples: ['January 2018 Payroll'],
      }),
    ),
    jobNumber: Type.Optional(
      Type.String({
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
        examples: ['2022-01-PR'],
      }),
    ),
    callbackUrl: Type.Optional(
      Type.String({
        description: 'An optional POST URL that all events for this batch will be sent to.',
        examples: ['https://my.webserver.com/cb/payroll'],
      }),
    ),
    isInstant: Type.Optional(
      Type.Boolean({
        description:
          'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
        examples: [true],
      }),
    ),
  },
  { ref: 'NewBatch' },
)

export type NewBatch = Static<typeof NewBatchSchema>

export const OrderDetailsSchema = Type.Object(
  {
    merchantNumber: Type.Optional(
      Type.String({ description: 'Your Merchant Number (if applicable).', examples: ['1234567'] }),
    ),
    orderId: Type.Optional(
      Type.String({
        description:
          'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
        examples: ['6c28a47d-4502-4111'],
      }),
    ),
    productId: Type.Optional(
      Type.String({
        description: 'Use this field to store a product id for the transaction (for example).',
        examples: ['ZFDAA-1221'],
      }),
    ),
    customerNumber: Type.Optional(
      Type.String({
        description: 'Use this field to store a customer number for the transaction (for example).',
        examples: ['123645'],
      }),
    ),
    variableReference: Type.Optional(
      Type.String({
        description:
          'Use this field to store any other reference for the transaction (for example, a phone number).',
        examples: ['John Doe'],
      }),
    ),
    comment1: Type.Optional(
      Type.String({
        description: 'This is your own comment for the transaction.',
        examples: ['Additional comments about the transaction'],
      }),
    ),
    comment2: Type.Optional(
      Type.String({
        description: 'This is your own comment for the transaction.',
        examples: ['Additional comments about the transaction'],
      }),
    ),
    merchantCustomerIdentification: Type.Optional(
      Type.String({
        description: 'This is a reference you use to uniquely identify each of your customers.',
        examples: ['CustNum-303863544'],
      }),
    ),
    deliveryAddressLine1: Type.Optional(
      Type.String({
        description: 'The first line of the delivery address.',
        examples: ['12 The Street'],
      }),
    ),
    deliveryAddressLine2: Type.Optional(
      Type.String({
        description: 'The second line of the delivery address.',
        examples: ['The Way'],
      }),
    ),
    deliveryCity: Type.Optional(
      Type.String({ description: 'Delivery address city', examples: ['London'] }),
    ),
    deliveryPostCode: Type.Optional(
      Type.String({ description: 'Delivery address post code', examples: ['EC15155'] }),
    ),
    deliveryCountry: Type.Optional(
      Type.String({ description: '2-digit code for the country', examples: ['GB'] }),
    ),
  },
  { ref: 'OrderDetails' },
)

export type OrderDetails = Static<typeof OrderDetailsSchema>

export const NewPaymentRequestSchema = Type.Object(
  {
    currency: Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
      description:
        'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
    }),
    type: Type.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
    icanTo: Type.Integer({
      description:
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      examples: [42],
    }),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [1000],
      }),
    ),
    myRef: Type.String({
      description: 'An internal description of the request.',
      examples: ['Fees'],
    }),
    description: Type.String({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      examples: ['Gym Fees Oct 2020'],
    }),
    maxNumberPayments: Type.Optional(
      Type.Integer({
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        examples: [1],
      }),
    ),
    expiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
        examples: ['2020-10-22T07:48:56.460Z'],
      }),
    ),
    returnUrl: Type.Optional(
      Type.String({
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
        examples: ['https://example.com/callback'],
      }),
    ),
    orderDetails: Type.Optional(OrderDetailsSchema),
    collectFields: Type.Optional(
      Type.String({
        description:
          "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        examples: ['ADDRESS|REFERENCE|COMMENT1'],
      }),
    ),
    mandatoryFields: Type.Optional(
      Type.String({
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        examples: ['ADDRESS|REFERENCE|COMMENT1'],
      }),
    ),
    additionalFields: Type.Optional(
      Type.String({
        description:
          'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
        examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
      }),
    ),
  },
  { ref: 'NewPaymentRequest' },
)

export type NewPaymentRequest = Static<typeof NewPaymentRequestSchema>

export const PayeeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Identifier for the fire.com payee bank account (assigned by fire.com).',
        examples: [742],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATED'),
          Type.Literal('LIVE'),
          Type.Literal('CLOSED'),
          Type.Literal('ARCHIVED'),
        ],
        {
          description:
            "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
          examples: ['LIVE'],
        },
      ),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'The alias attributed to the payee, usually set by the user when creating the payee.',
        examples: ['Joe'],
      }),
    ),
    accountHolderName: Type.Optional(
      Type.String({ description: 'The name on the payee bank account.', examples: ['Joe Bloggs'] }),
    ),
    bic: Type.Optional(
      Type.String({
        description: 'The BIC of the account if currency is EUR.',
        examples: ['BOFIIE2DXXX'],
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description: 'The IBAN of the account if currency is EUR.',
        examples: ['IE86BOFI90535211111111'],
      }),
    ),
    nsc: Type.Optional(
      Type.String({
        description: 'The Sort Code of the account if currency is GBP.',
        examples: ['998822'],
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        description: 'The Account Number of the account if currency is GBP.',
        examples: ['12345678'],
      }),
    ),
    combinedAccountNumbers: Type.Optional(
      Type.String({
        description: 'BIC and IBAN for domestic payees. Account numbers for international payees',
      }),
    ),
    createdBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CUSTOMER'),
          Type.Literal('LODGEMENT'),
          Type.Literal('DIRECT_DEBIT'),
          Type.Literal('OPEN_BANKING'),
          Type.Literal('FIRE_OPEN_PAYMENT'),
          Type.Literal('FIRE_DIRECT'),
          Type.Literal('PAYMENT_ORIGINATING_OVERSEAS'),
        ],
        { description: 'The creation source of the payee.', examples: ['CUSTOMER'] },
      ),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the payee was created. ISO Date Time.',
        examples: ['2019-08-22T07:48:56.460Z'],
      }),
    ),
    sepaInstReachable: Type.Optional(
      Type.Boolean({
        description:
          "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
      }),
    ),
  },
  { ref: 'Payee' },
)

export type Payee = Static<typeof PayeeSchema>

export const ToSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('FIRE_ACCOUNT'), Type.Literal('WITHDRAWAL_ACCOUNT')], {
        description: 'the type of destination account.',
        examples: ['FIRE_ACCOUNT'],
      }),
    ),
    account: Type.Optional(RelatedPartyFireAccountSchema),
  },
  { ref: 'To' },
)

export type To = Static<typeof ToSchema>

export const PaymentRequestPaymentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
    ),
    paymentRequestCode: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 8,
        description: 'The code that was returned when you created the payment request.',
        examples: ['1234abcd'],
      }),
    ),
    transactionType: Type.Optional(
      Type.Union([Type.Literal('REFUND_REQUEST'), Type.Literal('PAYMENT')], {
        description: 'The type of payment request payment',
      }),
    ),
    endToEndId: Type.Optional(
      Type.String({
        description: 'The unique Open Banking payment ID assigned to this payment.',
        examples: ['FIRE1234567890'],
      }),
    ),
    paymentUuid: Type.Optional(
      Type.String({
        description: 'A unique id for the transaction.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    relatedPaymentUuid: Type.Optional(
      Type.String({
        description: 'The original payment that this payment is linked to',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('AWAITING_AUTHORISATION'),
          Type.Literal('AUTHORISED'),
          Type.Literal('AWAITING_MULTI_AUTHORISATION'),
          Type.Literal('NOT_AUTHORISED'),
          Type.Literal('SETTLED'),
          Type.Literal('REJECTED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('RECEIVED'),
          Type.Literal('FUNDS_CONFIRMED'),
        ],
        { description: 'The status of the transaction' },
      ),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason for the refund.',
        examples: ['Gym Closed for repairs.'],
      }),
    ),
    amountBeforeCharges: Type.Optional(
      Type.Integer({
        description:
          'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [1000],
      }),
    ),
    feeAmount: Type.Optional(
      Type.Integer({ description: 'The fee for the payment', examples: [1000] }),
    ),
    amountAfterCharges: Type.Optional(
      Type.Integer({
        description:
          'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [1000],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    myRef: Type.Optional(
      Type.String({ description: 'An internal description of the request.', examples: ['Fees'] }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
        examples: ['Gym Fees Oct 2020'],
      }),
    ),
    returnUrl: Type.Optional(
      Type.String({
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
        examples: ['https://example.com/callback'],
      }),
    ),
    webhookUrl: Type.Optional(
      Type.String({
        description:
          'A URL to be called in the background with the details of the payment after the payment is complete',
        examples: ['https://example.com/webhook'],
      }),
    ),
    relatedAccountTxnId: Type.Optional(
      Type.Integer({
        description: 'The ID of the related transaction in your fire account.',
        examples: [41234],
      }),
    ),
    relatedPayeeId: Type.Optional(
      Type.Integer({ description: 'The ID of the payee making the payment.', examples: [41234] }),
    ),
    dateFundsReceived: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the funds were received into your fire account.',
        examples: ['2020-10-22T07:48:56.460Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This is the date the payment was initiated.',
        examples: ['2020-10-22T07:48:56.460Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date payment was last updated.',
        examples: ['2019-08-22T07:48:56.460Z'],
      }),
    ),
    orderDetails: Type.Optional(OrderDetailsSchema),
    to: Type.Optional(ToSchema),
    bank: Type.Optional(AspspSchema),
    domesticPaymentId: Type.Optional(
      Type.String({
        description: 'The ID assigned by the ASPSP to this payment.',
        examples: ['sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf'],
      }),
    ),
    allowFopReceipt: Type.Optional(
      Type.Boolean({
        description: 'whether or not a receipt option was offered to the payer.',
        examples: [true],
      }),
    ),
  },
  { ref: 'PaymentRequestPayment' },
)

export type PaymentRequestPayment = Static<typeof PaymentRequestPaymentSchema>

export const PaymentRequestResponseSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 8,
        description:
          'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
        examples: ['1234abcd'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('OTHER', { description: 'The type of Fire Open Payment that was created.' }),
    ),
  },
  { ref: 'PaymentRequestResponse' },
)

export type PaymentRequestResponse = Static<typeof PaymentRequestResponseSchema>

export const PaymentRequestSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The code of the payment request called',
        examples: ['1234abcd'],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of Payment Request', examples: ['OTHER'] }),
    ),
    direction: Type.Optional(
      Type.String({ description: 'The direction of the payment request', examples: ['SENT'] }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the payment request', examples: ['ACTIVE'] }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency the payment request was sent in',
        examples: ['GBP'],
      }),
    ),
    accountName: Type.Optional(
      Type.String({
        description: 'The account associated with the payment request',
        examples: ['Sterling Account'],
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description: 'The amount of funds associated with the payment request',
        examples: [1000],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description added to the payment request',
        examples: ['test'],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'The reference added to the payment request',
        examples: ['test'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date that the payment request was created',
        examples: ['2019-08-22T07:48:56.460Z'],
      }),
    ),
    icanTo: Type.Optional(
      Type.Integer({
        description: 'The ican associated with the payment request',
        examples: [1234],
      }),
    ),
    orderDetails: Type.Optional(OrderDetailsSchema),
    countTimesViewedPaymentDetailsPage: Type.Optional(
      Type.Integer({ description: 'The count of the times the Payment Details page was viewed' }),
    ),
    countTimesViewedSelectBankPage: Type.Optional(
      Type.Integer({ description: 'The count of the times the Select Bank page was viewed' }),
    ),
    countTimesViewedConsentPage: Type.Optional(
      Type.Integer({ description: 'The count of the times the Consent page was viewed' }),
    ),
    countTimesViewedResponsePage: Type.Optional(
      Type.Integer({ description: 'The count of the times the Response page was viewed' }),
    ),
    countTimesConsented: Type.Optional(
      Type.Integer({ description: 'The count of the times the payment request was consented to' }),
    ),
    countTimesAuthorised: Type.Optional(
      Type.Integer({ description: 'The count of the times the payment request was authorised' }),
    ),
    totalAmountAuthorised: Type.Optional(
      Type.Integer({ description: 'The amount the payment request was authorised for' }),
    ),
    countTimesPaid: Type.Optional(
      Type.Integer({ description: 'The count of the times the payment request was paid' }),
    ),
    totalAmountPaid: Type.Optional(
      Type.Integer({ description: 'The total amount paid via the payment request' }),
    ),
  },
  { ref: 'PaymentRequest' },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const PermissionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERM_BUSINESS_GET_ACCOUNT'),
          Type.Literal('PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS'),
          Type.Literal('PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS_FILTERED'),
          Type.Literal('PERM_BUSINESS_GET_ACCOUNTS'),
          Type.Literal('PERM_BUSINESS_GET_ACTIVITIES'),
          Type.Literal('PERM_BUSINESS_GET_APP_PERMISSIONS'),
          Type.Literal('PERM_BUSINESS_GET_APPS'),
          Type.Literal('PERM_BUSINESS_GET_CARDS'),
          Type.Literal('PERM_BUSINESS_GET_CONNECTION'),
          Type.Literal('PERM_BUSINESS_GET_CONNECTIONS'),
          Type.Literal('PERM_BUSINESS_GET_FUNDING_SOURCE'),
          Type.Literal('PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS'),
          Type.Literal('PERM_BUSINESS_GET_FUNDING_SOURCES'),
          Type.Literal('PERM_BUSINESS_GET_FX_RATE'),
          Type.Literal('PERM_BUSINESS_GET_IDENTITY_DOCUMENTS'),
          Type.Literal('PERM_BUSINESS_GET_LIMITS'),
          Type.Literal('PERM_BUSINESS_GET_ME'),
          Type.Literal('PERM_BUSINESS_GET_MY_AUTHENTICATORSECRET'),
          Type.Literal('PERM_BUSINESS_GET_MY_CARD_PIN'),
          Type.Literal('PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS'),
          Type.Literal('PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS_FILTERED'),
          Type.Literal('PERM_BUSINESS_GET_MY_PINGRID'),
          Type.Literal('PERM_BUSINESS_GET_OPERATING_COUNTRIES'),
          Type.Literal('PERM_BUSINESS_GET_MY_CARDS'),
          Type.Literal('PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS'),
          Type.Literal('PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS'),
          Type.Literal('PERM_BUSINESS_GET_PAYMENT_REQUESTS'),
          Type.Literal('PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS'),
          Type.Literal('PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST'),
          Type.Literal('PERM_BUSINESS_GET_PAYMENT_REQUEST'),
          Type.Literal('PERM_BUSINESS_GET_RATES'),
          Type.Literal('PERM_BUSINESS_GET_SERVICES'),
          Type.Literal('PERM_BUSINESS_GET_USER'),
          Type.Literal('PERM_BUSINESS_GET_USER_ADDRESS'),
          Type.Literal('PERM_BUSINESS_GET_USERS'),
          Type.Literal('PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST'),
          Type.Literal('PERM_BUSINESS_GET_WEBHOOK_TOKENS'),
          Type.Literal('PERM_BUSINESS_GET_WEBHOOKS'),
          Type.Literal('PERM_BUSINESS_GET_MY_NOTIFICATIONS_PUSH'),
          Type.Literal('PERM_BUSINESS_GET_MY_SCAAA'),
          Type.Literal('PERM_BUSINESS_GET_MY_SCAAAS'),
          Type.Literal('PERM_BUSINESS_GET_BATCHES'),
          Type.Literal('PERM_BUSINESS_GET_BATCH'),
          Type.Literal('PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS'),
          Type.Literal('PERM_BUSINESS_GET_BATCH_BANKTRANSFERS'),
          Type.Literal('PERM_BUSINESS_GET_BATCH_NEWPAYEES'),
          Type.Literal('PERM_BUSINESS_GET_BATCH_APPROVALS'),
          Type.Literal('PERM_BUSINESS_GET_MANDATE'),
          Type.Literal('PERM_BUSINESS_GET_MANDATES'),
          Type.Literal('PERM_BUSINESS_GET_DIRECT_DEBIT'),
          Type.Literal('PERM_BUSINESS_GET_DIRECT_DEBITS'),
          Type.Literal('PERM_BUSINESS_POST_ACCOUNT_WITHDRAWAL'),
          Type.Literal('PERM_BUSINESS_POST_ACCOUNTS'),
          Type.Literal('PERM_BUSINESS_POST_ACCOUNTS_TRANSFER'),
          Type.Literal('PERM_BUSINESS_POST_APPS'),
          Type.Literal('PERM_BUSINESS_POST_CARDS'),
          Type.Literal('PERM_BUSINESS_POST_CONNECTION_EXTERNAL_ACCOUNT_PAY'),
          Type.Literal('PERM_BUSINESS_POST_CONNECTION_PAY'),
          Type.Literal('PERM_BUSINESS_POST_CONNECTION_PAYMENT_REQUESTS'),
          Type.Literal('PERM_BUSINESS_POST_CONNECTIONS'),
          Type.Literal('PERM_BUSINESS_POST_FUNDING_SOURCES'),
          Type.Literal('PERM_BUSINESS_POST_FX_TRANSFER'),
          Type.Literal('PERM_BUSINESS_POST_IDENTITY_DOCUMENTS_POLICY'),
          Type.Literal('PERM_BUSINESS_POST_MY_CARD_ACTIVATE'),
          Type.Literal('PERM_BUSINESS_POST_MY_CARD_BLOCK'),
          Type.Literal('PERM_BUSINESS_POST_MY_CARD_UNBLOCK'),
          Type.Literal('PERM_BUSINESS_POST_MY_PIN_RESET'),
          Type.Literal('PERM_BUSINESS_POST_MY_PIN_RESET_INITIATE'),
          Type.Literal('PERM_BUSINESS_POST_PAYMENT_REQUEST'),
          Type.Literal('PERM_BUSINESS_POST_PIN'),
          Type.Literal('PERM_BUSINESS_POST_USERS'),
          Type.Literal('PERM_BUSINESS_POST_WEBHOOKS'),
          Type.Literal('PERM_BUSINESS_POST_BATCHES'),
          Type.Literal('PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS'),
          Type.Literal('PERM_BUSINESS_POST_BATCH_BANKTRANSFERS'),
          Type.Literal('PERM_BUSINESS_PUT_ACCOUNT'),
          Type.Literal('PERM_BUSINESS_PUT_APP'),
          Type.Literal('PERM_BUSINESS_PUT_CONNECTION'),
          Type.Literal('PERM_BUSINESS_PUT_FUNDING_SOURCE_ARCHIVE'),
          Type.Literal('PERM_BUSINESS_PUT_IDENTITY'),
          Type.Literal('PERM_BUSINESS_PUT_MY_AUTHENTICATORSECRET'),
          Type.Literal('PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS'),
          Type.Literal('PERM_BUSINESS_PUT_REGISTRATION_DETAILS'),
          Type.Literal('PERM_BUSINESS_PUT_USER_DISABLE'),
          Type.Literal('PERM_BUSINESS_PUT_USER_RESEND_EMAIL'),
          Type.Literal('PERM_BUSINESS_PUT_MY_NOTIFICATION_PUSH'),
          Type.Literal('PERM_BUSINESS_PUT_OTHERS_NOTIFICATION_PUSH'),
          Type.Literal('PERM_BUSINESS_PUT_MY_SCAAA'),
          Type.Literal('PERM_BUSINESS_PUT_BATCH'),
          Type.Literal('PERM_BUSINESS_DELETE_CONNECTION'),
          Type.Literal('PERM_BUSINESS_DELETE_IDENTITY_DOCUMENT'),
          Type.Literal('PERM_BUSINESS_DELETE_WEBHOOK'),
          Type.Literal('PERM_BUSINESS_DELETE_BATCH'),
          Type.Literal('PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS'),
          Type.Literal('PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS'),
          Type.Literal('PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST'),
          Type.Literal('PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST_PAYMENTS'),
          Type.Literal('PERM_BUSINESS_GET_TERMINAL_ACCOUNTS'),
        ],
        { description: 'Name of Permission allowed' },
      ),
    ),
    requiresElevatedPrivilege: Type.Optional(Type.Boolean()),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The User ID for this User', examples: [14059] }),
    ),
    emailAddress: Type.Optional(
      Type.String({ description: 'email address for user', examples: ['user@example.com'] }),
    ),
    firstName: Type.Optional(Type.String({ description: 'User first name', examples: ['Colm'] })),
    lastName: Type.Optional(Type.String({ description: 'User second name', examples: ['User'] })),
    mobileNumber: Type.Optional(
      Type.String({ description: 'User mobile number', examples: ['+353871234567'] }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADMIN'),
          Type.Literal('FULL_USER'),
          Type.Literal('PAYMENT_ONLY_USER'),
          Type.Literal('PAYEE_MANAGEMENT'),
          Type.Literal('READ_ONLY'),
          Type.Literal('CARD_ONLY'),
        ],
        { description: 'User role' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIVE'),
          Type.Literal('CLOSED'),
          Type.Literal('FROZEN'),
          Type.Literal('INVITE_SENT'),
          Type.Literal('SMS_CODE_SENT'),
        ],
        { description: 'Status of user' },
      ),
    ),
    lastlogin: Type.Optional(
      Type.String({
        description: 'Timestamp on when user last logged in.',
        examples: ['2012-01-20T11:21:35.000Z'],
      }),
    ),
    userCvl: Type.Optional(
      Type.String({
        description: 'Users Cvl type ID (shows up when status is LIVE)',
        examples: ['FULL'],
      }),
    ),
    mobileApplicationDetails: Type.Optional(MobileApplicationSchema),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const NewWebhookSchema = Type.Object(
  {
    webhookUrl: Type.Optional(
      Type.String({ format: 'uri', examples: ['https://example.com/callback'] }),
    ),
    webhookEvents: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('ACCOUNT_CREATED'),
            Type.Literal('CARD_CREATED'),
            Type.Literal('CARD_ATM_CREDIT'),
            Type.Literal('CARD_ATM_CREDIT_REVERSAL'),
            Type.Literal('CARD_ATM_DEBIT'),
            Type.Literal('CARD_ATM_DEBIT_REVERSAL'),
            Type.Literal('CARD_ECOMMERCE_CREDIT'),
            Type.Literal('CARD_ECOMMERCE_CREDIT_REVERSAL'),
            Type.Literal('CARD_ECOMMERCE_DEBIT'),
            Type.Literal('CARD_ECOMMERCE_DEBIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_ATM_CREDIT'),
            Type.Literal('CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_ATM_DEBIT'),
            Type.Literal('CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_CREDIT'),
            Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_DEBIT'),
            Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_CREDIT'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_DEBIT'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT'),
            Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL'),
            Type.Literal('CARD_POS_CONTACT_CREDIT'),
            Type.Literal('CARD_POS_CONTACT_CREDIT_REVERSAL'),
            Type.Literal('CARD_POS_CONTACT_DEBIT'),
            Type.Literal('CARD_POS_CONTACT_DEBIT_REVERSAL'),
            Type.Literal('CARD_POS_CONTACTLESS_CREDIT'),
            Type.Literal('CARD_POS_CONTACTLESS_CREDIT_REVERSAL'),
            Type.Literal('CARD_POS_CONTACTLESS_DEBIT'),
            Type.Literal('CARD_POS_CONTACTLESS_DEBIT_REVERSAL'),
            Type.Literal('LODGEMENT'),
            Type.Literal('INSTANT_LODGEMENT'),
            Type.Literal('PAYMENT_RECEIVED'),
            Type.Literal('PAYMENT_REQUEST_PAYMENT_AUTHORISED'),
            Type.Literal('PAYMENT_REQUEST_PAYMENT_RECEIVED'),
            Type.Literal('PIS_LODGEMENT_RECEIVED'),
          ],
          { examples: ['LODGEMENT'] },
        ),
      ),
    ),
  },
  { ref: 'NewWebhook' },
)

export type NewWebhook = Static<typeof NewWebhookSchema>

export const AccountConfigurationSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        description: 'This is the name the account will be updated to.',
        examples: ['John Doe'],
      }),
    ),
  },
  { ref: 'AccountConfiguration' },
)

export type AccountConfiguration = Static<typeof AccountConfigurationSchema>

export const ActivitySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        examples: [7448413],
      }),
    ),
    userId: Type.Optional(
      Type.Integer({ description: 'User id assigned by fire.com', examples: [3138] }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_MADE'),
          Type.Literal('PAYMENT_RECEIVED'),
          Type.Literal('MANUAL_WITHDRAWAL'),
          Type.Literal('EDIT_CARAPIN'),
          Type.Literal('EDIT_PASSWORD'),
          Type.Literal('USER_CREATED'),
          Type.Literal('FUNDING_SOURCE_ADDED'),
          Type.Literal('FUNDING_SOURCE_VALIDATED'),
          Type.Literal('LODGEMENT_RECEIVED'),
          Type.Literal('RESET_PASSWORD'),
          Type.Literal('RESET_CARAPIN'),
          Type.Literal('LOGIN_FAILED'),
          Type.Literal('LOGIN_SUCCESS'),
          Type.Literal('ACCOUNT_CREATED'),
          Type.Literal('INTERNAL_TRANSFER_MADE'),
          Type.Literal('PAYMENT_REQUEST_SENT'),
          Type.Literal('PAYMENT_REQUEST_RECEIVED'),
          Type.Literal('EDIT_ACCOUNT_NAME'),
          Type.Literal('SETTING_ENABLED'),
          Type.Literal('SETTING_DISABLED'),
          Type.Literal('PASSWORD_LOCKED'),
          Type.Literal('CARAPIN_LOCKED'),
          Type.Literal('NATIVE_APPLICATION_REGISTRATION_LOCKED'),
          Type.Literal('NATIVE_APPLICATION_USER_STATUS_CHANGED'),
          Type.Literal('PAYMENT_ACKNOWLEDGED'),
          Type.Literal('WITHDRAWAL_RETURNED'),
          Type.Literal('LODGEMENT_REVERSED'),
          Type.Literal('LODGEMENT_SUSPENDED_INCF_MAX_CPL'),
          Type.Literal('VERIFICATION_EVIDENCE_SUBMITTED'),
          Type.Literal('ANONYMOUS_PAYMENT_RECEIVED'),
          Type.Literal('INCREASE_CVL'),
          Type.Literal('PENDING_PAYMENT_RETURNED'),
          Type.Literal('PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED'),
          Type.Literal('ANONYMOUS_PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED'),
          Type.Literal('UPLOAD_PROFILE_PICTURE'),
          Type.Literal('EDIT_USER_EMAIL_ADDRESS'),
          Type.Literal('TOTP_AUTHENTICATOR_TOKEN_LOCKED'),
          Type.Literal('FX_INTERNAL_TRANSFER_MADE'),
          Type.Literal('PAYMENT_REQUEST_SAVED'),
          Type.Literal('CARD_TOP_UP'),
          Type.Literal('ACCOUNT_CREATED_BY_PAYMENT'),
          Type.Literal('PAYMENT_REQUEST_PAYMENT_RECEIVED'),
          Type.Literal('LODGEMENT_SUSPENDED_BASIC_EXPIRY_REACHED'),
          Type.Literal('LODGEMENT_SUSPENDED_USER_SANCTIONED'),
          Type.Literal('PERSONAL_EMAIL_VERIFIED'),
          Type.Literal('ACCOUNT_CREATED_BY_CARD'),
          Type.Literal('CARD_PAYMENT_POS_CONTACT_DEBIT'),
          Type.Literal('CARD_PAYMENT_POS_CONTACTLESS_DEBIT'),
          Type.Literal('CARD_PAYMENT_ECOMMERCE_DEBIT'),
          Type.Literal('CARD_PAYMENT_ATM_DEBIT'),
          Type.Literal('CARD_PAYMENT_DECLINED'),
          Type.Literal('CARD_PAYMENT_CARD_BLOCKED'),
          Type.Literal('CARD_PAYMENT_CARD_NOT_ACTIVATED'),
          Type.Literal('CARD_PAYMENT_REFUND'),
          Type.Literal('CARD_PAYMENT_AUTH_REVERSAL'),
          Type.Literal('CARD_PAYMENT_FINANCIAL_REVERSAL'),
          Type.Literal('CARD_PAYMENT_FINANCIAL_DIFFERENT_AMOUNT'),
          Type.Literal('CARD_MESSAGE_CHANGE_PIN'),
          Type.Literal('CARD_CREATED'),
          Type.Literal('CARD_ACTIVATED'),
          Type.Literal('CARD_BLOCKED'),
          Type.Literal('CARD_UNBLOCKED'),
          Type.Literal('ARCHIVE_FUNDING_SOURCE'),
          Type.Literal('INTERACTION_MESSAGE_RECEIVED'),
          Type.Literal('BUSINESS_API_APPLICATION_CREATED'),
          Type.Literal('BUSINESS_API_APPLICATION_DELETED'),
          Type.Literal('BUSINESS_MOBILE_APPLICATION_CREATED'),
          Type.Literal('BUSINESS_USER_DISABLED'),
          Type.Literal('BUSINESS_MOBILE_APPLICATION_DELETED'),
          Type.Literal('ANONYMOUS_PAYMENT_REQUEST_PAYMENT_RECEIVED'),
          Type.Literal('SCAAA_PING'),
          Type.Literal('BUSINESS_ADDITIONAL_USER_CREATED'),
          Type.Literal('BUSINESS_BATCH_REQUEST_CANCELLED'),
          Type.Literal('BUSINESS_BATCH_REQUEST_SUBMITTED'),
          Type.Literal('BUSINESS_BATCH_REQUEST_COMPLETED'),
          Type.Literal('BUSINESS_BATCH_REQUEST_SCAAA_SENT'),
          Type.Literal('BUSINESS_BATCH_REQUEST_APPROVED'),
          Type.Literal('BUSINESS_BATCH_REQUEST_REJECTED'),
          Type.Literal('CARD_LINKED_ACCOUNTS_UPDATED'),
          Type.Literal('DIRECT_DEBIT_MANDATE_CREATED'),
          Type.Literal('DIRECT_DEBIT_MANDATE_COMPLETE'),
          Type.Literal('DIRECT_DEBIT_MANDATE_DISALLOWED_BY_ACCOUNT'),
          Type.Literal('DIRECT_DEBIT_CREATED'),
          Type.Literal('DIRECT_DEBIT_CREATED_INSUFFICIENT_FUNDS_AT_PRESENT'),
          Type.Literal('DIRECT_DEBIT_COLLECTED'),
          Type.Literal('DIRECT_DEBIT_UNPAID_INSUFFICIENT_FUNDS'),
          Type.Literal('STAFF_DIRECT_DEBIT_MANDATE_CANCELLED'),
          Type.Literal('STAFF_DIRECT_DEBIT_MANDATE_REJECTED'),
          Type.Literal('STAFF_DIRECT_DEBIT_REJECTED'),
          Type.Literal('BUSINESS_CREATED'),
          Type.Literal('ACCOUNT_DIRECT_DEBITS_ENABLED'),
          Type.Literal('ACCOUNT_DIRECT_DEBITS_DISABLED'),
          Type.Literal('DIRECT_DEBIT_MANDATE_CANCELLED'),
          Type.Literal('DIRECT_DEBIT_MANDATE_UPDATED'),
          Type.Literal('DIRECT_DEBIT_REJECTED'),
          Type.Literal('DIRECT_DEBIT_REFUND'),
          Type.Literal('LOGIN_APPROVAL_REQUESTED'),
          Type.Literal('NEW_PAYEE_APPROVAL_REQUESTED'),
          Type.Literal('APPROVAL_REQUEST_REJECTED'),
          Type.Literal('NEW_USER_APPROVAL_REQUESTED'),
          Type.Literal('PAYMENT_REQUEST_PAYMENT_AUTHORISED'),
          Type.Literal('PAYMENT_REQUEST_PAYMENT_PAID'),
          Type.Literal('BUSINESS_API_APPLICATION_UPDATED'),
          Type.Literal('CARD_PAYMENT_OOB_3DS2_AUTHORISATION_REQUEST'),
          Type.Literal('CARD_PAYMENT_OOB_3DS2_DECLINED'),
          Type.Literal('EDIT_USER_ROLE_APPROVAL_REQUESTED'),
          Type.Literal('BUSINESS_USER_ROLE_CHANGED'),
          Type.Literal('EXCHANGE_RATE_MONTHLY_REPORT_AVAILABLE'),
          Type.Literal('DIRECT_DEBIT_CANCELLED'),
          Type.Literal('DIRECT_DEBIT_REVERSED'),
          Type.Literal('DIRECT_DEBIT_DISALLOWED_BY_ACCOUNT'),
          Type.Literal('CARD_REISSUED'),
          Type.Literal('FX_INTERNATIONAL_WITHDRAWAL_CREATED'),
          Type.Literal('FX_INTERNATIONAL_WITHDRAWAL_FAILED'),
          Type.Literal('FUNDING_SOURCE_FAILED'),
          Type.Literal('STAFF_FUNDING_SOURCE_REJECTED'),
          Type.Literal('STAFF_BUSINESS_USER_LIVE'),
          Type.Literal('NEW_BANK_TRANSFER_APPROVAL_REQUESTED'),
          Type.Literal('EDIT_AUTHORISATION_RULE_APPROVAL_REQUESTED'),
          Type.Literal('CREATE_AUTHORISATION_RULE_APPROVAL_REQUESTED'),
          Type.Literal('BUSINESS_SERVICE_FEE'),
          Type.Literal('BUSINESS_UNCOLLECTED_SERVICE_FEE'),
        ],
        { description: 'Type of the activity' },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'String describing activity', examples: ['You paid John Doe'] }),
    ),
    relatedIp: Type.Optional(
      Type.String({ description: 'IP address related to acivity', examples: ['“89.101.154.45”'] }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        description: 'Date activity was created',
        examples: ['“2024-09-10T09:40:54.190Z”'],
      }),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const AddressSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('BUSINESS')], {
        description: 'The type of address this is for the user',
      }),
    ),
    address1: Type.Optional(
      Type.String({ description: 'This is the 1st line of the address', examples: ['1, Road 1'] }),
    ),
    city: Type.Optional(
      Type.String({ description: 'This is the city listed for the address', examples: ['Dublin'] }),
    ),
    country: Type.Optional(CountrySchema),
    postcode: Type.Optional(
      Type.String({
        description: 'This is the postcode listed for the address',
        examples: ['D01 E100'],
      }),
    ),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const BusinessAddressSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'This is the type of account the sender holds',
        examples: ['BUSINESS'],
      }),
    ),
    address1: Type.Optional(
      Type.String({
        description: 'This is the address of the sender',
        examples: ['1, 1 street, Dublin'],
      }),
    ),
    city: Type.Optional(
      Type.String({ description: 'This is the city the sender lives in', examples: ['Dublin 1'] }),
    ),
    country: Type.Optional(CountrySchema),
  },
  { ref: 'BusinessAddress' },
)

export type BusinessAddress = Static<typeof BusinessAddressSchema>

export const FeeRuleFixedAmountSchema = Type.Object(
  {
    feeRuleId: Type.Optional(
      Type.Integer({ description: 'The ID of the rule', examples: [25816] }),
    ),
    fixedAmount: Type.Optional(
      Type.Integer({
        description: 'This is the fixed amount for the fee for each event',
        examples: [29],
      }),
    ),
  },
  { ref: 'FeeRuleFixedAmount' },
)

export type FeeRuleFixedAmount = Static<typeof FeeRuleFixedAmountSchema>

export const FeeRuleMaxMinSchema = Type.Object(
  {
    feeRuleId: Type.Optional(
      Type.Integer({ description: 'The ID of the rule', examples: [25816] }),
    ),
    minimumAmount: Type.Optional(
      Type.Integer({
        description: 'This is the minimum fee amount that can be charged for an event',
        examples: [10],
      }),
    ),
    maximumAmount: Type.Optional(
      Type.Integer({
        description: 'This is the maximum fee amount that can be charged for an event',
        examples: [29],
      }),
    ),
    fixedPercentage4d: Type.Optional(
      Type.Integer({
        description: 'This is the fixed % amount of a transaction the fee can be',
        examples: [1000],
      }),
    ),
  },
  { ref: 'FeeRuleMaxMin' },
)

export type FeeRuleMaxMin = Static<typeof FeeRuleMaxMinSchema>

export const FeeRuleSchema = Type.Union([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema], {
  ref: 'FeeRule',
  description: 'The rules around the fee being applied',
})

export type FeeRule = Static<typeof FeeRuleSchema>

export const BusinessServiceSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT'),
          Type.Literal('WITHDRAWAL'),
          Type.Literal('LODGEMENT'),
          Type.Literal('ADD_ACCOUNT'),
          Type.Literal('INTERNAL_TRANSFER'),
          Type.Literal('PAYMENT_REQUEST'),
          Type.Literal('FX_INT_TRANS_FROM'),
          Type.Literal('FX_INT_TRANS_TO'),
          Type.Literal('CARD_TOP_UP'),
          Type.Literal('CREATE_CARD'),
          Type.Literal('NB2P_TO'),
          Type.Literal('NP2B_FROM'),
          Type.Literal('NP2P_TO'),
          Type.Literal('NP2P_FROM'),
          Type.Literal('CARAPAY_TRANSFER_FROM'),
          Type.Literal('CARAPAY_TRANSFER_TO'),
          Type.Literal('CARD_POS_CONTACT_DEBIT'),
          Type.Literal('CARD_POS_CONTACT_CREDIT'),
          Type.Literal('CARD_POS_CONTACTLESS_DEBIT'),
          Type.Literal('CARD_POS_CONTACTLESS_CREDIT'),
          Type.Literal('CARD_ECOMMERCE_DEBIT'),
          Type.Literal('CARD_ECOMMERCE_CREDIT'),
          Type.Literal('CARD_ATM_DEBIT'),
          Type.Literal('CARD_ATM_CREDIT'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_DEBIT'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_CREDIT'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT'),
          Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_DEBIT'),
          Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_CREDIT'),
          Type.Literal('CARD_INTERNATIONAL_ATM_DEBIT'),
          Type.Literal('CARD_INTERNATIONAL_ATM_CREDIT'),
          Type.Literal('CARD_POS_CONTACT_DEBIT_REVERSAL'),
          Type.Literal('CARD_POS_CONTACT_CREDIT_REVERSAL'),
          Type.Literal('CARD_POS_CONTACTLESS_DEBIT_REVERSAL'),
          Type.Literal('CARD_POS_CONTACTLESS_CREDIT_REVERSAL'),
          Type.Literal('CARD_ECOMMERCE_DEBIT_REVERSAL'),
          Type.Literal('CARD_ECOMMERCE_CREDIT_REVERSAL'),
          Type.Literal('CARD_ATM_DEBIT_REVERSAL'),
          Type.Literal('CARD_ATM_CREDIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL'),
          Type.Literal('CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL'),
          Type.Literal('INSTANT_LODGEMENT'),
          Type.Literal('INSTANT_WITHDRAWAL'),
          Type.Literal('INSTANT_WITHDRAWAL_REVERSAL'),
          Type.Literal('INSTANT_WITHDRAWAL_RETURNED'),
          Type.Literal('INSTANT_LODGEMENT_REVERSAL'),
          Type.Literal('INSTANT_LODGEMENT_RETURNED'),
        ],
        { description: 'The service type of the action' },
      ),
    ),
    currency: Type.Optional(CurrencySchema),
    feeRule: Type.Optional(FeeRuleSchema),
  },
  { ref: 'BusinessService' },
)

export type BusinessService = Static<typeof BusinessServiceSchema>

export const FxRateSchema = Type.Object(
  {
    provider: Type.Optional(
      Type.String({ description: 'The FX transfer provider', examples: ['TCC'] }),
    ),
    buyCurrency: Type.Optional(
      Type.String({
        description: 'The currency the funds will be exchanged to',
        examples: ['GBP'],
      }),
    ),
    sellCurrency: Type.Optional(
      Type.String({ description: 'The currency the funds are currently in', examples: ['EUR'] }),
    ),
    fixedSide: Type.Optional(
      Type.String({ description: 'The fixed side of the FX transfer', examples: ['SELL'] }),
    ),
    buyAmount: Type.Optional(Type.Integer({ description: 'Amount to buy (in buy currency)' })),
    sellAmount: Type.Optional(Type.Integer({ description: 'Amount to sell (in sell currency)' })),
    rate4d: Type.Optional(Type.Integer({ examples: [8381] })),
  },
  { ref: 'FxRate' },
)

export type FxRate = Static<typeof FxRateSchema>

export const ItemSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMITTED'),
          Type.Literal('REMOVED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'status of the batch', examples: ['SUCCEEDED'] },
      ),
    ),
    result: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.Integer({
            description: 'This is the code returned indicating response type',
            examples: [510001],
          }),
        ),
        message: Type.Optional(
          Type.String({
            description: 'This is the message indicating whether the call was a success',
            examples: ['SUCCESS'],
          }),
        ),
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description: 'International Banking Account number belonging to the new Payees',
        examples: ['IE81AIBK96735642764123'],
      }),
    ),
    accountName: Type.Optional(
      Type.String({
        description: 'The name on the account of the new payee',
        examples: ['John Doe'],
      }),
    ),
    accountHolderName: Type.Optional(
      Type.String({ description: 'The name of the new payee', examples: ['John Doe'] }),
    ),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const ServiceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Level Type (always "SERVICE")', examples: ['SERVICE'] }),
    ),
    service: Type.Optional(
      Type.String({ description: 'The service type for the limit', examples: ['CREATE_CARD'] }),
    ),
  },
  { ref: 'Service', description: 'Utilisation Level Type' },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceGroupSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'This is the service group type',
        examples: ['BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'This is a description of the service group type',
        examples: ['BUSINESS_WITHDRAWAL'],
      }),
    ),
  },
  { ref: 'ServiceGroup' },
)

export type ServiceGroup = Static<typeof ServiceGroupSchema>

export const LevelSchema = Type.Union([ServiceSchema, ServiceGroupSchema], {
  ref: 'Level',
  description: 'Details of the level used for the limit',
})

export type Level = Static<typeof LevelSchema>

export const LimitSchema = Type.Object(
  {
    limitType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATIC_MONETARY'),
          Type.Literal('STATIC_COUNT'),
          Type.Literal('DAILY_MONETARY'),
          Type.Literal('DAILY_COUNT'),
          Type.Literal('TOTAL_MONETARY'),
          Type.Literal('TOTAL_COUNT'),
        ],
        { description: 'This is type of the limit itself' },
      ),
    ),
    level: Type.Optional(LevelSchema),
    country: Type.Optional(CountrySchema),
    currency: Type.Optional(CurrencySchema),
    value: Type.Optional(
      Type.Integer({ description: 'This the total availability based on the limit type defined' }),
    ),
    remainingValue: Type.Optional(
      Type.Integer({
        description: 'This is the remaining availability based on the limit type defined',
      }),
    ),
  },
  { ref: 'Limit' },
)

export type Limit = Static<typeof LimitSchema>

export const NewPayeesBatchSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({ description: 'The total number of new Payees', examples: [1] }),
    ),
    items: Type.Optional(Type.Array(ItemSchema)),
  },
  { ref: 'NewPayeesBatch' },
)

export type NewPayeesBatch = Static<typeof NewPayeesBatchSchema>

export const PaymentRequestReportSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ description: 'Currency payment request was sent in', examples: ['EUR'] }),
    ),
    amount: Type.Optional(Type.Integer({ description: 'Amount in payment request' })),
    numberOfTimes: Type.Optional(
      Type.Integer({ description: 'Payments made for this amount and currency' }),
    ),
  },
  { ref: 'PaymentRequestReport' },
)

export type PaymentRequestReport = Static<typeof PaymentRequestReportSchema>

export const PaymentRequestSummarySchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({ description: 'Name on the Account', examples: ['Euro Account'] }),
    ),
    amount: Type.Optional(Type.Integer({ description: 'Amount of the transaction' })),
    code: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 8,
        description: 'The code that was returned when you created the payment request',
        examples: ['1234abcd'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency transaction was completed in', examples: ['EUR'] }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        description: 'This is the date the payment was initiated.',
        examples: ['2024-09-12T14:55:03.857Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
        examples: ['FIRE/John Doe'],
      }),
    ),
    direction: Type.Optional(Type.String({ description: 'Payment direction', examples: ['SENT'] })),
    icanTo: Type.Optional(
      Type.Integer({
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
        examples: [66204],
      }),
    ),
    maxNumberPayments: Type.Optional(
      Type.Integer({
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        examples: [1],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'An internal description of the request.',
        examples: ['Terminal'],
      }),
    ),
    orderDetails: Type.Optional(OrderDetailsSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('AWAITING_AUTHORISATION'),
          Type.Literal('AUTHORISED'),
          Type.Literal('AWAITING_MULTI_AUTHORISATION'),
          Type.Literal('NOT_AUTHORISED'),
          Type.Literal('SETTLED'),
          Type.Literal('REJECTED'),
          Type.Literal('ACCEPTED'),
          Type.Literal('RECEIVED'),
          Type.Literal('FUNDS_CONFIRMED'),
        ],
        { description: 'The status of the transaction' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('DIRECT'),
          Type.Literal('SHAREABLE'),
          Type.Literal('PARTY_TO_PARTY'),
          Type.Literal('BILL_PAYMENT'),
          Type.Literal('ECOMMERCE_GOODS'),
          Type.Literal('ECOMMERCE_SERVICES'),
        ],
        { description: 'The type of Fire Open Payment that was created' },
      ),
    ),
  },
  { ref: 'PaymentRequestSummary' },
)

export type PaymentRequestSummary = Static<typeof PaymentRequestSummarySchema>

export const PaymentRequestsSentSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of payment request payments in the list.',
        examples: [3],
      }),
    ),
    dateRangeTo: Type.Optional(
      Type.Integer({ description: 'Date Range', examples: [1726571260003] }),
    ),
    paymentRequests: Type.Optional(Type.Array(PaymentRequestSummarySchema)),
  },
  { ref: 'PaymentRequestsSent' },
)

export type PaymentRequestsSent = Static<typeof PaymentRequestsSentSchema>

export const SenderSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'This is the type of account the sender holds',
        examples: ['BUSINESS'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'This is the name of the sender', examples: ['johndoe'] }),
    ),
    businessAddress: Type.Optional(BusinessAddressSchema),
  },
  { ref: 'Sender' },
)

export type Sender = Static<typeof SenderSchema>

export const PublicPaymentRequestSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'This is the payment request code', examples: ['abcdefgh'] }),
    ),
    pisp: Type.Optional(
      Type.String({ description: 'Payment Initiation Service Provider', examples: ['FIRE'] }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'This is the status of the payment request',
        examples: ['ACTIVE'],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    amount: Type.Optional(Type.Integer({ description: 'The amount sent in the payment request' })),
    description: Type.Optional(
      Type.String({
        description: 'This is the reference description that was added to the payment request',
        examples: ['test'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        description: 'This is the date the payment was initiated.',
        examples: ['2024-09-12T14:55:03.857Z'],
      }),
    ),
    mandatoryFields: Type.Optional(
      Type.String({
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
        examples: ['REFERNCE'],
      }),
    ),
    sender: Type.Optional(SenderSchema),
  },
  { ref: 'PublicPaymentRequest' },
)

export type PublicPaymentRequest = Static<typeof PublicPaymentRequestSchema>

export const ResultSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'This is the code returned indicating response type',
        examples: [510001],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'This is the message indicating whether the call was a success',
        examples: ['SUCCESS'],
      }),
    ),
  },
  { ref: 'Result' },
)

export type Result = Static<typeof ResultSchema>

export const WebhookTokenSchema = Type.Object(
  {
    tokenId: Type.Optional(Type.Integer({ description: 'This is the token ID', examples: [271] })),
    publicToken: Type.Optional(
      Type.String({
        description: 'This is the public token (key) shared with the client',
        examples: ['1287bbbd-e8a8-4ffe-94e3-911896cafd61'],
      }),
    ),
    privateToken: Type.Optional(
      Type.String({
        description: 'This is the private token that Fire keeps',
        examples: ['d48c6590-dea2-46bf-b8e1-f715de144aca'],
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'This is whether or not the webhook token is active' }),
    ),
    dateCreated: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-11-09T15:57:15.710Z'] }),
    ),
  },
  { ref: 'WebhookToken' },
)

export type WebhookToken = Static<typeof WebhookTokenSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'This is the ID for the webhook created', examples: [411] }),
    ),
    businessId: Type.Optional(
      Type.Integer({
        description: 'This is the associated ID for the business using the webhook',
        examples: [543],
      }),
    ),
    webhookUrl: Type.Optional(
      Type.String({
        description: 'This is the URL where the webhook is embedded',
        examples: ['https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99'],
      }),
    ),
    failedSendingCounter: Type.Optional(
      Type.Integer({
        description:
          'This is the counter of the number of times the webhook has failed, for any reason',
        examples: [24],
      }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const EventsSchema = Type.Array(
  Type.Union(
    [
      Type.Literal('LODGEMENT_RECEIVED'),
      Type.Literal('PAYMENT_RECEIVED'),
      Type.Literal('PAYMENT_REQUEST_PAYMENT_RECEIVED'),
      Type.Literal('ACCOUNT_CREATED'),
      Type.Literal('CARD_CREATED'),
      Type.Literal('CARD_AUTHORISATION'),
      Type.Literal('CARD_SETTLEMENT'),
      Type.Literal('PAYMENT_REQUEST_PAYMENT_AUTHORISED'),
      Type.Literal('PIS_LODGEMENT_RECEIVE'),
    ],
    { examples: ['CARD_AUTHORISATION'] },
  ),
  { ref: 'Events' },
)

export type Events = Static<typeof EventsSchema>

export const WebhookEventSchema = Type.Object(
  { webhook: Type.Optional(WebhookSchema), events: Type.Optional(EventsSchema) },
  { ref: 'WebhookEvent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const BatchItemBankTransferMode1Schema = Type.Object(
  {
    icanFrom: Type.Optional(
      Type.Integer({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        examples: [2001],
      }),
    ),
    payeeId: Type.Optional(
      Type.Integer({
        description: 'The ID of the existing or automatically created payee',
        examples: [15002],
      }),
    ),
    payeeType: Type.Optional(
      Type.Literal('PAYEE_ID', {
        description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
        examples: ['PAYEE_ID'],
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [500],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
        examples: ['Payment to John Smith for Consultancy in device.'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        examples: ['ACME LTD - INV 23434'],
      }),
    ),
  },
  { ref: 'BatchItemBankTransferMode1' },
)

export type BatchItemBankTransferMode1 = Static<typeof BatchItemBankTransferMode1Schema>

export const BatchItemBankTransferMode2Schema = Type.Object(
  {
    icanFrom: Type.Optional(
      Type.Integer({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        examples: [2001],
      }),
    ),
    payeeType: Type.Optional(
      Type.Literal('ACCOUNT_DETAILS', {
        description:
          'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
        examples: ['ACCOUNT_DETAILS'],
      }),
    ),
    destIban: Type.Optional(
      Type.String({
        maxLength: 34,
        description: 'The destination IBAN if a Euro Bank transfer',
        examples: ['IE00AIBK93123412341234'],
      }),
    ),
    destNsc: Type.Optional(
      Type.String({
        maxLength: 6,
        description: 'The destination Nsc if a GBP bank transfer',
        examples: ['123456'],
      }),
    ),
    destAccountNumber: Type.Optional(
      Type.String({
        maxLength: 8,
        description: 'The destination Account Number if a GBP bank transfer',
        examples: ['12345678'],
      }),
    ),
    destAccountHolderName: Type.Optional(
      Type.String({
        maxLength: 70,
        description: 'The destination account holder name',
        examples: ['John Smith'],
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        examples: [500],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
        examples: ['Payment to John Smith for Consultancy in device.'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        examples: ['ACME LTD - INV 23434'],
      }),
    ),
  },
  { ref: 'BatchItemBankTransferMode2' },
)

export type BatchItemBankTransferMode2 = Static<typeof BatchItemBankTransferMode2Schema>

export const BankPayRefundRequestSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
        description: 'Must correspond to the currency of the original payment',
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The amount to refund. Must be within a certain percentage of the original payment.',
        examples: [1000],
      }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'An internal description of the refund request.',
        examples: ['Fees Refunded'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A public facing description of the refund request.',
        examples: ['Gym Fees Refunded Oct 2020'],
      }),
    ),
    orderDetails: Type.Optional(
      Type.Object({
        merchantNumber: Type.Optional(
          Type.String({
            description: 'Your Merchant Number (if applicable).',
            examples: ['1234567'],
          }),
        ),
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'A reason for the refund.',
        examples: ['Gym Closed for repairs.'],
      }),
    ),
  },
  { ref: 'BankPayRefundRequest' },
)

export type BankPayRefundRequest = Static<typeof BankPayRefundRequestSchema>

export const BankPayRefundResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUEST_ACCEPTED'),
          Type.Literal('REQUEST_REJECTED'),
          Type.Literal('REJECTED'),
          Type.Literal('RECEIVED'),
        ],
        { description: 'Status of the refund request.' },
      ),
    ),
    refundRequestUuid: Type.Optional(
      Type.String({
        description: 'The unique id for the refund request',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
    paymentUuid: Type.Optional(
      Type.String({
        description: 'The unique id for the original payment.',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
  },
  { ref: 'BankPayRefundResponse' },
)

export type BankPayRefundResponse = Static<typeof BankPayRefundResponseSchema>

export const AppCreatedSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description: 'This is the ID of client associated with the application',
        examples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
      }),
    ),
    refreshToken: Type.Optional(
      Type.String({
        description: 'This is the refresh token associated with the application',
        examples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
      }),
    ),
    clientKey: Type.Optional(
      Type.String({
        description: 'The Client Key of the new API Application',
        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    ),
  },
  { ref: 'AppCreated' },
)

export type AppCreated = Static<typeof AppCreatedSchema>

export const ApiErrorV2Schema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error Code', examples: [50051] })),
    message: Type.Optional(
      Type.String({
        description: 'The error message',
        examples: ['Sorry, we are unable to proceed with your request.'],
      }),
    ),
  },
  { ref: 'ApiErrorV2' },
)

export type ApiErrorV2 = Static<typeof ApiErrorV2Schema>

export const ApiErrorV3Schema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error Code', examples: [50051] })),
    message: Type.Optional(
      Type.String({
        description: 'The error message',
        examples: ['Sorry, we are unable to proceed with your request.'],
      }),
    ),
  },
  { ref: 'ApiErrorV3' },
)

export type ApiErrorV3 = Static<typeof ApiErrorV3Schema>

export const WebhookEventsSchema = Type.Any({ ref: 'WebhookEvents' })

export type WebhookEvents = Static<typeof WebhookEventsSchema>

export const BatchRequestSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERNAL_TRANSFER'),
          Type.Literal('BANK_TRANSFER'),
          Type.Literal('NEW_PAYEE'),
          Type.Literal('DEPRECATED_LOGIN'),
          Type.Literal('DEPRECATED_MANUALLY_ADDED_NEW_PAYEE'),
          Type.Literal('DEPRECATED_NEW_USER'),
          Type.Literal('INTERNATIONAL_TRANSFER'),
        ],
        { description: 'The type of batch' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING_APPROVAL'),
          Type.Literal('REJECTED'),
          Type.Literal('COMPLETE'),
          Type.Literal('OPEN'),
          Type.Literal('CANCELLED'),
          Type.Literal('PENDING_PARENT_BATCH_APPROVAL'),
          Type.Literal('READY_FOR_PROCESSING'),
        ],
        { description: 'Status of the batch' },
      ),
    ),
    sourceName: Type.Optional(
      Type.String({ description: 'Source name', examples: ['Account Information Test'] }),
    ),
    batchName: Type.Optional(
      Type.String({ description: 'The name assigned to the batch', examples: ['Test Batch'] }),
    ),
    jobNumber: Type.Optional(
      Type.String({
        description: 'A name assigned to identiy the batch job executed',
        examples: ['1234optional'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency the batch job is executed in', examples: ['EUR'] }),
    ),
    numberOfItemsSubmitted: Type.Optional(
      Type.Integer({ description: 'Number of payments in the batch', examples: [1] }),
    ),
    valueOfItemsSubmitted: Type.Optional(
      Type.Integer({ description: 'Total value of the payments in the batch', examples: [100] }),
    ),
    numberOfItemsFailed: Type.Optional(
      Type.Integer({ description: 'Number of payments in the batch that failed', examples: [1] }),
    ),
    valueOfItemsFailed: Type.Optional(
      Type.Integer({ description: 'Total value of failed payments in the batch', examples: [100] }),
    ),
    numberOfItemsSucceeded: Type.Optional(
      Type.Integer({
        description: 'Number of payments in the batch that succeeded',
        examples: [0],
      }),
    ),
    valueOfItemsSucceeded: Type.Optional(
      Type.Integer({
        description: 'Total value of successful payments in the batch',
        examples: [0],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
  },
  { ref: 'BatchRequest' },
)

export type BatchRequest = Static<typeof BatchRequestSchema>

export const BatchItemInternalTransferSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMITTED'),
          Type.Literal('REMOVED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'status of the batch if internal trasnfer', examples: ['SUCCEEDED'] },
      ),
    ),
    result: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.Integer({ examples: [500001] })),
          message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    feeAmount: Type.Optional(
      Type.Integer({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        examples: [0],
      }),
    ),
    taxAmount: Type.Optional(
      Type.Integer({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        examples: [0],
      }),
    ),
    amountAfterCharges: Type.Optional(
      Type.Integer({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
        examples: [10000],
      }),
    ),
    icanFrom: Type.Optional(
      Type.Integer({ description: 'The Fire account ID of the source account.', examples: [2150] }),
    ),
    icanTo: Type.Optional(
      Type.Integer({
        description: 'The Fire account ID for the fire.com account the funds are sent to.',
        examples: [1002],
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description: 'The amount of funds to send. In cent or pence',
        examples: [10000],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      }),
    ),
    refId: Type.Optional(
      Type.Integer({
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        examples: [123782],
      }),
    ),
  },
  {
    ref: 'BatchItemInternalTransfer',
    description: 'The items contained in an internal transfer batch',
  },
)

export type BatchItemInternalTransfer = Static<typeof BatchItemInternalTransferSchema>

export const BatchItemInternationalTransferSchema = Type.Object(
  {
    batchItemUuid: Type.Optional(
      Type.String({
        description: 'A UUID for this item.',
        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMITTED'),
          Type.Literal('REMOVED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'status of the batch if internal trasnfer', examples: ['SUCCEEDED'] },
      ),
    ),
    result: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.Integer({ examples: [500001] })),
          message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        examples: ['2021-04-04T10:48:53.540Z'],
      }),
    ),
    feeAmount: Type.Optional(
      Type.Integer({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        examples: [0],
      }),
    ),
    taxAmount: Type.Optional(
      Type.Integer({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        examples: [0],
      }),
    ),
    amountAfterCharges: Type.Optional(
      Type.Integer({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
        examples: [10000],
      }),
    ),
    icanFrom: Type.Optional(
      Type.Integer({ description: 'The Fire account ID of the source account.', examples: [2150] }),
    ),
    payeeId: Type.Optional(Type.Integer({ description: 'The ID of the payee', examples: [1234] })),
    amount: Type.Optional(
      Type.Integer({
        description: 'The amount of funds to send. In cent or pence',
        examples: [10000],
      }),
    ),
    paymentReason: Type.Optional(
      Type.String({ description: 'Reason for sending', examples: ['Other'] }),
    ),
    myRef: Type.Optional(
      Type.String({
        description: 'The reference on the transaction.',
        examples: ['Testing a transfer via batch'],
      }),
    ),
    yourRef: Type.Optional(
      Type.String({ description: 'Reference on payee account', examples: ['Testing payee ref'] }),
    ),
  },
  {
    ref: 'BatchItemInternationalTransfer',
    description: 'The items contained in an internal transfer batch',
  },
)

export type BatchItemInternationalTransfer = Static<typeof BatchItemInternationalTransferSchema>

export const AliasSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({ description: 'The alias of the mandate', examples: ['Mandate1'] }),
    ),
  },
  { ref: 'Alias' },
)

export type Alias = Static<typeof AliasSchema>

export const LocalDetailsSchema = Type.Object(
  {
    nsc: Type.Optional(
      Type.String({ description: 'the Sort Code of the account', examples: ['232221'] }),
    ),
    accountNumber: Type.Optional(
      Type.String({ description: 'the account number of the account', examples: ['86449007'] }),
    ),
    bic: Type.Optional(
      Type.String({ description: 'the BIC of the account', examples: ['CPAYIE2D'] }),
    ),
    iban: Type.Optional(
      Type.String({ description: 'the IBAN of the account', examples: ['IE93CPAY99119986449007'] }),
    ),
  },
  { ref: 'LocalDetails' },
)

export type LocalDetails = Static<typeof LocalDetailsSchema>

export const InternationalDetailsSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('REQUESTED'), Type.Literal('LIVE')], {
        description: 'The status associated with the request for international account details.',
      }),
    ),
    swiftCode: Type.Optional(
      Type.String({
        description:
          'The SWIFT reachable BIC on the account (if it has international account details)',
        examples: ['TCCLGB2BXXX'],
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          'The SWIFT reachable IBAN on the account (if it has international account details)',
        examples: ['GB12TCCL1234567887654321'],
      }),
    ),
  },
  { ref: 'InternationalDetails' },
)

export type InternationalDetails = Static<typeof InternationalDetailsSchema>

export const AccountDetailsSchema = Type.Object(
  {
    localDetails: Type.Optional(LocalDetailsSchema),
    internationalDetails: Type.Optional(InternationalDetailsSchema),
  },
  { ref: 'AccountDetails' },
)

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const AccountV2Schema = Type.Object(
  {
    ican: Type.Optional(
      Type.Integer({
        description: 'identifier for the fire.com account (assigned by fire.com)',
        examples: [42],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'the name the user gives to the account to help them identify it.',
        examples: ['Main Account'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency of the account', examples: ['EUR'] }),
    ),
    balance: Type.Optional(
      Type.Integer({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        examples: [23950],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('LIVE'), Type.Literal('BREXIT_MIGRATED')], {
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
      }),
    ),
    accountDetails: Type.Optional(AccountDetailsSchema),
    defaultAccount: Type.Optional(
      Type.Boolean({
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
        examples: [true],
      }),
    ),
    directDebitsAllowed: Type.Optional(
      Type.Boolean({
        description: 'Whether or not direct debits can be set up on this account.',
        examples: [false],
      }),
    ),
    fopOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
        examples: [false],
      }),
    ),
  },
  { ref: 'AccountV2' },
)

export type AccountV2 = Static<typeof AccountV2Schema>

export const StatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status to update the payment request to',
        examples: ['ACTIVE'],
      }),
    ),
  },
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const OrderParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
)
export const OrderByParamParamsSchema = resolver(toStandardSchemaV1(Type.Literal('DATE')))
export const LimitParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Access Token',
}

export const UnauthorisedErrorResponse = { description: 'An error has occurred' }
