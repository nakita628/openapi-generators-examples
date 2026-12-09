import { t } from 'elysia'

export const CurrencySchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: 'EUR', description: 'The three letter code for the currency.' }),
    ),
    description: t.Optional(t.String({ example: 'Euro', description: 'The name of the currency' })),
  },
  { title: 'currency', description: 'The currency.' },
)

export const AccountSchema = t.Object(
  {
    ican: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description: 'identifier for the fire.com account (assigned by fire.com)',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Main Account',
        description: 'the name the user gives to the account to help them identify it.',
      }),
    ),
    colour: t.Optional(
      t.String({ example: 'ORANGE', description: 'Internal Use', deprecated: true }),
    ),
    currency: t.Optional(CurrencySchema),
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 23950,
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['LIVE', 'BREXIT_MIGRATED'], {
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
        default: undefined,
      }),
    ),
    cbic: t.Optional(
      t.String({
        example: 'CPAYIE2D',
        description: 'the BIC of the account (provided if currency is EUR).',
      }),
    ),
    ciban: t.Optional(
      t.String({
        example: 'IE54CPAY99119911111111',
        description: 'the IBAN of the account (provided if currency is EUR).',
      }),
    ),
    cnsc: t.Optional(t.String({ example: '232221', description: 'the Sort Code of the account.' })),
    ccan: t.Optional(
      t.String({ example: '11111111', description: 'the Account Number of the account.' }),
    ),
    defaultAccount: t.Optional(
      t.Boolean({
        example: true,
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      }),
    ),
    directDebitsAllowed: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not direct debits can be set up on this account.',
      }),
    ),
    fopOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      }),
    ),
  },
  { title: 'account' },
)

export const NewAccountSchema = t.Object(
  {
    accountName: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Operating Account',
        description: 'Name to give the new account',
      }),
    ),
    currency: t.Optional(
      t.UnionEnum(['EUR', 'GBP'], {
        description: 'The currency of the new account',
        default: undefined,
      }),
    ),
    acceptFeesAndCharges: t.Optional(
      t.Boolean({ description: 'a field to indicate you accept the fee for a new account' }),
    ),
  },
  { title: 'newAccount' },
)

export const RelatedCardSchema = t.Object(
  {
    cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    provider: t.Optional(t.String()),
    alias: t.Optional(t.String()),
    maskedPan: t.Optional(t.String()),
    embossCardName: t.Optional(t.String()),
    embossBusinessName: t.Optional(t.String()),
    expiryDate: t.Optional(t.Date()),
  },
  { title: 'relatedCard', description: 'Details of the card used (if applicable)' },
)

export const FxTradeSchema = t.Object(
  {
    buyCurrency: t.Optional(
      t.String({ example: 'GBP', description: 'currency which is being bought' }),
    ),
    sellCurrency: t.Optional(
      t.String({ example: 'EUR', description: 'currency which is being sold' }),
    ),
    fixedSide: t.Optional(
      t.String({ example: 'SELL', description: 'type of trade - BUY or SELL' }),
    ),
    buyAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 359,
        description: 'amount of buyCurrency being bought',
      }),
    ),
    sellAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 500,
        description: 'amount of sellCurrency being sold',
      }),
    ),
    rate4d: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 7180,
        description: 'exchange rate',
      }),
    ),
    provider: t.Optional(
      t.String({ example: 'TCC', description: 'The FX provider used to make the trade.' }),
    ),
  },
  { title: 'fxTrade', description: 'Details of the FX trade (if applicable)' },
)

export const BatchItemDetailsSchema = t.Object(
  {
    batchPublicUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'The UUID for this batch.',
      }),
    ),
    batchItemPublicUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'The UUID for this item in the batch.',
      }),
    ),
    batchName: t.Optional(
      t.String({
        example: 'Payroll 2022-11',
        description: 'The optional name given to the batch at creation time.',
      }),
    ),
    jobNumber: t.Optional(
      t.String({
        example: '2018-01-PR',
        description: 'The optional job number given to the batch to link it to your own system.',
      }),
    ),
  },
  {
    title: 'batchItemDetails',
    description: 'Details of the batch run if this transaction was part of a batch.',
  },
)

export const DirectDebitDetailsSchema = t.Object(
  {
    directDebitUuid: t.Optional(
      t.String({
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
        description: 'The UUID for the direct debit payment',
      }),
    ),
    mandateUUid: t.Optional(
      t.String({
        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
        description: 'The UUID for the mandate',
      }),
    ),
    originatorReference: t.Optional(
      t.String({
        example: 'VODA-123456',
        description: 'Set by party who sets up the direct debit.',
      }),
    ),
    originatorName: t.Optional(
      t.String({
        example: 'Vodafone PLC',
        description: 'The creator of the party who sets up the direct debit.',
      }),
    ),
    originatorAlias: t.Optional(
      t.String({
        example: 'Three',
        description: 'The Alias of the party who sets up the direct debit.',
      }),
    ),
    directDebitReference: t.Optional(
      t.String({ example: 'VODA-ABC453-1', description: 'The direct debit reference.' }),
    ),
    originatorLogoUrlSmall: t.Optional(
      t.String({
        example:
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        description: 'URL pointing to a small version of the Originator Logo (if available)',
      }),
    ),
    originatorLogoUrlLarge: t.Optional(
      t.String({
        example:
          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
        description: 'URL pointing to a large version of the Originator Logo (if available)',
      }),
    ),
    mandateReference: t.Optional(
      t.String({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    ),
    mandateUuid: t.Optional(
      t.String({
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
        description: 'The UUID for the mandate',
      }),
    ),
  },
  { title: 'directDebitDetails', description: 'Details of the direct debit (if applicable)' },
)

export const ProprietarySchemeDetailsSchema = t.Array(
  t.Object({
    type: t.Optional(
      t.String({
        example: 'SCT',
        description: 'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
      }),
    ),
    data: t.Optional(
      t.String({
        example: 'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
        description:
          'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
      }),
    ),
  }),
  {
    title: 'proprietarySchemeDetails',
    description:
      'Extra details about the transaction based on the scheme used to make the payment.',
  },
)

export const RelatedPartyFireAccountSchema = t.Object(
  {
    type: t.Optional(t.Literal('FIRE_ACCOUNT')),
    account: t.Optional(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 42,
            description: 'identifier for the fire.com account (assigned by fire.com)',
          }),
        ),
        alias: t.Optional(
          t.String({
            example: 'Main Account',
            description: 'the name the user gives to the account to help them identify it.',
          }),
        ),
        bic: t.Optional(
          t.String({
            example: 'CPAYIE2D',
            description: 'the BIC of the account (provided if currency is EUR).',
          }),
        ),
        iban: t.Optional(
          t.String({
            example: 'IE54CPAY99119911111111',
            description: 'the IBAN of the account (provided if currency is EUR).',
          }),
        ),
        nsc: t.Optional(
          t.String({ example: '232221', description: 'the Sort Code of the account.' }),
        ),
        accountNumber: t.Optional(
          t.String({ example: '11111111', description: 'the Account Number of the account.' }),
        ),
      }),
    ),
  },
  { title: 'relatedPartyFireAccount' },
)

export const RelatedPartyExternalAccountSchema = t.Object(
  {
    type: t.Optional(t.Literal('EXTERNAL_ACCOUNT')),
    account: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        alias: t.Optional(
          t.String({
            example: 'Main Account',
            description: 'the name the user gives to the account to help them identify it.',
          }),
        ),
        nsc: t.Optional(
          t.String({ example: '232221', description: 'the Sort Code of the account.' }),
        ),
        accountNumber: t.Optional(
          t.String({ example: '11111111', description: 'the Account Number of the account.' }),
        ),
        bic: t.Optional(
          t.String({
            example: 'CPAYIE2D',
            description: 'the BIC of the account (provided if currency is EUR).',
          }),
        ),
        iban: t.Optional(
          t.String({
            example: 'IE54CPAY99119911111111',
            description: 'the IBAN of the account (provided if currency is EUR).',
          }),
        ),
      }),
    ),
  },
  { title: 'relatedPartyExternalAccount' },
)

export const RelatedPartyPayeeSchema = t.Object(
  {
    type: t.Optional(t.Literal('WITHDRAWAL_ACCOUNT')),
    account: t.Optional(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 123,
            description: 'The ID of the payee.',
          }),
        ),
        alias: t.Optional(
          t.String({ example: 'Smyth and Co.', description: 'The name of the payee.' }),
        ),
        nsc: t.Optional(
          t.String({
            example: '991199',
            description: 'The sort code of the payee (for GBP payments)',
          }),
        ),
        accountNumber: t.Optional(
          t.String({
            example: '00000000',
            description: 'The account number of the payee (for GBP payments)',
          }),
        ),
        bic: t.Optional(
          t.String({ example: 'CPAYIE2D', description: 'The BIC of the payee (for EUR payments)' }),
        ),
        iban: t.Optional(
          t.String({
            example: 'IE76CPAY99119900000000',
            description: 'The IBAN of the payee (for EUR payments)',
          }),
        ),
      }),
    ),
  },
  { title: 'relatedPartyPayee' },
)

export const RelatedPartyCardPaymentSchema = t.Object(
  {
    type: t.Optional(t.UnionEnum(['CARD_MERCHANT', 'CARD_ATM'], { default: undefined })),
    cardMerchant: t.Optional(
      t.Object({
        acquirerIdDe32: t.Optional(t.String({ example: 6011329 })),
        additionalAmtDe54: t.Optional(t.String()),
        authCodeDe38: t.Optional(t.String({ example: '177449' })),
        billAmt: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1000 }),
        ),
        billCcy: t.Optional(t.String({ example: '978' })),
        expiryDate: t.Optional(t.String()),
        mccCode: t.Optional(t.String({ example: '5521' })),
        merchIdDe42: t.Optional(t.String({ example: 13152429 })),
        merchNameDe43: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
        posDataDe61: t.Optional(t.String({ example: 1000030037299999 })),
        posTermnlDe41: t.Optional(t.String({ example: '80266721' })),
        posDataDe22: t.Optional(t.String({ example: '051' })),
        procCode: t.Optional(t.String({ example: '000000' })),
        respCodeDe39: t.Optional(t.String({ example: '00' })),
        retRefNoDe37: t.Optional(t.String({ example: 10900006720 })),
        statusCode: t.Optional(t.String({ example: '00' })),
        token: t.Optional(t.String({ example: '976307363' })),
        txnAmt4d: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000 }),
        ),
        txnCcy: t.Optional(t.String({ example: '978' })),
        txnCtry: t.Optional(t.String({ example: 'IRL' })),
        txnDesc: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
        txnStatCode: t.Optional(t.String({ example: 'A' })),
        txnType: t.Optional(t.String({ example: 'A' })),
        additionalDataDe48: t.Optional(t.String({ example: '010X610500000' })),
        authorisedByGps: t.Optional(t.String({ example: 'N' })),
        avsResult: t.Optional(t.String({ example: 'N' })),
        mtId: t.Optional(t.String({ example: '0100' })),
        recordDataDe120: t.Optional(t.String()),
        additionalDataDe124: t.Optional(t.String()),
      }),
    ),
  },
  { title: 'relatedPartyCardPayment' },
)

export const RelatedPartySchema = t.Union(
  [
    RelatedPartyFireAccountSchema,
    RelatedPartyExternalAccountSchema,
    RelatedPartyPayeeSchema,
    RelatedPartyCardPaymentSchema,
  ],
  {
    title: 'relatedParty',
    description: 'Details of the related third party involved in the transaction.',
  },
)

export const TransactionSchema = t.Object(
  {
    txnId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 30157,
        description:
          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
      }),
    ),
    refId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 26774,
        description: 'The id of the transaction.',
      }),
    ),
    ican: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1951,
        description:
          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    amountBeforeCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description: 'Amount of the transaction before the fees and taxes were applied.',
      }),
    ),
    feeAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'The amount of the fee, if any.',
      }),
    ),
    taxAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
      }),
    ),
    amountAfterCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5000,
        description:
          'Net amount lodged or taken from the account after fees and charges were applied.',
      }),
    ),
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8500,
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      }),
    ),
    myRef: t.Optional(
      t.String({
        example: 'Transfer to main account',
        description: 'The comment/reference on the transaction',
      }),
    ),
    yourRef: t.Optional(
      t.String({
        example: 'From John Smith',
        description:
          'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
      }),
    ),
    date: t.Optional(
      t.Date({ example: '2021-04-13T11:06:32.437Z', description: 'Date of the transaction' }),
    ),
    paymentRequestPublicCode: t.Optional(
      t.String({
        example: '1abcdefg',
        description: '(FOP payments only) The FOP Payment Code that was used to make this payment.',
      }),
    ),
    card: t.Optional(RelatedCardSchema),
    type: t.Optional(
      t.String({
        example: 'WITHDRAWAL',
        description:
          'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
      }),
    ),
    dateAcknowledged: t.Optional(t.Date({ example: '2021-04-13T11:06:32.437Z' })),
    fxTradeDetails: t.Optional(FxTradeSchema),
    batchItemDetails: t.Optional(BatchItemDetailsSchema),
    directDebitDetails: t.Optional(DirectDebitDetailsSchema),
    proprietarySchemeDetails: t.Optional(ProprietarySchemeDetailsSchema),
    relatedParty: t.Optional(RelatedPartySchema),
    eventUuid: t.Optional(
      t.String({
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
        description: 'An internal Fire reference for the transaction (UUID)',
      }),
    ),
  },
  { title: 'transaction' },
)

export const AccessTokenSchema = t.Object(
  {
    businessId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 248,
        description: 'The business ID for the business.',
      }),
    ),
    apiApplicationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 433,
        description: 'The ID of the application you are using.',
      }),
    ),
    expiry: t.Optional(
      t.Date({
        example: '2020-10-22T07:48:56.460Z',
        description: 'The expiry date and time for this token (ISO-8601).',
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), {
        example: ['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS'],
        description:
          'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
      }),
    ),
    accessToken: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The App Bearer Access Token you can use in further API calls.',
      }),
    ),
  },
  { title: 'accessToken' },
)

export const ApplicationSchema = t.Object(
  {
    applicationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2404,
        description: 'This is the ID number of the API application',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Account Information Test',
        description: 'This is the name given to the API application by the fire.com user',
      }),
    ),
    clientId: t.Optional(
      t.String({
        example: 'G0919C06D23D-362A-H5D3-E76D8687D6AE',
        description: 'This is the ID of client associated with the application',
      }),
    ),
    refreshToken: t.Optional(
      t.String({
        example: '9C332CF3-1687-4548-8E0E-55E4F0599800',
        description: 'This is the refresh token associated with the application',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'This is whether or not the application is enabled for usage' }),
    ),
    numberOfApprovalsRequired: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
      }),
    ),
    numberOfPaymentApprovalsRequired: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
      }),
    ),
    numberOfPayeeApprovalsRequired: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
      }),
    ),
    isPayeeCheckEnabled: t.Optional(
      t.Boolean({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
    ),
  },
  { title: 'apiApplication' },
)

export const AspspSchema = t.Object(
  {
    aspspUuid: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The UUID associated with the ASPSP / bank.',
      }),
    ),
    alias: t.Optional(
      t.String({ example: 'Demo Bank', description: 'The name of the ASPSP / bank.' }),
    ),
    logoUrl: t.Optional(
      t.String({
        example: 'https://assets.fire.com/pisp/demo.svg',
        description: "A link to the ASPSP / bank's logo in SVG format.",
      }),
    ),
    country: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              example: 'GB',
              description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
            }),
          ),
          description: t.Optional(
            t.String({ example: 'United Kingdom', description: 'The name of the country' }),
          ),
        },
        { title: 'country' },
      ),
    ),
    currency: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'EUR', description: 'The three letter code for the currency.' }),
          ),
          description: t.Optional(
            t.String({ example: 'Euro', description: 'The name of the currency' }),
          ),
        },
        { title: 'currency', description: 'The currency.' },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the ASPSP / bank was created.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the ASPSP / bank was last updated.',
      }),
    ),
  },
  { title: 'aspsp' },
)

export const NewBatchItemResponseSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'fba4a76a-ce51-4fc1-b562-98ec01299e4d',
        description:
          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
      }),
    ),
  },
  { title: 'newBatchItemResponse' },
)

export const ApiErrorSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 50051,
        description: 'Error Code',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Sorry, we are unable to proceed with your request.',
        description: 'The error message',
      }),
    ),
  },
  { title: 'apiError' },
)

export const BatchApproverSchema = t.Object(
  {
    approvals: t.Optional(
      t.Array(
        t.Object({
          userId: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3138,
              description: 'User id assigned by fire.com',
            }),
          ),
          emailAddress: t.Optional(
            t.String({ example: 'jane.doe@example.com', description: 'User email address' }),
          ),
          firstName: t.Optional(t.String({ example: 'Jane' })),
          lastName: t.Optional(t.String({ example: 'Doe' })),
          mobileNumber: t.Optional(t.String({ example: 353871234567 })),
          status: t.Optional(t.String({ example: 'PENDING_APPROVAL' })),
          lastUpdated: t.Optional(
            t.Date({
              example: '2021-04-04T10:48:53.540Z',
              description:
                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
            }),
          ),
        }),
      ),
    ),
  },
  { title: 'batchApprovers' },
)

export const AuthenticationDataSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The Client ID for this API Application',
      }),
    ),
    refreshToken: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The Refresh Token for this API Application',
      }),
    ),
    nonce: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 728345638475,
        description:
          'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
      }),
    ),
    grantType: t.Optional(
      t.Literal('AccessToken', {
        description:
          'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
      }),
    ),
    clientSecret: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description:
          'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
      }),
    ),
  },
  { title: 'authentication' },
)

export const BatchItemBankTransferSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['Submitted', 'Removed', 'Suceeded', 'Failed'], { default: undefined }),
    ),
    result: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
          ),
          message: t.Optional(t.String({ example: 'SUCCESS' })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    ),
    myRef: t.Optional(
      t.String({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    ),
    yourRef: t.Optional(
      t.String({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    ),
    refId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123782,
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      }),
    ),
    payeeType: t.Optional(
      t.UnionEnum(['ACCOUNT_DETAILS', 'PAYEE_ID'], {
        description: 'The type of payee information',
        default: undefined,
      }),
    ),
    payeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1234567,
        description: 'The ID for the named payee',
      }),
    ),
    destIban: t.Optional(
      t.String({
        example: 'IE63CPAYXXXXXXX792562',
        description: "The IBAN for the payee's account",
      }),
    ),
    destAccountHolderName: t.Optional(
      t.String({ example: 'John Doe', description: "The payee's name" }),
    ),
    payeeCheckStatus: t.Optional(
      t.UnionEnum(['FULL_MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNABLE_TO_MATCH'], {
        description: 'The status of the VoP check for this payee',
        default: undefined,
      }),
    ),
    payeeCheckPartialMatchName: t.Optional(
      t.String({
        example: 'John do',
        description:
          'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
      }),
    ),
  },
  { title: 'batchItem' },
)

export const PayeeCheckSchema = t.Object(
  {
    countFullMatch: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    ),
    countPartialMatch: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    ),
    countNoMatch: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    countUnableToMatch: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of payees on which a VoP check was not completed',
      }),
    ),
    countPending: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of payees awaiting a VoP check result',
      }),
    ),
  },
  { title: 'payeeChecks' },
)

export const BatchSchema = t.Object(
  {
    batchUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'], {
        description: 'The type of the batch - can be one of the listed enums',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'PENDING_APPROVAL',
          'REJECTED',
          'COMPLETE',
          'OPEN',
          'CANCELLED',
          'PENDING_PARENT_BATCH_APPROVAL',
          'READY_FOR_PROCESSING',
          'PROCESSING',
        ],
        { example: 'COMPLETE', description: 'status of the batch object', default: undefined },
      ),
    ),
    sourceName: t.Optional(
      t.String({
        example: 'Payment API',
        description:
          'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
      }),
    ),
    batchName: t.Optional(
      t.String({
        example: 'January 2018 Payroll',
        description: 'An optional name you give to the batch at creation time',
      }),
    ),
    jobNumber: t.Optional(
      t.String({
        example: '2018-01-PR',
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
      }),
    ),
    callbackUrl: t.Optional(
      t.String({
        example: 'https://my.webserver.com/cb/payroll',
        description: 'An optional POST URL that all events for this batch will be sent to.',
      }),
    ),
    currency: t.Optional(
      t.String({
        example: 'EUR, GBP, USD',
        description: 'All payments in the batch must be the same currency.',
      }),
    ),
    numberOfItemsSubmitted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the number of items in the batch',
      }),
    ),
    valueOfItemsSubmitted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'A sum of the value of items in the batch. Specified in pence or cent.',
      }),
    ),
    numberOfItemsFailed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Once processed, a count of the number of items that didn’t process successfully.',
      }),
    ),
    valueOfItemsFailed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
      }),
    ),
    numberOfItemsSucceeded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Once processed, a count of the number of items that processed successfully.',
      }),
    ),
    valueOfItemsSucceeded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description:
          'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
    payeeChecks: t.Optional(PayeeCheckSchema),
  },
  { title: 'batch' },
)

export const NewCardResponseSchema = t.Object(
  {
    cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 51 })),
    maskedPan: t.Optional(t.String({ example: '537455******1111' })),
    expiryDate: t.Optional(t.Date({ example: '2019-01-31T00:00:00.000Z' })),
    status: t.Optional(
      t.UnionEnum(['CREATED_ACTIVE', 'CREATED_INACTIVE'], {
        example: 'CREATED_ACTIVE',
        default: undefined,
      }),
    ),
  },
  { title: 'newCardResponse' },
)

export const NewCardSchema = t.Object(
  {
    userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3245 })),
    cardPin: t.Optional(t.String({ example: 5345 })),
    eurIcan: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2150 })),
    gbpIcan: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2152 })),
    addressType: t.Optional(
      t.UnionEnum(['HOME', 'BUSINESS'], { example: 'BUSINESS', default: undefined }),
    ),
    acceptFeesAndCharges: t.Optional(t.Boolean({ example: true })),
  },
  { title: 'newCard' },
)

export const CardSchema = t.Object(
  {
    blocked: t.Optional(
      t.Boolean({ example: false, description: 'Whether the card is blocked or not' }),
    ),
    cardId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 51,
        description: 'card id assigned by fire.com',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2017-01-19T16:38:15.803Z',
        description: 'The date-time the card was created',
      }),
    ),
    emailAddress: t.Optional(
      t.String({ example: 'user@example.com', description: 'card user email address' }),
    ),
    expiryDate: t.Optional(
      t.Date({ example: '2019-01-31T00:00:00.000Z', description: 'card expiry date' }),
    ),
    firstName: t.Optional(t.String({ example: 'John', description: 'card user first name' })),
    lastName: t.Optional(t.String({ example: 'Doe', description: 'card user last name' })),
    eurIcan: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2150,
        description: 'identifier for the eur fire.com account (assigned by fire.com)',
      }),
    ),
    gbpIcan: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2152,
        description: 'identifier for the gbp fire.com account (assigned by fire.com)',
      }),
    ),
    maskedPan: t.Optional(
      t.String({ example: '537455******1111', description: 'card number (masked)' }),
    ),
    provider: t.Optional(
      t.Literal('MASTERCARD', { example: 'MASTERCARD', description: 'card provider' }),
    ),
    status: t.Optional(
      t.UnionEnum(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED'], {
        example: 'LIVE',
        description: 'card status',
        default: undefined,
      }),
    ),
    statusReason: t.Optional(
      t.UnionEnum(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED'], {
        example: 'LOST_CARD',
        description: 'reason for card status',
        default: undefined,
      }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3138,
        description: 'card user id assigned by fire.com',
      }),
    ),
  },
  { title: 'card' },
)

export const CountrySchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: 'GB',
        description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
      }),
    ),
    description: t.Optional(
      t.String({ example: 'United Kingdom', description: 'The name of the country' }),
    ),
  },
  { title: 'country' },
)

export const DirectDebitSchema = t.Object(
  {
    directDebitUuid: t.Optional(
      t.String({
        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
        description: 'The UUID for the direct debit payment',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'RECEIVED',
          description:
            "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['FIRST_COLLECTION', 'ONGOING_COLLECTION', 'REPRESENTED_COLLECTION', 'FINAL_COLLECTION'],
        {
          example: 'FIRST_COLLECTION',
          description: 'The type of the direct debit.',
          default: undefined,
        },
      ),
    ),
    mandateUUid: t.Optional(
      t.String({
        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
        description: 'The UUID for the mandate',
      }),
    ),
    originatorReference: t.Optional(
      t.String({
        example: 'VODA-123456',
        description: 'Set by party who sets up the direct debit.',
      }),
    ),
    originatorName: t.Optional(
      t.String({
        example: 'Vodafone PLC',
        description: 'The creator of the party who sets up the direct debit.',
      }),
    ),
    originatorAlias: t.Optional(
      t.String({
        example: 'Three',
        description: 'The Alias of the party who sets up the direct debit.',
      }),
    ),
    directDebitReference: t.Optional(
      t.String({ example: 'VODA-ABC453-1', description: 'The direct debit reference.' }),
    ),
    targetIcan: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description: 'The ican of your fire account that the money was taken from',
      }),
    ),
    targetPayeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 12,
        description: 'The payee that was created when the DD was processed',
      }),
    ),
    isDDIC: t.Optional(
      t.Boolean({
        example: false,
        description:
          'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Value of the payment',
      }),
    ),
    schemeRejectReason: t.Optional(
      t.String({
        example: 'eg. Instruction cancelled by payer',
        description: 'Reason why rejected',
      }),
    ),
    schemeRejectReasonCode: t.Optional(
      t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B'], {
        example: 'for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B',
        description:
          'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
        default: undefined,
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
    ),
  },
  { title: 'directDebit' },
)

export const DirectDebitByMandateUUIDSchema = t.Object(
  {
    mandateUuid: t.Optional(
      t.String({
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
        description: 'The UUID for the mandate',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'RECEIVED',
          description:
            "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
          default: undefined,
        },
      ),
    ),
    originatorReference: t.Optional(
      t.String({
        example: 'VODA-123456',
        description: 'Set by party who sets up the direct debit.',
      }),
    ),
    originatorName: t.Optional(
      t.String({
        example: 'Vodafone PLC',
        description: 'The creator of the party who sets up the direct debit.',
      }),
    ),
    originatorAlias: t.Optional(
      t.String({
        example: 'Vodafone PLC Alias',
        description: 'The alias of the party who sets up the direct debit.',
      }),
    ),
    originatorLogoUrlSmall: t.Optional(
      t.String({
        example: 'originatorLogoSmall',
        description: 'Logo url from party who sets up the direct debit.',
      }),
    ),
    originatorLogoUrlLarge: t.Optional(
      t.String({
        example: 'originatorLogoLarge',
        description: 'Logo url from party who sets up the direct debit.',
      }),
    ),
    mandateReference: t.Optional(
      t.String({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    ),
    alias: t.Optional(t.String({ example: 'Vodaphone', description: 'The name of the alias' })),
    targetIcan: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Identifier for the fire.com account (assigned by fire.com)',
      }),
    ),
    numberOfDirectDebitCollected: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of direct debits collected',
      }),
    ),
    valueOfDirectDebitCollected: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The value of direct debits collected',
      }),
    ),
    latestDirectDebitAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The value of largest direct debit collected',
      }),
    ),
    latestDirectDebitDate: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'The date of latest direct debit collected',
      }),
    ),
    fireRejectionReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
          description: 'Rejection reason if transaction is rejected',
          default: undefined,
        },
      ),
    ),
    schemeRejectReason: t.Optional(
      t.String({
        example: 'eg. Instruction cancelled by payer',
        description: 'Reason why rejected',
      }),
    ),
    schemeRejectReasonCode: t.Optional(
      t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 'B', 'C', 'F', 'G', 'H', 'O', 'K'], {
        example: 'for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K',
        description:
          'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
        default: undefined,
      }),
    ),
    fireCancelReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'REFRER_TO_CUSTOMER', description: 'Reason why canceled', default: undefined },
      ),
    ),
    schemeCancelReason: t.Optional(
      t.String({
        example: 'e.g. Instruction cancelled by payer',
        description: 'Reason for cancelation',
      }),
    ),
    schemeCancelReasonCode: t.Optional(
      t.String({
        example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
    ),
    dateRejected: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was rejected. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCompleted: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCancelled: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      }),
    ),
  },
  { title: 'directDebitByMandateUUID' },
)

export const InternalTransferBatchItemSchema = t.Object(
  {
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2001,
        description: 'The account ID for the fire.com account the funds are taken from',
      }),
    ),
    icanTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3221,
        description: 'The account ID for the fire.com account the funds are directed to',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'Moving funds to Operating Account',
        description: 'The reference on the transaction',
      }),
    ),
  },
  { title: 'batchItemInternalTransfer' },
)

export const InternationalTransferBatchItemSchema = t.Object(
  {
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    ),
    payeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 15002,
        description: 'The ID of the existing payee',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 500,
        description:
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    myRef: t.Optional(
      t.String({
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    ),
    yourRef: t.Optional(
      t.String({
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
    ),
    paymentReason: t.Optional(
      t.String({
        example: 'Invoice Payment, Salary/Dividend Payment',
        description:
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      }),
    ),
  },
  { title: 'batchItemInternationalTransferMode1' },
)

export const MandateSchema = t.Object(
  {
    mandateUuid: t.Optional(
      t.String({
        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
        description: 'The UUID for the mandate',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'RECIEVED',
          description:
            "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
          default: undefined,
        },
      ),
    ),
    originatorReference: t.Optional(
      t.String({
        example: 'VODA-123456',
        description: 'Set by party who sets up the direct debit.',
      }),
    ),
    originatorName: t.Optional(
      t.String({
        example: 'Vodafone PLC',
        description: 'The creator of the party who sets up the direct debit.',
      }),
    ),
    originatorAlias: t.Optional(
      t.String({ example: 'Vodaphone PLC', description: 'The name of the alias' }),
    ),
    originatorLogoUrlSmall: t.Optional(
      t.String({
        example: 'originatorLogoSmall',
        description: 'Logo url from party who sets up the direct debit.',
      }),
    ),
    originatorLogoUrlLarge: t.Optional(
      t.String({
        example: 'originatorLogoLarge',
        description: 'Logo url from party who sets up the direct debit.',
      }),
    ),
    mandateReference: t.Optional(
      t.String({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
    ),
    alias: t.Optional(t.String({ example: 'Vodaphone', description: 'The name of the alias' })),
    targetIcan: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Identifier for the fire.com account (assigned by fire.com)',
      }),
    ),
    numberOfDirectDebitCollected: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of direct debits collected',
      }),
    ),
    valueOfDirectDebitCollected: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The value of direct debits collected',
      }),
    ),
    latestDirectDebitAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'The value of largest direct debit collected',
      }),
    ),
    latestDirectDebitDate: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'The date of latest direct debit collected',
      }),
    ),
    fireRejectionReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
          description: 'Rejection reason if transaction is rejected',
          default: undefined,
        },
      ),
    ),
    schemeCancelReason: t.Optional(
      t.String({
        example: 'e.g. Instruction cancelled by payer',
        description: 'Reason for cancelation',
      }),
    ),
    schemeCancelReasonCode: t.Optional(
      t.String({
        example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
        description:
          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCompleted: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      }),
    ),
    dateCancelled: t.Optional(
      t.Date({
        example: '2016-12-15T22:56:05.937Z',
        description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      }),
    ),
  },
  { title: 'mandate' },
)

export const MobileApplicationSchema = t.Object(
  {
    businessUserId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '14059',
        description: 'Business user ID',
      }),
    ),
    mobileApplicationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '18967',
        description: 'Mobile application id for user.',
      }),
    ),
    clientID: t.Optional(
      t.String({
        example: 'EBB10F29-A653-4DBA-9C8C-BA79F72F78B0',
        description: 'Client ID of user.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT'], {
        description: 'Status of user',
        default: undefined,
      }),
    ),
    deviceName: t.Optional(
      t.UnionEnum(['iPhone', 'Android', 'Other'], {
        description: 'type of device.',
        default: undefined,
      }),
    ),
    OS: t.Optional(
      t.UnionEnum(['Android', 'IOS', 'OTHER'], {
        description: 'Operating system of device.',
        default: undefined,
      }),
    ),
    deviceOSVersion: t.Optional(
      t.String({ example: '14.4', description: 'OS version for device.' }),
    ),
  },
  { title: 'mobileApplication' },
)

export const NewApiApplicationSchema = t.Object(
  {
    applicationName: t.Optional(
      t.String({
        example: 'Batch Processing API',
        description: 'A name for the API Application to help you identify it',
      }),
    ),
    numberOfPaymentApprovalsRequired: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of approvals required to process a payment in a batch',
      }),
    ),
    numberOfPayeeApprovalsRequired: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of approvals required to create a payee in a batch',
      }),
    ),
    isPayeeCheckEnabled: t.Optional(
      t.Boolean({
        description:
          'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), {
        example: ['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS'],
        description: 'The list of permissions required',
      }),
    ),
  },
  { title: 'newApiApplication' },
)

export const NewBatchResponseSchema = t.Object(
  {
    batchUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
  },
  { title: 'newBatchResponse' },
)

export const NewBatchSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['BANK_TRANSFER', 'INTERNAL_TRANSFER', 'INTERNATIONAL_TRANSFER'], {
        description: 'The type of the batch - can be one of the listed 3',
        default: undefined,
      }),
    ),
    currency: t.Optional(
      t.String({
        example: 'EUR',
        description:
          '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
      }),
    ),
    batchName: t.Optional(
      t.String({
        example: 'January 2018 Payroll',
        description: 'An optional name you give to the batch at creation time.',
      }),
    ),
    jobNumber: t.Optional(
      t.String({
        example: '2022-01-PR',
        description:
          'An optional job number you can give to the batch to help link it to your own system.',
      }),
    ),
    callbackUrl: t.Optional(
      t.String({
        example: 'https://my.webserver.com/cb/payroll',
        description: 'An optional POST URL that all events for this batch will be sent to.',
      }),
    ),
    isInstant: t.Optional(
      t.Boolean({
        example: true,
        description:
          'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
      }),
    ),
  },
  { title: 'newBatch' },
)

export const OrderDetailsSchema = t.Object(
  {
    merchantNumber: t.Optional(
      t.String({ example: '1234567', description: 'Your Merchant Number (if applicable).' }),
    ),
    orderId: t.Optional(
      t.String({
        example: '6c28a47d-4502-4111',
        description:
          'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
      }),
    ),
    productId: t.Optional(
      t.String({
        example: 'ZFDAA-1221',
        description: 'Use this field to store a product id for the transaction (for example).',
      }),
    ),
    customerNumber: t.Optional(
      t.String({
        example: '123645',
        description: 'Use this field to store a customer number for the transaction (for example).',
      }),
    ),
    variableReference: t.Optional(
      t.String({
        example: 'John Doe',
        description:
          'Use this field to store any other reference for the transaction (for example, a phone number).',
      }),
    ),
    comment1: t.Optional(
      t.String({
        example: 'Additional comments about the transaction',
        description: 'This is your own comment for the transaction.',
      }),
    ),
    comment2: t.Optional(
      t.String({
        example: 'Additional comments about the transaction',
        description: 'This is your own comment for the transaction.',
      }),
    ),
    merchantCustomerIdentification: t.Optional(
      t.String({
        example: 'CustNum-303863544',
        description: 'This is a reference you use to uniquely identify each of your customers.',
      }),
    ),
    deliveryAddressLine1: t.Optional(
      t.String({
        example: '12 The Street',
        description: 'The first line of the delivery address.',
      }),
    ),
    deliveryAddressLine2: t.Optional(
      t.String({ example: 'The Way', description: 'The second line of the delivery address.' }),
    ),
    deliveryCity: t.Optional(t.String({ example: 'London', description: 'Delivery address city' })),
    deliveryPostCode: t.Optional(
      t.String({ example: 'EC15155', description: 'Delivery address post code' }),
    ),
    deliveryCountry: t.Optional(
      t.String({ example: 'GB', description: '2-digit code for the country' }),
    ),
  },
  { title: 'orderDetails' },
)

export const NewPaymentRequestSchema = t.Object(
  {
    currency: t.UnionEnum(['EUR', 'GBP'], {
      description:
        'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
      default: undefined,
    }),
    type: t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
    icanTo: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 42,
      description:
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
    }),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    myRef: t.String({ example: 'Fees', description: 'An internal description of the request.' }),
    description: t.String({
      example: 'Gym Fees Oct 2020',
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
    }),
    maxNumberPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      }),
    ),
    expiry: t.Optional(
      t.Date({
        example: '2020-10-22T07:48:56.460Z',
        description:
          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
      }),
    ),
    returnUrl: t.Optional(
      t.String({
        example: 'https://example.com/callback',
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
      }),
    ),
    orderDetails: t.Optional(OrderDetailsSchema),
    collectFields: t.Optional(
      t.String({
        example: 'ADDRESS|REFERENCE|COMMENT1',
        description:
          "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      }),
    ),
    mandatoryFields: t.Optional(
      t.String({
        example: 'ADDRESS|REFERENCE|COMMENT1',
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      }),
    ),
    additionalFields: t.Optional(
      t.String({
        example: 'ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2',
        description:
          'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
      }),
    ),
  },
  { title: 'newPaymentRequest' },
)

export const PayeeSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 742,
        description: 'Identifier for the fire.com payee bank account (assigned by fire.com).',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    status: t.Optional(
      t.UnionEnum(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED'], {
        example: 'LIVE',
        description:
          "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
        default: undefined,
      }),
    ),
    accountName: t.Optional(
      t.String({
        example: 'Joe',
        description:
          'The alias attributed to the payee, usually set by the user when creating the payee.',
      }),
    ),
    accountHolderName: t.Optional(
      t.String({ example: 'Joe Bloggs', description: 'The name on the payee bank account.' }),
    ),
    bic: t.Optional(
      t.String({
        example: 'BOFIIE2DXXX',
        description: 'The BIC of the account if currency is EUR.',
      }),
    ),
    iban: t.Optional(
      t.String({
        example: 'IE86BOFI90535211111111',
        description: 'The IBAN of the account if currency is EUR.',
      }),
    ),
    nsc: t.Optional(
      t.String({
        example: '998822',
        description: 'The Sort Code of the account if currency is GBP.',
      }),
    ),
    accountNumber: t.Optional(
      t.String({
        example: '12345678',
        description: 'The Account Number of the account if currency is GBP.',
      }),
    ),
    combinedAccountNumbers: t.Optional(
      t.String({
        description: 'BIC and IBAN for domestic payees. Account numbers for international payees',
      }),
    ),
    createdBy: t.Optional(
      t.UnionEnum(
        [
          'CUSTOMER',
          'LODGEMENT',
          'DIRECT_DEBIT',
          'OPEN_BANKING',
          'FIRE_OPEN_PAYMENT',
          'FIRE_DIRECT',
          'PAYMENT_ORIGINATING_OVERSEAS',
        ],
        {
          example: 'CUSTOMER',
          description: 'The creation source of the payee.',
          default: undefined,
        },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date the payee was created. ISO Date Time.',
      }),
    ),
    sepaInstReachable: t.Optional(
      t.Boolean({
        description:
          "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
      }),
    ),
  },
  { title: 'payee' },
)

export const ToSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['FIRE_ACCOUNT', 'WITHDRAWAL_ACCOUNT'], {
        example: 'FIRE_ACCOUNT',
        description: 'the type of destination account.',
        default: undefined,
      }),
    ),
    account: t.Optional(RelatedPartyFireAccountSchema),
  },
  { title: 'to' },
)

export const PaymentRequestPaymentSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
    ),
    paymentRequestCode: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        example: '1234abcd',
        description: 'The code that was returned when you created the payment request.',
      }),
    ),
    transactionType: t.Optional(
      t.UnionEnum(['REFUND_REQUEST', 'PAYMENT'], {
        description: 'The type of payment request payment',
        default: undefined,
      }),
    ),
    endToEndId: t.Optional(
      t.String({
        example: 'FIRE1234567890',
        description: 'The unique Open Banking payment ID assigned to this payment.',
      }),
    ),
    paymentUuid: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'A unique id for the transaction.',
      }),
    ),
    relatedPaymentUuid: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The original payment that this payment is linked to',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'AWAITING_AUTHORISATION',
          'AUTHORISED',
          'AWAITING_MULTI_AUTHORISATION',
          'NOT_AUTHORISED',
          'SETTLED',
          'REJECTED',
          'ACCEPTED',
          'RECEIVED',
          'FUNDS_CONFIRMED',
        ],
        { description: 'The status of the transaction', default: undefined },
      ),
    ),
    reason: t.Optional(
      t.String({ example: 'Gym Closed for repairs.', description: 'The reason for the refund.' }),
    ),
    amountBeforeCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    feeAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description: 'The fee for the payment',
      }),
    ),
    amountAfterCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    myRef: t.Optional(
      t.String({ example: 'Fees', description: 'An internal description of the request.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Gym Fees Oct 2020',
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      }),
    ),
    returnUrl: t.Optional(
      t.String({
        example: 'https://example.com/callback',
        description:
          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
      }),
    ),
    webhookUrl: t.Optional(
      t.String({
        example: 'https://example.com/webhook',
        description:
          'A URL to be called in the background with the details of the payment after the payment is complete',
      }),
    ),
    relatedAccountTxnId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 41234,
        description: 'The ID of the related transaction in your fire account.',
      }),
    ),
    relatedPayeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 41234,
        description: 'The ID of the payee making the payment.',
      }),
    ),
    dateFundsReceived: t.Optional(
      t.Date({
        example: '2020-10-22T07:48:56.460Z',
        description: 'The date the funds were received into your fire account.',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2020-10-22T07:48:56.460Z',
        description: 'This is the date the payment was initiated.',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date payment was last updated.',
      }),
    ),
    orderDetails: t.Optional(OrderDetailsSchema),
    to: t.Optional(ToSchema),
    bank: t.Optional(AspspSchema),
    domesticPaymentId: t.Optional(
      t.String({
        example: 'sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf',
        description: 'The ID assigned by the ASPSP to this payment.',
      }),
    ),
    allowFopReceipt: t.Optional(
      t.Boolean({
        example: true,
        description: 'whether or not a receipt option was offered to the payer.',
      }),
    ),
  },
  { title: 'paymentRequestPayment' },
)

export const PaymentRequestResponseSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        example: '1234abcd',
        description:
          'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
      }),
    ),
    type: t.Optional(
      t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created.' }),
    ),
  },
  { title: 'newPaymentRequestResponse' },
)

export const PaymentRequestSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: '1234abcd', description: 'The code of the payment request called' }),
    ),
    type: t.Optional(t.String({ example: 'OTHER', description: 'The type of Payment Request' })),
    direction: t.Optional(
      t.String({ example: 'SENT', description: 'The direction of the payment request' }),
    ),
    status: t.Optional(
      t.String({ example: 'ACTIVE', description: 'The status of the payment request' }),
    ),
    currency: t.Optional(
      t.String({ example: 'GBP', description: 'The currency the payment request was sent in' }),
    ),
    accountName: t.Optional(
      t.String({
        example: 'Sterling Account',
        description: 'The account associated with the payment request',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description: 'The amount of funds associated with the payment request',
      }),
    ),
    description: t.Optional(
      t.String({ example: 'test', description: 'The description added to the payment request' }),
    ),
    myRef: t.Optional(
      t.String({ example: 'test', description: 'The reference added to the payment request' }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2019-08-22T07:48:56.460Z',
        description: 'The date that the payment request was created',
      }),
    ),
    icanTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1234,
        description: 'The ican associated with the payment request',
      }),
    ),
    orderDetails: t.Optional(OrderDetailsSchema),
    countTimesViewedPaymentDetailsPage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the Payment Details page was viewed',
      }),
    ),
    countTimesViewedSelectBankPage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the Select Bank page was viewed',
      }),
    ),
    countTimesViewedConsentPage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the Consent page was viewed',
      }),
    ),
    countTimesViewedResponsePage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the Response page was viewed',
      }),
    ),
    countTimesConsented: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the payment request was consented to',
      }),
    ),
    countTimesAuthorised: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the payment request was authorised',
      }),
    ),
    totalAmountAuthorised: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The amount the payment request was authorised for',
      }),
    ),
    countTimesPaid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of the times the payment request was paid',
      }),
    ),
    totalAmountPaid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total amount paid via the payment request',
      }),
    ),
  },
  { title: 'paymentRequest' },
)

export const PermissionSchema = t.Object(
  {
    name: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Name of Permission allowed', default: undefined },
      ),
    ),
    requiresElevatedPrivilege: t.Optional(t.Boolean()),
  },
  { title: 'apiAppPermission' },
)

export const UserSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 14059,
        description: 'The User ID for this User',
      }),
    ),
    emailAddress: t.Optional(
      t.String({ example: 'user@example.com', description: 'email address for user' }),
    ),
    firstName: t.Optional(t.String({ example: 'Colm', description: 'User first name' })),
    lastName: t.Optional(t.String({ example: 'User', description: 'User second name' })),
    mobileNumber: t.Optional(
      t.String({ example: '+353871234567', description: 'User mobile number' }),
    ),
    role: t.Optional(
      t.UnionEnum(
        ['ADMIN', 'FULL_USER', 'PAYMENT_ONLY_USER', 'PAYEE_MANAGEMENT', 'READ_ONLY', 'CARD_ONLY'],
        { description: 'User role', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT'], {
        description: 'Status of user',
        default: undefined,
      }),
    ),
    lastlogin: t.Optional(
      t.String({
        example: '2012-01-20T11:21:35.000Z',
        description: 'Timestamp on when user last logged in.',
      }),
    ),
    userCvl: t.Optional(
      t.String({
        example: 'FULL',
        description: 'Users Cvl type ID (shows up when status is LIVE)',
      }),
    ),
    mobileApplicationDetails: t.Optional(MobileApplicationSchema),
  },
  { title: 'user' },
)

export const NewWebhookSchema = t.Object(
  {
    webhookUrl: t.Optional(t.String({ format: 'uri', example: 'https://example.com/callback' })),
    webhookEvents: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { example: 'LODGEMENT', default: undefined },
        ),
      ),
    ),
  },
  { title: 'newWebhook' },
)

export const AccountConfigurationSchema = t.Object(
  {
    accountName: t.Optional(
      t.String({
        example: 'John Doe',
        description: 'This is the name the account will be updated to.',
      }),
    ),
  },
  { title: 'accountConfiguration' },
)

export const ActivitySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 7448413,
        description: 'Identifier for the fire.com account (assigned by fire.com)',
      }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3138,
        description: 'User id assigned by fire.com',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of the activity', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({ example: 'You paid John Doe', description: 'String describing activity' }),
    ),
    relatedIp: t.Optional(
      t.String({ example: '“89.101.154.45”', description: 'IP address related to acivity' }),
    ),
    dateCreated: t.Optional(
      t.String({ example: '“2024-09-10T09:40:54.190Z”', description: 'Date activity was created' }),
    ),
  },
  { title: 'activity' },
)

export const AddressSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HOME', 'BUSINESS'], {
        description: 'The type of address this is for the user',
        default: undefined,
      }),
    ),
    address1: t.Optional(
      t.String({ example: '1, Road 1', description: 'This is the 1st line of the address' }),
    ),
    city: t.Optional(
      t.String({ example: 'Dublin', description: 'This is the city listed for the address' }),
    ),
    country: t.Optional(CountrySchema),
    postcode: t.Optional(
      t.String({ example: 'D01 E100', description: 'This is the postcode listed for the address' }),
    ),
  },
  { title: 'userAddress' },
)

export const BusinessAddressSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'BUSINESS',
        description: 'This is the type of account the sender holds',
      }),
    ),
    address1: t.Optional(
      t.String({
        example: '1, 1 street, Dublin',
        description: 'This is the address of the sender',
      }),
    ),
    city: t.Optional(
      t.String({ example: 'Dublin 1', description: 'This is the city the sender lives in' }),
    ),
    country: t.Optional(CountrySchema),
  },
  { title: 'businessAddress' },
)

export const FeeRuleFixedAmountSchema = t.Object(
  {
    feeRuleId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 25816,
        description: 'The ID of the rule',
      }),
    ),
    fixedAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 29,
        description: 'This is the fixed amount for the fee for each event',
      }),
    ),
  },
  { title: 'feeRuleFixedAmount' },
)

export const FeeRuleMaxMinSchema = t.Object(
  {
    feeRuleId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 25816,
        description: 'The ID of the rule',
      }),
    ),
    minimumAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description: 'This is the minimum fee amount that can be charged for an event',
      }),
    ),
    maximumAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 29,
        description: 'This is the maximum fee amount that can be charged for an event',
      }),
    ),
    fixedPercentage4d: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description: 'This is the fixed % amount of a transaction the fee can be',
      }),
    ),
  },
  { title: 'feeRuleMaxMin' },
)

export const FeeRuleSchema = t.Union([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema], {
  title: 'feeRule',
  description: 'The rules around the fee being applied',
})

export const BusinessServiceSchema = t.Object(
  {
    service: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The service type of the action', default: undefined },
      ),
    ),
    currency: t.Optional(CurrencySchema),
    feeRule: t.Optional(FeeRuleSchema),
  },
  { title: 'businessService' },
)

export const FxRateSchema = t.Object(
  {
    provider: t.Optional(t.String({ example: 'TCC', description: 'The FX transfer provider' })),
    buyCurrency: t.Optional(
      t.String({ example: 'GBP', description: 'The currency the funds will be exchanged to' }),
    ),
    sellCurrency: t.Optional(
      t.String({ example: 'EUR', description: 'The currency the funds are currently in' }),
    ),
    fixedSide: t.Optional(
      t.String({ example: 'SELL', description: 'The fixed side of the FX transfer' }),
    ),
    buyAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Amount to buy (in buy currency)',
      }),
    ),
    sellAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Amount to sell (in sell currency)',
      }),
    ),
    rate4d: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8381 })),
  },
  { title: 'getFXRates' },
)

export const ItemSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
        example: 'SUCCEEDED',
        description: 'status of the batch',
        default: undefined,
      }),
    ),
    result: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 510001,
              description: 'This is the code returned indicating response type',
            }),
          ),
          message: t.Optional(
            t.String({
              example: 'SUCCESS',
              description: 'This is the message indicating whether the call was a success',
            }),
          ),
        },
        { title: 'result' },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    iban: t.Optional(
      t.String({
        example: 'IE81AIBK96735642764123',
        description: 'International Banking Account number belonging to the new Payees',
      }),
    ),
    accountName: t.Optional(
      t.String({ example: 'John Doe', description: 'The name on the account of the new payee' }),
    ),
    accountHolderName: t.Optional(
      t.String({ example: 'John Doe', description: 'The name of the new payee' }),
    ),
  },
  { title: 'item' },
)

export const ServiceSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'SERVICE', description: 'Level Type (always "SERVICE")' }),
    ),
    service: t.Optional(
      t.String({ example: 'CREATE_CARD', description: 'The service type for the limit' }),
    ),
  },
  { title: 'service', description: 'Utilisation Level Type' },
)

export const ServiceGroupSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE',
        description: 'This is the service group type',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'BUSINESS_WITHDRAWAL',
        description: 'This is a description of the service group type',
      }),
    ),
  },
  { title: 'serviceGroup' },
)

export const LevelSchema = t.Union([ServiceSchema, ServiceGroupSchema], {
  title: 'level',
  description: 'Details of the level used for the limit',
})

export const LimitSchema = t.Object(
  {
    limitType: t.Optional(
      t.UnionEnum(
        [
          'STATIC_MONETARY',
          'STATIC_COUNT',
          'DAILY_MONETARY',
          'DAILY_COUNT',
          'TOTAL_MONETARY',
          'TOTAL_COUNT',
        ],
        { description: 'This is type of the limit itself', default: undefined },
      ),
    ),
    level: t.Optional(LevelSchema),
    country: t.Optional(CountrySchema),
    currency: t.Optional(CurrencySchema),
    value: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'This the total availability based on the limit type defined',
      }),
    ),
    remainingValue: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'This is the remaining availability based on the limit type defined',
      }),
    ),
  },
  { title: 'limit' },
)

export const NewPayeesBatchSchema = t.Object(
  {
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of new Payees',
      }),
    ),
    items: t.Optional(t.Array(ItemSchema, { title: 'items' })),
  },
  { title: 'newPayeeBatch' },
)

export const PaymentRequestReportSchema = t.Object(
  {
    currency: t.Optional(
      t.String({ example: 'EUR', description: 'Currency payment request was sent in' }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Amount in payment request',
      }),
    ),
    numberOfTimes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Payments made for this amount and currency',
      }),
    ),
  },
  { title: 'paymentRequestReport' },
)

export const PaymentRequestSummarySchema = t.Object(
  {
    accountName: t.Optional(
      t.String({ example: 'Euro Account', description: 'Name on the Account' }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Amount of the transaction',
      }),
    ),
    code: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 8,
        example: '1234abcd',
        description: 'The code that was returned when you created the payment request',
      }),
    ),
    currency: t.Optional(
      t.String({ example: 'EUR', description: 'Currency transaction was completed in' }),
    ),
    dateCreated: t.Optional(
      t.String({
        example: '2024-09-12T14:55:03.857Z',
        description: 'This is the date the payment was initiated.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'FIRE/John Doe',
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      }),
    ),
    direction: t.Optional(t.String({ example: 'SENT', description: 'Payment direction' })),
    icanTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 66204,
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      }),
    ),
    maxNumberPayments: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      }),
    ),
    myRef: t.Optional(
      t.String({ example: 'Terminal', description: 'An internal description of the request.' }),
    ),
    orderDetails: t.Optional(OrderDetailsSchema),
    status: t.Optional(
      t.UnionEnum(
        [
          'AWAITING_AUTHORISATION',
          'AUTHORISED',
          'AWAITING_MULTI_AUTHORISATION',
          'NOT_AUTHORISED',
          'SETTLED',
          'REJECTED',
          'ACCEPTED',
          'RECEIVED',
          'FUNDS_CONFIRMED',
        ],
        { description: 'The status of the transaction', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'OTHER',
          'DIRECT',
          'SHAREABLE',
          'PARTY_TO_PARTY',
          'BILL_PAYMENT',
          'ECOMMERCE_GOODS',
          'ECOMMERCE_SERVICES',
        ],
        { description: 'The type of Fire Open Payment that was created', default: undefined },
      ),
    ),
  },
  { title: 'paymentRequestSummary' },
)

export const PaymentRequestsSentSchema = t.Object(
  {
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3,
        description: 'The total number of payment request payments in the list.',
      }),
    ),
    dateRangeTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1726571260003,
        description: 'Date Range',
      }),
    ),
    paymentRequests: t.Optional(t.Array(PaymentRequestSummarySchema)),
  },
  { title: 'paymentRequestsSent' },
)

export const SenderSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'BUSINESS',
        description: 'This is the type of account the sender holds',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'johndoe', description: 'This is the name of the sender' }),
    ),
    businessAddress: t.Optional(BusinessAddressSchema),
  },
  { title: 'sender' },
)

export const PublicPaymentRequestSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: 'abcdefgh', description: 'This is the payment request code' }),
    ),
    pisp: t.Optional(
      t.String({ example: 'FIRE', description: 'Payment Initiation Service Provider' }),
    ),
    status: t.Optional(
      t.String({ example: 'ACTIVE', description: 'This is the status of the payment request' }),
    ),
    currency: t.Optional(CurrencySchema),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The amount sent in the payment request',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'test',
        description: 'This is the reference description that was added to the payment request',
      }),
    ),
    dateCreated: t.Optional(
      t.String({
        example: '2024-09-12T14:55:03.857Z',
        description: 'This is the date the payment was initiated.',
      }),
    ),
    mandatoryFields: t.Optional(
      t.String({
        example: 'REFERNCE',
        description:
          "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
      }),
    ),
    sender: t.Optional(SenderSchema),
  },
  { title: 'publicPaymentRequest' },
)

export const ResultSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 510001,
        description: 'This is the code returned indicating response type',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'SUCCESS',
        description: 'This is the message indicating whether the call was a success',
      }),
    ),
  },
  { title: 'result' },
)

export const WebhookTokenSchema = t.Object(
  {
    tokenId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 271,
        description: 'This is the token ID',
      }),
    ),
    publicToken: t.Optional(
      t.String({
        example: '1287bbbd-e8a8-4ffe-94e3-911896cafd61',
        description: 'This is the public token (key) shared with the client',
      }),
    ),
    privateToken: t.Optional(
      t.String({
        example: 'd48c6590-dea2-46bf-b8e1-f715de144aca',
        description: 'This is the private token that Fire keeps',
      }),
    ),
    active: t.Optional(
      t.Boolean({ description: 'This is whether or not the webhook token is active' }),
    ),
    dateCreated: t.Optional(t.Date({ example: '2017-11-09T15:57:15.710Z' })),
  },
  { title: 'webhookToken' },
)

export const WebhookSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 411,
        description: 'This is the ID for the webhook created',
      }),
    ),
    businessId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 543,
        description: 'This is the associated ID for the business using the webhook',
      }),
    ),
    webhookUrl: t.Optional(
      t.String({
        example: 'https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99',
        description: 'This is the URL where the webhook is embedded',
      }),
    ),
    failedSendingCounter: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 24,
        description:
          'This is the counter of the number of times the webhook has failed, for any reason',
      }),
    ),
  },
  { title: 'webhook' },
)

export const EventsSchema = t.Array(
  t.UnionEnum(
    [
      'LODGEMENT_RECEIVED',
      'PAYMENT_RECEIVED',
      'PAYMENT_REQUEST_PAYMENT_RECEIVED',
      'ACCOUNT_CREATED',
      'CARD_CREATED',
      'CARD_AUTHORISATION',
      'CARD_SETTLEMENT',
      'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
      'PIS_LODGEMENT_RECEIVE',
    ],
    { example: 'CARD_AUTHORISATION', default: undefined },
  ),
  { title: 'events' },
)

export const WebhookEventSchema = t.Object(
  { webhook: t.Optional(WebhookSchema), events: t.Optional(EventsSchema) },
  { title: 'webhookEvent' },
)

export const BatchItemBankTransferMode1Schema = t.Object(
  {
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    ),
    payeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 15002,
        description: 'The ID of the existing or automatically created payee',
      }),
    ),
    payeeType: t.Optional(
      t.Literal('PAYEE_ID', {
        example: 'PAYEE_ID',
        description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 500,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    myRef: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    ),
    yourRef: t.Optional(
      t.String({
        maxLength: 50,
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
    ),
  },
  { title: 'batchItemBankTransferMode1' },
)

export const BatchItemBankTransferMode2Schema = t.Object(
  {
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2001,
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
      }),
    ),
    payeeType: t.Optional(
      t.Literal('ACCOUNT_DETAILS', {
        example: 'ACCOUNT_DETAILS',
        description:
          'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
      }),
    ),
    destIban: t.Optional(
      t.String({
        maxLength: 34,
        example: 'IE00AIBK93123412341234',
        description: 'The destination IBAN if a Euro Bank transfer',
      }),
    ),
    destNsc: t.Optional(
      t.String({
        maxLength: 6,
        example: '123456',
        description: 'The destination Nsc if a GBP bank transfer',
      }),
    ),
    destAccountNumber: t.Optional(
      t.String({
        maxLength: 8,
        example: '12345678',
        description: 'The destination Account Number if a GBP bank transfer',
      }),
    ),
    destAccountHolderName: t.Optional(
      t.String({
        maxLength: 70,
        example: 'John Smith',
        description: 'The destination account holder name',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 500,
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
      }),
    ),
    myRef: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Payment to John Smith for Consultancy in device.',
        description:
          'The reference on the transaction for your records - not shown to the beneficiary.',
      }),
    ),
    yourRef: t.Optional(
      t.String({
        maxLength: 50,
        example: 'ACME LTD - INV 23434',
        description:
          'The reference on the transaction - displayed on the beneficiary bank statement.',
      }),
    ),
  },
  { title: 'batchItemBankTransferMode2' },
)

export const BankPayRefundRequestSchema = t.Object(
  {
    currency: t.Optional(
      t.UnionEnum(['EUR', 'GBP'], {
        description: 'Must correspond to the currency of the original payment',
        default: undefined,
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The amount to refund. Must be within a certain percentage of the original payment.',
      }),
    ),
    myRef: t.Optional(
      t.String({
        example: 'Fees Refunded',
        description: 'An internal description of the refund request.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Gym Fees Refunded Oct 2020',
        description: 'A public facing description of the refund request.',
      }),
    ),
    orderDetails: t.Optional(
      t.Object(
        {
          merchantNumber: t.Optional(
            t.String({ example: '1234567', description: 'Your Merchant Number (if applicable).' }),
          ),
        },
        { title: 'BankPayMerchantNumber' },
      ),
    ),
    reason: t.Optional(
      t.String({ example: 'Gym Closed for repairs.', description: 'A reason for the refund.' }),
    ),
  },
  { title: 'bankPayRefund' },
)

export const BankPayRefundResponseSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'REJECTED', 'RECEIVED'], {
        description: 'Status of the refund request.',
        default: undefined,
      }),
    ),
    refundRequestUuid: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The unique id for the refund request',
      }),
    ),
    paymentUuid: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The unique id for the original payment.',
      }),
    ),
  },
  { title: 'bankPayRefundResponse' },
)

export const AppCreatedSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        example: 'G0919C06D23D-362A-H5D3-E76D8687D6AE',
        description: 'This is the ID of client associated with the application',
      }),
    ),
    refreshToken: t.Optional(
      t.String({
        example: '9C332CF3-1687-4548-8E0E-55E4F0599800',
        description: 'This is the refresh token associated with the application',
      }),
    ),
    clientKey: t.Optional(
      t.String({
        example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
        description: 'The Client Key of the new API Application',
      }),
    ),
  },
  { title: 'apiApplicationCreated' },
)

export const ApiErrorV2Schema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 50051,
        description: 'Error Code',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Sorry, we are unable to proceed with your request.',
        description: 'The error message',
      }),
    ),
  },
  { title: 'apiError' },
)

export const ApiErrorV3Schema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 50051,
        description: 'Error Code',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Sorry, we are unable to proceed with your request.',
        description: 'The error message',
      }),
    ),
  },
  { title: 'apiError' },
)

export const WebhookEventsSchema = t.Array(WebhookEventSchema)

export const BatchRequestSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'INTERNAL_TRANSFER',
          'BANK_TRANSFER',
          'NEW_PAYEE',
          'DEPRECATED_LOGIN',
          'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE',
          'DEPRECATED_NEW_USER',
          'INTERNATIONAL_TRANSFER',
        ],
        { description: 'The type of batch', default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'PENDING_APPROVAL',
          'REJECTED',
          'COMPLETE',
          'OPEN',
          'CANCELLED',
          'PENDING_PARENT_BATCH_APPROVAL',
          'READY_FOR_PROCESSING',
        ],
        { description: 'Status of the batch', default: undefined },
      ),
    ),
    sourceName: t.Optional(
      t.String({ example: 'Account Information Test', description: 'Source name' }),
    ),
    batchName: t.Optional(
      t.String({ example: 'Test Batch', description: 'The name assigned to the batch' }),
    ),
    jobNumber: t.Optional(
      t.String({
        example: '1234optional',
        description: 'A name assigned to identiy the batch job executed',
      }),
    ),
    currency: t.Optional(
      t.String({ example: 'EUR', description: 'The currency the batch job is executed in' }),
    ),
    numberOfItemsSubmitted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of payments in the batch',
      }),
    ),
    valueOfItemsSubmitted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Total value of the payments in the batch',
      }),
    ),
    numberOfItemsFailed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of payments in the batch that failed',
      }),
    ),
    valueOfItemsFailed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: 'Total value of failed payments in the batch',
      }),
    ),
    numberOfItemsSucceeded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of payments in the batch that succeeded',
      }),
    ),
    valueOfItemsSucceeded: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Total value of successful payments in the batch',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
  },
  { title: 'batchItem' },
)

export const BatchItemInternalTransferSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
        example: 'SUCCEEDED',
        description: 'status of the batch if internal trasnfer',
        default: undefined,
      }),
    ),
    result: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
          ),
          message: t.Optional(t.String({ example: 'SUCCESS' })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    feeAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
      }),
    ),
    taxAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
      }),
    ),
    amountAfterCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
      }),
    ),
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    ),
    icanTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1002,
        description: 'The Fire account ID for the fire.com account the funds are sent to.',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    ),
    ref: t.Optional(
      t.String({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    ),
    refId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123782,
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
      }),
    ),
  },
  {
    title: 'batchItem-internaltransfer',
    description: 'The items contained in an internal transfer batch',
  },
)

export const BatchItemInternationalTransferSchema = t.Object(
  {
    batchItemUuid: t.Optional(
      t.String({
        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
        description: 'A UUID for this item.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
        example: 'SUCCEEDED',
        description: 'status of the batch if internal trasnfer',
        default: undefined,
      }),
    ),
    result: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
          ),
          message: t.Optional(t.String({ example: 'SUCCESS' })),
        },
        { description: 'The outcome of the attempted transaction.' },
      ),
    ),
    dateCreated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
      }),
    ),
    lastUpdated: t.Optional(
      t.Date({
        example: '2021-04-04T10:48:53.540Z',
        description:
          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      }),
    ),
    feeAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
      }),
    ),
    taxAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
      }),
    ),
    amountAfterCharges: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
      }),
    ),
    icanFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2150,
        description: 'The Fire account ID of the source account.',
      }),
    ),
    payeeId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1234,
        description: 'The ID of the payee',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of funds to send. In cent or pence',
      }),
    ),
    paymentReason: t.Optional(t.String({ example: 'Other', description: 'Reason for sending' })),
    myRef: t.Optional(
      t.String({
        example: 'Testing a transfer via batch',
        description: 'The reference on the transaction.',
      }),
    ),
    yourRef: t.Optional(
      t.String({ example: 'Testing payee ref', description: 'Reference on payee account' }),
    ),
  },
  {
    title: 'batchItem-internaltransfer',
    description: 'The items contained in an internal transfer batch',
  },
)

export const AliasSchema = t.Object(
  { alias: t.Optional(t.String({ example: 'Mandate1', description: 'The alias of the mandate' })) },
  { title: 'Alias' },
)

export const LocalDetailsSchema = t.Object(
  {
    nsc: t.Optional(t.String({ example: '232221', description: 'the Sort Code of the account' })),
    accountNumber: t.Optional(
      t.String({ example: '86449007', description: 'the account number of the account' }),
    ),
    bic: t.Optional(t.String({ example: 'CPAYIE2D', description: 'the BIC of the account' })),
    iban: t.Optional(
      t.String({ example: 'IE93CPAY99119986449007', description: 'the IBAN of the account' }),
    ),
  },
  { title: 'localDetails' },
)

export const InternationalDetailsSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['NONE', 'REQUESTED', 'LIVE'], {
        description: 'The status associated with the request for international account details.',
        default: undefined,
      }),
    ),
    swiftCode: t.Optional(
      t.String({
        example: 'TCCLGB2BXXX',
        description:
          'The SWIFT reachable BIC on the account (if it has international account details)',
      }),
    ),
    iban: t.Optional(
      t.String({
        example: 'GB12TCCL1234567887654321',
        description:
          'The SWIFT reachable IBAN on the account (if it has international account details)',
      }),
    ),
  },
  { title: 'internationalDetails' },
)

export const AccountDetailsSchema = t.Object(
  {
    localDetails: t.Optional(LocalDetailsSchema),
    internationalDetails: t.Optional(InternationalDetailsSchema),
  },
  { title: 'accountDetails' },
)

export const AccountV2Schema = t.Object(
  {
    ican: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description: 'identifier for the fire.com account (assigned by fire.com)',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Main Account',
        description: 'the name the user gives to the account to help them identify it.',
      }),
    ),
    currency: t.Optional(t.String({ example: 'EUR', description: 'The currency of the account' })),
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 23950,
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['LIVE', 'BREXIT_MIGRATED'], {
        description:
          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
        default: undefined,
      }),
    ),
    accountDetails: t.Optional(AccountDetailsSchema),
    defaultAccount: t.Optional(
      t.Boolean({
        example: true,
        description:
          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
      }),
    ),
    directDebitsAllowed: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not direct debits can be set up on this account.',
      }),
    ),
    fopOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
      }),
    ),
  },
  { title: 'accountV2' },
)

export const StatusSchema = t.Object(
  {
    status: t.Optional(
      t.String({ example: 'ACTIVE', description: 'The status to update the payment request to' }),
    ),
  },
  { title: 'paymentRequestReport' },
)
