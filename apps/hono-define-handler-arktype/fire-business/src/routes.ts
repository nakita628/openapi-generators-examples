import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CurrencySchema = type({
  'code?': type('string').describe('The three letter code for the currency.'),
  'description?': type('string').describe('The name of the currency'),
}).describe('The currency.')

export type Currency = typeof CurrencySchema.infer

export const AccountSchema = type({
  'ican?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('identifier for the fire.com account (assigned by fire.com)'),
  'name?': type('string').describe(
    'the name the user gives to the account to help them identify it.',
  ),
  'colour?': type('string').describe('Internal Use'),
  'currency?': CurrencySchema,
  'balance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
    ),
  'status?': type("'LIVE' | 'BREXIT_MIGRATED'").describe(
    'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
  ),
  'cbic?': type('string').describe('the BIC of the account (provided if currency is EUR).'),
  'ciban?': type('string').describe('the IBAN of the account (provided if currency is EUR).'),
  'cnsc?': type('string').describe('the Sort Code of the account.'),
  'ccan?': type('string').describe('the Account Number of the account.'),
  'defaultAccount?': type('boolean').describe(
    'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
  ),
  'directDebitsAllowed?': type('boolean').describe(
    'Whether or not direct debits can be set up on this account.',
  ),
  'fopOnly?': type('boolean').describe(
    'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
  ),
})

export type Account = typeof AccountSchema.infer

export const NewAccountSchema = type({
  'accountName?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name to give the new account'),
  'currency?': type("'EUR' | 'GBP'").describe('The currency of the new account'),
  'acceptFeesAndCharges?': type('boolean').describe(
    'a field to indicate you accept the fee for a new account',
  ),
})

export type NewAccount = typeof NewAccountSchema.infer

export const RelatedCardSchema = type({
  'cardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'provider?': 'string',
  'alias?': 'string',
  'maskedPan?': 'string',
  'embossCardName?': 'string',
  'embossBusinessName?': 'string',
  'expiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Details of the card used (if applicable)')

export type RelatedCard = typeof RelatedCardSchema.infer

export const FxTradeSchema = type({
  'buyCurrency?': type('string').describe('currency which is being bought'),
  'sellCurrency?': type('string').describe('currency which is being sold'),
  'fixedSide?': type('string').describe('type of trade - BUY or SELL'),
  'buyAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('amount of buyCurrency being bought'),
  'sellAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('amount of sellCurrency being sold'),
  'rate4d?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('exchange rate'),
  'provider?': type('string').describe('The FX provider used to make the trade.'),
}).describe('Details of the FX trade (if applicable)')

export type FxTrade = typeof FxTradeSchema.infer

export const BatchItemDetailsSchema = type({
  'batchPublicUuid?': type('string').describe('The UUID for this batch.'),
  'batchItemPublicUuid?': type('string').describe('The UUID for this item in the batch.'),
  'batchName?': type('string').describe('The optional name given to the batch at creation time.'),
  'jobNumber?': type('string').describe(
    'The optional job number given to the batch to link it to your own system.',
  ),
}).describe('Details of the batch run if this transaction was part of a batch.')

export type BatchItemDetails = typeof BatchItemDetailsSchema.infer

export const DirectDebitDetailsSchema = type({
  'directDebitUuid?': type('string').describe('The UUID for the direct debit payment'),
  'mandateUUid?': type('string').describe('The UUID for the mandate'),
  'originatorReference?': type('string').describe('Set by party who sets up the direct debit.'),
  'originatorName?': type('string').describe(
    'The creator of the party who sets up the direct debit.',
  ),
  'originatorAlias?': type('string').describe(
    'The Alias of the party who sets up the direct debit.',
  ),
  'directDebitReference?': type('string').describe('The direct debit reference.'),
  'originatorLogoUrlSmall?': type('string').describe(
    'URL pointing to a small version of the Originator Logo (if available)',
  ),
  'originatorLogoUrlLarge?': type('string').describe(
    'URL pointing to a large version of the Originator Logo (if available)',
  ),
  'mandateReference?': type('string').describe('the reference of the mandate'),
  'mandateUuid?': type('string').describe('The UUID for the mandate'),
}).describe('Details of the direct debit (if applicable)')

export type DirectDebitDetails = typeof DirectDebitDetailsSchema.infer

export const ProprietarySchemeDetailsSchema = type(
  type({
    'type?': type('string').describe(
      'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
    ),
    'data?': type('string').describe(
      'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
    ),
  }),
)
  .array()
  .describe('Extra details about the transaction based on the scheme used to make the payment.')

export type ProprietarySchemeDetails = typeof ProprietarySchemeDetailsSchema.infer

export const RelatedPartyFireAccountSchema = type({
  'type?': "'FIRE_ACCOUNT'",
  'account?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('identifier for the fire.com account (assigned by fire.com)'),
    'alias?': type('string').describe(
      'the name the user gives to the account to help them identify it.',
    ),
    'bic?': type('string').describe('the BIC of the account (provided if currency is EUR).'),
    'iban?': type('string').describe('the IBAN of the account (provided if currency is EUR).'),
    'nsc?': type('string').describe('the Sort Code of the account.'),
    'accountNumber?': type('string').describe('the Account Number of the account.'),
  }),
})

export type RelatedPartyFireAccount = typeof RelatedPartyFireAccountSchema.infer

export const RelatedPartyExternalAccountSchema = type({
  'type?': "'EXTERNAL_ACCOUNT'",
  'account?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'alias?': type('string').describe(
      'the name the user gives to the account to help them identify it.',
    ),
    'nsc?': type('string').describe('the Sort Code of the account.'),
    'accountNumber?': type('string').describe('the Account Number of the account.'),
    'bic?': type('string').describe('the BIC of the account (provided if currency is EUR).'),
    'iban?': type('string').describe('the IBAN of the account (provided if currency is EUR).'),
  }),
})

export type RelatedPartyExternalAccount = typeof RelatedPartyExternalAccountSchema.infer

export const RelatedPartyPayeeSchema = type({
  'type?': "'WITHDRAWAL_ACCOUNT'",
  'account?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The ID of the payee.'),
    'alias?': type('string').describe('The name of the payee.'),
    'nsc?': type('string').describe('The sort code of the payee (for GBP payments)'),
    'accountNumber?': type('string').describe('The account number of the payee (for GBP payments)'),
    'bic?': type('string').describe('The BIC of the payee (for EUR payments)'),
    'iban?': type('string').describe('The IBAN of the payee (for EUR payments)'),
  }),
})

export type RelatedPartyPayee = typeof RelatedPartyPayeeSchema.infer

export const RelatedPartyCardPaymentSchema = type({
  'type?': "'CARD_MERCHANT' | 'CARD_ATM'",
  'cardMerchant?': type({
    'acquirerIdDe32?': 'string',
    'additionalAmtDe54?': 'string',
    'authCodeDe38?': 'string',
    'billAmt?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'billCcy?': 'string',
    'expiryDate?': 'string',
    'mccCode?': 'string',
    'merchIdDe42?': 'string',
    'merchNameDe43?': 'string',
    'posDataDe61?': 'string',
    'posTermnlDe41?': 'string',
    'posDataDe22?': 'string',
    'procCode?': 'string',
    'respCodeDe39?': 'string',
    'retRefNoDe37?': 'string',
    'statusCode?': 'string',
    'token?': 'string',
    'txnAmt4d?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'txnCcy?': 'string',
    'txnCtry?': 'string',
    'txnDesc?': 'string',
    'txnStatCode?': 'string',
    'txnType?': 'string',
    'additionalDataDe48?': 'string',
    'authorisedByGps?': 'string',
    'avsResult?': 'string',
    'mtId?': 'string',
    'recordDataDe120?': 'string',
    'additionalDataDe124?': 'string',
  }),
})

export type RelatedPartyCardPayment = typeof RelatedPartyCardPaymentSchema.infer

export const RelatedPartySchema = type(
  type(type(RelatedPartyFireAccountSchema).or(RelatedPartyExternalAccountSchema)).or(
    RelatedPartyPayeeSchema,
  ),
)
  .or(RelatedPartyCardPaymentSchema)
  .describe('Details of the related third party involved in the transaction.')

export type RelatedParty = typeof RelatedPartySchema.infer

export const TransactionSchema = type({
  'txnId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
    ),
  'refId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the transaction.'),
  'ican?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
    ),
  'currency?': CurrencySchema,
  'amountBeforeCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount of the transaction before the fees and taxes were applied.'),
  'feeAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of the fee, if any.'),
  'taxAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of the tax, if any (e.g. Stamp duty for ATM transactions)'),
  'amountAfterCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Net amount lodged or taken from the account after fees and charges were applied.'),
  'balance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
    ),
  'myRef?': type('string').describe('The comment/reference on the transaction'),
  'yourRef?': type('string').describe(
    'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the transaction'),
  'paymentRequestPublicCode?': type('string').describe(
    '(FOP payments only) The FOP Payment Code that was used to make this payment.',
  ),
  'card?': RelatedCardSchema,
  'type?': type('string').describe(
    'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
  ),
  'dateAcknowledged?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fxTradeDetails?': FxTradeSchema,
  'batchItemDetails?': BatchItemDetailsSchema,
  'directDebitDetails?': DirectDebitDetailsSchema,
  'proprietarySchemeDetails?': ProprietarySchemeDetailsSchema,
  'relatedParty?': RelatedPartySchema,
  'eventUuid?': type('string').describe('An internal Fire reference for the transaction (UUID)'),
})

export type Transaction = typeof TransactionSchema.infer

export const AccessTokenSchema = type({
  'businessId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The business ID for the business.'),
  'apiApplicationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the application you are using.'),
  'expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry date and time for this token (ISO-8601).'),
  'permissions?': type('string[]').describe(
    'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
  ),
  'accessToken?': type('string').describe(
    'The App Bearer Access Token you can use in further API calls.',
  ),
})

export type AccessToken = typeof AccessTokenSchema.infer

export const ApplicationSchema = type({
  'applicationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the ID number of the API application'),
  'name?': type('string').describe(
    'This is the name given to the API application by the fire.com user',
  ),
  'clientId?': type('string').describe('This is the ID of client associated with the application'),
  'refreshToken?': type('string').describe(
    'This is the refresh token associated with the application',
  ),
  'enabled?': type('boolean').describe(
    'This is whether or not the application is enabled for usage',
  ),
  'numberOfApprovalsRequired?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
    ),
  'numberOfPaymentApprovalsRequired?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
    ),
  'numberOfPayeeApprovalsRequired?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
    ),
  'isPayeeCheckEnabled?': type('boolean').describe(
    'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
  ),
})

export type Application = typeof ApplicationSchema.infer

export const AspspSchema = type({
  'aspspUuid?': type('string').describe('The UUID associated with the ASPSP / bank.'),
  'alias?': type('string').describe('The name of the ASPSP / bank.'),
  'logoUrl?': type('string').describe("A link to the ASPSP / bank's logo in SVG format."),
  'country?': type({
    'code?': type('string').describe('The 2-letter code for the country - e.g. `IE`, `GP`...'),
    'description?': type('string').describe('The name of the country'),
  }),
  'currency?': type({
    'code?': type('string').describe('The three letter code for the currency.'),
    'description?': type('string').describe('The name of the currency'),
  }).describe('The currency.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the ASPSP / bank was created.'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the ASPSP / bank was last updated.'),
})

export type Aspsp = typeof AspspSchema.infer

export const NewBatchItemResponseSchema = type({
  'batchItemUuid?': type('string').describe(
    'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
  ),
})

export type NewBatchItemResponse = typeof NewBatchItemResponseSchema.infer

export const ApiErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error Code'),
  'message?': type('string').describe('The error message'),
})

export type ApiError = typeof ApiErrorSchema.infer

export const BatchApproverSchema = type({
  'approvals?': type(
    type({
      'userId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('User id assigned by fire.com'),
      'emailAddress?': type('string').describe('User email address'),
      'firstName?': 'string',
      'lastName?': 'string',
      'mobileNumber?': 'string',
      'status?': 'string',
      'lastUpdated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
      ),
    }),
  ).array(),
})

export type BatchApprover = typeof BatchApproverSchema.infer

export const AuthenticationDataSchema = type({
  'clientId?': type('string').describe('The Client ID for this API Application'),
  'refreshToken?': type('string').describe('The Refresh Token for this API Application'),
  'nonce?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
    ),
  'grantType?': type("'AccessToken'").describe(
    'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
  ),
  'clientSecret?': type('string').describe(
    'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
  ),
})

export type AuthenticationData = typeof AuthenticationDataSchema.infer

export const BatchItemBankTransferSchema = type({
  'batchItemUuid?': type('string').describe('A UUID for this item.'),
  'status?': "'Submitted' | 'Removed' | 'Suceeded' | 'Failed'",
  'result?': type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'message?': 'string',
  }).describe('The outcome of the attempted transaction.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID of the source account.'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of funds to send. In cent or pence'),
  'myRef?': type('string').describe('The reference on the transaction.'),
  'yourRef?': type('string').describe('The reference on the transaction.'),
  'refId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
    ),
  'payeeType?': type("'ACCOUNT_DETAILS' | 'PAYEE_ID'").describe('The type of payee information'),
  'payeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID for the named payee'),
  'destIban?': type('string').describe("The IBAN for the payee's account"),
  'destAccountHolderName?': type('string').describe("The payee's name"),
  'payeeCheckStatus?': type(
    "'FULL_MATCH' | 'PARTIAL_MATCH' | 'NO_MATCH' | 'UNABLE_TO_MATCH'",
  ).describe('The status of the VoP check for this payee'),
  'payeeCheckPartialMatchName?': type('string').describe(
    'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
  ),
})

export type BatchItemBankTransfer = typeof BatchItemBankTransferSchema.infer

export const PayeeCheckSchema = type({
  'countFullMatch?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'countPartialMatch?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'countNoMatch?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'countUnableToMatch?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of payees on which a VoP check was not completed'),
  'countPending?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of payees awaiting a VoP check result'),
})

export type PayeeCheck = typeof PayeeCheckSchema.infer

export const BatchSchema = type({
  'batchUuid?': type('string').describe('A UUID for this item.'),
  'type?': type(
    "'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'INTERNATIONAL_TRANSFER' | 'NEW_PAYEE'",
  ).describe('The type of the batch - can be one of the listed enums'),
  'status?': type(
    "'PENDING_APPROVAL' | 'REJECTED' | 'COMPLETE' | 'OPEN' | 'CANCELLED' | 'PENDING_PARENT_BATCH_APPROVAL' | 'READY_FOR_PROCESSING' | 'PROCESSING'",
  ).describe('status of the batch object'),
  'sourceName?': type('string').describe(
    'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
  ),
  'batchName?': type('string').describe('An optional name you give to the batch at creation time'),
  'jobNumber?': type('string').describe(
    'An optional job number you can give to the batch to help link it to your own system.',
  ),
  'callbackUrl?': type('string').describe(
    'An optional POST URL that all events for this batch will be sent to.',
  ),
  'currency?': type('string').describe('All payments in the batch must be the same currency.'),
  'numberOfItemsSubmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A count of the number of items in the batch'),
  'valueOfItemsSubmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A sum of the value of items in the batch. Specified in pence or cent.'),
  'numberOfItemsFailed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Once processed, a count of the number of items that didn’t process successfully.'),
  'valueOfItemsFailed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
    ),
  'numberOfItemsSucceeded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Once processed, a count of the number of items that processed successfully.'),
  'valueOfItemsSucceeded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
    ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
  'payeeChecks?': PayeeCheckSchema,
})

export type Batch = typeof BatchSchema.infer

export const NewCardResponseSchema = type({
  'cardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maskedPan?': 'string',
  'expiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'CREATED_ACTIVE' | 'CREATED_INACTIVE'",
})

export type NewCardResponse = typeof NewCardResponseSchema.infer

export const NewCardSchema = type({
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cardPin?': 'string',
  'eurIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'gbpIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'addressType?': "'HOME' | 'BUSINESS'",
  'acceptFeesAndCharges?': 'boolean',
})

export type NewCard = typeof NewCardSchema.infer

export const CardSchema = type({
  'blocked?': type('boolean').describe('Whether the card is blocked or not'),
  'cardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('card id assigned by fire.com'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date-time the card was created'),
  'emailAddress?': type('string').describe('card user email address'),
  'expiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('card expiry date'),
  'firstName?': type('string').describe('card user first name'),
  'lastName?': type('string').describe('card user last name'),
  'eurIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('identifier for the eur fire.com account (assigned by fire.com)'),
  'gbpIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('identifier for the gbp fire.com account (assigned by fire.com)'),
  'maskedPan?': type('string').describe('card number (masked)'),
  'provider?': type("'MASTERCARD'").describe('card provider'),
  'status?': type("'LIVE' | 'CREATED_ACTIVE' | 'CREATED_INACTIVE' | 'DEACTIVATED'").describe(
    'card status',
  ),
  'statusReason?': type("'LOST_CARD' | 'STOLEN_CARD' | 'CARD_DESTROYED'").describe(
    'reason for card status',
  ),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('card user id assigned by fire.com'),
})

export type Card = typeof CardSchema.infer

export const CountrySchema = type({
  'code?': type('string').describe('The 2-letter code for the country - e.g. `IE`, `GP`...'),
  'description?': type('string').describe('The name of the country'),
})

export type Country = typeof CountrySchema.infer

export const DirectDebitSchema = type({
  'directDebitUuid?': type('string').describe('The UUID for the direct debit payment'),
  'currency?': CurrencySchema,
  'status?': type(
    "'RECEIVED' | 'REJECT_REQUESTED' | 'REJECT_READY_FOR_PROCESSING' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'COLLECTED' | 'REFUND_REQUESTED' | 'REFUND_RECORD_IN_PROGRESS' | 'REFUND_RECORDED' | 'REFUND_FILE_CREATED' | 'REFUND_FILE_SENT'",
  ).describe(
    "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
  ),
  'type?': type(
    "'FIRST_COLLECTION' | 'ONGOING_COLLECTION' | 'REPRESENTED_COLLECTION' | 'FINAL_COLLECTION'",
  ).describe('The type of the direct debit.'),
  'mandateUUid?': type('string').describe('The UUID for the mandate'),
  'originatorReference?': type('string').describe('Set by party who sets up the direct debit.'),
  'originatorName?': type('string').describe(
    'The creator of the party who sets up the direct debit.',
  ),
  'originatorAlias?': type('string').describe(
    'The Alias of the party who sets up the direct debit.',
  ),
  'directDebitReference?': type('string').describe('The direct debit reference.'),
  'targetIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ican of your fire account that the money was taken from'),
  'targetPayeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The payee that was created when the DD was processed'),
  'isDDIC?': type('boolean').describe(
    'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
  ),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Value of the payment'),
  'schemeRejectReason?': type('string').describe('Reason why rejected'),
  'schemeRejectReasonCode?': type(
    "'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B'",
  ).describe(
    'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was created. Milliseconds since the epoch (1970).'),
})

export type DirectDebit = typeof DirectDebitSchema.infer

export const DirectDebitByMandateUUIDSchema = type({
  'mandateUuid?': type('string').describe('The UUID for the mandate'),
  'currency?': CurrencySchema,
  'status?': type(
    "'RECEIVED' | 'REJECT_REQUESTED' | 'REJECT_READY_FOR_PROCESSING' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'COLLECTED' | 'REFUND_REQUESTED' | 'REFUND_RECORD_IN_PROGRESS' | 'REFUND_RECORDED' | 'REFUND_FILE_CREATED' | 'REFUND_FILE_SENT'",
  ).describe(
    "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
  ),
  'originatorReference?': type('string').describe('Set by party who sets up the direct debit.'),
  'originatorName?': type('string').describe(
    'The creator of the party who sets up the direct debit.',
  ),
  'originatorAlias?': type('string').describe(
    'The alias of the party who sets up the direct debit.',
  ),
  'originatorLogoUrlSmall?': type('string').describe(
    'Logo url from party who sets up the direct debit.',
  ),
  'originatorLogoUrlLarge?': type('string').describe(
    'Logo url from party who sets up the direct debit.',
  ),
  'mandateReference?': type('string').describe('the reference of the mandate'),
  'alias?': type('string').describe('The name of the alias'),
  'targetIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier for the fire.com account (assigned by fire.com)'),
  'numberOfDirectDebitCollected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of direct debits collected'),
  'valueOfDirectDebitCollected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value of direct debits collected'),
  'latestDirectDebitAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value of largest direct debit collected'),
  'latestDirectDebitDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of latest direct debit collected'),
  'fireRejectionReason?': type
    .enumerated(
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
    )
    .describe('Rejection reason if transaction is rejected'),
  'schemeRejectReason?': type('string').describe('Reason why rejected'),
  'schemeRejectReasonCode?': type
    .enumerated(0, 1, 2, 3, 4, 5, 6, 'B', 'C', 'F', 'G', 'H', 'O', 'K')
    .describe(
      'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
    ),
  'fireCancelReason?': type(
    "'REFRER_TO_CUSTOMER' | 'REQUESTED_BY_CUSTOMER_VIA_SUPPORT' | 'CUSTOMER_DECEASED' | 'CUSTOMER_ACCOUNT_CLOSED' | 'ADVANCE_NOTICE_DISPUTED_VIA_SUPPORT' | 'ACCOUNT_TRANSFERRED' | 'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT' | 'MANDATE_AMENDED' | 'MANDATE_REINSTATED' | 'REQUESTED_BY_CUSTOMER'",
  ).describe('Reason why canceled'),
  'schemeCancelReason?': type('string').describe('Reason for cancelation'),
  'schemeCancelReasonCode?': type('string').describe(
    'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was created. Milliseconds since the epoch (1970).'),
  'dateRejected?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was rejected. Milliseconds since the epoch (1970).'),
  'dateCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was completed. Milliseconds since the epoch (1970).'),
  'dateCancelled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was canceled. Milliseconds since the epoch (1970).'),
})

export type DirectDebitByMandateUUID = typeof DirectDebitByMandateUUIDSchema.infer

export const InternalTransferBatchItemSchema = type({
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account ID for the fire.com account the funds are taken from'),
  'icanTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account ID for the fire.com account the funds are directed to'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'ref?': type('string').describe('The reference on the transaction'),
})

export type InternalTransferBatchItem = typeof InternalTransferBatchItemSchema.infer

export const InternationalTransferBatchItemSchema = type({
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID for the fire.com account the funds are taken from.'),
  'payeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the existing payee'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'myRef?': type('string').describe(
    'The reference on the transaction for your records - not shown to the beneficiary.',
  ),
  'yourRef?': type('string').describe(
    'The reference on the transaction - displayed on the beneficiary bank statement.',
  ),
  'paymentReason?': type('string').describe(
    'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
  ),
})

export type InternationalTransferBatchItem = typeof InternationalTransferBatchItemSchema.infer

export const MandateSchema = type({
  'mandateUuid?': type('string').describe('The UUID for the mandate'),
  'currency?': CurrencySchema,
  'status?': type(
    "'CREATED' | 'LIVE' | 'REJECT_REQUESTED' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'CANCEL_REQUESTED' | 'CANCEL_RECORD_IN_PROGRESS' | 'CANCEL_RECORDED' | 'CANCEL_FILE_CREATED' | 'CANCEL_FILE_SENT' | 'COMPLETE' | 'DORMANT'",
  ).describe(
    "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
  ),
  'originatorReference?': type('string').describe('Set by party who sets up the direct debit.'),
  'originatorName?': type('string').describe(
    'The creator of the party who sets up the direct debit.',
  ),
  'originatorAlias?': type('string').describe('The name of the alias'),
  'originatorLogoUrlSmall?': type('string').describe(
    'Logo url from party who sets up the direct debit.',
  ),
  'originatorLogoUrlLarge?': type('string').describe(
    'Logo url from party who sets up the direct debit.',
  ),
  'mandateReference?': type('string').describe('the reference of the mandate'),
  'alias?': type('string').describe('The name of the alias'),
  'targetIcan?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier for the fire.com account (assigned by fire.com)'),
  'numberOfDirectDebitCollected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of direct debits collected'),
  'valueOfDirectDebitCollected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value of direct debits collected'),
  'latestDirectDebitAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value of largest direct debit collected'),
  'latestDirectDebitDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of latest direct debit collected'),
  'fireRejectionReason?': type
    .enumerated(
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
    )
    .describe('Rejection reason if transaction is rejected'),
  'schemeCancelReason?': type('string').describe('Reason for cancelation'),
  'schemeCancelReasonCode?': type('string').describe(
    'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was last updated. Milliseconds since the epoch (1970).'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was created. Milliseconds since the epoch (1970).'),
  'dateCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was completed. Milliseconds since the epoch (1970).'),
  'dateCancelled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the direct debit was canceled. Milliseconds since the epoch (1970).'),
})

export type Mandate = typeof MandateSchema.infer

export const MobileApplicationSchema = type({
  'businessUserId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Business user ID'),
  'mobileApplicationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Mobile application id for user.'),
  'clientID?': type('string').describe('Client ID of user.'),
  'status?': type("'LIVE' | 'CLOSED' | 'LOCKED' | 'SMS_SENT'").describe('Status of user'),
  'deviceName?': type("'iPhone' | 'Android' | 'Other'").describe('type of device.'),
  'OS?': type("'Android' | 'IOS' | 'OTHER'").describe('Operating system of device.'),
  'deviceOSVersion?': type('string').describe('OS version for device.'),
})

export type MobileApplication = typeof MobileApplicationSchema.infer

export const NewApiApplicationSchema = type({
  'applicationName?': type('string').describe(
    'A name for the API Application to help you identify it',
  ),
  'numberOfPaymentApprovalsRequired?': type('number.integer').describe(
    'Number of approvals required to process a payment in a batch',
  ),
  'numberOfPayeeApprovalsRequired?': type('number.integer').describe(
    'Number of approvals required to create a payee in a batch',
  ),
  'isPayeeCheckEnabled?': type('boolean').describe(
    'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
  ),
  'permissions?': type('string[]').describe('The list of permissions required'),
})

export type NewApiApplication = typeof NewApiApplicationSchema.infer

export const NewBatchResponseSchema = type({
  'batchUuid?': type('string').describe('A UUID for this item.'),
})

export type NewBatchResponse = typeof NewBatchResponseSchema.infer

export const NewBatchSchema = type({
  'type?': type("'BANK_TRANSFER' | 'INTERNAL_TRANSFER' | 'INTERNATIONAL_TRANSFER'").describe(
    'The type of the batch - can be one of the listed 3',
  ),
  'currency?': type('string').describe(
    '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
  ),
  'batchName?': type('string').describe('An optional name you give to the batch at creation time.'),
  'jobNumber?': type('string').describe(
    'An optional job number you can give to the batch to help link it to your own system.',
  ),
  'callbackUrl?': type('string').describe(
    'An optional POST URL that all events for this batch will be sent to.',
  ),
  'isInstant?': type('boolean').describe(
    'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
  ),
})

export type NewBatch = typeof NewBatchSchema.infer

export const OrderDetailsSchema = type({
  'merchantNumber?': type('string').describe('Your Merchant Number (if applicable).'),
  'orderId?': type('string').describe(
    'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
  ),
  'productId?': type('string').describe(
    'Use this field to store a product id for the transaction (for example).',
  ),
  'customerNumber?': type('string').describe(
    'Use this field to store a customer number for the transaction (for example).',
  ),
  'variableReference?': type('string').describe(
    'Use this field to store any other reference for the transaction (for example, a phone number).',
  ),
  'comment1?': type('string').describe('This is your own comment for the transaction.'),
  'comment2?': type('string').describe('This is your own comment for the transaction.'),
  'merchantCustomerIdentification?': type('string').describe(
    'This is a reference you use to uniquely identify each of your customers.',
  ),
  'deliveryAddressLine1?': type('string').describe('The first line of the delivery address.'),
  'deliveryAddressLine2?': type('string').describe('The second line of the delivery address.'),
  'deliveryCity?': type('string').describe('Delivery address city'),
  'deliveryPostCode?': type('string').describe('Delivery address post code'),
  'deliveryCountry?': type('string').describe('2-digit code for the country'),
})

export type OrderDetails = typeof OrderDetailsSchema.infer

export const NewPaymentRequestSchema = type({
  currency: type("'EUR' | 'GBP'").describe(
    'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
  ),
  type: type("'OTHER'").describe('The type of Fire Open Payment that was created'),
  icanTo: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
    ),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  myRef: type('string').describe('An internal description of the request.'),
  description: type('string').describe(
    'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
  ),
  'maxNumberPayments?': type('number.integer').describe(
    'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
  ),
  'expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This is the expiry of the payment request. After this time, the payment cannot be paid.',
  ),
  'returnUrl?': type('string').describe(
    'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
  ),
  'orderDetails?': OrderDetailsSchema,
  'collectFields?': type('string').describe(
    "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
  ),
  'mandatoryFields?': type('string').describe(
    "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
  ),
  'additionalFields?': type('string').describe(
    'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
  ),
})

export type NewPaymentRequest = typeof NewPaymentRequestSchema.infer

export const PayeeSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier for the fire.com payee bank account (assigned by fire.com).'),
  'currency?': CurrencySchema,
  'status?': type("'CREATED' | 'LIVE' | 'CLOSED' | 'ARCHIVED'").describe(
    "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
  ),
  'accountName?': type('string').describe(
    'The alias attributed to the payee, usually set by the user when creating the payee.',
  ),
  'accountHolderName?': type('string').describe('The name on the payee bank account.'),
  'bic?': type('string').describe('The BIC of the account if currency is EUR.'),
  'iban?': type('string').describe('The IBAN of the account if currency is EUR.'),
  'nsc?': type('string').describe('The Sort Code of the account if currency is GBP.'),
  'accountNumber?': type('string').describe(
    'The Account Number of the account if currency is GBP.',
  ),
  'combinedAccountNumbers?': type('string').describe(
    'BIC and IBAN for domestic payees. Account numbers for international payees',
  ),
  'createdBy?': type(
    "'CUSTOMER' | 'LODGEMENT' | 'DIRECT_DEBIT' | 'OPEN_BANKING' | 'FIRE_OPEN_PAYMENT' | 'FIRE_DIRECT' | 'PAYMENT_ORIGINATING_OVERSEAS'",
  ).describe('The creation source of the payee.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payee was created. ISO Date Time.'),
  'sepaInstReachable?': type('boolean').describe(
    "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
  ),
})

export type Payee = typeof PayeeSchema.infer

export const ToSchema = type({
  'type?': type("'FIRE_ACCOUNT' | 'WITHDRAWAL_ACCOUNT'").describe(
    'the type of destination account.',
  ),
  'account?': RelatedPartyFireAccountSchema,
})

export type To = typeof ToSchema.infer

export const PaymentRequestPaymentSchema = type({
  'type?': type("'OTHER'").describe('The type of Fire Open Payment that was created'),
  'paymentRequestCode?': type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The code that was returned when you created the payment request.'),
  'transactionType?': type("'REFUND_REQUEST' | 'PAYMENT'").describe(
    'The type of payment request payment',
  ),
  'endToEndId?': type('string').describe(
    'The unique Open Banking payment ID assigned to this payment.',
  ),
  'paymentUuid?': type('string').describe('A unique id for the transaction.'),
  'relatedPaymentUuid?': type('string').describe(
    'The original payment that this payment is linked to',
  ),
  'status?': type(
    "'AWAITING_AUTHORISATION' | 'AUTHORISED' | 'AWAITING_MULTI_AUTHORISATION' | 'NOT_AUTHORISED' | 'SETTLED' | 'REJECTED' | 'ACCEPTED' | 'RECEIVED' | 'FUNDS_CONFIRMED'",
  ).describe('The status of the transaction'),
  'reason?': type('string').describe('The reason for the refund.'),
  'amountBeforeCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'feeAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The fee for the payment'),
  'amountAfterCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'currency?': CurrencySchema,
  'myRef?': type('string').describe('An internal description of the request.'),
  'description?': type('string').describe(
    'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
  ),
  'returnUrl?': type('string').describe(
    'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
  ),
  'webhookUrl?': type('string').describe(
    'A URL to be called in the background with the details of the payment after the payment is complete',
  ),
  'relatedAccountTxnId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the related transaction in your fire account.'),
  'relatedPayeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the payee making the payment.'),
  'dateFundsReceived?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the funds were received into your fire account.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This is the date the payment was initiated.'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date payment was last updated.'),
  'orderDetails?': OrderDetailsSchema,
  'to?': ToSchema,
  'bank?': AspspSchema,
  'domesticPaymentId?': type('string').describe('The ID assigned by the ASPSP to this payment.'),
  'allowFopReceipt?': type('boolean').describe(
    'whether or not a receipt option was offered to the payer.',
  ),
})

export type PaymentRequestPayment = typeof PaymentRequestPaymentSchema.infer

export const PaymentRequestResponseSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe(
      'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
    ),
  'type?': type("'OTHER'").describe('The type of Fire Open Payment that was created.'),
})

export type PaymentRequestResponse = typeof PaymentRequestResponseSchema.infer

export const PaymentRequestSchema = type({
  'code?': type('string').describe('The code of the payment request called'),
  'type?': type('string').describe('The type of Payment Request'),
  'direction?': type('string').describe('The direction of the payment request'),
  'status?': type('string').describe('The status of the payment request'),
  'currency?': type('string').describe('The currency the payment request was sent in'),
  'accountName?': type('string').describe('The account associated with the payment request'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of funds associated with the payment request'),
  'description?': type('string').describe('The description added to the payment request'),
  'myRef?': type('string').describe('The reference added to the payment request'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the payment request was created'),
  'icanTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ican associated with the payment request'),
  'orderDetails?': OrderDetailsSchema,
  'countTimesViewedPaymentDetailsPage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the Payment Details page was viewed'),
  'countTimesViewedSelectBankPage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the Select Bank page was viewed'),
  'countTimesViewedConsentPage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the Consent page was viewed'),
  'countTimesViewedResponsePage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the Response page was viewed'),
  'countTimesConsented?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the payment request was consented to'),
  'countTimesAuthorised?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the payment request was authorised'),
  'totalAmountAuthorised?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount the payment request was authorised for'),
  'countTimesPaid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of the times the payment request was paid'),
  'totalAmountPaid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total amount paid via the payment request'),
})

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const PermissionSchema = type({
  'name?': type
    .enumerated(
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
    )
    .describe('Name of Permission allowed'),
  'requiresElevatedPrivilege?': 'boolean',
})

export type Permission = typeof PermissionSchema.infer

export const UserSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The User ID for this User'),
  'emailAddress?': type('string').describe('email address for user'),
  'firstName?': type('string').describe('User first name'),
  'lastName?': type('string').describe('User second name'),
  'mobileNumber?': type('string').describe('User mobile number'),
  'role?': type(
    "'ADMIN' | 'FULL_USER' | 'PAYMENT_ONLY_USER' | 'PAYEE_MANAGEMENT' | 'READ_ONLY' | 'CARD_ONLY'",
  ).describe('User role'),
  'status?': type("'LIVE' | 'CLOSED' | 'FROZEN' | 'INVITE_SENT' | 'SMS_CODE_SENT'").describe(
    'Status of user',
  ),
  'lastlogin?': type('string').describe('Timestamp on when user last logged in.'),
  'userCvl?': type('string').describe('Users Cvl type ID (shows up when status is LIVE)'),
  'mobileApplicationDetails?': MobileApplicationSchema,
})

export type User = typeof UserSchema.infer

export const NewWebhookSchema = type({
  'webhookUrl?': 'string.url',
  'webhookEvents?': type(
    type.enumerated(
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
    ),
  ).array(),
})

export type NewWebhook = typeof NewWebhookSchema.infer

export const AccountConfigurationSchema = type({
  'accountName?': type('string').describe('This is the name the account will be updated to.'),
})

export type AccountConfiguration = typeof AccountConfigurationSchema.infer

export const ActivitySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier for the fire.com account (assigned by fire.com)'),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('User id assigned by fire.com'),
  'type?': type
    .enumerated(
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
    )
    .describe('Type of the activity'),
  'description?': type('string').describe('String describing activity'),
  'relatedIp?': type('string').describe('IP address related to acivity'),
  'dateCreated?': type('string').describe('Date activity was created'),
})

export type Activity = typeof ActivitySchema.infer

export const AddressSchema = type({
  'type?': type("'HOME' | 'BUSINESS'").describe('The type of address this is for the user'),
  'address1?': type('string').describe('This is the 1st line of the address'),
  'city?': type('string').describe('This is the city listed for the address'),
  'country?': CountrySchema,
  'postcode?': type('string').describe('This is the postcode listed for the address'),
})

export type Address = typeof AddressSchema.infer

export const BusinessAddressSchema = type({
  'type?': type('string').describe('This is the type of account the sender holds'),
  'address1?': type('string').describe('This is the address of the sender'),
  'city?': type('string').describe('This is the city the sender lives in'),
  'country?': CountrySchema,
})

export type BusinessAddress = typeof BusinessAddressSchema.infer

export const FeeRuleFixedAmountSchema = type({
  'feeRuleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the rule'),
  'fixedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the fixed amount for the fee for each event'),
})

export type FeeRuleFixedAmount = typeof FeeRuleFixedAmountSchema.infer

export const FeeRuleMaxMinSchema = type({
  'feeRuleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the rule'),
  'minimumAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the minimum fee amount that can be charged for an event'),
  'maximumAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the maximum fee amount that can be charged for an event'),
  'fixedPercentage4d?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the fixed % amount of a transaction the fee can be'),
})

export type FeeRuleMaxMin = typeof FeeRuleMaxMinSchema.infer

export const FeeRuleSchema = type(FeeRuleFixedAmountSchema)
  .or(FeeRuleMaxMinSchema)
  .describe('The rules around the fee being applied')

export type FeeRule = typeof FeeRuleSchema.infer

export const BusinessServiceSchema = type({
  'service?': type
    .enumerated(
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
    )
    .describe('The service type of the action'),
  'currency?': CurrencySchema,
  'feeRule?': FeeRuleSchema,
})

export type BusinessService = typeof BusinessServiceSchema.infer

export const FxRateSchema = type({
  'provider?': type('string').describe('The FX transfer provider'),
  'buyCurrency?': type('string').describe('The currency the funds will be exchanged to'),
  'sellCurrency?': type('string').describe('The currency the funds are currently in'),
  'fixedSide?': type('string').describe('The fixed side of the FX transfer'),
  'buyAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount to buy (in buy currency)'),
  'sellAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount to sell (in sell currency)'),
  'rate4d?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FxRate = typeof FxRateSchema.infer

export const ItemSchema = type({
  'batchItemUuid?': type('string').describe('A UUID for this item'),
  'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
    'status of the batch',
  ),
  'result?': type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('This is the code returned indicating response type'),
    'message?': type('string').describe(
      'This is the message indicating whether the call was a success',
    ),
  }),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'iban?': type('string').describe(
    'International Banking Account number belonging to the new Payees',
  ),
  'accountName?': type('string').describe('The name on the account of the new payee'),
  'accountHolderName?': type('string').describe('The name of the new payee'),
})

export type Item = typeof ItemSchema.infer

export const ServiceSchema = type({
  'type?': type('string').describe('Level Type (always "SERVICE")'),
  'service?': type('string').describe('The service type for the limit'),
}).describe('Utilisation Level Type')

export type Service = typeof ServiceSchema.infer

export const ServiceGroupSchema = type({
  'type?': type('string').describe('This is the service group type'),
  'description?': type('string').describe('This is a description of the service group type'),
})

export type ServiceGroup = typeof ServiceGroupSchema.infer

export const LevelSchema = type(ServiceSchema)
  .or(ServiceGroupSchema)
  .describe('Details of the level used for the limit')

export type Level = typeof LevelSchema.infer

export const LimitSchema = type({
  'limitType?': type(
    "'STATIC_MONETARY' | 'STATIC_COUNT' | 'DAILY_MONETARY' | 'DAILY_COUNT' | 'TOTAL_MONETARY' | 'TOTAL_COUNT'",
  ).describe('This is type of the limit itself'),
  'level?': LevelSchema,
  'country?': CountrySchema,
  'currency?': CurrencySchema,
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This the total availability based on the limit type defined'),
  'remainingValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the remaining availability based on the limit type defined'),
})

export type Limit = typeof LimitSchema.infer

export const NewPayeesBatchSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of new Payees'),
  'items?': type(ItemSchema).array(),
})

export type NewPayeesBatch = typeof NewPayeesBatchSchema.infer

export const PaymentRequestReportSchema = type({
  'currency?': type('string').describe('Currency payment request was sent in'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount in payment request'),
  'numberOfTimes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Payments made for this amount and currency'),
})

export type PaymentRequestReport = typeof PaymentRequestReportSchema.infer

export const PaymentRequestSummarySchema = type({
  'accountName?': type('string').describe('Name on the Account'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount of the transaction'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The code that was returned when you created the payment request'),
  'currency?': type('string').describe('Currency transaction was completed in'),
  'dateCreated?': type('string').describe('This is the date the payment was initiated.'),
  'description?': type('string').describe(
    'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
  ),
  'direction?': type('string').describe('Payment direction'),
  'icanTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
    ),
  'maxNumberPayments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
    ),
  'myRef?': type('string').describe('An internal description of the request.'),
  'orderDetails?': OrderDetailsSchema,
  'status?': type(
    "'AWAITING_AUTHORISATION' | 'AUTHORISED' | 'AWAITING_MULTI_AUTHORISATION' | 'NOT_AUTHORISED' | 'SETTLED' | 'REJECTED' | 'ACCEPTED' | 'RECEIVED' | 'FUNDS_CONFIRMED'",
  ).describe('The status of the transaction'),
  'type?': type(
    "'OTHER' | 'DIRECT' | 'SHAREABLE' | 'PARTY_TO_PARTY' | 'BILL_PAYMENT' | 'ECOMMERCE_GOODS' | 'ECOMMERCE_SERVICES'",
  ).describe('The type of Fire Open Payment that was created'),
})

export type PaymentRequestSummary = typeof PaymentRequestSummarySchema.infer

export const PaymentRequestsSentSchema = type({
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of payment request payments in the list.'),
  'dateRangeTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Date Range'),
  'paymentRequests?': type(PaymentRequestSummarySchema).array(),
})

export type PaymentRequestsSent = typeof PaymentRequestsSentSchema.infer

export const SenderSchema = type({
  'type?': type('string').describe('This is the type of account the sender holds'),
  'name?': type('string').describe('This is the name of the sender'),
  'businessAddress?': BusinessAddressSchema,
})

export type Sender = typeof SenderSchema.infer

export const PublicPaymentRequestSchema = type({
  'code?': type('string').describe('This is the payment request code'),
  'pisp?': type('string').describe('Payment Initiation Service Provider'),
  'status?': type('string').describe('This is the status of the payment request'),
  'currency?': CurrencySchema,
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount sent in the payment request'),
  'description?': type('string').describe(
    'This is the reference description that was added to the payment request',
  ),
  'dateCreated?': type('string').describe('This is the date the payment was initiated.'),
  'mandatoryFields?': type('string').describe(
    "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
  ),
  'sender?': SenderSchema,
})

export type PublicPaymentRequest = typeof PublicPaymentRequestSchema.infer

export const ResultSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the code returned indicating response type'),
  'message?': type('string').describe(
    'This is the message indicating whether the call was a success',
  ),
})

export type Result = typeof ResultSchema.infer

export const WebhookTokenSchema = type({
  'tokenId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the token ID'),
  'publicToken?': type('string').describe('This is the public token (key) shared with the client'),
  'privateToken?': type('string').describe('This is the private token that Fire keeps'),
  'active?': type('boolean').describe('This is whether or not the webhook token is active'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type WebhookToken = typeof WebhookTokenSchema.infer

export const WebhookSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the ID for the webhook created'),
  'businessId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the associated ID for the business using the webhook'),
  'webhookUrl?': type('string').describe('This is the URL where the webhook is embedded'),
  'failedSendingCounter?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('This is the counter of the number of times the webhook has failed, for any reason'),
})

export type Webhook = typeof WebhookSchema.infer

export const EventsSchema = type(
  "'LODGEMENT_RECEIVED' | 'PAYMENT_RECEIVED' | 'PAYMENT_REQUEST_PAYMENT_RECEIVED' | 'ACCOUNT_CREATED' | 'CARD_CREATED' | 'CARD_AUTHORISATION' | 'CARD_SETTLEMENT' | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED' | 'PIS_LODGEMENT_RECEIVE'",
).array()

export type Events = typeof EventsSchema.infer

export const WebhookEventSchema = type({ 'webhook?': WebhookSchema, 'events?': EventsSchema })

export type WebhookEvent = typeof WebhookEventSchema.infer

export const BatchItemBankTransferMode1Schema = type({
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID for the fire.com account the funds are taken from.'),
  'payeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the existing or automatically created payee'),
  'payeeType?': type("'PAYEE_ID'").describe(
    'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
  ),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'myRef?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The reference on the transaction for your records - not shown to the beneficiary.'),
  'yourRef?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The reference on the transaction - displayed on the beneficiary bank statement.'),
})

export type BatchItemBankTransferMode1 = typeof BatchItemBankTransferMode1Schema.infer

export const BatchItemBankTransferMode2Schema = type({
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID for the fire.com account the funds are taken from.'),
  'payeeType?': type("'ACCOUNT_DETAILS'").describe(
    'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
  ),
  'destIban?': type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe('The destination IBAN if a Euro Bank transfer'),
  'destNsc?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The destination Nsc if a GBP bank transfer'),
  'destAccountNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe('The destination Account Number if a GBP bank transfer'),
  'destAccountHolderName?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('The destination account holder name'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
    ),
  'myRef?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The reference on the transaction for your records - not shown to the beneficiary.'),
  'yourRef?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The reference on the transaction - displayed on the beneficiary bank statement.'),
})

export type BatchItemBankTransferMode2 = typeof BatchItemBankTransferMode2Schema.infer

export const BankPayRefundRequestSchema = type({
  'currency?': type("'EUR' | 'GBP'").describe(
    'Must correspond to the currency of the original payment',
  ),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount to refund. Must be within a certain percentage of the original payment.'),
  'myRef?': type('string').describe('An internal description of the refund request.'),
  'description?': type('string').describe('A public facing description of the refund request.'),
  'orderDetails?': type({
    'merchantNumber?': type('string').describe('Your Merchant Number (if applicable).'),
  }),
  'reason?': type('string').describe('A reason for the refund.'),
})

export type BankPayRefundRequest = typeof BankPayRefundRequestSchema.infer

export const BankPayRefundResponseSchema = type({
  'status?': type("'REQUEST_ACCEPTED' | 'REQUEST_REJECTED' | 'REJECTED' | 'RECEIVED'").describe(
    'Status of the refund request.',
  ),
  'refundRequestUuid?': type('string').describe('The unique id for the refund request'),
  'paymentUuid?': type('string').describe('The unique id for the original payment.'),
})

export type BankPayRefundResponse = typeof BankPayRefundResponseSchema.infer

export const AppCreatedSchema = type({
  'clientId?': type('string').describe('This is the ID of client associated with the application'),
  'refreshToken?': type('string').describe(
    'This is the refresh token associated with the application',
  ),
  'clientKey?': type('string').describe('The Client Key of the new API Application'),
})

export type AppCreated = typeof AppCreatedSchema.infer

export const ApiErrorV2Schema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error Code'),
  'message?': type('string').describe('The error message'),
})

export type ApiErrorV2 = typeof ApiErrorV2Schema.infer

export const ApiErrorV3Schema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error Code'),
  'message?': type('string').describe('The error message'),
})

export type ApiErrorV3 = typeof ApiErrorV3Schema.infer

export const WebhookEventsSchema = type('unknown')

export type WebhookEvents = typeof WebhookEventsSchema.infer

export const BatchRequestSchema = type({
  'batchItemUuid?': type('string').describe('A UUID for this item.'),
  'type?': type(
    "'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'NEW_PAYEE' | 'DEPRECATED_LOGIN' | 'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE' | 'DEPRECATED_NEW_USER' | 'INTERNATIONAL_TRANSFER'",
  ).describe('The type of batch'),
  'status?': type(
    "'PENDING_APPROVAL' | 'REJECTED' | 'COMPLETE' | 'OPEN' | 'CANCELLED' | 'PENDING_PARENT_BATCH_APPROVAL' | 'READY_FOR_PROCESSING'",
  ).describe('Status of the batch'),
  'sourceName?': type('string').describe('Source name'),
  'batchName?': type('string').describe('The name assigned to the batch'),
  'jobNumber?': type('string').describe('A name assigned to identiy the batch job executed'),
  'currency?': type('string').describe('The currency the batch job is executed in'),
  'numberOfItemsSubmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of payments in the batch'),
  'valueOfItemsSubmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total value of the payments in the batch'),
  'numberOfItemsFailed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of payments in the batch that failed'),
  'valueOfItemsFailed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total value of failed payments in the batch'),
  'numberOfItemsSucceeded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of payments in the batch that succeeded'),
  'valueOfItemsSucceeded?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total value of successful payments in the batch'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
})

export type BatchRequest = typeof BatchRequestSchema.infer

export const BatchItemInternalTransferSchema = type({
  'batchItemUuid?': type('string').describe('A UUID for this item.'),
  'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
    'status of the batch if internal trasnfer',
  ),
  'result?': type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'message?': 'string',
  }).describe('The outcome of the attempted transaction.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'feeAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The fee charged by fire.com for the payment. In pence or cent.'),
  'taxAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
    ),
  'amountAfterCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of the transfer after fees and taxes. in pence or cent.'),
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID of the source account.'),
  'icanTo?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID for the fire.com account the funds are sent to.'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of funds to send. In cent or pence'),
  'ref?': type('string').describe('The reference on the transaction.'),
  'refId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
    ),
}).describe('The items contained in an internal transfer batch')

export type BatchItemInternalTransfer = typeof BatchItemInternalTransferSchema.infer

export const BatchItemInternationalTransferSchema = type({
  'batchItemUuid?': type('string').describe('A UUID for this item.'),
  'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
    'status of the batch if internal trasnfer',
  ),
  'result?': type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'message?': 'string',
  }).describe('The outcome of the attempted transaction.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
  ),
  'feeAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The fee charged by fire.com for the payment. In pence or cent.'),
  'taxAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
    ),
  'amountAfterCharges?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of the transfer after fees and taxes. in pence or cent.'),
  'icanFrom?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Fire account ID of the source account.'),
  'payeeId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the payee'),
  'amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount of funds to send. In cent or pence'),
  'paymentReason?': type('string').describe('Reason for sending'),
  'myRef?': type('string').describe('The reference on the transaction.'),
  'yourRef?': type('string').describe('Reference on payee account'),
}).describe('The items contained in an internal transfer batch')

export type BatchItemInternationalTransfer = typeof BatchItemInternationalTransferSchema.infer

export const AliasSchema = type({ 'alias?': type('string').describe('The alias of the mandate') })

export type Alias = typeof AliasSchema.infer

export const LocalDetailsSchema = type({
  'nsc?': type('string').describe('the Sort Code of the account'),
  'accountNumber?': type('string').describe('the account number of the account'),
  'bic?': type('string').describe('the BIC of the account'),
  'iban?': type('string').describe('the IBAN of the account'),
})

export type LocalDetails = typeof LocalDetailsSchema.infer

export const InternationalDetailsSchema = type({
  'status?': type("'NONE' | 'REQUESTED' | 'LIVE'").describe(
    'The status associated with the request for international account details.',
  ),
  'swiftCode?': type('string').describe(
    'The SWIFT reachable BIC on the account (if it has international account details)',
  ),
  'iban?': type('string').describe(
    'The SWIFT reachable IBAN on the account (if it has international account details)',
  ),
})

export type InternationalDetails = typeof InternationalDetailsSchema.infer

export const AccountDetailsSchema = type({
  'localDetails?': LocalDetailsSchema,
  'internationalDetails?': InternationalDetailsSchema,
})

export type AccountDetails = typeof AccountDetailsSchema.infer

export const AccountV2Schema = type({
  'ican?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('identifier for the fire.com account (assigned by fire.com)'),
  'name?': type('string').describe(
    'the name the user gives to the account to help them identify it.',
  ),
  'currency?': type('string').describe('The currency of the account'),
  'balance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
    ),
  'status?': type("'LIVE' | 'BREXIT_MIGRATED'").describe(
    'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
  ),
  'accountDetails?': AccountDetailsSchema,
  'defaultAccount?': type('boolean').describe(
    'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
  ),
  'directDebitsAllowed?': type('boolean').describe(
    'Whether or not direct debits can be set up on this account.',
  ),
  'fopOnly?': type('boolean').describe(
    'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
  ),
})

export type AccountV2 = typeof AccountV2Schema.infer

export const StatusSchema = type({
  'status?': type('string').describe('The status to update the payment request to'),
})

export type Status = typeof StatusSchema.infer

export const OrderParamParamsSchema = type("'ASC' | 'DESC'")
export const OrderByParamParamsSchema = type("'DATE'")
export const LimitParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 200')
export const OffsetParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Access Token',
}

export const UnauthorisedErrorResponse = { description: 'An error has occurred' }

export const postV1AppsAccesstokensHandler = defineHandler({
  json: { '~standard': AuthenticationDataSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const getV1AccountsHandler = defineHandler({
  response: { '~standard': type({ 'accounts?': type(AccountSchema).array() })['~standard'] },
})

export const postV1AccountsHandler = defineHandler({
  json: { '~standard': NewAccountSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV1AccountsIcanHandler = defineHandler({
  param: {
    '~standard': type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV1CardsHandler = defineHandler({
  response: { '~standard': type({ 'cards?': type(CardSchema).array() })['~standard'] },
})

export const postV1CardsHandler = defineHandler({
  json: { '~standard': NewCardSchema['~standard'] },
  response: { '~standard': NewCardResponseSchema['~standard'] },
})

export const getV1MeCardsCardIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The cardid of the card to retrieve the associated transactions'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The page of records to return'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'total?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The total number of card transactions in the list.'),
        'dateRangeTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('milisecond timestamp of date range to value.'),
        'transactions?': type(TransactionSchema).array(),
      }),
    ).array()['~standard'],
  },
})

export const postV1MeCardsCardIdBlockHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The cardid of the card to block'),
    })['~standard'],
  },
})

export const postV1MeCardsCardIdUnblockHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The cardid of the card to unblock'),
    })['~standard'],
  },
})

export const postV1PaymentrequestsHandler = defineHandler({
  json: { '~standard': NewPaymentRequestSchema['~standard'] },
  response: { '~standard': PaymentRequestResponseSchema['~standard'] },
})

export const getV1PaymentrequestsPaymentRequestCodeHandler = defineHandler({
  param: {
    '~standard': type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestSchema['~standard'] },
})

export const getV1AspspsHandler = defineHandler({
  query: { '~standard': type({ 'currency?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('number.integer').describe('The total number of ASPSPs in the list.'),
      'aspsps?': type(AspspSchema).array(),
    })['~standard'],
  },
})

export const getV1UsersHandler = defineHandler({
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const getV1UsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Lists a specific User'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getV1AppsHandler = defineHandler({
  response: {
    '~standard': type({ 'applications?': type(ApplicationSchema).array() })['~standard'],
  },
})

export const postV1AppsHandler = defineHandler({
  json: { '~standard': NewApiApplicationSchema['~standard'] },
  response: { '~standard': AppCreatedSchema['~standard'] },
})

export const getV1AppsApplicationIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      applicationId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number associated with the app to retrieve the associated permissions'),
    })['~standard'],
  },
  response: { '~standard': type({ 'permissions?': type(PermissionSchema).array() })['~standard'] },
})

export const getV1AppsPermissionsHandler = defineHandler({
  response: { '~standard': type({ 'permissions?': type(PermissionSchema).array() })['~standard'] },
})

export const getV1PayeesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('number.integer').describe('The total number of payees in the list.'),
      'fundingSources?': type(PayeeSchema).array(),
    })['~standard'],
  },
})

export const getV1PayeesPayeeIdHandler = defineHandler({
  param: {
    '~standard': type({
      payeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The unique ID of the payee.'),
    })['~standard'],
  },
  response: { '~standard': PayeeSchema['~standard'] },
})

export const getV1PayeesPayeeIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      payeeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The unique ID of the payee.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of card transactions in the list.'),
      'dateRangeTo?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('milisecond timestamp of date range to value.'),
      'transactions?': type(TransactionSchema).array(),
    })['~standard'],
  },
})

export const getV1DirectdebitsHandler = defineHandler({
  query: { '~standard': type({ mandateUuid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of direct debits found'),
      'directdebits?': type(DirectDebitSchema).array(),
    })['~standard'],
  },
})

export const getV1DirectdebitsDirectDebitUuidHandler = defineHandler({
  param: {
    '~standard': type({
      directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': DirectDebitSchema['~standard'] },
})

export const postV1DirectdebitsDirectDebitUuidRejectHandler = defineHandler({
  param: {
    '~standard': type({
      directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
    })['~standard'],
  },
})

export const getV1MandatesHandler = defineHandler({
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of direct debits found'),
      'mandates?': type(MandateSchema).array(),
    })['~standard'],
  },
})

export const getV1MandatesMandateUuidHandler = defineHandler({
  param: {
    '~standard': type({
      mandateUuid: type('string').describe('The uuid of the mandate to retrieve.'),
    })['~standard'],
  },
  response: { '~standard': MandateSchema['~standard'] },
})

export const putV1MandatesMandateUuidHandler = defineHandler({
  param: {
    '~standard': type({
      mandateUuid: type('string').describe('The uuid of the mandate to update.'),
    })['~standard'],
  },
  json: { '~standard': AliasSchema['~standard'] },
})

export const postV1MandatesMandateUuidCancelHandler = defineHandler({
  param: {
    '~standard': type({
      mandateUuid: type('string').describe('The uuid of the mandate to cancel.'),
    })['~standard'],
  },
})

export const postV1MandatesMandateUuidActivateHandler = defineHandler({
  param: {
    '~standard': type({
      mandateUuid: type('string').describe('The uuid of the mandate to activate.'),
    })['~standard'],
  },
})

export const getV1BatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'batchTypes?': type(
        "'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'INTERNATIONAL_TRANSFER' | 'NEW_PAYEE'",
      ).describe('The type of the batch. Can be one of the listed enums.'),
      'orderBy?': type("'DATE'").describe(
        'You can order the batches by date. No other options at this time',
      ),
      'order?': type("'DESC' | 'ASC'").describe(
        'You can order the batches by ascending or descending order.',
      ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('total number of batches returned'),
      'batchRequests?': type(BatchRequestSchema).array(),
    })['~standard'],
  },
})

export const postV1BatchesHandler = defineHandler({
  json: { '~standard': NewBatchSchema['~standard'] },
  response: { '~standard': NewBatchResponseSchema['~standard'] },
})

export const getV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('total number of batches returned'),
      'items?': type(BatchItemInternalTransferSchema).array(),
    })['~standard'],
  },
})

export const postV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'icanFrom?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The account ID for the fire.com account the funds are taken from'),
      'icanTo?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The account ID for the fire.com account the funds are directed to'),
      'amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        ),
      'ref?': type('string').describe('The reference on the transaction'),
    })['~standard'],
  },
  response: { '~standard': NewBatchItemResponseSchema['~standard'] },
})

export const getV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('total number of batches returned'),
      'items?': type(BatchItemBankTransferSchema).array(),
    })['~standard'],
  },
})

export const postV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(BatchItemBankTransferMode1Schema).or(BatchItemBankTransferMode2Schema)[
      '~standard'
    ],
  },
  response: { '~standard': NewBatchItemResponseSchema['~standard'] },
})

export const deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      itemUuid: type('string').describe('The uuid of the item to remove.'),
    })['~standard'],
  },
})

export const deleteV1BatchesBatchUuidBanktransfersItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      itemUuid: type('string').describe('The uuid of the item to remove.'),
    })['~standard'],
  },
})

export const getV1BatchesBatchUuidHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  response: { '~standard': BatchSchema['~standard'] },
})

export const putV1BatchesBatchUuidHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
})

export const deleteV1BatchesBatchUuidHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
})

export const getV1BatchesBatchUuidApprovalsHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  response: { '~standard': BatchApproverSchema['~standard'] },
})

export const getV2AccountsHandler = defineHandler({
  response: { '~standard': type({ 'activities?': type(AccountV2Schema).array() })['~standard'] },
})

export const getV2AccountsIcanHandler = defineHandler({
  param: {
    '~standard': type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    })['~standard'],
  },
  response: { '~standard': AccountV2Schema['~standard'] },
})

export const putV2AccountsIcanHandler = defineHandler({
  param: {
    '~standard': type({ ican: type('string').describe('The unique id for the account') })[
      '~standard'
    ],
  },
  json: { '~standard': AccountConfigurationSchema['~standard'] },
})

export const putV2AccountsIcanInternationaldetailsHandler = defineHandler({
  param: {
    '~standard': type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    })['~standard'],
  },
})

export const getV2ActivitiesHandler = defineHandler({
  response: { '~standard': type({ 'activities?': type(ActivitySchema).array() })['~standard'] },
})

export const getV2PaymentrequestsPaymentRequestCodePaymentsHandler = defineHandler({
  param: {
    '~standard': type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestPaymentSchema['~standard'] },
})

export const getV2PaymentrequestsPaymentRequestCodeReportsHandler = defineHandler({
  param: {
    '~standard': type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestReportSchema['~standard'] },
})

export const getV2PaymentrequestsSentHandler = defineHandler({
  response: { '~standard': PaymentRequestsSentSchema['~standard'] },
})

export const getV2PaymentrequestsPaymentRequestCodePublicHandler = defineHandler({
  param: {
    '~standard': type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    })['~standard'],
  },
  response: { '~standard': PublicPaymentRequestSchema['~standard'] },
})

export const getV2FxRateHandler = defineHandler({
  query: {
    '~standard': type({
      sellCurrency: type('string').describe('The currency the money is currently in'),
      buyCurrency: type('string').describe('The currency the money is being converted to'),
    })['~standard'],
  },
  response: { '~standard': FxRateSchema['~standard'] },
})

export const getV2LimitsHandler = defineHandler({
  response: { '~standard': LimitSchema['~standard'] },
})

export const getV2WebhooksWebhookIdEventsEventTestHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the webhook to test'),
      event: type(
        "'LODGEMENT_RECEIVED' | 'PAYMENT_RECEIVED' | 'PAYMENT_REQUEST_PAYMENT_RECEIVED' | 'ACCOUNT_CREATED' | 'CARD_CREATED' | 'CARD_AUTHORISATION' | 'CARD_SETTLEMENT' | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED' | 'PIS_LODGEMENT_RECEIVED'",
      ).describe(
        'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
      ),
    })['~standard'],
  },
})

export const getV2WebhooksHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV2BatchesBatchUuidNewpayeesHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The UUID for the batch') })[
      '~standard'
    ],
  },
  response: { '~standard': NewPayeesBatchSchema['~standard'] },
})

export const getV2PaymentsPaymentUuidHandler = defineHandler({
  param: {
    '~standard': type({
      paymentUuid: type('string').describe('The unique id for the transaction.'),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestPaymentSchema['~standard'] },
})

export const getV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('total number of batches returned'),
      'items?': type(BatchItemInternationalTransferSchema).array(),
    })['~standard'],
  },
})

export const postV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: {
    '~standard': type({ batchUuid: type('string').describe('The uuid of the batch.') })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'icanFrom?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The Fire account ID for the fire.com account the funds are taken from.'),
      'payeeId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the existing payee'),
      'amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        ),
      'myRef?': type('string').describe(
        'The reference on the transaction for your records - not shown to the beneficiary.',
      ),
      'yourRef?': type('string').describe(
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      ),
      'paymentReason?': type('string').describe(
        'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      ),
    })['~standard'],
  },
  response: { '~standard': NewBatchItemResponseSchema['~standard'] },
})

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      itemUuid: type('string').describe('The uuid of the item to remove.'),
    })['~standard'],
  },
})

export const getV2UsersUserIdAddressHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Lists a specific User'),
    })['~standard'],
  },
  response: { '~standard': AddressSchema['~standard'] },
})

export const getV2ServicesHandler = defineHandler({
  response: { '~standard': type(BusinessServiceSchema).array()['~standard'] },
})

export const putV2PaymentrequestsPaymentRequestCodeStatusHandler = defineHandler({
  param: {
    '~standard': type({
      paymentRequestCode: type('string').describe('The code of the payment request to update'),
    })['~standard'],
  },
  json: { '~standard': StatusSchema['~standard'] },
})

export const getV3AccountsIcanTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
      'dateRangeFrom?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range start date.'),
      'dateRangeTo?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range end date.'),
      'startAfter?': type('string').describe(
        'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'links?': type(
        type({
          'rel?': type('string').describe(
            'The relationship of this link to the current object - self, next, prev page.',
          ),
          'href?': type('string').describe('The URL of the linked page'),
        }),
      ).array(),
      'content?': type(TransactionSchema).array(),
    })['~standard'],
  },
})
