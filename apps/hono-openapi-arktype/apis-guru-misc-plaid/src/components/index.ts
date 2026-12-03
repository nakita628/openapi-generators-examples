import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ACHClassSchema = type("'ccd' | 'ppd' | 'tel' | 'web'")
  .describe(
    'Specifies the use case of the transfer. Required for transfers on an ACH network.\n\n`"ccd"` - Corporate Credit or Debit - fund transfer between two corporate bank accounts\n\n`"ppd"` - Prearranged Payment or Deposit - the transfer is part of a pre-existing relationship with a consumer, eg. bill payment\n\n`"tel"` - Telephone-Initiated Entry\n\n`"web"` - Internet-Initiated Entry - debits from a consumer’s account where their authorization is obtained over the Internet',
  )
  .configure({ ref: 'ACHClass' })

export type ACHClass = typeof ACHClassSchema.infer

export const APIClientIDSchema = type('string')
  .describe(
    'Your Plaid API `client_id`. The `client_id` is required and may be provided either in the `PLAID-CLIENT-ID` header or as part of a request body.',
  )
  .configure({ ref: 'APIClientID' })

export type APIClientID = typeof APIClientIDSchema.infer

export const APISecretSchema = type('string')
  .describe(
    'Your Plaid API `secret`. The `secret` is required and may be provided either in the `PLAID-SECRET` header or as part of a request body.',
  )
  .configure({ ref: 'APISecret' })

export type APISecret = typeof APISecretSchema.infer

export const APRSchema = type({
  apr_percentage: type('number').describe('Annual Percentage Rate applied.\n'),
  apr_type: type("'balance_transfer_apr' | 'cash_apr' | 'purchase_apr' | 'special'").describe(
    'The type of balance to which the APR applies.',
  ),
  balance_subject_to_apr: type('number | null').describe(
    'Amount of money that is subjected to the APR if a balance was carried beyond payment due date. How it is calculated can vary by card issuer. It is often calculated as an average daily balance.',
  ),
  interest_charge_amount: type('number | null').describe(
    'Amount of money charged due to interest from last statement.',
  ),
  '+': 'delete',
})
  .describe('Information about the APR on the account.')
  .configure({ ref: 'APR' })

export type APR = typeof APRSchema.infer

export const AccessTokenSchema = type('string')
  .describe('The access token associated with the Item data is being requested for.')
  .configure({ ref: 'AccessToken' })

export type AccessToken = typeof AccessTokenSchema.infer

export const AccessTokenNullableSchema = type('string | null')
  .describe('The access token associated with the Item data is being requested for.')
  .configure({ ref: 'AccessTokenNullable' })

export type AccessTokenNullable = typeof AccessTokenNullableSchema.infer

export const AccountProductAccessSchema = type({
  'account_data?': type('boolean | null').describe(
    'Allow the application to access account data. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'statements?': type('boolean | null').describe(
    'Allow the application to access bank statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'tax_documents?': type('boolean | null').describe(
    'Allow the application to access tax documents. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
})
  .describe('Allow the application to access specific products on this account')
  .configure({ ref: 'AccountProductAccess' })

export type AccountProductAccess = typeof AccountProductAccessSchema.infer

export const AccountProductAccessNullableSchema = type(
  type(AccountProductAccessSchema).and('unknown'),
)
  .or('null')
  .describe('Allow the application to access specific products on this account')
  .configure({ ref: 'AccountProductAccessNullable' })

export type AccountProductAccessNullable = typeof AccountProductAccessNullableSchema.infer

export const AccountAccessSchema = type({
  'account_product_access?': AccountProductAccessNullableSchema,
  'authorized?': type('boolean | null').describe(
    'Allow the application to see this account (and associated details, including balance) in the list of accounts  If unset, defaults to `true`.',
  ),
  unique_id: type('string').describe(
    'The unique account identifier for this account. This value must match that returned by the data access API for this account.',
  ),
})
  .describe(
    'Allow or disallow product access by account. Unlisted (e.g. missing) accounts will be considered `new_accounts`.',
  )
  .configure({ ref: 'AccountAccess' })

export type AccountAccess = typeof AccountAccessSchema.infer

export const AccountBalanceSchema = type({
  available: type('number | null').describe(
    'The amount of funds available to be withdrawn from the account, as determined by the financial institution.\n\nFor `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows.\n\nFor `depository`-type accounts, the `available` balance typically equals the `current` balance less any pending outflows plus any pending inflows. For `depository`-type accounts, the `available` balance does not include the overdraft limit.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the `available` balance is the total cash available to withdraw as presented by the institution.\n\nNote that not all institutions calculate the `available`  balance. In the event that `available` balance is unavailable, Plaid will return an `available` balance value of `null`.\n\nAvailable balance may be cached and is not guaranteed to be up-to-date in realtime unless the value was returned by `/accounts/balance/get`.\n\nIf `current` is `null` this field is guaranteed not to be `null`.',
  ),
  current: type('number | null').describe(
    "The total amount of funds in or owed by the account.\n\nFor `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder.\n\nFor `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case of student loan accounts at Sallie Mae (`ins_116944`). For Sallie Mae student loans, the account's balance includes both principal and any outstanding interest.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the current balance is the total value of assets as presented by the institution.\n\nNote that balance information may be cached unless the value was returned by `/accounts/balance/get`; if the Item is enabled for Transactions, the balance will be at least as recent as the most recent Transaction update. If you require realtime balance information, use the `available` balance as provided by `/accounts/balance/get`.\n\nWhen returned by `/accounts/balance/get`, this field may be `null`. When this happens, `available` is guaranteed not to be `null`.",
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null.',
  ),
  'last_updated_datetime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time that the balance for the given account has been updated\n\nThis is currently only provided when the `min_last_updated_datetime` is passed when calling `/accounts/balance/get` for `ins_128026` (Capital One).',
    ),
  limit: type('number | null').describe(
    'For `credit`-type accounts, this represents the credit limit.\n\nFor `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe.\n\nIn North America, this field is typically only available for `credit`-type accounts.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe(
    'A set of fields describing the balance for an account. Balance information may be cached unless the balance object was returned by `/accounts/balance/get`.',
  )
  .configure({ ref: 'AccountBalance' })

export type AccountBalance = typeof AccountBalanceSchema.infer

export const AccountSubtypeSchema = type(
  type.enumerated(
    '401a',
    '401k',
    '403B',
    '457b',
    '529',
    'brokerage',
    'cash isa',
    'crypto exchange',
    'education savings account',
    'ebt',
    'fixed annuity',
    'gic',
    'health reimbursement arrangement',
    'hsa',
    'isa',
    'ira',
    'lif',
    'life insurance',
    'lira',
    'lrif',
    'lrsp',
    'non-custodial wallet',
    'non-taxable brokerage account',
    'other',
    'other insurance',
    'other annuity',
    'prif',
    'rdsp',
    'resp',
    'rlif',
    'rrif',
    'pension',
    'profit sharing plan',
    'retirement',
    'roth',
    'roth 401k',
    'rrsp',
    'sep ira',
    'simple ira',
    'sipp',
    'stock plan',
    'thrift savings plan',
    'tfsa',
    'trust',
    'ugma',
    'utma',
    'variable annuity',
    'credit card',
    'paypal',
    'cd',
    'checking',
    'savings',
    'money market',
    'prepaid',
    'auto',
    'business',
    'commercial',
    'construction',
    'consumer',
    'home equity',
    'loan',
    'mortgage',
    'overdraft',
    'line of credit',
    'student',
    'cash management',
    'keogh',
    'mutual fund',
    'recurring',
    'rewards',
    'safe deposit',
    'sarsep',
    'payroll',
  ),
)
  .or('null')
  .describe(
    'See the [Account type schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full listing of account types and corresponding subtypes.',
  )
  .configure({ ref: 'AccountSubtype' })

export type AccountSubtype = typeof AccountSubtypeSchema.infer

export const AccountTypeSchema = type(
  "'investment' | 'credit' | 'depository' | 'loan' | 'brokerage' | 'other'",
)
  .describe(
    '`investment:` Investment account. In API versions 2018-05-22 and earlier, this type is called `brokerage` instead.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  )
  .configure({ ref: 'AccountType' })

export type AccountType = typeof AccountTypeSchema.infer

export const AccountBaseSchema = type({
  account_id: type('string').describe(
    "Plaid’s unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the account.\n\nThe `account_id` can also change if the `access_token` is deleted and the same credentials that were used to generate that `access_token` are used to generate a new `access_token` on a later date. In that case, the new `account_id` will be different from the old `account_id`.\n\nIf an account with a specific `account_id` disappears instead of changing, the account is likely closed. Closed accounts are not returned by the Plaid API.\n\nLike all Plaid identifiers, the `account_id` is case sensitive.",
  ),
  balances: AccountBalanceSchema,
  mask: type('string | null').describe(
    "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
  ),
  name: type('string').describe(
    'The name of the account, either assigned by the user or by the financial institution itself',
  ),
  official_name: type('string | null').describe(
    'The official name of the account as given by the financial institution',
  ),
  'persistent_account_id?': type('string').describe(
    'A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This is currently an opt-in field and only supported for Chase Items.',
  ),
  subtype: AccountSubtypeSchema,
  type: AccountTypeSchema,
  'verification_status?': type(
    "'automatically_verified' | 'pending_automatic_verification' | 'pending_manual_verification' | 'manually_verified' | 'verification_expired' | 'verification_failed'",
  ).describe(
    'The current verification status of an Auth Item initiated through Automated or Manual micro-deposits.  Returned for Auth Items only.\n\n`pending_automatic_verification`: The Item is pending automatic verification\n\n`pending_manual_verification`: The Item is pending manual micro-deposit verification. Items remain in this state until the user successfully verifies the two amounts.\n\n`automatically_verified`: The Item has successfully been automatically verified\t\n\n`manually_verified`: The Item has successfully been manually verified\n\n`verification_expired`: Plaid was unable to automatically verify the deposit within 7 calendar days and will no longer attempt to validate the Item. Users may retry by submitting their information again through Link.\n\n`verification_failed`: The Item failed manual micro-deposit verification because the user exhausted all 3 verification attempts. Users may retry by submitting their information again through Link.\t\n\t',
  ),
  '+': 'delete',
})
  .describe('A single account at a financial institution.')
  .configure({ ref: 'AccountBase' })

export type AccountBase = typeof AccountBaseSchema.infer

export const HistoricalBalanceSchema = type({
  current: type('number').describe(
    'The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction.\n\nIf the account has any pending transactions, historical balance amounts on or after the date of the earliest pending transaction may differ if retrieved in subsequent Asset Reports as a result of those pending transactions posting.',
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD)',
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe('An object representing a balance held by an account in the past')
  .configure({ ref: 'HistoricalBalance' })

export type HistoricalBalance = typeof HistoricalBalanceSchema.infer

export const AddressDataSchema = type({
  city: type('string | null').describe('The full city name'),
  country: type('string | null').describe('The ISO 3166-1 alpha-2 country code'),
  postal_code: type('string | null').describe(
    'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
  ),
  region: type('string | null').describe(
    'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
  ),
  street: type('string').describe('The full street address\nExample: `"564 Main Street, APT 15"`'),
  '+': 'delete',
})
  .describe('Data about the components comprising an address.')
  .configure({ ref: 'AddressData' })

export type AddressData = typeof AddressDataSchema.infer

export const AddressSchema = type({
  data: AddressDataSchema,
  'primary?': type('boolean').describe(
    'When `true`, identifies the address as the primary address on an account.',
  ),
  '+': 'delete',
})
  .describe('A physical mailing address.')
  .configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const EmailSchema = type({
  data: type('string').describe('The email address.'),
  primary: type('boolean').describe(
    'When `true`, identifies the email address as the primary email on an account.',
  ),
  type: type("'primary' | 'secondary' | 'other'").describe(
    'The type of email account as described by the financial institution.',
  ),
  '+': 'delete',
})
  .describe('An object representing an email address')
  .configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const PhoneNumberSchema = type({
  data: type('string').describe('The phone number.'),
  primary: type('boolean').describe(
    'When `true`, identifies the phone number as the primary number on an account.',
  ),
  type: type("'home' | 'work' | 'office' | 'mobile' | 'mobile1' | 'other'").describe(
    'The type of phone number.',
  ),
  '+': 'delete',
})
  .describe('A phone number')
  .configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const OwnerSchema = type({
  addresses: type(AddressSchema)
    .array()
    .describe(
      'Data about the various addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    ),
  emails: type(EmailSchema)
    .array()
    .describe(
      'A list of email addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    ),
  names: type('string[]').describe(
    "A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders.\n\nIf an Item contains multiple accounts with different owner names, some institutions will report all names associated with the Item in each account's `names` array.",
  ),
  phone_numbers: type(PhoneNumberSchema)
    .array()
    .describe(
      'A list of phone numbers associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    ),
  '+': 'delete',
})
  .describe(
    'Data returned from the financial institution about the owner or owners of an account. Only the `names` array must be non-empty.',
  )
  .configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

export const OwnershipTypeSchema = type("'individual' | 'joint' | 'association' | 'trust' | null")
  .describe(
    'How an asset is owned.\n\n`association`: Ownership by a corporation, partnership, or unincorporated association, including for-profit and not-for-profit organizations.\n`individual`: Ownership by an individual.\n`joint`: Joint ownership by multiple parties.\n`trust`: Ownership by a revocable or irrevocable trust.',
  )
  .configure({ ref: 'OwnershipType' })

export type OwnershipType = typeof OwnershipTypeSchema.infer

export const LocationSchema = type({
  address: type('string | null').describe('The street address where the transaction occurred.'),
  city: type('string | null').describe('The city where the transaction occurred.'),
  country: type('string | null').describe(
    'The ISO 3166-1 alpha-2 country code where the transaction occurred.',
  ),
  lat: type('number | null').describe('The latitude where the transaction occurred.'),
  lon: type('number | null').describe('The longitude where the transaction occurred.'),
  postal_code: type('string | null').describe(
    'The postal code where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `zip`.',
  ),
  region: type('string | null').describe(
    'The region or state where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `state`.',
  ),
  store_number: type('string | null').describe(
    'The merchant defined store number where the transaction occurred.',
  ),
  '+': 'delete',
})
  .describe('A representation of where a transaction took place')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const PaymentMetaSchema = type({
  by_order_of: type('string | null').describe(
    'The party initiating a wire transfer. Will be `null` if the transaction is not a wire transfer.',
  ),
  payee: type('string | null').describe(
    'For transfers, the party that is receiving the transaction.',
  ),
  payer: type('string | null').describe('For transfers, the party that is paying the transaction.'),
  payment_method: type('string | null').describe("The type of transfer, e.g. 'ACH'"),
  payment_processor: type('string | null').describe('The name of the payment processor'),
  ppd_id: type('string | null').describe('The ACH PPD ID for the payer.'),
  reason: type('string | null').describe('The payer-supplied description of the transfer.'),
  reference_number: type('string | null').describe(
    'The transaction reference number supplied by the financial institution.',
  ),
  '+': 'delete',
})
  .describe(
    'Transaction information specific to inter-bank transfers. If the transaction was not an inter-bank transfer, all fields will be `null`.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, the `payment_meta` key will always appear, but no data elements are guaranteed. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  )
  .configure({ ref: 'PaymentMeta' })

export type PaymentMeta = typeof PaymentMetaSchema.infer

export const TransactionBaseSchema = type({
  account_id: type('string').describe('The ID of the account in which this transaction occurred.'),
  'account_owner?': type('string | null').describe(
    'The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts.',
  ),
  amount: type('number').describe(
    "The settled value of the transaction, denominated in the transactions's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
  ),
  'category?': type('string[] | null').describe(
    'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  ),
  'category_id?': type('string | null').describe(
    'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  ),
  'check_number?': type('string | null').describe(
    'The check number of the transaction. This field is only populated for check transactions.',
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'location?': LocationSchema,
  'logo_url?': type('string | null').describe(
    'The logo associated with the merchant, if available. Formatted as a 100x100 pixels PNG file path.',
  ),
  'merchant_name?': type('string | null').describe(
    'The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`.',
  ),
  'name?': type('string').describe(
    'The merchant name or transaction description.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, this field will always appear. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  ),
  'original_description?': type('string | null').describe(
    'The string returned by the financial institution to describe the transaction. For transactions returned by `/transactions/get`, this field is in beta and will be omitted unless the client is both enrolled in the closed beta program and has set `options.include_original_description` to `true`.',
  ),
  'payment_meta?': PaymentMetaSchema,
  pending: type('boolean').describe(
    'When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled.',
  ),
  'pending_transaction_id?': type('string | null').describe(
    "The ID of a posted transaction's associated pending transaction, where applicable.",
  ),
  transaction_id: type('string').describe(
    'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
  ),
  'transaction_type?': type("'digital' | 'place' | 'special' | 'unresolved'").describe(
    'Please use the `payment_channel` field, `transaction_type` will be deprecated in the future.\n\n`digital:` transactions that took place online.\n\n`place:` transactions that were made at a physical location.\n\n`special:` transactions that relate to banks, e.g. fees or deposits.\n\n`unresolved:` transactions that do not fit into the other three types.\n',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'website?': type('string | null').describe(
    'The website associated with the merchant, if available.',
  ),
  '+': 'delete',
})
  .describe('A representation of a transaction')
  .configure({ ref: 'TransactionBase' })

export type TransactionBase = typeof TransactionBaseSchema.infer

export const CreditCategorySchema = type(
  type({
    detailed: type('string').describe(
      "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
    ),
    primary: type('string').describe(
      'A high level category that communicates the broad category of the transaction.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Information describing the intent of the transaction. Most relevant for credit use cases, but not limited to such use cases.',
  )
  .configure({ ref: 'CreditCategory' })

export type CreditCategory = typeof CreditCategorySchema.infer

export const AssetReportTransactionSchema = type(TransactionBaseSchema)
  .and(
    type({
      'credit_category?': CreditCategorySchema,
      'date_transacted?': type('string | null').describe(
        'The date on which the transaction took place, in IS0 8601 format.',
      ),
      '+': 'delete',
    }),
  )
  .describe('A transaction on the asset report')
  .configure({ ref: 'AssetReportTransaction' })

export type AssetReportTransaction = typeof AssetReportTransactionSchema.infer

export const AccountAssetsSchema = type(AccountBaseSchema)
  .and(
    type({
      'days_available?': type('number').describe(
        'The duration of transaction history available for this Item, typically defined as the time since the date of the earliest transaction in that account. Only returned by Assets endpoints.',
      ),
      'historical_balances?': type(HistoricalBalanceSchema)
        .array()
        .describe(
          'Calculated data about the historical balances on the account. Only returned by Assets endpoints and currently not supported by `brokerage` or `investment` accounts.',
        ),
      'owners?': type(OwnerSchema)
        .array()
        .describe(
          'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        ),
      'ownership_type?': OwnershipTypeSchema,
      'transactions?': type(AssetReportTransactionSchema)
        .array()
        .describe(
          'Transaction history associated with the account. Only returned by Assets endpoints. Transaction history returned by endpoints such as `/transactions/get` or `/investments/transactions/get` will be returned in the top-level `transactions` field instead.',
        ),
      '+': 'delete',
    }),
  )
  .describe('Asset information about an account')
  .configure({ ref: 'AccountAssets' })

export type AccountAssets = typeof AccountAssetsSchema.infer

export const AccountFilterSubtypesSchema = type(
  type('string').describe('List of account subtypes.'),
)
  .array()
  .describe('A list of account subtypes to be filtered.')
  .configure({ ref: 'AccountFilterSubtypes' })

export type AccountFilterSubtypes = typeof AccountFilterSubtypesSchema.infer

export const AccountFilterSchema = type({
  'credit?': AccountFilterSubtypesSchema,
  'depository?': AccountFilterSubtypesSchema,
  'investment?': AccountFilterSubtypesSchema,
  'loan?': AccountFilterSubtypesSchema,
})
  .describe(
    'Enumerates the account subtypes that the application wishes for the user to be able to select from. For more details refer to Plaid documentation on account filters.',
  )
  .configure({ ref: 'AccountFilter' })

export type AccountFilter = typeof AccountFilterSchema.infer

export const CreditAccountSubtypeSchema = type("'credit card' | 'paypal' | 'all'")
  .describe(
    'Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit).',
  )
  .configure({ ref: 'CreditAccountSubtype' })

export type CreditAccountSubtype = typeof CreditAccountSubtypeSchema.infer

export const CreditAccountSubtypesSchema = type(CreditAccountSubtypeSchema)
  .array()
  .describe(
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  )
  .configure({ ref: 'CreditAccountSubtypes' })

export type CreditAccountSubtypes = typeof CreditAccountSubtypesSchema.infer

export const CreditFilterSchema = type({
  account_subtypes: CreditAccountSubtypesSchema,
  '+': 'delete',
})
  .describe('A filter to apply to `credit`-type accounts')
  .configure({ ref: 'CreditFilter' })

export type CreditFilter = typeof CreditFilterSchema.infer

export const DepositoryAccountSubtypeSchema = type(
  "'checking' | 'savings' | 'hsa' | 'cd' | 'money market' | 'paypal' | 'prepaid' | 'cash management' | 'ebt' | 'all'",
)
  .describe(
    'Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository).',
  )
  .configure({ ref: 'DepositoryAccountSubtype' })

export type DepositoryAccountSubtype = typeof DepositoryAccountSubtypeSchema.infer

export const DepositoryAccountSubtypesSchema = type(DepositoryAccountSubtypeSchema)
  .array()
  .describe(
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  )
  .configure({ ref: 'DepositoryAccountSubtypes' })

export type DepositoryAccountSubtypes = typeof DepositoryAccountSubtypesSchema.infer

export const DepositoryFilterSchema = type({
  account_subtypes: DepositoryAccountSubtypesSchema,
  '+': 'delete',
})
  .describe('A filter to apply to `depository`-type accounts')
  .configure({ ref: 'DepositoryFilter' })

export type DepositoryFilter = typeof DepositoryFilterSchema.infer

export const InvestmentAccountSubtypeSchema = type
  .enumerated(
    '529',
    '401a',
    '401k',
    '403B',
    '457b',
    'brokerage',
    'cash isa',
    'crypto exchange',
    'education savings account',
    'fixed annuity',
    'gic',
    'health reimbursement arrangement',
    'hsa',
    'ira',
    'isa',
    'keogh',
    'lif',
    'life insurance',
    'lira',
    'lrif',
    'lrsp',
    'mutual fund',
    'non-custodial wallet',
    'non-taxable brokerage account',
    'other',
    'other annuity',
    'other insurance',
    'pension',
    'prif',
    'profit sharing plan',
    'qshr',
    'rdsp',
    'resp',
    'retirement',
    'rlif',
    'roth',
    'roth 401k',
    'rrif',
    'rrsp',
    'sarsep',
    'sep ira',
    'simple ira',
    'sipp',
    'stock plan',
    'tfsa',
    'trust',
    'ugma',
    'utma',
    'variable annuity',
    'all',
  )
  .describe(
    'Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment).',
  )
  .configure({ ref: 'InvestmentAccountSubtype' })

export type InvestmentAccountSubtype = typeof InvestmentAccountSubtypeSchema.infer

export const InvestmentAccountSubtypesSchema = type(InvestmentAccountSubtypeSchema)
  .array()
  .describe(
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  )
  .configure({ ref: 'InvestmentAccountSubtypes' })

export type InvestmentAccountSubtypes = typeof InvestmentAccountSubtypesSchema.infer

export const InvestmentFilterSchema = type({
  account_subtypes: InvestmentAccountSubtypesSchema,
  '+': 'delete',
})
  .describe(
    'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  )
  .configure({ ref: 'InvestmentFilter' })

export type InvestmentFilter = typeof InvestmentFilterSchema.infer

export const LoanAccountSubtypeSchema = type(
  "'auto' | 'business' | 'commercial' | 'construction' | 'consumer' | 'home equity' | 'loan' | 'mortgage' | 'line of credit' | 'student' | 'other' | 'all'",
)
  .describe(
    'Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan).',
  )
  .configure({ ref: 'LoanAccountSubtype' })

export type LoanAccountSubtype = typeof LoanAccountSubtypeSchema.infer

export const LoanAccountSubtypesSchema = type(LoanAccountSubtypeSchema)
  .array()
  .describe(
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  )
  .configure({ ref: 'LoanAccountSubtypes' })

export type LoanAccountSubtypes = typeof LoanAccountSubtypesSchema.infer

export const LoanFilterSchema = type({ account_subtypes: LoanAccountSubtypesSchema, '+': 'delete' })
  .describe('A filter to apply to `loan`-type accounts')
  .configure({ ref: 'LoanFilter' })

export type LoanFilter = typeof LoanFilterSchema.infer

export const AccountFiltersResponseSchema = type({
  'credit?': CreditFilterSchema,
  'depository?': DepositoryFilterSchema,
  'investment?': InvestmentFilterSchema,
  'loan?': LoanFilterSchema,
  '+': 'delete',
})
  .describe('The `account_filters` specified in the original call to `/link/token/create`.\n')
  .configure({ ref: 'AccountFiltersResponse' })

export type AccountFiltersResponse = typeof AccountFiltersResponseSchema.infer

export const AccountIdentitySchema = type(AccountBaseSchema)
  .and(
    type({
      owners: type(OwnerSchema)
        .array()
        .describe(
          'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        ),
      '+': 'delete',
    }),
  )
  .describe('Identity information about an account')
  .configure({ ref: 'AccountIdentity' })

export type AccountIdentity = typeof AccountIdentitySchema.infer

export const AddressMatchScoreSchema = type(
  type({
    'is_postal_code_match?': type('boolean | null').describe(
      'postal code was provided for both and was a match',
    ),
    'score?': type('number.integer | null').describe(
      'Match score for address. 100 is a perfect match and 0 is a no match. If the address is missing from either the API or financial institution, this is empty.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Score found by matching address provided by the API with the address on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  )
  .configure({ ref: 'AddressMatchScore' })

export type AddressMatchScore = typeof AddressMatchScoreSchema.infer

export const EmailAddressMatchScoreSchema = type(
  type({
    'score?': type('number.integer | null').describe(
      'Match score for normalized email. 100 is a perfect match and 0 is a no match. If the email is missing from either the API or financial institution, this is empty.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Score found by matching email provided by the API with the email on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  )
  .configure({ ref: 'EmailAddressMatchScore' })

export type EmailAddressMatchScore = typeof EmailAddressMatchScoreSchema.infer

export const NameMatchScoreSchema = type(
  type({
    'is_business_name_detected?': type('boolean | null').describe(
      'If the name on either of the names that was matched for the score was a business name, with corp, llc, ltd etc in the name. While this being true confirms business name, false means it was either not a business name or Plaid could not detect it as such, since a lot of business names match owner names and are hard to detect.',
    ),
    'is_first_name_or_last_name_match?': type('boolean | null').describe(
      'first or last name completely matched',
    ),
    'is_nickname_match?': type('boolean | null').describe(
      'nickname matched, example Jennifer and Jenn.',
    ),
    'score?': type('number.integer | null').describe(
      'Represents the match score for name. 100 is a perfect score, 85-99 means a strong match, 50-84 is a partial match, less than 50 is a weak match and 0 is a complete mismatch. If the name is missing from either the API or financial institution, this is empty.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Score found by matching name provided by the API with the name on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  )
  .configure({ ref: 'NameMatchScore' })

export type NameMatchScore = typeof NameMatchScoreSchema.infer

export const PhoneNumberMatchScoreSchema = type(
  type({
    'score?': type('number.integer | null').describe(
      'Match score for normalized phone number. 100 is a perfect match and 0 is a no match. If the phone number is missing from either the API or financial institution, this is empty.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Score found by matching phone number provided by the API with the phone number on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  )
  .configure({ ref: 'PhoneNumberMatchScore' })

export type PhoneNumberMatchScore = typeof PhoneNumberMatchScoreSchema.infer

export const AccountIdentityMatchScoreSchema = type(AccountBaseSchema)
  .and(
    type({
      'address?': AddressMatchScoreSchema,
      'email_address?': EmailAddressMatchScoreSchema,
      'legal_name?': NameMatchScoreSchema,
      'phone_number?': PhoneNumberMatchScoreSchema,
      '+': 'delete',
    }),
  )
  .describe('Identity match scores for an account')
  .configure({ ref: 'AccountIdentityMatchScore' })

export type AccountIdentityMatchScore = typeof AccountIdentityMatchScoreSchema.infer

export const IdentityUpdateTypesSchema = type("'PHONES' | 'ADDRESSES' | 'EMAILS' | 'NAMES'")
  .describe('The possible types of identity data that may have changed.')
  .configure({ ref: 'IdentityUpdateTypes' })

export type IdentityUpdateTypes = typeof IdentityUpdateTypesSchema.infer

export const AccountIdsWithUpdatedIdentitySchema = type({
  '[string]': type(IdentityUpdateTypesSchema).array(),
})
  .describe(
    'An object with keys of `account_id`\'s that are mapped to their respective identity attributes that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["PHONES"] }`\n',
  )
  .configure({ ref: 'AccountIdsWithUpdatedIdentity' })

export type AccountIdsWithUpdatedIdentity = typeof AccountIdsWithUpdatedIdentitySchema.infer

export const AccountSelectionCardinalitySchema = type("'SINGLE_SELECT' | 'MULTI_SELECT' | 'ALL'")
  .describe(
    'The application requires that accounts be limited to a specific cardinality.\n`MULTI_SELECT`: indicates that the user should be allowed to pick multiple accounts.\n`SINGLE_SELECT`: indicates that the user should be allowed to pick only a single account.\n`ALL`: indicates that the user must share all of their accounts and should not be given the opportunity to de-select',
  )
  .configure({ ref: 'AccountSelectionCardinality' })

export type AccountSelectionCardinality = typeof AccountSelectionCardinalitySchema.infer

export const AccountSubtypesSchema = type(AccountSubtypeSchema)
  .array()
  .describe(
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  )
  .configure({ ref: 'AccountSubtypes' })

export type AccountSubtypes = typeof AccountSubtypesSchema.infer

export const MinLastUpdatedDatetimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`.\n\nIf the balance that is pulled for `ins_128026` (Capital One) is older than the given timestamp, an `INVALID_REQUEST` error with the code of `LAST_UPDATED_DATETIME_OUT_OF_RANGE` will be returned with the most recent timestamp for the requested account contained in the response.\n\nThis field is only used when the institution is `ins_128026` (Capital One), in which case a value must be provided or an `INVALID_REQUEST` error with the code of `INVALID_FIELD` will be returned. For all other institutions, this field is ignored.',
  )
  .configure({ ref: 'MinLastUpdatedDatetime' })

export type MinLastUpdatedDatetime = typeof MinLastUpdatedDatetimeSchema.infer

export const AccountsBalanceGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'A list of `account_ids` to retrieve for the Item. The default value is `null`.\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
  'min_last_updated_datetime?': MinLastUpdatedDatetimeSchema,
})
  .describe('An optional object to filter `/accounts/balance/get` results.')
  .configure({ ref: 'AccountsBalanceGetRequestOptions' })

export type AccountsBalanceGetRequestOptions = typeof AccountsBalanceGetRequestOptionsSchema.infer

export const AccountsBalanceGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': AccountsBalanceGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AccountsBalanceGetRequest defines the request schema for `/accounts/balance/get`')
  .configure({ ref: 'AccountsBalanceGetRequest' })

export type AccountsBalanceGetRequest = typeof AccountsBalanceGetRequestSchema.infer

export const AccountsGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'An array of `account_ids` to retrieve for the Account.',
  ),
})
  .describe('An optional object to filter `/accounts/get` results.')
  .configure({ ref: 'AccountsGetRequestOptions' })

export type AccountsGetRequestOptions = typeof AccountsGetRequestOptionsSchema.infer

export const AccountsGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': AccountsGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AccountsGetRequest defines the request schema for `/accounts/get`')
  .configure({ ref: 'AccountsGetRequest' })

export type AccountsGetRequest = typeof AccountsGetRequestSchema.infer

export const ProductsSchema = type
  .enumerated(
    'assets',
    'auth',
    'balance',
    'identity',
    'investments',
    'liabilities',
    'payment_initiation',
    'identity_verification',
    'transactions',
    'credit_details',
    'income',
    'income_verification',
    'deposit_switch',
    'standing_orders',
    'transfer',
    'employment',
    'recurring_transactions',
  )
  .describe(
    'A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization.',
  )
  .configure({ ref: 'Products' })

export type Products = typeof ProductsSchema.infer

export const PlaidErrorTypeSchema = type(
  "'INVALID_REQUEST' | 'INVALID_RESULT' | 'INVALID_INPUT' | 'INSTITUTION_ERROR' | 'RATE_LIMIT_EXCEEDED' | 'API_ERROR' | 'ITEM_ERROR' | 'ASSET_REPORT_ERROR' | 'RECAPTCHA_ERROR' | 'OAUTH_ERROR' | 'PAYMENT_ERROR' | 'BANK_TRANSFER_ERROR' | 'INCOME_VERIFICATION_ERROR' | 'MICRODEPOSITS_ERROR'",
)
  .describe('A broad categorization of the error. Safe for programmatic use.')
  .configure({ ref: 'PlaidErrorType' })

export type PlaidErrorType = typeof PlaidErrorTypeSchema.infer

export const PlaidErrorSchema = type(
  type({
    'causes?': type('unknown[]').describe(
      'In the Assets product, a request can pertain to more than one Item. If an error is returned for such a request, `causes` will return an array of errors containing a breakdown of these errors on the individual Item level, if any can be identified.\n\n`causes` will only be provided for the `error_type` `ASSET_REPORT_ERROR`. `causes` will also not be populated inside an error nested within a `warning` object.',
    ),
    display_message: type('string | null').describe(
      'A user-friendly representation of the error code. `null` if the error is not related to user action.\n\nThis may change over time and is not safe for programmatic use.',
    ),
    'documentation_url?': type('string').describe(
      'The URL of a Plaid documentation page with more information about the error',
    ),
    error_code: type('string').describe('The particular error code. Safe for programmatic use.'),
    error_message: type('string').describe(
      'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
    ),
    error_type: PlaidErrorTypeSchema,
    'request_id?': type('string').describe(
      'A unique ID identifying the request, to be used for troubleshooting purposes. This field will be omitted in errors provided by webhooks.',
    ),
    'status?': type('number | null').describe(
      'The HTTP status code associated with the error. This will only be returned in the response body when the error information is provided via a webhook.',
    ),
    'suggested_action?': type('string | null').describe('Suggested steps for resolving the error'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. An Item with a non-`null` error object will only be part of an API response when calling `/item/get` to view Item status. Otherwise, error fields will be `null` if no error has occurred; if an error has occurred, an error code will be returned instead.',
  )
  .configure({ ref: 'PlaidError' })

export type PlaidError = typeof PlaidErrorSchema.infer

export const ItemSchema = type({
  available_products: type(ProductsSchema)
    .array()
    .describe(
      'A list of products available for the Item that have not yet been accessed. The contents of this array will be mutually exclusive with `billed_products`.',
    ),
  billed_products: type(ProductsSchema)
    .array()
    .describe(
      'A list of products that have been billed for the Item. The contents of this array will be mutually exclusive with `available_products`. Note - `billed_products` is populated in all environments but only requests in Production are billed. Also note that products that are billed on a pay-per-call basis rather than a pay-per-Item basis, such as `balance`, will not appear here.\n',
    ),
  consent_expiration_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The RFC 3339 timestamp after which the consent provided by the end user will expire. Upon consent expiration, the item will enter the `ITEM_LOGIN_REQUIRED` error state. To circumvent the `ITEM_LOGIN_REQUIRED` error and maintain continuous consent, the end user can reauthenticate via Link’s update mode in advance of the consent expiration time.\n\nNote - This is only relevant for certain OAuth-based institutions. For all other institutions, this field will be null.\n',
    ),
  'consented_products?': type(ProductsSchema)
    .array()
    .describe(
      'Beta: A list of products that have gone through consent collection for the Item. Only present for those enabled in the beta.\n',
    ),
  error: PlaidErrorSchema,
  'institution_id?': type('string | null').describe(
    'The Plaid Institution ID associated with the Item. Field is `null` for Items created via Same Day Micro-deposits.',
  ),
  item_id: type('string').describe(
    'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
  ),
  'products?': type(ProductsSchema)
    .array()
    .describe('A list of authorized products for the Item.\n'),
  update_type: type("'background' | 'user_present_required'").describe(
    'Indicates whether an Item requires user interaction to be updated, which can be the case for Items with some forms of two-factor authentication.\n\n`background` - Item can be updated in the background\n\n`user_present_required` - Item requires user interaction to be updated',
  ),
  webhook: type('string | null').describe('The URL registered to receive webhooks for the Item.'),
  '+': 'delete',
})
  .describe('Metadata about the Item.')
  .configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const RequestIDSchema = type('string')
  .describe(
    'A unique identifier for the request, which can be used for troubleshooting. This identifier, like all Plaid identifiers, is case sensitive.',
  )
  .configure({ ref: 'RequestID' })

export type RequestID = typeof RequestIDSchema.infer

export const AccountsGetResponseSchema = type({
  accounts: type(AccountBaseSchema)
    .array()
    .describe(
      'An array of financial institution accounts associated with the Item.\nIf `/accounts/balance/get` was called, each account will include real-time balance information.',
    ),
  item: ItemSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'AccountsGetResponse defines the response schema for `/accounts/get` and `/accounts/balance/get`.',
  )
  .configure({ ref: 'AccountsGetResponse' })

export type AccountsGetResponse = typeof AccountsGetResponseSchema.infer

export const ActionStateSchema = type("'UNKNOWN' | 'ATTEMPT' | 'SUCCESS' | 'FAILURE' | 'SKIPPED'")
  .describe('Enum representing the state of the action/activity.')
  .configure({ ref: 'ActionState' })

export type ActionState = typeof ActionStateSchema.infer

export const ActivityTypeSchema = type(
  "'UNKNOWN' | 'ITEM_CREATE' | 'ITEM_IMPORT' | 'ITEM_UPDATE' | 'ITEM_UNLINK' | 'PORTAL_UNLINK' | 'PORTAL_ITEMS_DELETE' | 'ITEM_REMOVE' | 'INVARIANT_CHECKER_DELETION' | 'SCOPES_UPDATE'",
)
  .describe('Types of consent activities')
  .configure({ ref: 'ActivityType' })

export type ActivityType = typeof ActivityTypeSchema.infer

export const ProductAccessSchema = type({
  'accounts_details_transactions?': type('boolean | null').describe(
    'Allow access to "accounts_details_transactions". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'accounts_routing_number?': type('boolean | null').describe(
    'Allow access to "accounts_routing_number". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'accounts_statements?': type('boolean | null').describe(
    'Allow access to "accounts_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'accounts_tax_statements?': type('boolean | null').describe(
    'Allow access to "accounts_tax_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'auth?': type('boolean | null').describe(
    'Allow access to account number details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'customers_profiles?': type('boolean | null').describe(
    'Allow access to "customers_profiles". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'identity?': type('boolean | null').describe(
    'Allow access to the Identity product (name, email, phone, address). Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'statements?': type('boolean | null').describe(
    'Allow access to statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  'transactions?': type('boolean | null').describe(
    'Allow access to transaction details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
  ),
  '+': 'delete',
})
  .describe(
    'The product access being requested. Used to or disallow product access across all accounts. If unset, defaults to all products allowed.',
  )
  .configure({ ref: 'ProductAccess' })

export type ProductAccess = typeof ProductAccessSchema.infer

export const ScopesSchema = type({
  'accounts?': type(AccountAccessSchema).array(),
  'new_accounts?': type('boolean | null').describe(
    'Allow access to newly opened accounts as they are opened. If unset, defaults to `true`.',
  ),
  'product_access?': ProductAccessSchema,
})
  .describe('The scopes object')
  .configure({ ref: 'Scopes' })

export type Scopes = typeof ScopesSchema.infer

export const ScopesNullableSchema = type(type(ScopesSchema).and('unknown'))
  .or('null')
  .describe('The scopes object')
  .configure({ ref: 'ScopesNullable' })

export type ScopesNullable = typeof ScopesNullableSchema.infer

export const ApplicationIDSchema = type('string')
  .describe(
    'This field will map to the application ID that is returned from /item/applications/list, or provided to the institution in an oauth redirect.',
  )
  .configure({ ref: 'ApplicationID' })

export type ApplicationID = typeof ApplicationIDSchema.infer

export const ActivitySchema = type({
  activity: ActivityTypeSchema,
  id: type('string').describe('A unique identifier for the activity'),
  initiated_date: type('string').describe(
    'The date and time this activity was initiated [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
  ),
  initiator: type('string').describe('Application ID of the client who initiated the activity.'),
  'scopes?': ScopesNullableSchema,
  state: ActionStateSchema,
  'target_application_id?': ApplicationIDSchema,
})
  .describe('Describes a consent activity.')
  .configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const AddressDataNullableSchema = type(type(AddressDataSchema).and('unknown'))
  .or('null')
  .describe('Data about the components comprising an address.')
  .configure({ ref: 'AddressDataNullable' })

export type AddressDataNullable = typeof AddressDataNullableSchema.infer

export const AddressNullableSchema = type(type(AddressSchema).and('unknown'))
  .or('null')
  .describe('A physical mailing address.')
  .configure({ ref: 'AddressNullable' })

export type AddressNullable = typeof AddressNullableSchema.infer

export const AddressPurposeLabelSchema = type("'residential' | 'commercial' | 'no_data'")
  .describe(
    "Field describing whether the associated address is being used for commercial or residential purposes.\n\nNote: This value will be `no_data` when Plaid does not have sufficient data to determine the address's use.",
  )
  .configure({ ref: 'AddressPurposeLabel' })

export type AddressPurposeLabel = typeof AddressPurposeLabelSchema.infer

export const ApplicationSchema = type({
  application_id: ApplicationIDSchema,
  application_url: type('string | null').describe("The URL for the application's website"),
  city: type('string | null').describe(
    'A string representing the city of the client’s headquarters.',
  ),
  company_legal_name: type('string | null').describe(
    'A string representing the name of client’s legal entity.',
  ),
  country_code: type('string | null').describe(
    'A string representing the country code of the client’s headquarters.',
  ),
  display_name: type('string | null').describe(
    'A human-readable name of the application for display purposes',
  ),
  join_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date this application was granted production access at Plaid in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
  ),
  logo_url: type('string | null').describe('A URL that links to the application logo image.'),
  name: type('string').describe('The name of the application'),
  postal_code: type('string | null').describe(
    'A string representing the postal code of the client’s headquarters.',
  ),
  reason_for_access: type('string | null').describe(
    'A string provided by the connected app stating why they use their respective enabled products.',
  ),
  region: type('string | null').describe(
    'A string representing the region of the client’s headquarters.',
  ),
  use_case: type('string | null').describe(
    'A string representing client’s broad use case as assessed by Plaid.',
  ),
})
  .describe('Metadata about the application')
  .configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const ApplicationGetRequestSchema = type({
  application_id: ApplicationIDSchema,
  client_id: APIClientIDSchema,
  secret: APISecretSchema,
})
  .describe('ApplicationGetRequest defines the schema for `/application/get`')
  .configure({ ref: 'ApplicationGetRequest' })

export type ApplicationGetRequest = typeof ApplicationGetRequestSchema.infer

export const ApplicationGetResponseSchema = type({
  application: ApplicationSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('ApplicationGetResponse defines the response schema for `/application/get`')
  .configure({ ref: 'ApplicationGetResponse' })

export type ApplicationGetResponse = typeof ApplicationGetResponseSchema.infer

export const AssetTypeSchema = type(
  "'CheckingAccount' | 'SavingsAccount' | 'Investment' | 'MoneyMarketFund' | 'Other'",
)
  .describe(
    'A value from a MISMO prescribed list that specifies financial assets in a mortgage loan transaction. Assets may be either liquid or fixed and are associated with a corresponding asset amount.',
  )
  .configure({ ref: 'AssetType' })

export type AssetType = typeof AssetTypeSchema.infer

export const AssetDetailSchema = type({
  AssetAccountIdentifier: type('string').describe(
    'A unique alphanumeric string identifying an asset.',
  ),
  AssetAsOfDate: type('string').describe(
    'Account Report As of Date / Create Date. Format YYYY-MM-DD',
  ),
  AssetAvailableBalanceAmount: type('number').describe('Asset Account Available Balance.'),
  AssetCurrentBalanceAmount: type('number').describe('A vendor created unique Identifier'),
  AssetDaysRequestedCount: type('number.integer').describe(
    'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
  ),
  AssetDescription: type('string | null').describe(
    'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
  ),
  AssetOwnershipType: type('string | null').describe('Ownership type of the asset account.'),
  AssetType: AssetTypeSchema,
  AssetTypeAdditionalDescription: type('string | null').describe(
    'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
  ),
  AssetUniqueIdentifier: type('string').describe('A vendor created unique Identifier.'),
  '+': 'delete',
})
  .describe('Details about an asset.')
  .configure({ ref: 'AssetDetail' })

export type AssetDetail = typeof AssetDetailSchema.infer

export const AssetHolderNameSchema = type({
  FullName: type('string').describe('The unparsed name of either an individual or a legal entity.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetHolderName' })

export type AssetHolderName = typeof AssetHolderNameSchema.infer

export const AssetHolderSchema = type({ NAME: AssetHolderNameSchema, '+': 'delete' })
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetHolder' })

export type AssetHolder = typeof AssetHolderSchema.infer

export const AssetOwnerSchema = type({
  AssetOwnerText: type('string | null').describe('Account Owner Full Name.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetOwner' })

export type AssetOwner = typeof AssetOwnerSchema.infer

export const AssetOwnersSchema = type({
  ASSET_OWNER: type(AssetOwnerSchema)
    .array()
    .describe('Multiple Occurances of Account Owners Full Name up to 4.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetOwners' })

export type AssetOwners = typeof AssetOwnersSchema.infer

export const AssetTransactionDescriptionSchema = type({
  AssetTransactionDescription: type('string').describe(
    'Asset Transaction Description String up to 3 occurances 1 required.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetTransactionDescription' })

export type AssetTransactionDescription = typeof AssetTransactionDescriptionSchema.infer

export const AssetTransactionCategoryTypeSchema = type(
  type.enumerated(
    'ATMFee',
    'Advertising',
    'AirTravel',
    'AlcoholBars',
    'Allowance',
    'Amusement',
    'Arts',
    'AutoTransport',
    'AutoInsurance',
    'AutoPayment',
    'BabySupplies',
    'BabysitterDaycare',
    'BankFee',
    'BillsUtilities',
    'Bonus',
    'BooksSupplies',
    'Business Services',
    'Buy',
    'CashATM',
    'Charity',
    'Check',
    'ChildSupport',
    'Clothing',
    'CoffeeShops',
    'CreditCardPayment',
    'Dentist',
    'Doctor',
    'Education',
    'ElectronicsSoftware',
    'Entertainment',
    'Eyecare',
    'FastFood',
    'FederalTax',
    'FeesCharges',
    'FinanceCharge',
    'Financial',
    'FinancialAdvisor',
    'FoodDining',
    'Furnishings',
    'GasFuel',
    'GiftsDonations',
    'Groceries',
    'Gym',
    'Hair',
    'HealthFitness',
    'HealthInsurance',
    'Hobbies',
    'Home',
    'HomeImprovement',
    'HomeInsurance',
    'HomePhone',
    'HomeServices',
    'HomeSupplies',
    'Hotel',
    'Income',
    'InterestIncome',
    'Internet',
    'Investments',
    'Kids',
    'KidsActivities',
    'LateFee',
    'Laundry',
    'LawnGarden',
    'Legal',
    'LifeInsurance',
    'LoanInsurance',
    'LoanPayment',
    'Loans',
    'MobilePhone',
    'MortgageRent',
    'MoviesDVDs',
    'Music',
    'NewspapersMagazines',
    'OfficeSupplies',
    'Parking',
    'Paycheck',
    'PersonalCare',
    'PetFoodSupplies',
    'PetGrooming',
    'Pets',
    'Pharmacy',
    'Printing',
    'Property Tax',
    'Public Transportation',
    'Reimbursement',
    'RentalCarTaxi',
    'Restaurants',
    'SalesTax',
    'ServiceParts',
    'ServiceFee',
    'Shipping',
    'Shopping',
    'SpaMassage',
    'SportingGoods',
    'Sports',
    'StateTax',
    'Student Loan',
    'Taxes',
    'Television',
    'Toys',
    'Transfer',
    'Travel',
    'Tuition',
    'Uncategorized',
    'Utilities',
    'Vacation',
    'Veterinary',
  ),
)
  .or('null')
  .describe('Asset Transaction Category Type Enumerated derived by Vendor.')
  .configure({ ref: 'AssetTransactionCategoryType' })

export type AssetTransactionCategoryType = typeof AssetTransactionCategoryTypeSchema.infer

export const AssetTransactionTypeSchema = type("'Credit' | 'Debit'")
  .describe('Asset Transaction Type.')
  .configure({ ref: 'AssetTransactionType' })

export type AssetTransactionType = typeof AssetTransactionTypeSchema.infer

export const AssetTransactionDetailSchema = type({
  AssetTransactionAmount: type('number').describe('Asset Transaction Amount.'),
  AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
  AssetTransactionDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Asset Transaction Date.'),
  AssetTransactionPaidByName: type('string | null').describe(
    'Populate with who did the transaction.',
  ),
  AssetTransactionPostDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Asset Transaction Post Date.'),
  AssetTransactionType: AssetTransactionTypeSchema,
  AssetTransactionTypeAdditionalDescription: type('string | null').describe(
    'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
  ),
  AssetTransactionUniqueIdentifier: type('string').describe('A vendor created unique Identifier.'),
  FinancialInstitutionTransactionIdentifier: type('string | null').describe(
    'FI provided Transaction Identifier.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetTransactionDetail' })

export type AssetTransactionDetail = typeof AssetTransactionDetailSchema.infer

export const AssetTransactionSchema = type({
  ASSET_TRANSACTION_DESCRIPTON: type(AssetTransactionDescriptionSchema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  '+': 'delete',
})
  .describe('An object representing...')
  .configure({ ref: 'AssetTransaction' })

export type AssetTransaction = typeof AssetTransactionSchema.infer

export const AssetTransactionsSchema = type({
  ASSET_TRANSACTION: type(AssetTransactionSchema).array(),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'AssetTransactions' })

export type AssetTransactions = typeof AssetTransactionsSchema.infer

export const ValidationSourceSchema = type({
  ValidationSourceName: type('string | null').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  ),
  ValidationSourceReferenceIdentifier: type('string | null').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'ValidationSource' })

export type ValidationSource = typeof ValidationSourceSchema.infer

export const ValidationSourcesSchema = type({
  VALIDATION_SOURCE: type(ValidationSourceSchema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'ValidationSources' })

export type ValidationSources = typeof ValidationSourcesSchema.infer

export const AssetSchema = type({
  ASSET_DETAIL: AssetDetailSchema,
  ASSET_HOLDER: AssetHolderSchema,
  ASSET_OWNERS: AssetOwnersSchema,
  ASSET_TRANSACTIONS: AssetTransactionsSchema,
  VALIDATION_SOURCES: ValidationSourcesSchema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'Asset' })

export type Asset = typeof AssetSchema.infer

export const AssetReportIdSchema = type('string')
  .describe(
    'A unique ID identifying an Asset Report. Like all Plaid identifiers, this ID is case sensitive.',
  )
  .configure({ ref: 'AssetReportId' })

export type AssetReportId = typeof AssetReportIdSchema.infer

export const ItemIdSchema = type('string')
  .describe('The `item_id` of the Item associated with this webhook, warning, or error')
  .configure({ ref: 'ItemId' })

export type ItemId = typeof ItemIdSchema.infer

export const AssetReportItemSchema = type({
  accounts: type(AccountAssetsSchema)
    .array()
    .describe('Data about each of the accounts open on the Item.'),
  date_last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when this Item’s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
  ),
  institution_id: type('string').describe(
    'The id of the financial institution associated with the Item.',
  ),
  institution_name: type('string').describe(
    'The full financial institution name associated with the Item.',
  ),
  item_id: ItemIdSchema,
  '+': 'delete',
})
  .describe('A representation of an Item within an Asset Report.')
  .configure({ ref: 'AssetReportItem' })

export type AssetReportItem = typeof AssetReportItemSchema.infer

export const AssetReportUserSchema = type({
  'client_user_id?': type('string | null').describe(
    'An identifier you determine and submit for the user.',
  ),
  'email?': type('string | null').describe("The user's email address."),
  'first_name?': type('string | null').describe(
    "The user's first name. Required for the Fannie Mae Day 1 Certainty™ program.",
  ),
  'last_name?': type('string | null').describe(
    "The user's last name.  Required for the Fannie Mae Day 1 Certainty™ program.",
  ),
  'middle_name?': type('string | null').describe("The user's middle name"),
  'phone_number?': type('string | null').describe(
    'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
  ),
  'ssn?': type('string | null').describe(
    'The user\'s Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program.\n\nFormat: "ddd-dd-dddd"',
  ),
  '+': 'delete',
})
  .describe(
    'The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae’s Day 1 Certainty™ program.',
  )
  .configure({ ref: 'AssetReportUser' })

export type AssetReportUser = typeof AssetReportUserSchema.infer

export const AssetReportSchema = type({
  asset_report_id: AssetReportIdSchema,
  client_report_id: type('string | null').describe(
    'An identifier you determine and submit for the Asset Report.',
  ),
  date_generated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the Asset Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
  ),
  days_requested: type('number').describe('The duration of transaction history you requested'),
  items: type(AssetReportItemSchema)
    .array()
    .describe('Data returned by Plaid about each of the Items included in the Asset Report.'),
  user: AssetReportUserSchema,
  '+': 'delete',
})
  .describe('An object representing an Asset Report')
  .configure({ ref: 'AssetReport' })

export type AssetReport = typeof AssetReportSchema.infer

export const AssetReportAddOnsSchema = type("'investments' | 'fast_assets'")
  .describe('A list of add-ons that should be included in the Asset Report')
  .configure({ ref: 'AssetReportAddOns' })

export type AssetReportAddOns = typeof AssetReportAddOnsSchema.infer

export const AssetReportTokenSchema = type('string')
  .describe(
    'A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report.',
  )
  .configure({ ref: 'AssetReportToken' })

export type AssetReportToken = typeof AssetReportTokenSchema.infer

export const AssetReportAuditCopyCreateRequestSchema = type({
  asset_report_token: AssetReportTokenSchema,
  'auditor_id?': type('string').describe(
    'The `auditor_id` of the third party with whom you would like to share the Asset Report.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'AssetReportAuditCopyCreateRequest defines the request schema for `/asset_report/audit_copy/get`',
  )
  .configure({ ref: 'AssetReportAuditCopyCreateRequest' })

export type AssetReportAuditCopyCreateRequest = typeof AssetReportAuditCopyCreateRequestSchema.infer

export const AssetReportAuditCopyCreateResponseSchema = type({
  audit_copy_token: type('string').describe(
    'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'AssetReportAuditCopyCreateResponse defines the response schema for `/asset_report/audit_copy/get`',
  )
  .configure({ ref: 'AssetReportAuditCopyCreateResponse' })

export type AssetReportAuditCopyCreateResponse =
  typeof AssetReportAuditCopyCreateResponseSchema.infer

export const AssetReportAuditCopyGetRequestSchema = type({
  audit_copy_token: type('string').describe(
    'The `audit_copy_token` granting access to the Audit Copy you would like to get.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'AssetReportAuditCopyGetRequest defines the request schema for `/asset_report/audit_copy/get`',
  )
  .configure({ ref: 'AssetReportAuditCopyGetRequest' })

export type AssetReportAuditCopyGetRequest = typeof AssetReportAuditCopyGetRequestSchema.infer

export const AssetReportAuditCopyRemoveRequestSchema = type({
  audit_copy_token: type('string').describe(
    'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'AssetReportAuditCopyRemoveRequest defines the request schema for `/asset_report/audit_copy/remove`',
  )
  .configure({ ref: 'AssetReportAuditCopyRemoveRequest' })

export type AssetReportAuditCopyRemoveRequest = typeof AssetReportAuditCopyRemoveRequestSchema.infer

export const AssetReportAuditCopyRemoveResponseSchema = type({
  removed: type('boolean').describe('`true` if the Audit Copy was successfully removed.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'AssetReportAuditCopyRemoveResponse defines the response schema for `/asset_report/audit_copy/remove`',
  )
  .configure({ ref: 'AssetReportAuditCopyRemoveResponse' })

export type AssetReportAuditCopyRemoveResponse =
  typeof AssetReportAuditCopyRemoveResponseSchema.infer

export const AssetReportCreateRequestOptionsSchema = type({
  'add_ons?': type(AssetReportAddOnsSchema)
    .array()
    .describe(
      'Additional information that can be included in the asset report. Possible values: `"investments"`, `"fast_assets"`',
    ),
  'client_report_id?': type('string | null').describe(
    'Client-generated identifier, which can be used by lenders to track loan applications.',
  ),
  'include_fast_report?': type('boolean | null').describe(
    'true to return balance and identity earlier as a fast report. Defaults to false if omitted.',
  ),
  'products?': type('string[]').describe(
    'Additional information that can be included in the asset report. Possible values: `"investments"`',
  ),
  'user?': AssetReportUserSchema,
  'webhook?': type('string | null').describe(
    'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
  ),
})
  .describe(
    "An optional object to filter `/asset_report/create` results. If provided, must be non-`null`. The optional `user` object is required for the report to be eligible for Fannie Mae's Day 1 Certainty program.",
  )
  .configure({ ref: 'AssetReportCreateRequestOptions' })

export type AssetReportCreateRequestOptions = typeof AssetReportCreateRequestOptionsSchema.infer

export const FreddieReportTypeSchema = type("'VERIFICATION_OF_EMPLOYMENT'")
  .describe(
    'When set to `VERIFICATION_OF_EMPLOYMENT` and the Asset Report is added to an Audit Copy Token, the Asset Report will be retrieved by Freddie Mac in the Verification Of Employment (VOE) version instead of the default Verification Of Assets (VOA) version.',
  )
  .configure({ ref: 'FreddieReportType' })

export type FreddieReportType = typeof FreddieReportTypeSchema.infer

export const AssetReportCreateRequestSchema = type({
  access_tokens: type(type(AccessTokenSchema).array())
    .and(type('1 <= unknown[] <= 99'))
    .describe(
      'An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during link; the Assets product cannot be added after initialization.',
    ),
  'client_id?': APIClientIDSchema,
  days_requested: type('number.integer >= 0 & number.integer <= 731').describe(
    'The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings.\n\nAn Asset Report requested with "Additional History" (that is, with more than 61 days of transaction history) will incur an Additional History fee.',
  ),
  'options?': AssetReportCreateRequestOptionsSchema,
  'report_type?': FreddieReportTypeSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportCreateRequest defines the request schema for `/asset_report/create`')
  .configure({ ref: 'AssetReportCreateRequest' })

export type AssetReportCreateRequest = typeof AssetReportCreateRequestSchema.infer

export const AssetReportCreateResponseSchema = type({
  asset_report_id: AssetReportIdSchema,
  asset_report_token: AssetReportTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AssetReportCreateResponse defines the response schema for `/asset_report/create`')
  .configure({ ref: 'AssetReportCreateResponse' })

export type AssetReportCreateResponse = typeof AssetReportCreateResponseSchema.infer

export const AssetReportFilterRequestSchema = type({
  account_ids_to_exclude: type('string[]').describe(
    'The accounts to exclude from the Asset Report, identified by `account_id`.',
  ),
  asset_report_token: AssetReportTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportFilterRequest defines the request schema for `/asset_report/filter`')
  .configure({ ref: 'AssetReportFilterRequest' })

export type AssetReportFilterRequest = typeof AssetReportFilterRequestSchema.infer

export const AssetReportFilterResponseSchema = type({
  asset_report_id: AssetReportIdSchema,
  asset_report_token: AssetReportTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AssetReportFilterResponse defines the response schema for `/asset_report/filter`')
  .configure({ ref: 'AssetReportFilterResponse' })

export type AssetReportFilterResponse = typeof AssetReportFilterResponseSchema.infer

export const LoanIdentifierTypeSchema = type("'LenderLoan' | 'UniversalLoan' | null")
  .describe('A value from a MISMO prescribed list that specifies the type of loan identifier.')
  .configure({ ref: 'LoanIdentifierType' })

export type LoanIdentifierType = typeof LoanIdentifierTypeSchema.infer

export const LoanIdentifierSchema = type({
  LoanIdentifier: type('string | null').describe(
    'The value of the identifier for the specified type.',
  ),
  LoanIdentifierType: LoanIdentifierTypeSchema,
  '+': 'delete',
})
  .describe(
    'The information used to identify this loan by various parties to the transaction or other organizations.',
  )
  .configure({ ref: 'LoanIdentifier' })

export type LoanIdentifier = typeof LoanIdentifierSchema.infer

export const LoanIdentifiersSchema = type({ LOAN_IDENTIFIER: LoanIdentifierSchema, '+': 'delete' })
  .describe('Collection of current and previous identifiers for this loan.')
  .configure({ ref: 'LoanIdentifiers' })

export type LoanIdentifiers = typeof LoanIdentifiersSchema.infer

export const LoanSchema = type({ LOAN_IDENTIFIERS: LoanIdentifiersSchema, '+': 'delete' })
  .describe(
    'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  )
  .configure({ ref: 'Loan' })

export type Loan = typeof LoanSchema.infer

export const LoansSchema = type({ LOAN: LoanSchema, '+': 'delete' })
  .describe('A collection of loans that are part of a single deal.')
  .configure({ ref: 'Loans' })

export type Loans = typeof LoansSchema.infer

export const IndividualNameSchema = type({
  FirstName: type('string').describe(
    'The first name of the individual represented by the parent object.',
  ),
  LastName: type('string').describe(
    'The last name of the individual represented by the parent object.',
  ),
  '+': 'delete',
})
  .describe(
    'Parent container for name that allows for choice group between parsed and unparsed containers.Parent container for name that allows for choice group between parsed and unparsed containers.',
  )
  .configure({ ref: 'IndividualName' })

export type IndividualName = typeof IndividualNameSchema.infer

export const PartyIndividualSchema = type({ NAME: IndividualNameSchema, '+': 'delete' })
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'PartyIndividual' })

export type PartyIndividual = typeof PartyIndividualSchema.infer

export const PartyRoleTypeSchema = type("'Borrower'")
  .describe(
    'A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.',
  )
  .configure({ ref: 'PartyRoleType' })

export type PartyRoleType = typeof PartyRoleTypeSchema.infer

export const RoleDetailSchema = type({ PartyRoleType: PartyRoleTypeSchema, '+': 'delete' })
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'RoleDetail' })

export type RoleDetail = typeof RoleDetailSchema.infer

export const RoleSchema = type({ ROLE_DETAIL: RoleDetailSchema, '+': 'delete' })
  .describe('ADocumentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const RolesSchema = type({ ROLE: RoleSchema, '+': 'delete' })
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'Roles' })

export type Roles = typeof RolesSchema.infer

export const TaxpayerIdentifierTypeSchema = type(
  "'IndividualTaxpayerIdentificationNumber' | 'SocialSecurityNumber' | null",
)
  .describe(
    'A value from a MISMO prescribed list that classifies identification numbers used by the Internal Revenue Service (IRS) in the administration of tax laws. A Social Security number (SSN) is issued by the SSA; all other taxpayer identification numbers are issued by the IRS.',
  )
  .configure({ ref: 'TaxpayerIdentifierType' })

export type TaxpayerIdentifierType = typeof TaxpayerIdentifierTypeSchema.infer

export const TaxpayerIdentifierSchema = type({
  TaxpayerIdentifierType: TaxpayerIdentifierTypeSchema,
  TaxpayerIdentifierValue: type('string | null').describe(
    'The value of the taxpayer identifier as assigned by the IRS to the individual or legal entity.',
  ),
  '+': 'delete',
})
  .describe(
    'Information about the Taxpayer identification values assigned to the individual or legal entity.Information about the Taxpayer identification values assigned to the individual or legal entity.',
  )
  .configure({ ref: 'TaxpayerIdentifier' })

export type TaxpayerIdentifier = typeof TaxpayerIdentifierSchema.infer

export const TaxpayerIdentifiersSchema = type({
  TAXPAYER_IDENTIFIER: TaxpayerIdentifierSchema,
  '+': 'delete',
})
  .describe('The collection of TAXPAYER_IDENTIFICATION elements')
  .configure({ ref: 'TaxpayerIdentifiers' })

export type TaxpayerIdentifiers = typeof TaxpayerIdentifiersSchema.infer

export const PartySchema = type({
  INDIVIDUAL: PartyIndividualSchema,
  ROLES: RolesSchema,
  TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  '+': 'delete',
})
  .describe(
    'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  )
  .configure({ ref: 'Party' })

export type Party = typeof PartySchema.infer

export const PartiesSchema = type({ PARTY: type(PartySchema).array(), '+': 'delete' })
  .describe(
    'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  )
  .configure({ ref: 'Parties' })

export type Parties = typeof PartiesSchema.infer

export const StatusSchema = type({
  StatusCode: type('string | null').describe('Satus Code.'),
  StatusDescription: type('string | null').describe('Status Description.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const StatusesSchema = type({ STATUS: StatusSchema, '+': 'delete' })
  .describe('A collection of STATUS containers.')
  .configure({ ref: 'Statuses' })

export type Statuses = typeof StatusesSchema.infer

export const ReportingInformationSchema = type({
  ReportingInformationIdentifier: type('string').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  ),
  '+': 'delete',
})
  .describe('Information about an report identifier and a report name.')
  .configure({ ref: 'ReportingInformation' })

export type ReportingInformation = typeof ReportingInformationSchema.infer

export const ServiceProductFulfillmentIdentifierSchema = type("'VOA' | 'VOETRANSACTIONS'")
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'ServiceProductFulfillmentIdentifier' })

export type ServiceProductFulfillmentIdentifier =
  typeof ServiceProductFulfillmentIdentifierSchema.infer

export const ServiceProductFulfillmentDetailSchema = type({
  ServiceProductFulfillmentIdentifier: ServiceProductFulfillmentIdentifierSchema,
  VendorOrderIdentifier: type('string | null').describe(
    'A string that uniquely identifies a type of order Verification of Asset.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'ServiceProductFulfillmentDetail' })

export type ServiceProductFulfillmentDetail = typeof ServiceProductFulfillmentDetailSchema.infer

export const ServiceProductFulfillmentSchema = type({
  SERVICE_PRODUCT_FULFILLMENT_DETAIL: ServiceProductFulfillmentDetailSchema,
  '+': 'delete',
})
  .describe(
    'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  )
  .configure({ ref: 'ServiceProductFulfillment' })

export type ServiceProductFulfillment = typeof ServiceProductFulfillmentSchema.infer

export const AssetsSchema = type({
  ASSET: type(AssetSchema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'Assets' })

export type Assets = typeof AssetsSchema.infer

export const VerificationOfAssetResponseSchema = type({ ASSETS: AssetsSchema, '+': 'delete' })
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'VerificationOfAssetResponse' })

export type VerificationOfAssetResponse = typeof VerificationOfAssetResponseSchema.infer

export const VerificationOfAssetSchema = type({
  REPORTING_INFORMATION: ReportingInformationSchema,
  SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
  VERIFICATION_OF_ASSET_RESPONSE: VerificationOfAssetResponseSchema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'VerificationOfAsset' })

export type VerificationOfAsset = typeof VerificationOfAssetSchema.infer

export const ServiceSchema = type({
  STATUSES: StatusesSchema,
  VERIFICATION_OF_ASSET: VerificationOfAssetSchema,
  '+': 'delete',
})
  .describe(
    'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  )
  .configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const ServicesSchema = type({ SERVICE: ServiceSchema, '+': 'delete' })
  .describe('A collection of objects that describe requests and responses for services.')
  .configure({ ref: 'Services' })

export type Services = typeof ServicesSchema.infer

export const AssetReportFreddieSchema = type({
  LOANS: LoansSchema,
  PARTIES: PartiesSchema,
  SERVICES: ServicesSchema,
  '+': 'delete',
})
  .describe('An object representing an Asset Report with Freddie Mac schema.')
  .configure({ ref: 'AssetReportFreddie' })

export type AssetReportFreddie = typeof AssetReportFreddieSchema.infer

export const AssetReportFreddieGetRequestSchema = type({
  audit_copy_token: type('string').describe(
    'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  '+': 'delete',
})
  .describe(
    'AssetReportFreddieGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  )
  .configure({ ref: 'AssetReportFreddieGetRequest' })

export type AssetReportFreddieGetRequest = typeof AssetReportFreddieGetRequestSchema.infer

export const AssetReportFreddieGetResponseSchema = type({
  DEAL: AssetReportFreddieSchema,
  SchemaVersion: type('number').describe(
    'The Verification Of Assets (aka VOA or Freddie Mac Schema) schema version.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AssetReportFreddieGetResponse defines the response schema for `/asset_report/get`')
  .configure({ ref: 'AssetReportFreddieGetResponse' })

export type AssetReportFreddieGetResponse = typeof AssetReportFreddieGetResponseSchema.infer

export const AssetReportGetRequestOptionsSchema = type({
  'days_to_include?': type('number.integer >= 0 & number.integer <= 731 | null').describe(
    'The maximum integer number of days of history to include in the Asset Report.',
  ),
})
  .describe(
    'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  )
  .configure({ ref: 'AssetReportGetRequestOptions' })

export type AssetReportGetRequestOptions = typeof AssetReportGetRequestOptionsSchema.infer

export const AssetReportGetRequestSchema = type({
  asset_report_token: AssetReportTokenSchema,
  'client_id?': APIClientIDSchema,
  'fast_report?': type('boolean').describe(
    '`true` to fetch "fast" version of asset report. Defaults to false if omitted.',
  ),
  'include_insights?': type('boolean').describe(
    '`true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted.',
  ),
  'options?': AssetReportGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportGetRequest defines the request schema for `/asset_report/get`')
  .configure({ ref: 'AssetReportGetRequest' })

export type AssetReportGetRequest = typeof AssetReportGetRequestSchema.infer

export const CauseSchema = type(PlaidErrorSchema)
  .and(type({ 'item_id?': ItemIdSchema }))
  .describe(
    'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  )
  .configure({ ref: 'Cause' })

export type Cause = typeof CauseSchema.infer

export const WarningSchema = type({
  cause: CauseSchema,
  warning_code: type("'OWNERS_UNAVAILABLE'").describe(
    'The warning code identifies a specific kind of warning. Currently, the only possible warning code is `OWNERS_UNAVAILABLE`, which indicates that account-owner information is not available.',
  ),
  warning_type: type('string').describe(
    'The warning type, which will always be `ASSET_REPORT_WARNING`',
  ),
  '+': 'delete',
})
  .describe(
    'It is possible for an Asset Report to be returned with missing account owner information. In such cases, the Asset Report will contain warning data in the response, indicating why obtaining the owner information failed.',
  )
  .configure({ ref: 'Warning' })

export type Warning = typeof WarningSchema.infer

export const AssetReportGetResponseSchema = type({
  report: AssetReportSchema,
  request_id: RequestIDSchema,
  warnings: type(WarningSchema)
    .array()
    .describe(
      'If the Asset Report generation was successful but identity information cannot be returned, this array will contain information about the errors causing identity information to be missing',
    ),
  '+': 'delete',
})
  .describe('AssetReportGetResponse defines the response schema for `/asset_report/get`')
  .configure({ ref: 'AssetReportGetResponse' })

export type AssetReportGetResponse = typeof AssetReportGetResponseSchema.infer

export const AssetReportPDFGetRequestOptionsSchema = type({
  'days_to_include?': type('number.integer >= 0 & number.integer <= 731 | null').describe(
    'The maximum integer number of days of history to include in the Asset Report.',
  ),
})
  .describe(
    'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  )
  .configure({ ref: 'AssetReportPDFGetRequestOptions' })

export type AssetReportPDFGetRequestOptions = typeof AssetReportPDFGetRequestOptionsSchema.infer

export const AssetReportPDFGetRequestSchema = type({
  asset_report_token: AssetReportTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': AssetReportPDFGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportPDFGetRequest defines the request schema for `/asset_report/pdf/get`')
  .configure({ ref: 'AssetReportPDFGetRequest' })

export type AssetReportPDFGetRequest = typeof AssetReportPDFGetRequestSchema.infer

export const AssetReportPDFGetResponseSchema = type('File')
  .describe('AssetReportPDFGetResponse defines the response schema for `/asset_report/pdf/get`')
  .configure({ ref: 'AssetReportPDFGetResponse' })

export type AssetReportPDFGetResponse = typeof AssetReportPDFGetResponseSchema.infer

export const AssetReportRefreshAssetReportTokenSchema = type('string')
  .describe('The `asset_report_token` returned by the original call to `/asset_report/create`')
  .configure({ ref: 'AssetReportRefreshAssetReportToken' })

export type AssetReportRefreshAssetReportToken =
  typeof AssetReportRefreshAssetReportTokenSchema.infer

export const AssetReportRefreshRequestOptionsSchema = type({
  'client_report_id?': type('string | null').describe(
    'Client-generated identifier, which can be used by lenders to track loan applications.',
  ),
  'user?': AssetReportUserSchema,
  'webhook?': type('string | null').describe(
    'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
  ),
})
  .describe(
    'An optional object to filter `/asset_report/refresh` results. If provided, cannot be `null`. If not specified, the `options` from the original call to `/asset_report/create` will be used.',
  )
  .configure({ ref: 'AssetReportRefreshRequestOptions' })

export type AssetReportRefreshRequestOptions = typeof AssetReportRefreshRequestOptionsSchema.infer

export const AssetReportRefreshRequestSchema = type({
  asset_report_token: AssetReportRefreshAssetReportTokenSchema,
  'client_id?': APIClientIDSchema,
  'days_requested?': type('number.integer >= 0 & number.integer <= 731 | null').describe(
    'The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used.',
  ),
  'options?': AssetReportRefreshRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportRefreshRequest defines the request schema for `/asset_report/refresh`')
  .configure({ ref: 'AssetReportRefreshRequest' })

export type AssetReportRefreshRequest = typeof AssetReportRefreshRequestSchema.infer

export const AssetReportRefreshResponseSchema = type({
  asset_report_id: AssetReportIdSchema,
  asset_report_token: AssetReportTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AssetReportRefreshResponse defines the response schema for `/asset_report/refresh`')
  .configure({ ref: 'AssetReportRefreshResponse' })

export type AssetReportRefreshResponse = typeof AssetReportRefreshResponseSchema.infer

export const AssetReportRemoveRequestSchema = type({
  asset_report_token: AssetReportTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('AssetReportRemoveRequest defines the request schema for `/asset_report/remove`')
  .configure({ ref: 'AssetReportRemoveRequest' })

export type AssetReportRemoveRequest = typeof AssetReportRemoveRequestSchema.infer

export const AssetReportRemoveResponseSchema = type({
  removed: type('boolean').describe('`true` if the Asset Report was successfully removed.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AssetReportRemoveResponse defines the response schema for `/asset_report/remove`')
  .configure({ ref: 'AssetReportRemoveResponse' })

export type AssetReportRemoveResponse = typeof AssetReportRemoveResponseSchema.infer

export const AssetsErrorWebhookSchema = type({
  asset_report_id: type('string').describe('The ID associated with the Asset Report.'),
  error: PlaidErrorSchema,
  webhook_code: type('string').describe('`ERROR`'),
  webhook_type: type('string').describe('`ASSETS`'),
  '+': 'delete',
})
  .describe(
    'Fired when Asset Report generation has failed. The resulting `error` will have an `error_type` of `ASSET_REPORT_ERROR`.',
  )
  .configure({ ref: 'AssetsErrorWebhook' })

export type AssetsErrorWebhook = typeof AssetsErrorWebhookSchema.infer

export const AssetsProductReadyWebhookSchema = type({
  asset_report_id: type('string').describe(
    'The `asset_report_id` corresponding to the Asset Report the webhook has fired for.',
  ),
  webhook_code: type('string').describe('`PRODUCT_READY`'),
  webhook_type: type('string').describe('`ASSETS`'),
  '+': 'delete',
})
  .describe(
    'Fired when the Asset Report has been generated and `/asset_report/get` is ready to be called.  If you attempt to retrieve an Asset Report before this webhook has fired, you’ll receive a response with the HTTP status code 400 and a Plaid error code of `PRODUCT_NOT_READY`.',
  )
  .configure({ ref: 'AssetsProductReadyWebhook' })

export type AssetsProductReadyWebhook = typeof AssetsProductReadyWebhookSchema.infer

export const NumbersACHSchema = type({
  account: type('string').describe(
    'The ACH account number for the account.\n\nNote that when using OAuth with Chase Bank (`ins_56`), Chase will issue "tokenized" routing and account numbers, which are not the user\'s actual account and routing numbers. These tokenized numbers should work identically to normal account and routing numbers. The digits returned in the `mask` field will continue to reflect the actual account number, rather than the tokenized account number; for this reason, when displaying account numbers to the user to help them identify their account in your UI, always use the `mask` rather than truncating the `account` number. If a user revokes their permissions to your app, the tokenized numbers will continue to work for ACH deposits, but not withdrawals.',
  ),
  account_id: type('string').describe('The Plaid account ID associated with the account numbers'),
  'can_transfer_in?': type('boolean | null').describe(
    'Whether the account supports ACH transfers into the account',
  ),
  'can_transfer_out?': type('boolean | null').describe(
    'Whether the account supports ACH transfers out of the account',
  ),
  routing: type('string').describe(
    'The ACH routing number for the account. If the institution is `ins_56`, this may be a tokenized routing number. For more information, see the description of the `account` field.',
  ),
  wire_routing: type('string | null').describe(
    'The wire transfer routing number for the account, if available',
  ),
  '+': 'delete',
})
  .describe(
    'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  )
  .configure({ ref: 'NumbersACH' })

export type NumbersACH = typeof NumbersACHSchema.infer

export const NumbersBACSSchema = type({
  account: type('string').describe('The BACS account number for the account'),
  account_id: type('string').describe('The Plaid account ID associated with the account numbers'),
  sort_code: type('string').describe('The BACS sort code for the account'),
  '+': 'delete',
})
  .describe('Identifying information for transferring money to or from a UK bank account via BACS.')
  .configure({ ref: 'NumbersBACS' })

export type NumbersBACS = typeof NumbersBACSSchema.infer

export const NumbersEFTSchema = type({
  account: type('string').describe('The EFT account number for the account'),
  account_id: type('string').describe('The Plaid account ID associated with the account numbers'),
  branch: type('string').describe('The EFT branch number for the account'),
  institution: type('string').describe('The EFT institution number for the account'),
  '+': 'delete',
})
  .describe(
    'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  )
  .configure({ ref: 'NumbersEFT' })

export type NumbersEFT = typeof NumbersEFTSchema.infer

export const NumbersInternationalSchema = type({
  account_id: type('string').describe('The Plaid account ID associated with the account numbers'),
  bic: type('string').describe('The Bank Identifier Code (BIC) for the account'),
  iban: type('string').describe('The International Bank Account Number (IBAN) for the account'),
  '+': 'delete',
})
  .describe(
    'Identifying information for transferring money to or from an international bank account via wire transfer.',
  )
  .configure({ ref: 'NumbersInternational' })

export type NumbersInternational = typeof NumbersInternationalSchema.infer

export const AuthGetNumbersSchema = type({
  ach: type(NumbersACHSchema).array().describe('An array of ACH numbers identifying accounts.'),
  bacs: type(NumbersBACSSchema).array().describe('An array of BACS numbers identifying accounts.'),
  eft: type(NumbersEFTSchema).array().describe('An array of EFT numbers identifying accounts.'),
  international: type(NumbersInternationalSchema)
    .array()
    .describe('An array of IBAN numbers identifying accounts.'),
  '+': 'delete',
})
  .describe(
    'An object containing identifying numbers used for making electronic transfers to and from the `accounts`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by any `accounts` for which data has been requested, the array for that type will be empty.',
  )
  .configure({ ref: 'AuthGetNumbers' })

export type AuthGetNumbers = typeof AuthGetNumbersSchema.infer

export const AuthGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
})
  .describe('An optional object to filter `/auth/get` results.')
  .configure({ ref: 'AuthGetRequestOptions' })

export type AuthGetRequestOptions = typeof AuthGetRequestOptionsSchema.infer

export const AuthGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': AuthGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('AuthGetRequest defines the request schema for `/auth/get`')
  .configure({ ref: 'AuthGetRequest' })

export type AuthGetRequest = typeof AuthGetRequestSchema.infer

export const AuthGetResponseSchema = type({
  accounts: type(AccountBaseSchema)
    .array()
    .describe('The `accounts` for which numbers are being retrieved.'),
  item: ItemSchema,
  numbers: AuthGetNumbersSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('AuthGetResponse defines the response schema for `/auth/get`')
  .configure({ ref: 'AuthGetResponse' })

export type AuthGetResponse = typeof AuthGetResponseSchema.infer

export const AuthSupportedMethodsSchema = type(
  type({
    automated_micro_deposits: type('boolean').describe(
      'Indicates if automated microdeposits are supported.',
    ),
    instant_auth: type('boolean').describe('Indicates if instant auth is supported.'),
    instant_match: type('boolean').describe('Indicates if instant match is supported.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Metadata specifically related to which auth methods an institution supports.')
  .configure({ ref: 'AuthSupportedMethods' })

export type AuthSupportedMethods = typeof AuthSupportedMethodsSchema.infer

export const AuthMetadataSchema = type(
  type({ supported_methods: AuthSupportedMethodsSchema, '+': 'delete' }),
)
  .or('null')
  .describe('Metadata that captures information about the Auth features of an institution.')
  .configure({ ref: 'AuthMetadata' })

export type AuthMetadata = typeof AuthMetadataSchema.infer

export const WebhookEnvironmentValuesSchema = type("'development' | 'sandbox' | 'production'")
  .describe('The Plaid environment the webhook was sent from')
  .configure({ ref: 'WebhookEnvironmentValues' })

export type WebhookEnvironmentValues = typeof WebhookEnvironmentValuesSchema.infer

export const AutomaticallyVerifiedWebhookSchema = type({
  account_id: type('string').describe(
    'The `account_id` of the account associated with the webhook',
  ),
  environment: WebhookEnvironmentValuesSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`AUTOMATICALLY_VERIFIED`'),
  webhook_type: type('string').describe('`AUTH`'),
  '+': 'delete',
})
  .describe(
    'Fired when an Item is verified via automated micro-deposits. We recommend communicating to your users when this event is received to notify them that their account is verified and ready for use.',
  )
  .configure({ ref: 'AutomaticallyVerifiedWebhook' })

export type AutomaticallyVerifiedWebhook = typeof AutomaticallyVerifiedWebhookSchema.infer

export const BankInitiatedRiskTierSchema = type('number.integer >= 1 & number.integer <= 8')
  .describe(
    'In the `bank_initiated_return_risk` object, there are eight risk tiers corresponding to the scores:\n  1: Predicted bank-initiated return incidence rate between 0.0% - 0.5%\n  2: Predicted bank-initiated return incidence rate between 0.5% - 1.5%\n  3: Predicted bank-initiated return incidence rate between 1.5% - 3%\n  4: Predicted bank-initiated return incidence rate between 3% - 5%\n  5: Predicted bank-initiated return incidence rate between 5% - 10%\n  6: Predicted bank-initiated return incidence rate between 10% - 15%\n  7: Predicted bank-initiated return incidence rate between 15% and 50%\n  8: Predicted bank-initiated return incidence rate greater than 50%\n',
  )
  .configure({ ref: 'BankInitiatedRiskTier' })

export type BankInitiatedRiskTier = typeof BankInitiatedRiskTierSchema.infer

export const SignalScoreSchema = type('number.integer >= 1 & number.integer <= 99')
  .describe(
    'A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood.',
  )
  .configure({ ref: 'SignalScore' })

export type SignalScore = typeof SignalScoreSchema.infer

export const BankInitiatedReturnRiskSchema = type({
  risk_tier: BankInitiatedRiskTierSchema,
  score: SignalScoreSchema,
})
  .describe(
    'The object contains a risk score and a risk tier that evaluate the transaction return risk because an account is overdrawn or because an ineligible account is used. Common return codes in this category include: "R01", "R02", "R03", "R04", "R06", "R08",  "R09", "R13", "R16", "R17", "R20", "R23". These returns have a turnaround time of 2 banking days.',
  )
  .configure({ ref: 'BankInitiatedReturnRisk' })

export type BankInitiatedReturnRisk = typeof BankInitiatedReturnRiskSchema.infer

export const BankTransferAmountSchema = type('string')
  .describe(
    'The amount of the bank transfer (decimal string with two digits of precision e.g. "10.00").',
  )
  .configure({ ref: 'BankTransferAmount' })

export type BankTransferAmount = typeof BankTransferAmountSchema.infer

export const BankTransferDirectionSchema = type("'outbound' | 'inbound' | null")
  .describe(
    'Indicates the direction of the transfer: `outbound` for API-initiated transfers, or `inbound` for payments received by the FBO account.',
  )
  .configure({ ref: 'BankTransferDirection' })

export type BankTransferDirection = typeof BankTransferDirectionSchema.infer

export const BankTransferFailureSchema = type(
  type({
    'ach_return_code?': type('string | null').describe(
      'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `reversed`. For a full listing of ACH return codes, see [Bank Transfers errors](https://plaid.com/docs/errors/bank-transfers/#ach-return-codes).',
    ),
    'description?': type('string').describe(
      'A human-readable description of the reason for the failure or reversal.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'The failure reason if the type of this transfer is `"failed"` or `"reversed"`. Null value otherwise.',
  )
  .configure({ ref: 'BankTransferFailure' })

export type BankTransferFailure = typeof BankTransferFailureSchema.infer

export const BankTransferIDSchema = type('string')
  .describe('Plaid’s unique identifier for a bank transfer.')
  .configure({ ref: 'BankTransferID' })

export type BankTransferID = typeof BankTransferIDSchema.infer

export const BankTransferMetadataSchema = type(type({ '[string]': 'string' }))
  .or('null')
  .describe(
    'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  )
  .configure({ ref: 'BankTransferMetadata' })

export type BankTransferMetadata = typeof BankTransferMetadataSchema.infer

export const BankTransferNetworkSchema = type("'ach' | 'same-day-ach' | 'wire'")
  .describe(
    'The network or rails used for the transfer. Valid options are `ach`, `same-day-ach`, or `wire`.',
  )
  .configure({ ref: 'BankTransferNetwork' })

export type BankTransferNetwork = typeof BankTransferNetworkSchema.infer

export const BankTransferStatusSchema = type(
  "'pending' | 'posted' | 'cancelled' | 'failed' | 'reversed'",
)
  .describe('The status of the transfer.')
  .configure({ ref: 'BankTransferStatus' })

export type BankTransferStatus = typeof BankTransferStatusSchema.infer

export const BankTransferTypeSchema = type("'debit' | 'credit'")
  .describe(
    'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  )
  .configure({ ref: 'BankTransferType' })

export type BankTransferType = typeof BankTransferTypeSchema.infer

export const BankTransferUserSchema = type({
  'email_address?': type('string | null').describe('The account holder’s email.'),
  legal_name: type('string').describe(
    'The account holder’s full legal name. If the transfer `ach_class` is `ccd`, this should be the business name of the account holder.',
  ),
  'routing_number?': type('string').describe(
    "The account holder's routing number. This field is only used in response data. Do not provide this field when making requests.",
  ),
  '+': 'delete',
})
  .describe('The legal name and other information for the account holder.')
  .configure({ ref: 'BankTransferUser' })

export type BankTransferUser = typeof BankTransferUserSchema.infer

export const BankTransferSchema = type({
  account_id: type('string').describe(
    'The account ID that should be credited/debited for this bank transfer.',
  ),
  ach_class: ACHClassSchema,
  amount: BankTransferAmountSchema,
  cancellable: type('boolean').describe('When `true`, you can still cancel this bank transfer.'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this bank transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
  ),
  custom_tag: type('string | null').describe(
    'A string containing the custom tag provided by the client in the create request. Will be null if not provided.',
  ),
  description: type('string').describe('The description of the transfer.'),
  direction: BankTransferDirectionSchema,
  failure_reason: BankTransferFailureSchema,
  id: BankTransferIDSchema,
  iso_currency_code: type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  metadata: BankTransferMetadataSchema,
  network: BankTransferNetworkSchema,
  origination_account_id: type('string').describe(
    'Plaid’s unique identifier for the origination account that was used for this transfer.',
  ),
  status: BankTransferStatusSchema,
  type: BankTransferTypeSchema,
  user: BankTransferUserSchema,
  '+': 'delete',
})
  .describe('Represents a bank transfer within the Bank Transfers API.')
  .configure({ ref: 'BankTransfer' })

export type BankTransfer = typeof BankTransferSchema.infer

export const BankTransferAccessTokenSchema = type('string')
  .describe('The Plaid `access_token` for the account that will be debited or credited.')
  .configure({ ref: 'BankTransferAccessToken' })

export type BankTransferAccessToken = typeof BankTransferAccessTokenSchema.infer

export const BankTransferBalanceSchema = type({
  available: type('string').describe(
    'The total available balance - the sum of all successful debit transfer amounts minus all credit transfer amounts.',
  ),
  transactable: type('string').describe(
    'The transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.',
  ),
  '+': 'delete',
})
  .describe('Information about the balance of a bank transfer')
  .configure({ ref: 'BankTransferBalance' })

export type BankTransferBalance = typeof BankTransferBalanceSchema.infer

export const BankTransferBalanceGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'origination_account_id?': type('string | null').describe(
    'If multiple origination accounts are available, `origination_account_id` must be used to specify the account for which balance will be returned.',
  ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/bank_transfer/balance/get`')
  .configure({ ref: 'BankTransferBalanceGetRequest' })

export type BankTransferBalanceGetRequest = typeof BankTransferBalanceGetRequestSchema.infer

export const BankTransferBalanceGetResponseSchema = type({
  balance: BankTransferBalanceSchema,
  origination_account_id: type('string | null').describe(
    'The ID of the origination account that this balance belongs to.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/balance/get`')
  .configure({ ref: 'BankTransferBalanceGetResponse' })

export type BankTransferBalanceGetResponse = typeof BankTransferBalanceGetResponseSchema.infer

export const BankTransferCancelRequestSchema = type({
  bank_transfer_id: BankTransferIDSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/bank_transfer/cancel`')
  .configure({ ref: 'BankTransferCancelRequest' })

export type BankTransferCancelRequest = typeof BankTransferCancelRequestSchema.infer

export const BankTransferCancelResponseSchema = type({ request_id: RequestIDSchema, '+': 'delete' })
  .describe('Defines the response schema for `/bank_transfer/cancel`')
  .configure({ ref: 'BankTransferCancelResponse' })

export type BankTransferCancelResponse = typeof BankTransferCancelResponseSchema.infer

export const BankTransferIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'A random key provided by the client, per unique bank transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a bank transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single bank transfer is created.',
  )
  .configure({ ref: 'BankTransferIdempotencyKey' })

export type BankTransferIdempotencyKey = typeof BankTransferIdempotencyKeySchema.infer

export const BankTransferCreateRequestSchema = type({
  access_token: BankTransferAccessTokenSchema,
  account_id: type('string').describe(
    'The Plaid `account_id` for the account that will be debited or credited.',
  ),
  'ach_class?': ACHClassSchema,
  amount: BankTransferAmountSchema,
  'client_id?': APIClientIDSchema,
  'custom_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
    ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The transfer description. Maximum of 10 characters.'),
  idempotency_key: BankTransferIdempotencyKeySchema,
  iso_currency_code: type('string').describe(
    'The currency of the transfer amount – should be set to "USD".',
  ),
  'metadata?': BankTransferMetadataSchema,
  network: BankTransferNetworkSchema,
  'origination_account_id?': type('string | null').describe(
    'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
  ),
  'secret?': APISecretSchema,
  type: BankTransferTypeSchema,
  user: BankTransferUserSchema,
})
  .describe('Defines the request schema for `/bank_transfer/create`')
  .configure({ ref: 'BankTransferCreateRequest' })

export type BankTransferCreateRequest = typeof BankTransferCreateRequestSchema.infer

export const BankTransferCreateResponseSchema = type({
  bank_transfer: BankTransferSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/create`')
  .configure({ ref: 'BankTransferCreateResponse' })

export type BankTransferCreateResponse = typeof BankTransferCreateResponseSchema.infer

export const BankTransferEventTypeSchema = type(
  "'pending' | 'cancelled' | 'failed' | 'posted' | 'reversed'",
)
  .describe(
    'The type of event that this bank transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`reversed`: A posted transfer was reversed.',
  )
  .configure({ ref: 'BankTransferEventType' })

export type BankTransferEventType = typeof BankTransferEventTypeSchema.infer

export const BankTransferEventSchema = type({
  account_id: type('string').describe('The account ID associated with the bank transfer.'),
  bank_transfer_amount: type('string').describe('The bank transfer amount.'),
  bank_transfer_id: BankTransferIDSchema,
  bank_transfer_iso_currency_code: type('string').describe(
    'The currency of the bank transfer amount.',
  ),
  bank_transfer_type: BankTransferTypeSchema,
  direction: BankTransferDirectionSchema,
  event_id: type('number.integer >= 0').describe(
    'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
  ),
  event_type: BankTransferEventTypeSchema,
  failure_reason: BankTransferFailureSchema,
  origination_account_id: type('string | null').describe(
    'The ID of the origination account that this balance belongs to.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
  ),
  '+': 'delete',
})
  .describe('Represents an event in the Bank Transfers API.')
  .configure({ ref: 'BankTransferEvent' })

export type BankTransferEvent = typeof BankTransferEventSchema.infer

export const BankTransferEventListBankTransferTypeSchema = type("'debit' | 'credit' | null")
  .describe(
    'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  )
  .configure({ ref: 'BankTransferEventListBankTransferType' })

export type BankTransferEventListBankTransferType =
  typeof BankTransferEventListBankTransferTypeSchema.infer

export const BankTransferEventListDirectionSchema = type("'inbound' | 'outbound' | null")
  .describe(
    'Indicates the direction of the transfer: `outbound`: for API-initiated transfers\n`inbound`: for payments received by the FBO account.',
  )
  .configure({ ref: 'BankTransferEventListDirection' })

export type BankTransferEventListDirection = typeof BankTransferEventListDirectionSchema.infer

export const BankTransferEventListRequestSchema = type({
  'account_id?': type('string | null').describe(
    'The account ID to get events for all transactions to/from an account.',
  ),
  'bank_transfer_id?': type('string | null').describe(
    'Plaid’s unique identifier for a bank transfer.',
  ),
  'bank_transfer_type?': BankTransferEventListBankTransferTypeSchema,
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
  ),
  'direction?': BankTransferEventListDirectionSchema,
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'event_types?': type(BankTransferEventTypeSchema)
    .array()
    .describe('Filter events by event type.'),
  'offset?': type('number.integer >= 0 | null').describe(
    'The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned.',
  ),
  'origination_account_id?': type('string | null').describe(
    'The origination account ID to get events for transfers from a specific origination account.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
})
  .describe('Defines the request schema for `/bank_transfer/event/list`')
  .configure({ ref: 'BankTransferEventListRequest' })

export type BankTransferEventListRequest = typeof BankTransferEventListRequestSchema.infer

export const BankTransferEventListResponseSchema = type({
  bank_transfer_events: type(BankTransferEventSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/event/list`')
  .configure({ ref: 'BankTransferEventListResponse' })

export type BankTransferEventListResponse = typeof BankTransferEventListResponseSchema.infer

export const BankTransferEventSyncRequestSchema = type({
  after_id: type('number.integer >= 0').describe(
    'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
  ),
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of bank transfer events to return.',
  ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/bank_transfer/event/sync`')
  .configure({ ref: 'BankTransferEventSyncRequest' })

export type BankTransferEventSyncRequest = typeof BankTransferEventSyncRequestSchema.infer

export const BankTransferEventSyncResponseSchema = type({
  bank_transfer_events: type(BankTransferEventSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/event/sync`')
  .configure({ ref: 'BankTransferEventSyncResponse' })

export type BankTransferEventSyncResponse = typeof BankTransferEventSyncResponseSchema.infer

export const BankTransferGetRequestSchema = type({
  bank_transfer_id: BankTransferIDSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/bank_transfer/get`')
  .configure({ ref: 'BankTransferGetRequest' })

export type BankTransferGetRequest = typeof BankTransferGetRequestSchema.infer

export const BankTransferGetResponseSchema = type({
  bank_transfer: BankTransferSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/get`')
  .configure({ ref: 'BankTransferGetResponse' })

export type BankTransferGetResponse = typeof BankTransferGetResponseSchema.infer

export const BankTransferListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25').describe(
    'The maximum number of bank transfers to return.',
  ),
  'direction?': BankTransferDirectionSchema,
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'offset?': type('number.integer >= 0').describe(
    'The number of bank transfers to skip before returning results.',
  ),
  'origination_account_id?': type('string | null').describe(
    'Filter bank transfers to only those originated through the specified origination account.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
})
  .describe('Defines the request schema for `/bank_transfer/list`')
  .configure({ ref: 'BankTransferListRequest' })

export type BankTransferListRequest = typeof BankTransferListRequestSchema.infer

export const BankTransferListResponseSchema = type({
  bank_transfers: type(BankTransferSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/list`')
  .configure({ ref: 'BankTransferListResponse' })

export type BankTransferListResponse = typeof BankTransferListResponseSchema.infer

export const BankTransferMigrateAccountRequestSchema = type({
  account_number: type('string').describe("The user's account number."),
  account_type: type('string').describe('The type of the bank account (`checking` or `savings`).'),
  'client_id?': APIClientIDSchema,
  routing_number: type('string').describe("The user's routing number."),
  'secret?': APISecretSchema,
  'wire_routing_number?': type('string').describe(
    "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
  ),
})
  .describe('Defines the request schema for `/bank_transfer/migrate_account`')
  .configure({ ref: 'BankTransferMigrateAccountRequest' })

export type BankTransferMigrateAccountRequest = typeof BankTransferMigrateAccountRequestSchema.infer

export const BankTransferMigrateAccountResponseSchema = type({
  access_token: type('string').describe('The Plaid `access_token` for the newly created Item.'),
  account_id: type('string').describe('The Plaid `account_id` for the newly created Item.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/bank_transfer/migrate_account`')
  .configure({ ref: 'BankTransferMigrateAccountResponse' })

export type BankTransferMigrateAccountResponse =
  typeof BankTransferMigrateAccountResponseSchema.infer

export const BankTransferSweepSchema = type({
  amount: type('string').describe('The amount of the sweep.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime when the sweep occurred, in RFC 3339 format.'),
  id: type('string').describe('Identifier of the sweep.'),
  iso_currency_code: type('string').describe('The currency of the sweep, e.g. "USD".'),
  '+': 'delete',
})
  .describe('BankTransferSweep describes a sweep transfer.')
  .configure({ ref: 'BankTransferSweep' })

export type BankTransferSweep = typeof BankTransferSweepSchema.infer

export const BankTransferSweepGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  sweep_id: type('string').describe('Identifier of the sweep.'),
})
  .describe('Defines the request schema for `/bank_transfer/sweep/get`')
  .configure({ ref: 'BankTransferSweepGetRequest' })

export type BankTransferSweepGetRequest = typeof BankTransferSweepGetRequestSchema.infer

export const BankTransferSweepGetResponseSchema = type({
  request_id: RequestIDSchema,
  sweep: BankTransferSweepSchema,
  '+': 'delete',
})
  .describe(
    'BankTransferSweepGetResponse defines the response schema for `/bank_transfer/sweep/get`',
  )
  .configure({ ref: 'BankTransferSweepGetResponse' })

export type BankTransferSweepGetResponse = typeof BankTransferSweepGetResponseSchema.infer

export const BankTransferSweepListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of sweeps to return.',
  ),
  'end_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end datetime of sweeps to return (RFC 3339 format).'),
  'origination_account_id?': type('string | null').describe(
    'If multiple origination accounts are available, `origination_account_id` must be used to specify the account that the sweeps belong to.',
  ),
  'secret?': APISecretSchema,
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start datetime of sweeps to return (RFC 3339 format).'),
})
  .describe(
    'BankTransferSweepListRequest defines the request schema for `/bank_transfer/sweep/list`',
  )
  .configure({ ref: 'BankTransferSweepListRequest' })

export type BankTransferSweepListRequest = typeof BankTransferSweepListRequestSchema.infer

export const BankTransferSweepListResponseSchema = type({
  request_id: RequestIDSchema,
  sweeps: type(BankTransferSweepSchema).array(),
  '+': 'delete',
})
  .describe(
    'BankTransferSweepListResponse defines the response schema for `/bank_transfer/sweep/list`',
  )
  .configure({ ref: 'BankTransferSweepListResponse' })

export type BankTransferSweepListResponse = typeof BankTransferSweepListResponseSchema.infer

export const BankTransfersEventsUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  webhook_code: type('string').describe('`BANK_TRANSFERS_EVENTS_UPDATE`'),
  webhook_type: type('string').describe('`BANK_TRANSFERS`'),
  '+': 'delete',
})
  .describe(
    'Fired when new bank transfer events are available. Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`.',
  )
  .configure({ ref: 'BankTransfersEventsUpdateWebhook' })

export type BankTransfersEventsUpdateWebhook = typeof BankTransfersEventsUpdateWebhookSchema.infer

export const BankTransfersEventsUpdateWebhookForAuthSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  webhook_code: type('string').describe('`BANK_TRANSFERS_EVENTS_UPDATE`'),
  webhook_type: type('string').describe('`BANK_TRANSFERS`'),
  '+': 'delete',
})
  .describe(
    'Fired when new ACH events are available. To begin receiving this webhook, you must first register your webhook listener endpoint via the [webhooks page in the Dashboard](https://dashboard.plaid.com/team/webhooks). The `BANK_TRANSFERS_EVENTS_UPDATE` webhook can be used to track the progress of ACH transfers used in [micro-deposit verification](/docs/auth/coverage/microdeposit-events/). Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`. Note that [Transfer](https://plaid.com/docs/transfer) customers should use Transfer webhooks instead of using `BANK_TRANSFERS_EVENTS_UPDATE`; see [micro-deposit events documentation](https://plaid.com/docs/auth/coverage/microdeposit-events/) for more details.',
  )
  .configure({ ref: 'BankTransfersEventsUpdateWebhookForAuth' })

export type BankTransfersEventsUpdateWebhookForAuth =
  typeof BankTransfersEventsUpdateWebhookForAuthSchema.infer

export const CategoriesGetRequestSchema = type({})
  .describe('CategoriesGetRequest defines the request schema for `/categories/get`')
  .configure({ ref: 'CategoriesGetRequest' })

export type CategoriesGetRequest = typeof CategoriesGetRequestSchema.infer

export const CategorySchema = type({
  category_id: type('string').describe(
    'An identifying number for the category. `category_id` is a Plaid-specific identifier and does not necessarily correspond to merchant category codes.',
  ),
  group: type('string').describe(
    '`place` for physical transactions or `special` for other transactions such as bank charges.',
  ),
  hierarchy: type('string[]').describe(
    'A hierarchical array of the categories to which this `category_id` belongs.',
  ),
  '+': 'delete',
})
  .describe('Information describing a transaction category')
  .configure({ ref: 'Category' })

export type Category = typeof CategorySchema.infer

export const CategoriesGetResponseSchema = type({
  categories: type(CategorySchema)
    .array()
    .describe('An array of all of the transaction categories used by Plaid.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CategoriesGetResponse defines the response schema for `/categories/get`')
  .configure({ ref: 'CategoriesGetResponse' })

export type CategoriesGetResponse = typeof CategoriesGetResponseSchema.infer

export const CitySchema = type('string')
  .describe("City from the end user's address")
  .configure({ ref: 'City' })

export type City = typeof CitySchema.infer

export const CityNullableSchema = type('string | null')
  .describe("City from the end user's address")
  .configure({ ref: 'CityNullable' })

export type CityNullable = typeof CityNullableSchema.infer

export const CounterpartyTypeSchema = type(
  "'merchant' | 'financial_institution' | 'payment_app' | 'marketplace' | 'payment_terminal'",
)
  .describe(
    'The counterparty type.\n\n`merchant`: a provider of goods or services for purchase\n`financial_institution`: a financial entity (bank, credit union, BNPL, fintech)\n`payment_app`: a transfer or P2P app (e.g. Zelle)\n`marketplace`: a marketplace (e.g DoorDash, Google Play Store)\n`payment_terminal`: a point-of-sale payment terminal (e.g Square, Toast)',
  )
  .configure({ ref: 'CounterpartyType' })

export type CounterpartyType = typeof CounterpartyTypeSchema.infer

export const CounterpartySchema = type({
  'entity_id?': type('string | null').describe(
    'A unique, stable, Plaid-generated id that maps to the counterparty.',
  ),
  logo_url: type('string | null').describe(
    'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG file.',
  ),
  name: type('string').describe(
    'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
  ),
  type: CounterpartyTypeSchema,
  website: type('string | null').describe('The website associated with the counterparty.'),
  '+': 'delete',
})
  .describe(
    'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  )
  .configure({ ref: 'Counterparty' })

export type Counterparty = typeof CounterpartySchema.infer

export const PaymentChannelSchema = type("'online' | 'in store' | 'other'")
  .describe(
    'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.',
  )
  .configure({ ref: 'PaymentChannel' })

export type PaymentChannel = typeof PaymentChannelSchema.infer

export const PersonalFinanceCategorySchema = type(
  type({
    detailed: type('string').describe(
      "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
    ),
    primary: type('string').describe(
      'A high level category that communicates the broad category of the transaction.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Information describing the intent of the transaction. Most relevant for personal finance use cases, but not limited to such use cases.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
  )
  .configure({ ref: 'PersonalFinanceCategory' })

export type PersonalFinanceCategory = typeof PersonalFinanceCategorySchema.infer

export const EnhancementsSchema = type({
  category: type('string[]').describe(
    'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
  ),
  category_id: type('string | null').describe(
    'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
  ),
  'check_number?': type('string | null').describe(
    'The check number of the transaction. This field is only populated for check transactions.',
  ),
  'counterparties?': type(CounterpartySchema)
    .array()
    .describe(
      'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
    ),
  location: LocationSchema,
  'logo_url?': type('string | null').describe(
    'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
  ),
  'merchant_name?': type('string | null').describe(
    'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
  ),
  payment_channel: PaymentChannelSchema,
  'personal_finance_category?': PersonalFinanceCategorySchema,
  'personal_finance_category_icon_url?': type('string').describe(
    'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
  ),
  'website?': type('string | null').describe(
    'The website associated with this transaction, if available.',
  ),
  '+': 'delete',
})
  .describe('A grouping of the Plaid produced transaction enhancement fields.')
  .configure({ ref: 'Enhancements' })

export type Enhancements = typeof EnhancementsSchema.infer

export const ClientProvidedEnhancedTransactionSchema = type({
  amount: type('number').describe(
    "The value of the transaction, denominated in the account's currency, as stated in `iso_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
  ),
  description: type('string').describe('The raw description of the transaction.'),
  enhancements: EnhancementsSchema,
  id: type('string').describe(
    "Unique transaction identifier to tie transactions back to clients' systems.",
  ),
  iso_currency_code: type('string').describe('The ISO-4217 currency code of the transaction.'),
  '+': 'delete',
})
  .describe('A client-provided transaction that Plaid has enhanced.')
  .configure({ ref: 'ClientProvidedEnhancedTransaction' })

export type ClientProvidedEnhancedTransaction = typeof ClientProvidedEnhancedTransactionSchema.infer

export const EnrichTransactionDirectionSchema = type("'INFLOW' | 'OUTFLOW'")
  .describe(
    'The direction of the transaction from the perspective of the account holder:\n\n`OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.)\n\n`INFLOW` - Includes incoming transfers, refunds, and income. (Typically represented as a positive value on checking accounts and debit cards and a negative value on credit cards.)',
  )
  .configure({ ref: 'EnrichTransactionDirection' })

export type EnrichTransactionDirection = typeof EnrichTransactionDirectionSchema.infer

export const EnrichmentsSchema = type({
  'check_number?': type('string | null').describe(
    'The check number of the transaction. This field is only populated for check transactions.',
  ),
  counterparties: type(CounterpartySchema)
    .array()
    .describe(
      'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
    ),
  'entity_id?': type('string | null').describe(
    'A unique, stable, Plaid-generated id that maps to the primary counterparty.',
  ),
  'legacy_category?': type('string[]').describe(
    'A hierarchical array of the legacy categories to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
  ),
  'legacy_category_id?': type('string | null').describe(
    'The ID of the legacy category to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
  ),
  location: LocationSchema,
  logo_url: type('string | null').describe(
    'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
  ),
  merchant_name: type('string | null').describe(
    'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
  ),
  payment_channel: PaymentChannelSchema,
  personal_finance_category: PersonalFinanceCategorySchema,
  personal_finance_category_icon_url: type('string').describe(
    'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
  ),
  website: type('string | null').describe('The website associated with this transaction.'),
  '+': 'delete',
})
  .describe('A grouping of the Plaid produced transaction enrichment fields.')
  .configure({ ref: 'Enrichments' })

export type Enrichments = typeof EnrichmentsSchema.infer

export const ClientProvidedEnrichedTransactionSchema = type({
  amount: type('number').describe('The absolute value of the transaction (>= 0)'),
  description: type('string').describe('The raw description of the transaction.'),
  'direction?': EnrichTransactionDirectionSchema,
  enrichments: EnrichmentsSchema,
  id: type('string').describe(
    'The unique ID for the transaction as provided by you in the request.',
  ),
  iso_currency_code: type('string').describe(
    'The ISO-4217 currency code of the transaction e.g. USD.',
  ),
  '+': 'delete',
})
  .describe('A client-provided transaction that Plaid has enriched.')
  .configure({ ref: 'ClientProvidedEnrichedTransaction' })

export type ClientProvidedEnrichedTransaction = typeof ClientProvidedEnrichedTransactionSchema.infer

export const ClientProvidedRawTransactionSchema = type({
  amount: type('number').describe(
    'The value of the transaction with direction. (NOTE: this will affect enrichment results, so directions are important):.\n  Negative (-) for credits (e.g., incoming transfers, refunds)\n  Positive (+) for debits (e.g., purchases, fees, outgoing transfers)',
  ),
  description: type('string').describe('The raw description of the transaction.'),
  id: type('string').describe(
    'A unique ID for the transaction used to help you tie data back to your systems.',
  ),
  iso_currency_code: type('string').describe(
    'The ISO-4217 currency code of the transaction e.g. USD.',
  ),
  '+': 'delete',
})
  .describe('A client-provided transaction for Plaid to enhance.')
  .configure({ ref: 'ClientProvidedRawTransaction' })

export type ClientProvidedRawTransaction = typeof ClientProvidedRawTransactionSchema.infer

export const ClientProvidedTransactionLocationSchema = type({
  'address?': type('string').describe('The street address where the transaction occurred.'),
  'city?': type('string').describe('The city where the transaction occurred.'),
  'country?': type('string').describe('The country where the transaction occurred.'),
  'postal_code?': type('string').describe('The postal code where the transaction occurred.'),
  'region?': type('string').describe('The region or state where the transaction occurred.'),
  '+': 'delete',
})
  .describe(
    'A representation of where a transaction took place. \n\nUse this field to pass in structured location information you may have about your transactions. Providing location data is optional but can increase result quality. If you have unstructured location information, it may be appended to the `description` field.',
  )
  .configure({ ref: 'ClientProvidedTransactionLocation' })

export type ClientProvidedTransactionLocation = typeof ClientProvidedTransactionLocationSchema.infer

export const ClientProvidedTransactionSchema = type({
  amount: type('number').describe(
    'The absolute value of the transaction (>= 0). When testing Enrich, note that `amount` data should be realistic. Unrealistic or inaccurate `amount` data may result in reduced quality output.',
  ),
  'date_posted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format.',
  ),
  description: type('string').describe(
    'The raw description of the transaction. If you have location data in available an unstructured format, it may be appended to the `description` field.',
  ),
  direction: EnrichTransactionDirectionSchema,
  id: type('string').describe(
    'A unique ID for the transaction used to help you tie data back to your systems.',
  ),
  iso_currency_code: type('string').describe(
    'The ISO-4217 currency code of the transaction e.g. USD.',
  ),
  'location?': ClientProvidedTransactionLocationSchema,
  'mcc?': type('string').describe(
    "Merchant category codes (MCCs) are four-digit numbers that describe a merchant's primary business activities.",
  ),
  '+': 'delete',
})
  .describe('A client-provided transaction for Plaid to enrich.')
  .configure({ ref: 'ClientProvidedTransaction' })

export type ClientProvidedTransaction = typeof ClientProvidedTransactionSchema.infer

export const ClientUserIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
  )
  .configure({ ref: 'ClientUserID' })

export type ClientUserID = typeof ClientUserIDSchema.infer

export const ClientUserIDNullableSchema = type(
  type('string').narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
)
  .or('null')
  .describe(
    'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
  )
  .configure({ ref: 'ClientUserIDNullable' })

export type ClientUserIDNullable = typeof ClientUserIDNullableSchema.infer

export const ConnectedApplicationSchema = type({
  application_id: ApplicationIDSchema,
  'application_url?': type('string | null').describe("The URL for the application's website"),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date this application was linked in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
  ),
  'display_name?': type('string | null').describe(
    'A human-readable name of the application for display purposes',
  ),
  'logo_url?': type('string | null').describe('A URL that links to the application logo image.'),
  name: type('string').describe('The name of the application'),
  'reason_for_access?': type('string | null').describe(
    'A string provided by the connected app stating why they use their respective enabled products.',
  ),
  'scopes?': ScopesNullableSchema,
})
  .describe('Describes the connected application for a particular end user.')
  .configure({ ref: 'ConnectedApplication' })

export type ConnectedApplication = typeof ConnectedApplicationSchema.infer

export const ConsentPaymentIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A random key provided by the client, per unique consent payment. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a consent payment fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single payment is created. If the request was successfully processed, it will prevent any payment that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
  )
  .configure({ ref: 'ConsentPaymentIdempotencyKey' })

export type ConsentPaymentIdempotencyKey = typeof ConsentPaymentIdempotencyKeySchema.infer

export const CountryCodeSchema = type(
  "'US' | 'GB' | 'ES' | 'NL' | 'FR' | 'IE' | 'CA' | 'DE' | 'IT' | 'PL' | 'DK' | 'NO' | 'SE' | 'EE' | 'LT' | 'LV'",
)
  .describe('ISO-3166-1 alpha-2 country code standard.')
  .configure({ ref: 'CountryCode' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CreditDocumentTypeSchema = type('string | null')
  .describe(
    'The type of document.\n\n`PAYSTUB`: A paystub.\n\n`BANK_STATEMENT`: A bank statement.\n\n`US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`US_MILITARY_CLES`: A Civilian Leave and Earnings Statment (CLES) issued by the US military.\n\n`GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`NONE`: Used to indicate that there is no underlying document for the data.\n\n`UNKNOWN`: Document type could not be determined.',
  )
  .configure({ ref: 'CreditDocumentType' })

export type CreditDocumentType = typeof CreditDocumentTypeSchema.infer

export const CreditDocumentMetadataSchema = type({
  document_type: CreditDocumentTypeSchema,
  download_url: type('string | null').describe('Signed URL to retrieve the underlying file.'),
  name: type('string').describe('The name of the document.'),
  status: type('string | null').describe('The processing status of the document.'),
  '+': 'delete',
})
  .describe('Object representing metadata pertaining to the document.')
  .configure({ ref: 'CreditDocumentMetadata' })

export type CreditDocumentMetadata = typeof CreditDocumentMetadataSchema.infer

export const CreditPayStubAddressSchema = type({
  city: type('string | null').describe('The full city name.'),
  country: type('string | null').describe('The ISO 3166-1 alpha-2 country code.'),
  postal_code: type('string | null').describe('The postal code of the address.'),
  region: type('string | null').describe('The region or state.\nExample: `"NC"`'),
  street: type('string | null').describe('The full street address.'),
  '+': 'delete',
})
  .describe('Address on the pay stub.')
  .configure({ ref: 'CreditPayStubAddress' })

export type CreditPayStubAddress = typeof CreditPayStubAddressSchema.infer

export const Credit1099FilerSchema = type({
  'address?': CreditPayStubAddressSchema,
  'name?': type('string | null').describe('Name of filer.'),
  'tin?': type('string | null').describe('Tax identification number of filer.'),
  'type?': type('string | null').describe(
    'One of the following values will be provided: Payment Settlement Entity (PSE), Electronic Payment Facilitator (EPF), Other Third Party',
  ),
  '+': 'delete',
})
  .describe('An object representing a filer used by 1099-K tax documents.')
  .configure({ ref: 'Credit1099Filer' })

export type Credit1099Filer = typeof Credit1099FilerSchema.infer

export const Form1099TypeSchema = type(
  "'FORM_1099_TYPE_UNKNOWN' | 'FORM_1099_TYPE_MISC' | 'FORM_1099_TYPE_K'",
)
  .describe('Form 1099 Type')
  .configure({ ref: 'Form1099Type' })

export type Form1099Type = typeof Form1099TypeSchema.infer

export const Credit1099PayerSchema = type({
  'address?': CreditPayStubAddressSchema,
  'name?': type('string | null').describe('Name of payer.'),
  'telephone_number?': type('string | null').describe('Telephone number of payer.'),
  'tin?': type('string | null').describe('Tax identification number of payer.'),
  '+': 'delete',
})
  .describe('An object representing a payer used by 1099-MISC tax documents.')
  .configure({ ref: 'Credit1099Payer' })

export type Credit1099Payer = typeof Credit1099PayerSchema.infer

export const Credit1099RecipientSchema = type({
  'account_number?': type('string | null').describe('Account number number of recipient.'),
  'address?': CreditPayStubAddressSchema,
  'facta_filing_requirement?': type('string | null').describe(
    'Checked if FACTA is a filing requirement.',
  ),
  'name?': type('string | null').describe('Name of recipient.'),
  'second_tin_exists?': type('string | null').describe('Checked if 2nd TIN exists.'),
  'tin?': type('string | null').describe('Tax identification number of recipient.'),
  '+': 'delete',
})
  .describe('An object representing a recipient used in both 1099-K and 1099-MISC tax documents.')
  .configure({ ref: 'Credit1099Recipient' })

export type Credit1099Recipient = typeof Credit1099RecipientSchema.infer

export const Credit1099Schema = type({
  'april_amount?': type('number | null').describe('Amount reported for April.'),
  'august_amount?': type('number | null').describe('Amount reported for August.'),
  'card_not_present_transaction?': type('number | null').describe(
    'Amount in card not present transactions.',
  ),
  'crop_insurance_proceeds?': type('number | null').describe('Amount of crop insurance proceeds.'),
  'december_amount?': type('number | null').describe('Amount reported for December.'),
  document_id: type('string | null').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  'document_metadata?': CreditDocumentMetadataSchema,
  'excess_golden_parachute_payments?': type('number | null').describe(
    'Amount of golden parachute payments made by payer.',
  ),
  'february_amount?': type('number | null').describe('Amount reported for February.'),
  'federal_income_tax_withheld?': type('number | null').describe(
    'Amount of federal income tax withheld from payer.',
  ),
  'filer?': Credit1099FilerSchema,
  'fishing_boat_proceeds?': type('number | null').describe(
    'Amount of fishing boat proceeds from payer.',
  ),
  'form_1099_type?': Form1099TypeSchema,
  'gross_amount?': type('number | null').describe('Gross amount reported.'),
  'gross_proceeds_paid_to_an_attorney?': type('number | null').describe(
    'Amount of gross proceeds paid to an attorney by payer.',
  ),
  'january_amount?': type('number | null').describe('Amount reported for January.'),
  'july_amount?': type('number | null').describe('Amount reported for July.'),
  'june_amount?': type('number | null').describe('Amount reported for June.'),
  'march_amount?': type('number | null').describe('Amount reported for March.'),
  'may_amount?': type('number | null').describe('Amount reported for May.'),
  'medical_and_healthcare_payments?': type('number | null').describe(
    'Amount of medical and healthcare payments from payer.',
  ),
  'merchant_category_code?': type('string | null').describe('Merchant category of filer.'),
  'nonemployee_compensation?': type('number | null').describe(
    'Amount of nonemployee compensation from payer.',
  ),
  'november_amount?': type('number | null').describe('Amount reported for November.'),
  'number_of_payment_transactions?': type('string | null').describe(
    'Number of payment transactions made.',
  ),
  'october_amount?': type('number | null').describe('Amount reported for October.'),
  'other_income?': type('number | null').describe('Amount in other income by payer.'),
  'payer?': Credit1099PayerSchema,
  'payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer?': type(
    'string | null',
  ).describe('Whether or not payer made direct sales over $5000 of consumer products.'),
  'payer_state_number?': type('string | null').describe('Primary state ID.'),
  'payer_state_number_lower?': type('string | null').describe('Secondary state ID.'),
  'primary_state?': type('string | null').describe('Primary state of business.'),
  'primary_state_id?': type('string | null').describe('Primary state ID.'),
  'primary_state_income_tax?': type('number | null').describe(
    'State income tax reported for primary state.',
  ),
  'pse_name?': type('string | null').describe('Name of the PSE (Payment Settlement Entity).'),
  'pse_telephone_number?': type('string | null').describe(
    'Formatted (XXX) XXX-XXXX. Phone number of the PSE (Payment Settlement Entity).',
  ),
  'recipient?': Credit1099RecipientSchema,
  'rents?': type('number | null').describe('Amount in rent by payer.'),
  'royalties?': type('number | null').describe('Amount in royalties by payer.'),
  'secondary_state?': type('string | null').describe('Secondary state of business.'),
  'secondary_state_id?': type('string | null').describe('Secondary state ID.'),
  'secondary_state_income_tax?': type('number | null').describe(
    'State income tax reported for secondary state.',
  ),
  'section_409a_deferrals?': type('number | null').describe(
    'Amount of 409A deferrals earned by payer.',
  ),
  'section_409a_income?': type('number | null').describe('Amount of 409A income earned by payer.'),
  'september_amount?': type('number | null').describe('Amount reported for September.'),
  'state_income?': type('number | null').describe('State income reported for primary state.'),
  'state_income_lower?': type('number | null').describe(
    'State income reported for secondary state.',
  ),
  'state_tax_withheld?': type('number | null').describe(
    'Amount of state tax withheld of payer for primary state.',
  ),
  'state_tax_withheld_lower?': type('number | null').describe(
    'Amount of state tax withheld of payer for secondary state.',
  ),
  'substitute_payments_in_lieu_of_dividends_or_interest?': type('number | null').describe(
    'Amount of substitute payments made by payer.',
  ),
  'tax_year?': type('string | null').describe('Tax year of the tax form.'),
  'transactions_reported?': type('string | null').describe(
    'One of the values will be provided Payment card Third party network',
  ),
  '+': 'delete',
})
  .describe("An object representing an end user's 1099 tax form")
  .configure({ ref: 'Credit1099' })

export type Credit1099 = typeof Credit1099Schema.infer

export const CreditAccountSchema = type({
  'credit card': type('string').describe('Bank-issued credit card'),
  paypal: type('string').describe('PayPal-issued credit card'),
})
  .describe(
    'A credit card type account. Supported products for `credit` accounts are: Balance, Transactions, Identity, and Liabilities.',
  )
  .configure({ ref: 'CreditAccount' })

export type CreditAccount = typeof CreditAccountSchema.infer

export const CreditIsoCurrencyCodeSchema = type('string | null')
  .describe('The ISO 4217 currency code of the amount or balance.')
  .configure({ ref: 'CreditIsoCurrencyCode' })

export type CreditIsoCurrencyCode = typeof CreditIsoCurrencyCodeSchema.infer

export const CreditUnofficialCurrencyCodeSchema = type('string | null')
  .describe(
    'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
  )
  .configure({ ref: 'CreditUnofficialCurrencyCode' })

export type CreditUnofficialCurrencyCode = typeof CreditUnofficialCurrencyCodeSchema.infer

export const CreditAmountWithCurrencySchema = type({
  'amount?': type('number').describe('Value of amount with up to 2 decimal places.'),
  'iso_currency_code?': CreditIsoCurrencyCodeSchema,
  'unofficial_currency_code?': CreditUnofficialCurrencyCodeSchema,
  '+': 'delete',
})
  .describe(
    'This contains an amount, denominated in the currency specified by either `iso_currency_code` or `unofficial_currency_code`',
  )
  .configure({ ref: 'CreditAmountWithCurrency' })

export type CreditAmountWithCurrency = typeof CreditAmountWithCurrencySchema.infer

export const CreditAuditCopyTokenCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  report_tokens: type(
    type('string').describe(
      'The report token. It can be an asset report token or an income report token.',
    ),
  )
    .array()
    .describe(
      'List of report tokens; can include both Asset Report tokens and Income Report tokens.',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'CreditAuditCopyTokenCreateRequest defines the request schema for `/credit/audit_copy_token/create`',
  )
  .configure({ ref: 'CreditAuditCopyTokenCreateRequest' })

export type CreditAuditCopyTokenCreateRequest = typeof CreditAuditCopyTokenCreateRequestSchema.infer

export const CreditAuditCopyTokenCreateResponseSchema = type({
  audit_copy_token: type('string').describe(
    'A token that can be shared with a third party auditor to allow them to obtain access to the Asset or Income Report. This token should be stored securely.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditAuditCopyTokenCreateResponse defines the response schema for `/credit/audit_copy_token/get`',
  )
  .configure({ ref: 'CreditAuditCopyTokenCreateResponse' })

export type CreditAuditCopyTokenCreateResponse =
  typeof CreditAuditCopyTokenCreateResponseSchema.infer

export const CreditAuditCopyTokenRemoveRequestSchema = type({
  audit_copy_token: type('string').describe(
    'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'CreditAuditCopyTokenRemoveRequest defines the request schema for `/credit/audit_copy_token/remove`',
  )
  .configure({ ref: 'CreditAuditCopyTokenRemoveRequest' })

export type CreditAuditCopyTokenRemoveRequest = typeof CreditAuditCopyTokenRemoveRequestSchema.infer

export const CreditAuditCopyTokenRemoveResponseSchema = type({
  removed: type('boolean').describe('`true` if the Audit Copy was successfully removed.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditAuditCopyTokenRemoveResponse defines the response schema for `/credit/audit_copy_token/remove`',
  )
  .configure({ ref: 'CreditAuditCopyTokenRemoveResponse' })

export type CreditAuditCopyTokenRemoveResponse =
  typeof CreditAuditCopyTokenRemoveResponseSchema.infer

export const CreditAuditCopyTokenUpdateRequestSchema = type({
  audit_copy_token: type('string').describe('The `audit_copy_token` you would like to update.'),
  'client_id?': APIClientIDSchema,
  report_tokens: type(AssetReportTokenSchema)
    .array()
    .describe(
      'Array of tokens which the specified Audit Copy Token will be updated with. The types of token supported are asset report token and employment report token. There can be at most 1 of each type can be in the array.',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'CreditAuditCopyTokenUpdateRequest defines the request schema for `/credit/audit_copy_token/update`',
  )
  .configure({ ref: 'CreditAuditCopyTokenUpdateRequest' })

export type CreditAuditCopyTokenUpdateRequest = typeof CreditAuditCopyTokenUpdateRequestSchema.infer

export const CreditAuditCopyTokenUpdateResponseSchema = type({
  request_id: RequestIDSchema,
  updated: type('boolean').describe('`true` if the Audit Copy Token was successfully updated.'),
  '+': 'delete',
})
  .describe(
    'CreditAuditCopyTokenUpdateResponse defines the response schema for `/credit/audit_copy_token/update`',
  )
  .configure({ ref: 'CreditAuditCopyTokenUpdateResponse' })

export type CreditAuditCopyTokenUpdateResponse =
  typeof CreditAuditCopyTokenUpdateResponseSchema.infer

export const CreditBankEmployerSchema = type({
  name: type('string').describe('Name of the employer.'),
})
  .describe('Object containing employer data.')
  .configure({ ref: 'CreditBankEmployer' })

export type CreditBankEmployer = typeof CreditBankEmployerSchema.infer

export const CreditBankEmploymentSchema = type({
  account_id: type('string').describe("Plaid's unique identifier for the account."),
  bank_employment_id: type('string').describe('A unique identifier for the bank employment.'),
  earliest_deposit_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of the earliest deposit from this employer from within the period of the days requested.',
  ),
  employer: CreditBankEmployerSchema,
  latest_deposit_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the most recent deposit from this employer.'),
})
  .describe('Detailed information for the bank employment.')
  .configure({ ref: 'CreditBankEmployment' })

export type CreditBankEmployment = typeof CreditBankEmploymentSchema.infer

export const UserTokenSchema = type('string')
  .describe('The user token associated with the User data is being requested for.')
  .configure({ ref: 'UserToken' })

export type UserToken = typeof UserTokenSchema.infer

export const CreditBankEmploymentGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  user_token: UserTokenSchema,
})
  .describe(
    'CreditBankEmploymentGetRequest defines the request schema for `/beta/credit/v1/bank_employment/get`.',
  )
  .configure({ ref: 'CreditBankEmploymentGetRequest' })

export type CreditBankEmploymentGetRequest = typeof CreditBankEmploymentGetRequestSchema.infer

export const CreditBankIncomeAccountTypeSchema = type("'depository'")
  .describe('The account type. This will always be `depository`.')
  .configure({ ref: 'CreditBankIncomeAccountType' })

export type CreditBankIncomeAccountType = typeof CreditBankIncomeAccountTypeSchema.infer

export const CreditBankIncomeAccountSchema = type({
  account_id: type('string').describe("Plaid's unique identifier for the account."),
  mask: type('string | null').describe(
    "The last 2-4 alphanumeric characters of an account's official account number.\nNote that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
  ),
  name: type('string').describe('The name of the bank account.'),
  official_name: type('string | null').describe('The official name of the bank account.'),
  owners: type(OwnerSchema).array(),
  subtype: DepositoryAccountSubtypeSchema,
  type: CreditBankIncomeAccountTypeSchema,
})
  .describe("The Item's bank accounts that have the selected data.")
  .configure({ ref: 'CreditBankIncomeAccount' })

export type CreditBankIncomeAccount = typeof CreditBankIncomeAccountSchema.infer

export const CreditBankEmploymentItemSchema = type({
  bank_employment_accounts: type(CreditBankIncomeAccountSchema)
    .array()
    .describe("The Item's accounts that have Bank Employment data."),
  bank_employments: type(CreditBankEmploymentSchema)
    .array()
    .describe(
      'The bank employment information for this Item. Each entry in the array is a different employer found.',
    ),
  institution_id: type('string').describe(
    'The unique identifier of the institution associated with the Item.',
  ),
  institution_name: type('string').describe(
    'The name of the institution associated with the Item.',
  ),
  item_id: type('string').describe('The unique identifier for the Item.'),
  last_updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when this Item\'s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
  ),
})
  .describe("The details and metadata for an end user's Item.")
  .configure({ ref: 'CreditBankEmploymentItem' })

export type CreditBankEmploymentItem = typeof CreditBankEmploymentItemSchema.infer

export const CreditBankIncomeErrorTypeSchema = type(
  "'INTERNAL_SERVER_ERROR' | 'INSUFFICIENT_CREDENTIALS' | 'ITEM_LOCKED' | 'USER_SETUP_REQUIRED' | 'COUNTRY_NOT_SUPPORTED' | 'INSTITUTION_DOWN' | 'INSTITUTION_NO_LONGER_SUPPORTED' | 'INSTITUTION_NOT_RESPONDING' | 'INVALID_CREDENTIALS' | 'INVALID_MFA' | 'INVALID_SEND_METHOD' | 'ITEM_LOGIN_REQUIRED' | 'MFA_NOT_SUPPORTED' | 'NO_ACCOUNTS' | 'ITEM_NOT_SUPPORTED' | 'ACCESS_NOT_GRANTED'",
)
  .describe('A broad categorization of the error. Safe for programmatic use.')
  .configure({ ref: 'CreditBankIncomeErrorType' })

export type CreditBankIncomeErrorType = typeof CreditBankIncomeErrorTypeSchema.infer

export const CreditBankIncomeCauseSchema = type({
  display_message: type('string').describe(
    'A user-friendly representation of the error code. null if the error is not related to user action.\nThis may change over time and is not safe for programmatic use.',
  ),
  error_code: type('string').describe(
    'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will be `null` if no error has occurred.',
  ),
  error_message: type('string').describe(
    'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
  ),
  error_type: CreditBankIncomeErrorTypeSchema,
  item_id: type('string').describe('The `item_id` of the Item associated with this warning.'),
})
  .describe(
    'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  )
  .configure({ ref: 'CreditBankIncomeCause' })

export type CreditBankIncomeCause = typeof CreditBankIncomeCauseSchema.infer

export const CreditBankIncomeWarningCodeSchema = type(
  "'IDENTITY_UNAVAILABLE' | 'TRANSACTIONS_UNAVAILABLE' | 'ITEM_UNAPPROVED' | 'REPORT_DELETED' | 'DATA_UNAVAILABLE'",
)
  .describe(
    'The warning code identifies a specific kind of warning.\n`IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item\n`TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item\n`ITEM_UNAPPROVED`: User did not grant permission to share data for the Item\n`REPORT_DELETED`: Report deleted due to customer or consumer request\n`DATA_UNAVAILABLE`: No relevant data was found for the Item',
  )
  .configure({ ref: 'CreditBankIncomeWarningCode' })

export type CreditBankIncomeWarningCode = typeof CreditBankIncomeWarningCodeSchema.infer

export const CreditBankEmploymentWarningTypeSchema = type("'BANK_EMPLOYMENT_WARNING'")
  .describe('The warning type which will always be `BANK_EMPLOYMENT_WARNING`.')
  .configure({ ref: 'CreditBankEmploymentWarningType' })

export type CreditBankEmploymentWarningType = typeof CreditBankEmploymentWarningTypeSchema.infer

export const CreditBankEmploymentWarningSchema = type({
  cause: CreditBankIncomeCauseSchema,
  warning_code: CreditBankIncomeWarningCodeSchema,
  warning_type: CreditBankEmploymentWarningTypeSchema,
})
  .describe(
    'The warning associated with the data that was unavailable for the Bank Employment Report.',
  )
  .configure({ ref: 'CreditBankEmploymentWarning' })

export type CreditBankEmploymentWarning = typeof CreditBankEmploymentWarningSchema.infer

export const CreditBankEmploymentReportSchema = type({
  bank_employment_report_id: type('string').describe(
    'The unique identifier associated with the Bank Employment Report.',
  ),
  days_requested: type('number.integer').describe(
    'The number of days requested by the customer for the Bank Employment Report.',
  ),
  generated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time when the Bank Employment Report was generated, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
  ),
  items: type(CreditBankEmploymentItemSchema)
    .array()
    .describe('The list of Items in the report along with the associated metadata about the Item.'),
  warnings: type(CreditBankEmploymentWarningSchema)
    .array()
    .describe(
      'If data from the Bank Employment report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
    ),
})
  .describe('The report of the Bank Employment data for an end user.')
  .configure({ ref: 'CreditBankEmploymentReport' })

export type CreditBankEmploymentReport = typeof CreditBankEmploymentReportSchema.infer

export const CreditBankEmploymentGetResponseSchema = type({
  bank_employment_reports: type(CreditBankEmploymentReportSchema)
    .array()
    .describe(
      'Bank Employment data. Each entry in the array will be a distinct bank employment report.',
    ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditBankEmploymentGetResponse defines the response schema for `/beta/credit/v1/bank_employment/get`.',
  )
  .configure({ ref: 'CreditBankEmploymentGetResponse' })

export type CreditBankEmploymentGetResponse = typeof CreditBankEmploymentGetResponseSchema.infer

export const CreditBankIncomeTransactionSchema = type({
  'amount?': type('number').describe(
    "The settled value of the transaction, denominated in the transactions's currency as stated in `iso_currency_code` or `unofficial_currency_code`.\nPositive values when money moves out of the account; negative values when money moves in.\nFor example, credit card purchases are positive; credit card payment, direct deposits, and refunds are negative.",
  ),
  'check_number?': type('string | null').describe(
    'The check number of the transaction. This field is only populated for check transactions.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted.\nBoth dates are returned in an ISO 8601 format (YYYY-MM-DD).',
  ),
  'iso_currency_code?': CreditIsoCurrencyCodeSchema,
  'name?': type('string').describe('The merchant name or transaction description.'),
  'original_description?': type('string | null').describe(
    'The string returned by the financial institution to describe the transaction.',
  ),
  'pending?': type('boolean').describe(
    'When true, identifies the transaction as pending or unsettled.\nPending transaction details (name, type, amount, category ID) may change before they are settled.',
  ),
  'transaction_id?': type('string').describe(
    'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
  ),
  'unofficial_currency_code?': CreditUnofficialCurrencyCodeSchema,
  '+': 'delete',
})
  .describe("The transactions data for the end user's income source(s).")
  .configure({ ref: 'CreditBankIncomeTransaction' })

export type CreditBankIncomeTransaction = typeof CreditBankIncomeTransactionSchema.infer

export const CreditBankIncomeHistoricalSummarySchema = type({
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The end date of the period included in this monthly summary.\nThis date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
  ),
  'iso_currency_code?': type('string | null').describe(
    'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
  ),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The start date of the period covered in this monthly summary.\nThis date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
  ),
  'total_amount?': type('number').describe(
    'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
  ),
  'total_amounts?': type(CreditAmountWithCurrencySchema)
    .array()
    .describe(
      'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis can contain multiple amounts, with each amount denominated in one unique currency.',
    ),
  'transactions?': type(CreditBankIncomeTransactionSchema).array(),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
  ),
  '+': 'delete',
})
  .describe("The end user's monthly summary for the income source(s).")
  .configure({ ref: 'CreditBankIncomeHistoricalSummary' })

export type CreditBankIncomeHistoricalSummary = typeof CreditBankIncomeHistoricalSummarySchema.infer

export const CreditBankIncomeSummarySchema = type({
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The latest date in which all income sources identified by Plaid appear in the user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
  ),
  'historical_summary?': type(CreditBankIncomeHistoricalSummarySchema).array(),
  'income_categories_count?': type('number.integer').describe(
    'Number of income categories per end user.',
  ),
  'income_sources_count?': type('number.integer').describe(
    'Number of income sources per end user.',
  ),
  'income_transactions_count?': type('number.integer').describe(
    'Number of income transactions per end user.',
  ),
  'iso_currency_code?': type('string | null').describe(
    'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
  ),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
  ),
  'total_amount?': type('number').describe(
    "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.",
  ),
  'total_amounts?': type(CreditAmountWithCurrencySchema)
    .array()
    .describe(
      "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis can contain multiple amounts, with each amount denominated in one unique currency.",
    ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
  ),
  '+': 'delete',
})
  .describe(
    'Summary for bank income across all income sources and items (max history of 730 days).',
  )
  .configure({ ref: 'CreditBankIncomeSummary' })

export type CreditBankIncomeSummary = typeof CreditBankIncomeSummarySchema.infer

export const CreditBankIncomeCategorySchema = type(
  "'SALARY' | 'UNEMPLOYMENT' | 'CASH' | 'GIG_ECONOMY' | 'RENTAL' | 'CHILD_SUPPORT' | 'MILITARY' | 'RETIREMENT' | 'LONG_TERM_DISABILITY' | 'BANK_INTEREST' | 'CASH_DEPOSIT' | 'TRANSFER_FROM_APPLICATION' | 'TAX_REFUND' | 'OTHER'",
)
  .describe('The income category.')
  .configure({ ref: 'CreditBankIncomeCategory' })

export type CreditBankIncomeCategory = typeof CreditBankIncomeCategorySchema.infer

export const CreditBankIncomePayFrequencySchema = type(
  "'WEEKLY' | 'BIWEEKLY' | 'SEMI_MONTHLY' | 'MONTHLY' | 'UNKNOWN'",
)
  .describe('The income pay frequency.')
  .configure({ ref: 'CreditBankIncomePayFrequency' })

export type CreditBankIncomePayFrequency = typeof CreditBankIncomePayFrequencySchema.infer

export const CreditBankIncomeSourceSchema = type({
  'account_id?': type('string').describe("Plaid's unique identifier for the account."),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Maximum of all dates within the specific income sources in the user’s bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
  ),
  'historical_summary?': type(CreditBankIncomeHistoricalSummarySchema).array(),
  'income_category?': CreditBankIncomeCategorySchema,
  'income_description?': type('string').describe(
    'The most common name or original description for the underlying income transactions.',
  ),
  'income_source_id?': type('string').describe('A unique identifier for an income source.'),
  'pay_frequency?': CreditBankIncomePayFrequencySchema,
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "Minimum of all dates within the specific income sources in the user's bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
  ),
  'total_amount?': type('number').describe(
    'Total amount of earnings in the user’s bank account for the specific income source for days requested by the client.',
  ),
  'transaction_count?': type('number.integer').describe(
    'Number of transactions for the income source within the start and end date.',
  ),
})
  .describe('Detailed information for the income source.')
  .configure({ ref: 'CreditBankIncomeSource' })

export type CreditBankIncomeSource = typeof CreditBankIncomeSourceSchema.infer

export const CreditBankIncomeItemSchema = type({
  'bank_income_accounts?': type(CreditBankIncomeAccountSchema)
    .array()
    .describe("The Item's accounts that have Bank Income data."),
  'bank_income_sources?': type(CreditBankIncomeSourceSchema)
    .array()
    .describe(
      'The income sources for this Item. Each entry in the array is a single income source.',
    ),
  'institution_id?': type('string').describe(
    'The unique identifier of the institution associated with the Item.',
  ),
  'institution_name?': type('string').describe(
    'The name of the institution associated with the Item.',
  ),
  'item_id?': type('string').describe('The unique identifier for the Item.'),
  'last_updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The time when this Item's data was last retrieved from the financial institution."),
})
  .describe("The details and metadata for an end user's Item.")
  .configure({ ref: 'CreditBankIncomeItem' })

export type CreditBankIncomeItem = typeof CreditBankIncomeItemSchema.infer

export const CreditBankIncomeWarningTypeSchema = type("'BANK_INCOME_WARNING'")
  .describe('The warning type which will always be `BANK_INCOME_WARNING`.')
  .configure({ ref: 'CreditBankIncomeWarningType' })

export type CreditBankIncomeWarningType = typeof CreditBankIncomeWarningTypeSchema.infer

export const CreditBankIncomeWarningSchema = type({
  'cause?': CreditBankIncomeCauseSchema,
  'warning_code?': CreditBankIncomeWarningCodeSchema,
  'warning_type?': CreditBankIncomeWarningTypeSchema,
})
  .describe('The warning associated with the data that was unavailable for the Bank Income Report.')
  .configure({ ref: 'CreditBankIncomeWarning' })

export type CreditBankIncomeWarning = typeof CreditBankIncomeWarningSchema.infer

export const CreditBankIncomeSchema = type({
  'bank_income_id?': type('string').describe(
    'The unique identifier associated with the Bank Income Report.',
  ),
  'bank_income_summary?': CreditBankIncomeSummarySchema,
  'days_requested?': type('number.integer').describe(
    'The number of days requested by the customer for the Bank Income Report.',
  ),
  'generated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the Bank Income Report was generated.'),
  'items?': type(CreditBankIncomeItemSchema)
    .array()
    .describe('The list of Items in the report along with the associated metadata about the Item.'),
  'warnings?': type(CreditBankIncomeWarningSchema)
    .array()
    .describe(
      'If data from the Bank Income report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
    ),
})
  .describe('The report of the Bank Income data for an end user.')
  .configure({ ref: 'CreditBankIncome' })

export type CreditBankIncome = typeof CreditBankIncomeSchema.infer

export const CreditBankIncomeGetRequestOptionsSchema = type({
  'count?': type('number.integer').describe(
    'How many Bank Income Reports should be fetched. Multiple reports may be available if the report has been re-created or refreshed. If more than one report is available, the most recent reports will be returned first.',
  ),
})
  .describe('An optional object for `/credit/bank_income/get` request options.')
  .configure({ ref: 'CreditBankIncomeGetRequestOptions' })

export type CreditBankIncomeGetRequestOptions = typeof CreditBankIncomeGetRequestOptionsSchema.infer

export const CreditBankIncomeGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'options?': CreditBankIncomeGetRequestOptionsSchema,
  'secret?': APISecretSchema,
  'user_token?': UserTokenSchema,
})
  .describe('CreditBankIncomeGetRequest defines the request schema for `/credit/bank_income/get`.')
  .configure({ ref: 'CreditBankIncomeGetRequest' })

export type CreditBankIncomeGetRequest = typeof CreditBankIncomeGetRequestSchema.infer

export const CreditBankIncomeGetResponseSchema = type({
  'bank_income?': type(CreditBankIncomeSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CreditBankIncomeGetResponse defines the response schema for `/credit/bank_income/get`')
  .configure({ ref: 'CreditBankIncomeGetResponse' })

export type CreditBankIncomeGetResponse = typeof CreditBankIncomeGetResponseSchema.infer

export const CreditBankIncomePDFGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  user_token: UserTokenSchema,
})
  .describe(
    'CreditBankIncomePDFGetRequest defines the request schema for `/credit/bank_income/pdf/get`',
  )
  .configure({ ref: 'CreditBankIncomePDFGetRequest' })

export type CreditBankIncomePDFGetRequest = typeof CreditBankIncomePDFGetRequestSchema.infer

export const CreditBankIncomePDFGetResponseSchema = type('File')
  .describe(
    'CreditBankIncomePDFGetResponse defines the response schema for `/credit/bank_income/pdf/get`',
  )
  .configure({ ref: 'CreditBankIncomePDFGetResponse' })

export type CreditBankIncomePDFGetResponse = typeof CreditBankIncomePDFGetResponseSchema.infer

export const CreditBankIncomeRefreshRequestOptionsSchema = type({
  'days_requested?': type('number.integer').describe(
    'How many days of data to include in the refresh. If not specified, this will default to the days requested in the most recently generated bank income report for the user.',
  ),
  'webhook?': type('string').describe('The URL where Plaid will send the bank income webhook.'),
  '+': 'delete',
})
  .describe('An optional object for `/credit/bank_income/refresh` request options.')
  .configure({ ref: 'CreditBankIncomeRefreshRequestOptions' })

export type CreditBankIncomeRefreshRequestOptions =
  typeof CreditBankIncomeRefreshRequestOptionsSchema.infer

export const CreditBankIncomeRefreshRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'options?': CreditBankIncomeRefreshRequestOptionsSchema,
  'secret?': APISecretSchema,
  user_token: UserTokenSchema,
  '+': 'delete',
})
  .describe(
    'CreditBankIncomeRefreshRequest defines the request schema for `/credit/bank_income/refresh`.',
  )
  .configure({ ref: 'CreditBankIncomeRefreshRequest' })

export type CreditBankIncomeRefreshRequest = typeof CreditBankIncomeRefreshRequestSchema.infer

export const CreditBankIncomeRefreshResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditBankIncomeRefreshResponse defines the response schema for `/credit/bank_income/refresh`.',
  )
  .configure({ ref: 'CreditBankIncomeRefreshResponse' })

export type CreditBankIncomeRefreshResponse = typeof CreditBankIncomeRefreshResponseSchema.infer

export const CreditCardLiabilitySchema = type({
  account_id: type('string | null').describe(
    'The ID of the account that this liability belongs to.',
  ),
  aprs: type(APRSchema)
    .array()
    .describe(
      'The various interest rates that apply to the account. APR information is not provided by all card issuers; if APR data is not available, this array will be empty.',
    ),
  is_overdue: type('boolean | null').describe(
    'true if a payment is currently overdue. Availability for this field is limited.',
  ),
  last_payment_amount: type('number | null').describe('The amount of the last payment.'),
  last_payment_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Availability for this field is limited.',
    ),
  last_statement_balance: type('number | null').describe(
    'The total amount owed as of the last statement issued',
  ),
  last_statement_issue_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  minimum_payment_amount: type('number | null').describe(
    'The minimum payment due for the next billing cycle.',
  ),
  next_payment_due_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The due date for the next payment. The due date is `null` if a payment is not expected. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  '+': 'delete',
})
  .describe('An object representing a credit card account.')
  .configure({ ref: 'CreditCardLiability' })

export type CreditCardLiability = typeof CreditCardLiabilitySchema.infer

export const CreditEmployerVerificationSchema = type({
  name: type('string | null').describe('Name of employer.'),
  '+': 'delete',
})
  .describe('An object containing employer data.')
  .configure({ ref: 'CreditEmployerVerification' })

export type CreditEmployerVerification = typeof CreditEmployerVerificationSchema.infer

export const CreditEmploymentEmployeeTypeSchema = type('string | null')
  .describe(
    'The type of employment for the individual.\n`"FULL_TIME"`: A full-time employee.\n`"PART_TIME"`: A part-time employee.\n`"CONTRACTOR"`: An employee typically hired externally through a contracting group.\n`"TEMPORARY"`: A temporary employee.\n`"OTHER"`: The employee type is not one of the above defined types.',
  )
  .configure({ ref: 'CreditEmploymentEmployeeType' })

export type CreditEmploymentEmployeeType = typeof CreditEmploymentEmployeeTypeSchema.infer

export const CreditEmploymentGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  user_token: UserTokenSchema,
})
  .describe('CreditEmploymentGetRequest defines the request schema for `/credit/employment/get`.')
  .configure({ ref: 'CreditEmploymentGetRequest' })

export type CreditEmploymentGetRequest = typeof CreditEmploymentGetRequestSchema.infer

export const CreditPlatformIdsSchema = type({
  employee_id: type('string | null').describe('The ID of an employee as given by their employer.'),
  payroll_id: type('string | null').describe('The ID of an employee as given by their payroll.'),
  position_id: type('string | null').describe('The ID of the position of the employee.'),
  '+': 'delete',
})
  .describe('The object containing a set of ids related to an employee.')
  .configure({ ref: 'CreditPlatformIds' })

export type CreditPlatformIds = typeof CreditPlatformIdsSchema.infer

export const CreditEmploymentVerificationStatusSchema = type('string | null')
  .describe('Current employment status.')
  .configure({ ref: 'CreditEmploymentVerificationStatus' })

export type CreditEmploymentVerificationStatus =
  typeof CreditEmploymentVerificationStatusSchema.infer

export const CreditEmploymentVerificationSchema = type({
  account_id: type('string | null').describe('ID of the payroll provider account.'),
  employee_type: CreditEmploymentEmployeeTypeSchema,
  employer: CreditEmployerVerificationSchema,
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).'),
  last_paystub_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The date of the employee's most recent paystub in ISO 8601 format (YYYY-MM-DD)."),
  platform_ids: CreditPlatformIdsSchema,
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Start of employment in ISO 8601 format (YYYY-MM-DD).'),
  status: CreditEmploymentVerificationStatusSchema,
  title: type('string | null').describe('Current title of employee.'),
  '+': 'delete',
})
  .describe('The object containing proof of employment data for an individual.')
  .configure({ ref: 'CreditEmploymentVerification' })

export type CreditEmploymentVerification = typeof CreditEmploymentVerificationSchema.infer

export const CreditEmploymentItemSchema = type({
  'employment_report_token?': type('string').describe(
    'Token to represent the underlying Employment data',
  ),
  employments: type(CreditEmploymentVerificationSchema).array(),
  item_id: ItemIdSchema,
  '+': 'delete',
})
  .describe('The object containing employment items.')
  .configure({ ref: 'CreditEmploymentItem' })

export type CreditEmploymentItem = typeof CreditEmploymentItemSchema.infer

export const CreditEmploymentGetResponseSchema = type({
  items: type(CreditEmploymentItemSchema).array().describe('Array of employment items.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CreditEmploymentGetResponse defines the response schema for `/credit/employment/get`.')
  .configure({ ref: 'CreditEmploymentGetResponse' })

export type CreditEmploymentGetResponse = typeof CreditEmploymentGetResponseSchema.infer

export const CreditFreddieMacAssetDetailVOE25Schema = type({
  AssetAccountIdentifier: type('string').describe(
    'A unique alphanumeric string identifying an asset.',
  ),
  AssetAsOfDate: type('string').describe(
    'Account Report As of Date / Create Date. Format YYYY-MM-DD',
  ),
  AssetDaysRequestedCount: type('number.integer').describe(
    'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
  ),
  AssetDescription: type('string | null').describe(
    'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
  ),
  AssetOwnershipType: type('string | null').describe('Ownership type of the asset account.'),
  AssetType: AssetTypeSchema,
  AssetTypeAdditionalDescription: type('string | null').describe(
    'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
  ),
  AssetUniqueIdentifier: type('string').describe('A vendor created unique Identifier.'),
  '+': 'delete',
})
  .describe('Details about an asset.')
  .configure({ ref: 'CreditFreddieMacAssetDetail_VOE_2_5' })

export type CreditFreddieMacAssetDetailVOE25 = typeof CreditFreddieMacAssetDetailVOE25Schema.infer

export const CreditFreddieMacAssetTransactionDetailVOE25Schema = type({
  AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
  AssetTransactionDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Asset Transaction Date.'),
  AssetTransactionPaidByName: type('string | null').describe(
    'Populate with who did the transaction.',
  ),
  AssetTransactionPaidToName: type('string | null').describe(
    'Populate with for whom the transaction is done.',
  ),
  AssetTransactionPostDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Asset Transaction Post Date.'),
  AssetTransactionType: AssetTransactionTypeSchema,
  AssetTransactionTypeAdditionalDescription: type('string | null').describe(
    'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
  ),
  AssetTransactionUniqueIdentifier: type('string').describe('A vendor created unique Identifier.'),
  FinancialInstitutionTransactionIdentifier: type('string | null').describe(
    'FI provided Transaction Identifier.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAssetTransactionDetail_VOE_2_5' })

export type CreditFreddieMacAssetTransactionDetailVOE25 =
  typeof CreditFreddieMacAssetTransactionDetailVOE25Schema.infer

export const CreditFreddieMacAssetTransactionVOA24Schema = type({
  ASSET_TRANSACTION_DESCRIPTION: type(AssetTransactionDescriptionSchema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  '+': 'delete',
})
  .describe('An object representing...')
  .configure({ ref: 'CreditFreddieMacAssetTransaction_VOA_2_4' })

export type CreditFreddieMacAssetTransactionVOA24 =
  typeof CreditFreddieMacAssetTransactionVOA24Schema.infer

export const CreditFreddieMacAssetTransactionVOE25Schema = type({
  ASSET_TRANSACTION_DESCRIPTION: type(AssetTransactionDescriptionSchema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  ASSET_TRANSACTION_DETAIL: CreditFreddieMacAssetTransactionDetailVOE25Schema,
  '+': 'delete',
})
  .describe('An object representing...')
  .configure({ ref: 'CreditFreddieMacAssetTransaction_VOE_2_5' })

export type CreditFreddieMacAssetTransactionVOE25 =
  typeof CreditFreddieMacAssetTransactionVOE25Schema.infer

export const CreditFreddieMacAssetTransactionsVOA24Schema = type({
  ASSET_TRANSACTION: type(CreditFreddieMacAssetTransactionVOA24Schema).array(),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAssetTransactions_VOA_2_4' })

export type CreditFreddieMacAssetTransactionsVOA24 =
  typeof CreditFreddieMacAssetTransactionsVOA24Schema.infer

export const CreditFreddieMacAssetTransactionsVOE25Schema = type({
  ASSET_TRANSACTION: type(CreditFreddieMacAssetTransactionVOE25Schema).array(),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAssetTransactions_VOE_2_5' })

export type CreditFreddieMacAssetTransactionsVOE25 =
  typeof CreditFreddieMacAssetTransactionsVOE25Schema.infer

export const CreditFreddieMacAssetVOA24Schema = type({
  ASSET_DETAIL: AssetDetailSchema,
  ASSET_HOLDER: AssetHolderSchema,
  ASSET_OWNERS: AssetOwnersSchema,
  ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOA24Schema,
  VALIDATION_SOURCES: ValidationSourcesSchema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAsset_VOA_2_4' })

export type CreditFreddieMacAssetVOA24 = typeof CreditFreddieMacAssetVOA24Schema.infer

export const CreditFreddieMacAssetVOE25Schema = type({
  ASSET_DETAIL: CreditFreddieMacAssetDetailVOE25Schema,
  ASSET_HOLDER: AssetHolderSchema,
  ASSET_OWNERS: AssetOwnersSchema,
  ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOE25Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAsset_VOE_2_5' })

export type CreditFreddieMacAssetVOE25 = typeof CreditFreddieMacAssetVOE25Schema.infer

export const CreditFreddieMacAssetsVOA24Schema = type({
  ASSET: type(CreditFreddieMacAssetVOA24Schema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAssets_VOA_2_4' })

export type CreditFreddieMacAssetsVOA24 = typeof CreditFreddieMacAssetsVOA24Schema.infer

export const CreditFreddieMacAssetsVOE25Schema = type({
  ASSET: type(CreditFreddieMacAssetVOE25Schema)
    .array()
    .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.'),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacAssets_VOE_2_5' })

export type CreditFreddieMacAssetsVOE25 = typeof CreditFreddieMacAssetsVOE25Schema.infer

export const CreditFreddieMacIndividualNameVOA24Schema = type({
  FirstName: type('string').describe(
    'The first name of the individual represented by the parent object.',
  ),
  LastName: type('string').describe(
    'The last name of the individual represented by the parent object.',
  ),
  MiddleName: type('string').describe(
    'The middle name of the individual represented by the parent object.',
  ),
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacIndividualName_VOA_2_4' })

export type CreditFreddieMacIndividualNameVOA24 =
  typeof CreditFreddieMacIndividualNameVOA24Schema.infer

export const CreditFreddieMacLoanIdentifiersVOA24Schema = type({
  LOAN_IDENTIFIER: type(LoanIdentifierSchema).array(),
  '+': 'delete',
})
  .describe('Collection of current and previous identifiers for this loan.')
  .configure({ ref: 'CreditFreddieMacLoanIdentifiers_VOA_2_4' })

export type CreditFreddieMacLoanIdentifiersVOA24 =
  typeof CreditFreddieMacLoanIdentifiersVOA24Schema.infer

export const CreditFreddieMacLoanVOA24Schema = type({
  LOAN_IDENTIFIERS: CreditFreddieMacLoanIdentifiersVOA24Schema,
  LoanRoleType: type('string').describe('Type of loan. The value can only be "SubjectLoan"'),
  '+': 'delete',
})
  .describe(
    'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  )
  .configure({ ref: 'CreditFreddieMacLoan_VOA_2_4' })

export type CreditFreddieMacLoanVOA24 = typeof CreditFreddieMacLoanVOA24Schema.infer

export const CreditFreddieMacLoansVOA24Schema = type({
  LOAN: CreditFreddieMacLoanVOA24Schema,
  '+': 'delete',
})
  .describe('A collection of loans that are part of a single deal.')
  .configure({ ref: 'CreditFreddieMacLoans_VOA_2_4' })

export type CreditFreddieMacLoansVOA24 = typeof CreditFreddieMacLoansVOA24Schema.infer

export const CreditFreddieMacPartyIndividualVOA24Schema = type({
  NAME: CreditFreddieMacIndividualNameVOA24Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacPartyIndividual_VOA_2_4' })

export type CreditFreddieMacPartyIndividualVOA24 =
  typeof CreditFreddieMacPartyIndividualVOA24Schema.infer

export const CreditFreddieMacPartyVOA24Schema = type({
  INDIVIDUAL: CreditFreddieMacPartyIndividualVOA24Schema,
  ROLES: RolesSchema,
  TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  '+': 'delete',
})
  .describe(
    'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  )
  .configure({ ref: 'CreditFreddieMacParty_VOA_2_4' })

export type CreditFreddieMacPartyVOA24 = typeof CreditFreddieMacPartyVOA24Schema.infer

export const CreditFreddieMacPartiesVOA24Schema = type({
  PARTY: type(CreditFreddieMacPartyVOA24Schema).array(),
  '+': 'delete',
})
  .describe(
    'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  )
  .configure({ ref: 'CreditFreddieMacParties_VOA_2_4' })

export type CreditFreddieMacPartiesVOA24 = typeof CreditFreddieMacPartiesVOA24Schema.infer

export const CreditFreddieMacReportingInformationVOA24Schema = type({
  'ReportDateTime?': type('string').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  ),
  'ReportIdentifierType?': type('string').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac. The value can only be "ReportID"',
  ),
  ReportingInformationIdentifier: type('string').describe(
    'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  ),
  '+': 'delete',
})
  .describe('Information about an report identifier and a report name.')
  .configure({ ref: 'CreditFreddieMacReportingInformation_VOA_2_4' })

export type CreditFreddieMacReportingInformationVOA24 =
  typeof CreditFreddieMacReportingInformationVOA24Schema.infer

export const CreditFreddieMacReportsGetRequestSchema = type({
  audit_copy_token: type('string').describe(
    'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  '+': 'delete',
})
  .describe(
    'CreditFreddieMacReportsGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  )
  .configure({ ref: 'CreditFreddieMacReportsGetRequest' })

export type CreditFreddieMacReportsGetRequest = typeof CreditFreddieMacReportsGetRequestSchema.infer

export const CreditFreddieMacVerificationOfAssetResponseVOA24Schema = type({
  ASSETS: CreditFreddieMacAssetsVOA24Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacVerificationOfAssetResponse_VOA_2_4' })

export type CreditFreddieMacVerificationOfAssetResponseVOA24 =
  typeof CreditFreddieMacVerificationOfAssetResponseVOA24Schema.infer

export const CreditFreddieMacVerificationOfAssetVOA24Schema = type({
  REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
  SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
  VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOA24Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacVerificationOfAsset_VOA_2_4' })

export type CreditFreddieMacVerificationOfAssetVOA24 =
  typeof CreditFreddieMacVerificationOfAssetVOA24Schema.infer

export const CreditFreddieMacServiceVOA24Schema = type({
  STATUSES: StatusesSchema,
  VERIFICATION_OF_ASSET: type(CreditFreddieMacVerificationOfAssetVOA24Schema).array(),
  '+': 'delete',
})
  .describe(
    'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  )
  .configure({ ref: 'CreditFreddieMacService_VOA_2_4' })

export type CreditFreddieMacServiceVOA24 = typeof CreditFreddieMacServiceVOA24Schema.infer

export const CreditFreddieMacServicesVOA24Schema = type({
  SERVICE: CreditFreddieMacServiceVOA24Schema,
  '+': 'delete',
})
  .describe('A collection of objects that describe requests and responses for services.')
  .configure({ ref: 'CreditFreddieMacServices_VOA_2_4' })

export type CreditFreddieMacServicesVOA24 = typeof CreditFreddieMacServicesVOA24Schema.infer

export const CreditFreddieMacVerificationOfAssetsDealVOA24Schema = type({
  LOANS: CreditFreddieMacLoansVOA24Schema,
  PARTIES: CreditFreddieMacPartiesVOA24Schema,
  SERVICES: CreditFreddieMacServicesVOA24Schema,
  '+': 'delete',
})
  .describe('An object representing an Asset Report with Freddie Mac schema.')
  .configure({ ref: 'CreditFreddieMacVerificationOfAssetsDeal_VOA_2_4' })

export type CreditFreddieMacVerificationOfAssetsDealVOA24 =
  typeof CreditFreddieMacVerificationOfAssetsDealVOA24Schema.infer

export const CreditFreddieMacVerificationOfAssetsVOA24Schema = type({
  DEAL: CreditFreddieMacVerificationOfAssetsDealVOA24Schema,
  SchemaVersion: type('number').describe('The Verification Of Assets (VOA) schema version.'),
  '+': 'delete',
})
  .describe('Verification of Assets Report')
  .configure({ ref: 'CreditFreddieMacVerificationOfAssets_VOA_2_4' })

export type CreditFreddieMacVerificationOfAssetsVOA24 =
  typeof CreditFreddieMacVerificationOfAssetsVOA24Schema.infer

export const CreditFreddieMacVerificationOfAssetResponseVOE25Schema = type({
  ASSETS: CreditFreddieMacAssetsVOE25Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacVerificationOfAssetResponse_VOE_2_5' })

export type CreditFreddieMacVerificationOfAssetResponseVOE25 =
  typeof CreditFreddieMacVerificationOfAssetResponseVOE25Schema.infer

export const CreditFreddieMacVerificationOfAssetVOE25Schema = type({
  REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
  SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
  VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOE25Schema,
  '+': 'delete',
})
  .describe('Documentation not found in the MISMO model viewer and not provided by Freddie Mac.')
  .configure({ ref: 'CreditFreddieMacVerificationOfAsset_VOE_2_5' })

export type CreditFreddieMacVerificationOfAssetVOE25 =
  typeof CreditFreddieMacVerificationOfAssetVOE25Schema.infer

export const CreditFreddieMacServiceVOE25Schema = type({
  STATUSES: StatusesSchema,
  VERIFICATION_OF_ASSET: type(CreditFreddieMacVerificationOfAssetVOE25Schema).array(),
  '+': 'delete',
})
  .describe(
    'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  )
  .configure({ ref: 'CreditFreddieMacService_VOE_2_5' })

export type CreditFreddieMacServiceVOE25 = typeof CreditFreddieMacServiceVOE25Schema.infer

export const CreditFreddieMacServicesVOE25Schema = type({
  SERVICE: CreditFreddieMacServiceVOE25Schema,
  '+': 'delete',
})
  .describe('A collection of objects that describe requests and responses for services.')
  .configure({ ref: 'CreditFreddieMacServices_VOE_2_5' })

export type CreditFreddieMacServicesVOE25 = typeof CreditFreddieMacServicesVOE25Schema.infer

export const CreditFreddieVerificationOfEmploymentDealVOE25Schema = type({
  LOANS: CreditFreddieMacLoansVOA24Schema,
  PARTIES: CreditFreddieMacPartiesVOA24Schema,
  SERVICES: CreditFreddieMacServicesVOE25Schema,
  '+': 'delete',
})
  .describe('An object representing a Verification of Employment report.')
  .configure({ ref: 'CreditFreddieVerificationOfEmploymentDeal_VOE_2_5' })

export type CreditFreddieVerificationOfEmploymentDealVOE25 =
  typeof CreditFreddieVerificationOfEmploymentDealVOE25Schema.infer

export const CreditFreddieVerificationOfEmploymentVOE25Schema = type(
  type({
    DEAL: CreditFreddieVerificationOfEmploymentDealVOE25Schema,
    SchemaVersion: type('number').describe('The Verification Of Employment (VOE) schema version.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Verification of Employment Report')
  .configure({ ref: 'CreditFreddieVerificationOfEmployment_VOE_2_5' })

export type CreditFreddieVerificationOfEmploymentVOE25 =
  typeof CreditFreddieVerificationOfEmploymentVOE25Schema.infer

export const CreditFreddieMacReportsGetResponseSchema = type({
  VOA: CreditFreddieMacVerificationOfAssetsVOA24Schema,
  'VOE?': CreditFreddieVerificationOfEmploymentVOE25Schema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditFreddieMacReportsGetResponse defines the response schema for `/credit/freddie_mac/reports/get`',
  )
  .configure({ ref: 'CreditFreddieMacReportsGetResponse' })

export type CreditFreddieMacReportsGetResponse =
  typeof CreditFreddieMacReportsGetResponseSchema.infer

export const PayStubDeductionsBreakdownSchema = type({
  current_amount: type('number | null').describe('Raw amount of the deduction'),
  description: type('string | null').describe('Description of the deduction line item'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  ytd_amount: type('number | null').describe('The year-to-date amount of the deduction'),
  '+': 'delete',
})
  .describe('An object representing the deduction line items for the pay period')
  .configure({ ref: 'PayStubDeductionsBreakdown' })

export type PayStubDeductionsBreakdown = typeof PayStubDeductionsBreakdownSchema.infer

export const PayStubDeductionsTotalSchema = type({
  current_amount: type('number | null').describe('Raw amount of the deduction'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  ytd_amount: type('number | null').describe('The year-to-date total amount of the deductions'),
  '+': 'delete',
})
  .describe('An object representing the total deductions for the pay period')
  .configure({ ref: 'PayStubDeductionsTotal' })

export type PayStubDeductionsTotal = typeof PayStubDeductionsTotalSchema.infer

export const CreditPayStubDeductionsSchema = type({
  breakdown: type(PayStubDeductionsBreakdownSchema).array(),
  total: PayStubDeductionsTotalSchema,
  '+': 'delete',
})
  .describe('An object with the deduction information found on a pay stub.')
  .configure({ ref: 'CreditPayStubDeductions' })

export type CreditPayStubDeductions = typeof CreditPayStubDeductionsSchema.infer

export const PayStubEarningsBreakdownCanonicalDescriptionSchema = type('string | null')
  .describe('Commonly used term to describe the earning line item.')
  .configure({ ref: 'PayStubEarningsBreakdownCanonicalDescription' })

export type PayStubEarningsBreakdownCanonicalDescription =
  typeof PayStubEarningsBreakdownCanonicalDescriptionSchema.infer

export const PayStubEarningsBreakdownSchema = type({
  canonical_description: PayStubEarningsBreakdownCanonicalDescriptionSchema,
  current_amount: type('number | null').describe('Raw amount of the earning line item.'),
  description: type('string | null').describe('Description of the earning line item.'),
  hours: type('number | null').describe('Number of hours applicable for this earning.'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  rate: type('number | null').describe('Hourly rate applicable for this earning.'),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  ytd_amount: type('number | null').describe('The year-to-date amount of the deduction.'),
  '+': 'delete',
})
  .describe('An object representing the earnings line items for the pay period.')
  .configure({ ref: 'PayStubEarningsBreakdown' })

export type PayStubEarningsBreakdown = typeof PayStubEarningsBreakdownSchema.infer

export const PayStubEarningsTotalSchema = type({
  current_amount: type('number | null').describe(
    'Total amount of the earnings for this pay period.',
  ),
  hours: type('number | null').describe('Total number of hours worked for this pay period.'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  ytd_amount: type('number | null').describe('The total year-to-date amount of the earnings.'),
  '+': 'delete',
})
  .describe(
    'An object representing both the current pay period and year to date amount for an earning category.',
  )
  .configure({ ref: 'PayStubEarningsTotal' })

export type PayStubEarningsTotal = typeof PayStubEarningsTotalSchema.infer

export const CreditPayStubEarningsSchema = type({
  breakdown: type(PayStubEarningsBreakdownSchema).array(),
  total: PayStubEarningsTotalSchema,
  '+': 'delete',
})
  .describe(
    'An object representing both a breakdown of earnings on a pay stub and the total earnings.',
  )
  .configure({ ref: 'CreditPayStubEarnings' })

export type CreditPayStubEarnings = typeof CreditPayStubEarningsSchema.infer

export const PayStubTaxpayerIDSchema = type({
  id_mask: type('string | null').describe('ID mask; i.e. last 4 digits of the taxpayer ID.'),
  id_type: type('string | null').describe("Type of ID, e.g. 'SSN'."),
  '+': 'delete',
})
  .describe('Taxpayer ID of the individual receiving the paystub.')
  .configure({ ref: 'PayStubTaxpayerID' })

export type PayStubTaxpayerID = typeof PayStubTaxpayerIDSchema.infer

export const CreditPayStubEmployeeSchema = type({
  address: CreditPayStubAddressSchema,
  marital_status: type('string | null').describe(
    'Marital status of the employee - either `SINGLE` or `MARRIED`.',
  ),
  name: type('string | null').describe('The name of the employee.'),
  taxpayer_id: PayStubTaxpayerIDSchema,
  '+': 'delete',
})
  .describe('Data about the employee.')
  .configure({ ref: 'CreditPayStubEmployee' })

export type CreditPayStubEmployee = typeof CreditPayStubEmployeeSchema.infer

export const CreditPayStubEmployerSchema = type({
  address: CreditPayStubAddressSchema,
  name: type('string | null').describe('The name of the employer on the pay stub.'),
  '+': 'delete',
})
  .describe('Information about the employer on the pay stub.')
  .configure({ ref: 'CreditPayStubEmployer' })

export type CreditPayStubEmployer = typeof CreditPayStubEmployerSchema.infer

export const CreditPayStubNetPaySchema = type({
  current_amount: type('number | null').describe('Raw amount of the net pay for the pay period.'),
  description: type('string | null').describe('Description of the net pay.'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  ytd_amount: type('number | null').describe('The year-to-date amount of the net pay.'),
  '+': 'delete',
})
  .describe('An object representing information about the net pay amount on the pay stub.')
  .configure({ ref: 'CreditPayStubNetPay' })

export type CreditPayStubNetPay = typeof CreditPayStubNetPaySchema.infer

export const PayStubDistributionBreakdownSchema = type({
  account_name: type('string | null').describe('Name of the account for the given distribution.'),
  bank_name: type('string | null').describe(
    'The name of the bank that the payment is being deposited to.',
  ),
  current_amount: type('number | null').describe('The amount distributed to this account.'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  mask: type('string | null').describe(
    "The last 2-4 alphanumeric characters of an account's official account number.",
  ),
  type: type('string | null').describe(
    "Type of the account that the paystub was sent to (e.g. 'checking').",
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe('Information about the accounts that the payment was distributed to.')
  .configure({ ref: 'PayStubDistributionBreakdown' })

export type PayStubDistributionBreakdown = typeof PayStubDistributionBreakdownSchema.infer

export const CreditPayStubPayBasisTypeSchema = type("'SALARY' | 'HOURLY' | 'COMMISSION'")
  .describe('The explicit pay basis on the paystub (if present).')
  .configure({ ref: 'CreditPayStubPayBasisType' })

export type CreditPayStubPayBasisType = typeof CreditPayStubPayBasisTypeSchema.infer

export const PayStubPayPeriodDetailsSchema = type({
  distribution_breakdown: type(PayStubDistributionBreakdownSchema).array(),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the pay period ended, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
  gross_earnings: type('number | null').describe('Total earnings before tax/deductions.'),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  pay_amount: type('number | null').describe('The amount of the paycheck.'),
  'pay_basis?': CreditPayStubPayBasisTypeSchema,
  pay_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the pay stub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
  pay_frequency: type('string | null').describe('The frequency at which an individual is paid.'),
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the pay period started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe('Details about the pay period.')
  .configure({ ref: 'PayStubPayPeriodDetails' })

export type PayStubPayPeriodDetails = typeof PayStubPayPeriodDetailsSchema.infer

export const CreditPayStubSchema = type({
  deductions: CreditPayStubDeductionsSchema,
  document_id: type('string | null').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  document_metadata: CreditDocumentMetadataSchema,
  earnings: CreditPayStubEarningsSchema,
  employee: CreditPayStubEmployeeSchema,
  employer: CreditPayStubEmployerSchema,
  net_pay: CreditPayStubNetPaySchema,
  pay_period_details: PayStubPayPeriodDetailsSchema,
  '+': 'delete',
})
  .describe("An object representing an end user's pay stub.")
  .configure({ ref: 'CreditPayStub' })

export type CreditPayStub = typeof CreditPayStubSchema.infer

export const CreditPayrollIncomeGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  'user_token?': UserTokenSchema,
})
  .describe(
    'CreditPayrollIncomeGetRequest defines the request schema for `/credit/payroll_income/get`.',
  )
  .configure({ ref: 'CreditPayrollIncomeGetRequest' })

export type CreditPayrollIncomeGetRequest = typeof CreditPayrollIncomeGetRequestSchema.infer

export const PayrollIncomeRateOfPaySchema = type({
  'pay_amount?': type('number | null').describe('The amount at which an employee is paid.'),
  'pay_rate?': type('string | null').describe('The rate at which an employee is paid.'),
  '+': 'delete',
})
  .describe('An object representing the rate at which an individual is paid.')
  .configure({ ref: 'PayrollIncomeRateOfPay' })

export type PayrollIncomeRateOfPay = typeof PayrollIncomeRateOfPaySchema.infer

export const PayrollIncomeAccountDataSchema = type(
  type({
    account_id: type('string | null').describe('ID of the payroll provider account.'),
    pay_frequency: type('string | null').describe('The frequency at which an individual is paid.'),
    rate_of_pay: PayrollIncomeRateOfPaySchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('An object containing account level data.')
  .configure({ ref: 'PayrollIncomeAccountData' })

export type PayrollIncomeAccountData = typeof PayrollIncomeAccountDataSchema.infer

export const W2Box12Schema = type({
  'amount?': type('string | null').describe('W2 Box 12 amount.'),
  'code?': type('string | null').describe('W2 Box 12 code.'),
  '+': 'delete',
})
  .describe('Data on the W2 Box 12')
  .configure({ ref: 'W2Box12' })

export type W2Box12 = typeof W2Box12Schema.infer

export const W2StateAndLocalWagesSchema = type({
  'employer_state_id_number?': type('string | null').describe(
    'State identification number of the employer.',
  ),
  'local_income_tax?': type('string | null').describe('Income tax from the locality.'),
  'local_wages_tips?': type('string | null').describe('Wages and tips from the locality.'),
  'locality_name?': type('string | null').describe('Name of the locality.'),
  'state?': type('string | null').describe('State associated with the wage.'),
  'state_income_tax?': type('string | null').describe('Income tax from the specified state.'),
  'state_wages_tips?': type('string | null').describe('Wages and tips from the specified state.'),
  '+': 'delete',
})
  .describe('W2 state and local wages')
  .configure({ ref: 'W2StateAndLocalWages' })

export type W2StateAndLocalWages = typeof W2StateAndLocalWagesSchema.infer

export const CreditW2Schema = type({
  allocated_tips: type('string | null').describe('Allocated tips.'),
  box_12: type(W2Box12Schema).array(),
  box_9: type('string | null').describe('Contents from box 9 on the W2.'),
  dependent_care_benefits: type('string | null').describe('Dependent care benefits.'),
  document_id: type('string').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  document_metadata: CreditDocumentMetadataSchema,
  employee: CreditPayStubEmployeeSchema,
  employer: CreditPayStubEmployerSchema,
  employer_id_number: type('string | null').describe('An employee identification number or EIN.'),
  federal_income_tax_withheld: type('string | null').describe(
    'Federal income tax withheld for the tax year.',
  ),
  medicare_tax_withheld: type('string | null').describe('Medicare tax withheld for the tax year.'),
  medicare_wages_and_tips: type('string | null').describe('Wages and tips from medicare.'),
  nonqualified_plans: type('string | null').describe('Nonqualified plans.'),
  other: type('string | null').describe('Other.'),
  retirement_plan: type('string | null').describe('Retirement plan.'),
  social_security_tax_withheld: type('string | null').describe(
    'Social security tax withheld for the tax year.',
  ),
  social_security_tips: type('string | null').describe('Tips from social security.'),
  social_security_wages: type('string | null').describe('Wages from social security.'),
  state_and_local_wages: type(W2StateAndLocalWagesSchema).array(),
  statutory_employee: type('string | null').describe('Statutory employee.'),
  tax_year: type('string | null').describe('The tax year of the W2 document.'),
  third_party_sick_pay: type('string | null').describe('Third party sick pay.'),
  wages_tips_other_comp: type('string | null').describe('Wages from tips and other compensation.'),
  '+': 'delete',
})
  .describe('W2 is an object that represents income data taken from a W2 tax document.')
  .configure({ ref: 'CreditW2' })

export type CreditW2 = typeof CreditW2Schema.infer

export const PayrollIncomeObjectSchema = type({
  account_id: type('string | null').describe('ID of the payroll provider account.'),
  form1099s: type(Credit1099Schema).array().describe('Array of tax form 1099s.'),
  pay_stubs: type(CreditPayStubSchema).array().describe('Array of pay stubs for the user.'),
  w2s: type(CreditW2Schema).array().describe('Array of tax form W-2s.'),
  '+': 'delete',
})
  .describe('An object representing payroll data.')
  .configure({ ref: 'PayrollIncomeObject' })

export type PayrollIncomeObject = typeof PayrollIncomeObjectSchema.infer

export const PayrollItemStatusSchema = type(
  type({
    'processing_status?': type('string | null').describe(
      'Denotes the processing status for the verification.\n\n`UNKNOWN`: The processing status could not be determined.\n\n`PROCESSING_COMPLETE`: The processing has completed and the user has approved for sharing. The data is available to be retrieved.\n\n`PROCESSING`: The verification is still processing. The data is not available yet.\n\n`FAILED`: The processing failed to complete successfully.\n\n`APPROVAL_STATUS_PENDING`: The processing has completed but the user has not yet approved the sharing of the data.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Details about the status of the payroll item.')
  .configure({ ref: 'PayrollItemStatus' })

export type PayrollItemStatus = typeof PayrollItemStatusSchema.infer

export const PayrollItemSchema = type({
  accounts: type(PayrollIncomeAccountDataSchema).array(),
  institution_id: type('string').describe(
    'The unique identifier of the institution associated with the Item.',
  ),
  institution_name: type('string').describe(
    'The name of the institution associated with the Item.',
  ),
  item_id: ItemIdSchema,
  payroll_income: type(PayrollIncomeObjectSchema).array(),
  status: PayrollItemStatusSchema,
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated.',
    ),
})
  .describe('An object containing information about the payroll item.')
  .configure({ ref: 'PayrollItem' })

export type PayrollItem = typeof PayrollItemSchema.infer

export const CreditPayrollIncomeGetResponseSchema = type({
  'error?': PlaidErrorSchema,
  items: type(PayrollItemSchema).array().describe('Array of payroll items.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response body for `/credit/payroll_income/get`.')
  .configure({ ref: 'CreditPayrollIncomeGetResponse' })

export type CreditPayrollIncomeGetResponse = typeof CreditPayrollIncomeGetResponseSchema.infer

export const IncomeVerificationPrecheckEmployerAddressDataSchema = type({
  'city?': type('string').describe('The full city name'),
  'country?': type('string').describe('The ISO 3166-1 alpha-2 country code'),
  'postal_code?': type('string').describe(
    'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
  ),
  'region?': type('string').describe(
    'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
  ),
  'street?': type('string').describe(
    'The full street address\nExample: `"564 Main Street, APT 15"`',
  ),
  '+': 'delete',
})
  .describe('Data about the components comprising an address.')
  .configure({ ref: 'IncomeVerificationPrecheckEmployerAddressData' })

export type IncomeVerificationPrecheckEmployerAddressData =
  typeof IncomeVerificationPrecheckEmployerAddressDataSchema.infer

export const IncomeVerificationPrecheckEmployerAddressSchema = type(
  type(IncomeVerificationPrecheckEmployerAddressDataSchema).and('unknown'),
)
  .or('null')
  .describe('The address of the employer')
  .configure({ ref: 'IncomeVerificationPrecheckEmployerAddress' })

export type IncomeVerificationPrecheckEmployerAddress =
  typeof IncomeVerificationPrecheckEmployerAddressSchema.infer

export const IncomeVerificationPrecheckEmployerSchema = type(
  type({
    'address?': IncomeVerificationPrecheckEmployerAddressSchema,
    'name?': type('string | null').describe("The employer's name"),
    'tax_id?': type('string | null').describe("The employer's tax id"),
    'url?': type('string | null').describe("The URL for the employer's public website"),
  }),
)
  .or('null')
  .describe("Information about the end user's employer")
  .configure({ ref: 'IncomeVerificationPrecheckEmployer' })

export type IncomeVerificationPrecheckEmployer =
  typeof IncomeVerificationPrecheckEmployerSchema.infer

export const IncomeVerificationPrecheckPayrollInstitutionSchema = type(
  type({ 'name?': type('string | null').describe('The name of payroll institution') }),
)
  .or('null')
  .describe("Information about the end user's payroll institution")
  .configure({ ref: 'IncomeVerificationPrecheckPayrollInstitution' })

export type IncomeVerificationPrecheckPayrollInstitution =
  typeof IncomeVerificationPrecheckPayrollInstitutionSchema.infer

export const IncomeVerificationPrecheckMilitaryInfoSchema = type(
  type({
    'branch?': type('string | null').describe(
      "If the user is currently serving in the US military, the branch of the military in which they are serving\nValid values: 'AIR FORCE', 'ARMY', 'COAST GUARD', 'MARINES', 'NAVY', 'UNKNOWN'",
    ),
    'is_active_duty?': type('boolean | null').describe(
      'Is the user currently active duty in the US military',
    ),
  }),
)
  .or('null')
  .describe('Data about military info in the income verification precheck.')
  .configure({ ref: 'IncomeVerificationPrecheckMilitaryInfo' })

export type IncomeVerificationPrecheckMilitaryInfo =
  typeof IncomeVerificationPrecheckMilitaryInfoSchema.infer

export const CreditPayrollIncomePrecheckRequestSchema = type({
  'access_tokens?': type(AccessTokenSchema)
    .array()
    .describe(
      'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
    ),
  'client_id?': APIClientIDSchema,
  'employer?': IncomeVerificationPrecheckEmployerSchema,
  'payroll_institution?': IncomeVerificationPrecheckPayrollInstitutionSchema,
  'secret?': APISecretSchema,
  'us_military_info?': IncomeVerificationPrecheckMilitaryInfoSchema,
  'user_token?': UserTokenSchema,
})
  .describe('Defines the request schema for `/credit/payroll_income/precheck`.')
  .configure({ ref: 'CreditPayrollIncomePrecheckRequest' })

export type CreditPayrollIncomePrecheckRequest =
  typeof CreditPayrollIncomePrecheckRequestSchema.infer

export const IncomeVerificationPrecheckConfidenceSchema = type("'HIGH' | 'LOW' | 'UNKNOWN'")
  .describe(
    'The confidence that Plaid can support the user in the digital income verification flow instead of requiring a manual paystub upload. One of the following:\n\n`"HIGH"`: It is very likely that this user can use the digital income verification flow.\n\n"`LOW`": It is unlikely that this user can use the digital income verification flow.\n\n`"UNKNOWN"`: It was not possible to determine if the user is supportable with the information passed.',
  )
  .configure({ ref: 'IncomeVerificationPrecheckConfidence' })

export type IncomeVerificationPrecheckConfidence =
  typeof IncomeVerificationPrecheckConfidenceSchema.infer

export const CreditPayrollIncomePrecheckResponseSchema = type({
  confidence: IncomeVerificationPrecheckConfidenceSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/credit/payroll_income/precheck`.')
  .configure({ ref: 'CreditPayrollIncomePrecheckResponse' })

export type CreditPayrollIncomePrecheckResponse =
  typeof CreditPayrollIncomePrecheckResponseSchema.infer

export const CreditPayrollIncomeRefreshRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  'user_token?': UserTokenSchema,
})
  .describe(
    'CreditPayrollIncomeRefreshRequest defines the request schema for `/credit/payroll_income/refresh`',
  )
  .configure({ ref: 'CreditPayrollIncomeRefreshRequest' })

export type CreditPayrollIncomeRefreshRequest = typeof CreditPayrollIncomeRefreshRequestSchema.infer

export const CreditPayrollIncomeRefreshStatusSchema = type('string')
  .describe(
    'The verification refresh status. One of the following:\n\n`"USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"SUCCESSFUL"` The income verification refresh was successful.\n`"NOT_FOUND"` No new data was found after the income verification refresh.',
  )
  .configure({ ref: 'CreditPayrollIncomeRefreshStatus' })

export type CreditPayrollIncomeRefreshStatus = typeof CreditPayrollIncomeRefreshStatusSchema.infer

export const CreditPayrollIncomeRefreshResponseSchema = type({
  request_id: RequestIDSchema,
  verification_refresh_status: CreditPayrollIncomeRefreshStatusSchema,
  '+': 'delete',
})
  .describe(
    'CreditPayrollIncomeRefreshResponse defines the response schema for `/credit/payroll_income/refresh`',
  )
  .configure({ ref: 'CreditPayrollIncomeRefreshResponse' })

export type CreditPayrollIncomeRefreshResponse =
  typeof CreditPayrollIncomeRefreshResponseSchema.infer

export const CreditPayrollIncomeRiskSignalsGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  'user_token?': UserTokenSchema,
  '+': 'delete',
})
  .describe(
    'CreditPayrollIncomeRiskSignalsGetRequest defines the request schema for `/beta/credit/payroll_income/risk_signals/get`',
  )
  .configure({ ref: 'CreditPayrollIncomeRiskSignalsGetRequest' })

export type CreditPayrollIncomeRiskSignalsGetRequest =
  typeof CreditPayrollIncomeRiskSignalsGetRequestSchema.infer

export const RiskSignalDocumentReferenceSchema = type({
  'document_id?': type('string | null').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  'document_name?': type('string').describe('The name of the document'),
  '+': 'delete',
})
  .describe('Object containing metadata for the document')
  .configure({ ref: 'RiskSignalDocumentReference' })

export type RiskSignalDocumentReference = typeof RiskSignalDocumentReferenceSchema.infer

export const DocumentRiskSignalInstitutionMetadataSchema = type(
  type({ item_id: ItemIdSchema, '+': 'delete' }),
)
  .or('null')
  .describe(
    'An object which contains additional metadata about the institution used to compute the verification attribute',
  )
  .configure({ ref: 'DocumentRiskSignalInstitutionMetadata' })

export type DocumentRiskSignalInstitutionMetadata =
  typeof DocumentRiskSignalInstitutionMetadataSchema.infer

export const DocumentRiskSignalSchema = type(
  type({
    actual_value: type('string | null').describe(
      'The derived value obtained in the risk signal calculation process for this field',
    ),
    expected_value: type('string | null').describe(
      'The expected value of the field, as seen on the document',
    ),
    field: type('string | null').describe('The field which the risk signal was computed for'),
    has_fraud_risk: type('boolean | null').describe(
      'A flag used to quickly identify if the signal indicates that this field is authentic or fraudulent',
    ),
    institution_metadata: DocumentRiskSignalInstitutionMetadataSchema,
    page_number: type('number.integer | null').describe(
      'The relevant page associated with the risk signal',
    ),
    signal_description: type('string | null').describe(
      'A human-readable explanation providing more detail into the particular risk signal',
    ),
    type: type('string | null').describe('The result from the risk signal check.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Details about a certain reason as to why a document could potentially be fraudulent.')
  .configure({ ref: 'DocumentRiskSignal' })

export type DocumentRiskSignal = typeof DocumentRiskSignalSchema.infer

export const MultiDocumentRiskSignalSchema = type({
  document_references: type(RiskSignalDocumentReferenceSchema)
    .array()
    .describe(
      'Array of objects containing attributes that could indicate if a document is fraudulent',
    ),
  risk_signals: type(DocumentRiskSignalSchema)
    .array()
    .describe(
      'Array of attributes that indicate whether or not there is fraud risk with a set of documents',
    ),
  '+': 'delete',
})
  .describe('Object containing risk signals and relevant metadata for a set of uploaded documents')
  .configure({ ref: 'MultiDocumentRiskSignal' })

export type MultiDocumentRiskSignal = typeof MultiDocumentRiskSignalSchema.infer

export const DocumentRiskSummarySchema = type({
  risk_score: type('number | null').describe(
    'A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent',
  ),
  '+': 'delete',
})
  .describe('A summary across all risk signals associated with a document')
  .configure({ ref: 'DocumentRiskSummary' })

export type DocumentRiskSummary = typeof DocumentRiskSummarySchema.infer

export const SingleDocumentRiskSignalSchema = type({
  document_reference: RiskSignalDocumentReferenceSchema,
  risk_signals: type(DocumentRiskSignalSchema)
    .array()
    .describe(
      'Array of attributes that indicate whether or not there is fraud risk with a document',
    ),
  risk_summary: DocumentRiskSummarySchema,
  '+': 'delete',
})
  .describe('Object containing all risk signals and relevant metadata for a single document')
  .configure({ ref: 'SingleDocumentRiskSignal' })

export type SingleDocumentRiskSignal = typeof SingleDocumentRiskSignalSchema.infer

export const DocumentRiskSignalsObjectSchema = type({
  account_id: type('string | null').describe('ID of the payroll provider account.'),
  multi_document_risk_signals: type(MultiDocumentRiskSignalSchema)
    .array()
    .describe(
      "Array of risk signals computed from a set of uploaded documents and the associated documents' metadata",
    ),
  single_document_risk_signals: type(SingleDocumentRiskSignalSchema)
    .array()
    .describe('Array of document metadata and associated risk signals per document'),
  '+': 'delete',
})
  .describe('Object containing fraud risk data for a set of income documents.')
  .configure({ ref: 'DocumentRiskSignalsObject' })

export type DocumentRiskSignalsObject = typeof DocumentRiskSignalsObjectSchema.infer

export const PayrollRiskSignalsItemSchema = type({
  item_id: ItemIdSchema,
  verification_risk_signals: type(DocumentRiskSignalsObjectSchema)
    .array()
    .describe(
      "Array of payroll income document authenticity data retrieved for each of the user's accounts.",
    ),
  '+': 'delete',
})
  .describe(
    'Object containing fraud risk data pertaining to the Item linked as part of the verification.',
  )
  .configure({ ref: 'PayrollRiskSignalsItem' })

export type PayrollRiskSignalsItem = typeof PayrollRiskSignalsItemSchema.infer

export const CreditPayrollIncomeRiskSignalsGetResponseSchema = type({
  'error?': PlaidErrorSchema,
  items: type(PayrollRiskSignalsItemSchema).array().describe('Array of payroll items.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'CreditPayrollIncomeRiskSignalsGetRequest defines the response schema for `/beta/credit/payroll_income/risk_signals/get`',
  )
  .configure({ ref: 'CreditPayrollIncomeRiskSignalsGetResponse' })

export type CreditPayrollIncomeRiskSignalsGetResponse =
  typeof CreditPayrollIncomeRiskSignalsGetResponseSchema.infer

export const CreditRelayCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  report_tokens: type(
    type('string').describe('The report token. It can only be an asset report token token.'),
  )
    .array()
    .describe(
      'List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported.',
    ),
  secondary_client_id: type('string').describe(
    'The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token.',
  ),
  'secret?': APISecretSchema,
  'webhook?': type('string | null').describe(
    'URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`.',
  ),
})
  .describe('CreditRelayCreateRequest defines the request schema for `/credit/relay/create`')
  .configure({ ref: 'CreditRelayCreateRequest' })

export type CreditRelayCreateRequest = typeof CreditRelayCreateRequestSchema.infer

export const CreditRelayCreateResponseSchema = type({
  relay_token: type('string').describe(
    'A token that can be shared with a third party to allow them to access the Asset Report. This token should be stored securely.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CreditRelayCreateResponse defines the response schema for `/credit/relay/create`')
  .configure({ ref: 'CreditRelayCreateResponse' })

export type CreditRelayCreateResponse = typeof CreditRelayCreateResponseSchema.infer

export const ReportTypeSchema = type("'assets' | 'income'")
  .describe('The report type. It can be `assets` or `income`.')
  .configure({ ref: 'ReportType' })

export type ReportType = typeof ReportTypeSchema.infer

export const CreditRelayGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  relay_token: type('string').describe(
    'The `relay_token` granting access to the report you would like to get.',
  ),
  report_type: ReportTypeSchema,
  'secret?': APISecretSchema,
})
  .describe('CreditRelayGetRequest defines the request schema for `/credit/relay/get`')
  .configure({ ref: 'CreditRelayGetRequest' })

export type CreditRelayGetRequest = typeof CreditRelayGetRequestSchema.infer

export const CreditRelayRefreshRequestSchema = type({
  'client_id?': APIClientIDSchema,
  relay_token: type('string').describe(
    'The `relay_token` granting access to the report you would like to refresh.',
  ),
  report_type: ReportTypeSchema,
  'secret?': APISecretSchema,
  'webhook?': type('string | null').describe(
    'The URL registered to receive webhooks when the report of a relay token has been refreshed.',
  ),
})
  .describe('CreditRelayRefreshRequest defines the request schema for `/credit/relay/refresh`')
  .configure({ ref: 'CreditRelayRefreshRequest' })

export type CreditRelayRefreshRequest = typeof CreditRelayRefreshRequestSchema.infer

export const CreditRelayRefreshResponseSchema = type({
  'asset_report_id?': AssetReportIdSchema,
  relay_token: 'string',
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CreditRelayRefreshResponse defines the response schema for `/credit/relay/refresh`')
  .configure({ ref: 'CreditRelayRefreshResponse' })

export type CreditRelayRefreshResponse = typeof CreditRelayRefreshResponseSchema.infer

export const CreditRelayRemoveRequestSchema = type({
  'client_id?': APIClientIDSchema,
  relay_token: type('string').describe('The `relay_token` you would like to revoke.'),
  'secret?': APISecretSchema,
})
  .describe('CreditRelayRemoveRequest defines the request schema for `/credit/relay/remove`')
  .configure({ ref: 'CreditRelayRemoveRequest' })

export type CreditRelayRemoveRequest = typeof CreditRelayRemoveRequestSchema.infer

export const CreditRelayRemoveResponseSchema = type({
  removed: type('boolean').describe('`true` if the relay token was successfully removed.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('CreditRelayRemoveResponse defines the response schema for `/credit/relay/remove`')
  .configure({ ref: 'CreditRelayRemoveResponse' })

export type CreditRelayRemoveResponse = typeof CreditRelayRemoveResponseSchema.infer

export const CreditSessionErrorSchema = type({
  'display_message?': type('string | null').describe(
    'A user-friendly representation of the error code. `null` if the error is not related to user action.',
  ),
  'error_code?': type('string').describe('The particular error code.'),
  'error_message?': type('string').describe(
    'A developer-friendly representation of the error code.',
  ),
  'error_type?': type('string').describe('A broad categorization of the error.'),
})
  .describe('The details of a Link error.')
  .configure({ ref: 'CreditSessionError' })

export type CreditSessionError = typeof CreditSessionErrorSchema.infer

export const CreditSessionBankIncomeStatusSchema = type(
  "'APPROVED' | 'NO_DEPOSITS_FOUND' | 'USER_REPORTED_NO_INCOME'",
)
  .describe(
    "The terminal status of the bank income verification.\n\n`APPROVED`: User has approved and verified their income\n\n`NO_DEPOSITS_FOUND`: We attempted, but were unable to find any income in the connected account.\n\n`USER_REPORTED_NO_INCOME`: The user explicitly indicated that they don't receive income in the connected account.",
  )
  .configure({ ref: 'CreditSessionBankIncomeStatus' })

export type CreditSessionBankIncomeStatus = typeof CreditSessionBankIncomeStatusSchema.infer

export const CreditSessionBankIncomeResultSchema = type({
  'institution_id?': type('string').describe('The Plaid Institution ID associated with the Item.'),
  'item_id?': type('string').describe(
    'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
  ),
  'status?': CreditSessionBankIncomeStatusSchema,
})
  .describe('The details of a bank income verification in Link')
  .configure({ ref: 'CreditSessionBankIncomeResult' })

export type CreditSessionBankIncomeResult = typeof CreditSessionBankIncomeResultSchema.infer

export const CreditSessionDocumentIncomeResultSchema = type(
  type({
    num_paystubs_uploaded: type('number.integer').describe(
      'The number of paystubs uploaded by the user.',
    ),
    num_w2s_uploaded: type('number.integer').describe('The number of w2s uploaded by the user.'),
  }),
)
  .or('null')
  .describe('The details of a document income verification in Link')
  .configure({ ref: 'CreditSessionDocumentIncomeResult' })

export type CreditSessionDocumentIncomeResult = typeof CreditSessionDocumentIncomeResultSchema.infer

export const CreditSessionItemAddResultSchema = type({
  'institution_id?': type('string').describe('The Plaid Institution ID associated with the Item.'),
  'item_id?': type('string').describe(
    'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
  ),
  'public_token?': type('string').describe(
    'Returned once a user has successfully linked their Item.',
  ),
})
  .describe('The details of an Item add in Link.')
  .configure({ ref: 'CreditSessionItemAddResult' })

export type CreditSessionItemAddResult = typeof CreditSessionItemAddResultSchema.infer

export const CreditSessionPayrollIncomeResultSchema = type({
  'institution_id?': type('string').describe('The Plaid Institution ID associated with the Item.'),
  'institution_name?': type('string').describe('The Institution Name associated with the Item.'),
  'num_paystubs_retrieved?': type('number.integer').describe(
    'The number of paystubs retrieved from a payroll provider.',
  ),
  'num_w2s_retrieved?': type('number.integer').describe(
    'The number of w2s retrieved from a payroll provider.',
  ),
})
  .describe('The details of a digital payroll income verification in Link')
  .configure({ ref: 'CreditSessionPayrollIncomeResult' })

export type CreditSessionPayrollIncomeResult = typeof CreditSessionPayrollIncomeResultSchema.infer

export const CreditSessionResultsSchema = type({
  'bank_income_results?': type(CreditSessionBankIncomeResultSchema)
    .array()
    .describe('The set of bank income verifications for the Link session.'),
  'document_income_results?': CreditSessionDocumentIncomeResultSchema,
  'item_add_results?': type(CreditSessionItemAddResultSchema)
    .array()
    .describe('The set of Item adds for the Link session.'),
  'payroll_income_results?': type(CreditSessionPayrollIncomeResultSchema)
    .array()
    .describe('The set of payroll income verifications for the Link session.'),
})
  .describe('The set of results for a Link session.')
  .configure({ ref: 'CreditSessionResults' })

export type CreditSessionResults = typeof CreditSessionResultsSchema.infer

export const CreditSessionSchema = type({
  'errors?': type(CreditSessionErrorSchema)
    .array()
    .describe('The set of errors that occurred during the Link session.'),
  'link_session_id?': type('string').describe(
    'The unique identifier associated with the Link session. This identifier matches the `link_session_id` returned in the onSuccess/onExit callbacks.',
  ),
  'results?': CreditSessionResultsSchema,
  'session_start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the Link session started'),
})
  .describe('Metadata and results for a Link session')
  .configure({ ref: 'CreditSession' })

export type CreditSession = typeof CreditSessionSchema.infer

export const CreditSessionsGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  user_token: UserTokenSchema,
})
  .describe('CreditSessionsGetRequest defines the request schema for `/credit/sessions/get`')
  .configure({ ref: 'CreditSessionsGetRequest' })

export type CreditSessionsGetRequest = typeof CreditSessionsGetRequestSchema.infer

export const CreditSessionsGetResponseSchema = type({
  request_id: RequestIDSchema,
  'sessions?': type(CreditSessionSchema)
    .array()
    .describe(
      'A list of Link sessions for the user. Sessions will be sorted in reverse chronological order.',
    ),
  '+': 'delete',
})
  .describe('CreditSessionsGetResponse defines the response schema for `/credit/sessions/get`')
  .configure({ ref: 'CreditSessionsGetResponse' })

export type CreditSessionsGetResponse = typeof CreditSessionsGetResponseSchema.infer

export const CursorSchema = type('string | null')
  .describe('An identifier that determines which page of results you receive.')
  .configure({ ref: 'Cursor' })

export type Cursor = typeof CursorSchema.infer

export const CustomerInitiatedRiskTierSchema = type('number.integer >= 1 & number.integer <= 5')
  .describe(
    'A tier corresponding to the projected likelihood that the transaction, if initiated, will be subject to a return.\n\nIn the `customer_initiated_return_risk` object, there are five risk tiers corresponding to the scores:\n  1: Predicted customer-initiated return incidence rate between 0.00% - 0.02%\n  2: Predicted customer-initiated return incidence rate between 0.02% - 0.05%\n  3: Predicted customer-initiated return incidence rate between 0.05% - 0.1%\n  4: Predicted customer-initiated return incidence rate between 0.1% - 0.5%\n  5: Predicted customer-initiated return incidence rate greater than 0.5%\n',
  )
  .configure({ ref: 'CustomerInitiatedRiskTier' })

export type CustomerInitiatedRiskTier = typeof CustomerInitiatedRiskTierSchema.infer

export const CustomerInitiatedReturnRiskSchema = type({
  risk_tier: CustomerInitiatedRiskTierSchema,
  score: SignalScoreSchema,
})
  .describe(
    'The object contains a risk score and a risk tier that evaluate the transaction return risk of an unauthorized debit. Common return codes in this category include: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time frame of up to 60 calendar days. During this period, the customer of financial institutions can dispute a transaction as unauthorized.',
  )
  .configure({ ref: 'CustomerInitiatedReturnRisk' })

export type CustomerInitiatedReturnRisk = typeof CustomerInitiatedReturnRiskSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('An ISO8601 formatted timestamp.')
  .configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const EmailAddressSchema = type('string.email')
  .describe('A valid email address.')
  .configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const DashboardUserIDSchema = type('string')
  .describe('ID of the associated user.')
  .configure({ ref: 'DashboardUserID' })

export type DashboardUserID = typeof DashboardUserIDSchema.infer

export const DashboardUserStatusSchema = type("'invited' | 'active' | 'deactivated'")
  .describe('The current status of the user.')
  .configure({ ref: 'DashboardUserStatus' })

export type DashboardUserStatus = typeof DashboardUserStatusSchema.infer

export const DashboardUserSchema = type({
  created_at: TimestampSchema,
  email_address: EmailAddressSchema,
  id: DashboardUserIDSchema,
  status: DashboardUserStatusSchema,
})
  .describe('Account information associated with a team member with access to the Plaid dashboard.')
  .configure({ ref: 'DashboardUser' })

export type DashboardUser = typeof DashboardUserSchema.infer

export const DashboardUserGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  dashboard_user_id: DashboardUserIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for fetching a dashboard user')
  .configure({ ref: 'DashboardUserGetRequest' })

export type DashboardUserGetRequest = typeof DashboardUserGetRequestSchema.infer

export const DashboardUserGetResponseSchema = type({
  created_at: TimestampSchema,
  email_address: EmailAddressSchema,
  id: DashboardUserIDSchema,
  request_id: RequestIDSchema,
  status: DashboardUserStatusSchema,
  '+': 'delete',
})
  .describe('Account information associated with a team member with access to the Plaid dashboard.')
  .configure({ ref: 'DashboardUserGetResponse' })

export type DashboardUserGetResponse = typeof DashboardUserGetResponseSchema.infer

export const DashboardUserIDNullableSchema = type('string | null')
  .describe('ID of the associated user.')
  .configure({ ref: 'DashboardUserIDNullable' })

export type DashboardUserIDNullable = typeof DashboardUserIDNullableSchema.infer

export const DashboardUserListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing dashboard users')
  .configure({ ref: 'DashboardUserListRequest' })

export type DashboardUserListRequest = typeof DashboardUserListRequestSchema.infer

export const DashboardUserListResponseSchema = type({
  dashboard_users: type(DashboardUserSchema).array().describe('List of dashboard users'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of dashboard users')
  .configure({ ref: 'DashboardUserListResponse' })

export type DashboardUserListResponse = typeof DashboardUserListResponseSchema.infer

export const ISO8601DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
  .describe('A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).')
  .configure({ ref: 'ISO8601Date' })

export type ISO8601Date = typeof ISO8601DateSchema.infer

export const DateRangeSchema = type({ beginning: ISO8601DateSchema, ending: ISO8601DateSchema })
  .describe('A date range with a start and end date')
  .configure({ ref: 'DateRange' })

export type DateRange = typeof DateRangeSchema.infer

export const DeductionsBreakdownSchema = type({
  'current_amount?': type('number | null').describe('Raw amount of the deduction'),
  'description?': type('string | null').describe('Description of the deduction line item'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'ytd_amount?': type('number | null').describe('The year-to-date amount of the deduction'),
  '+': 'delete',
})
  .describe('An object representing the deduction line items for the pay period')
  .configure({ ref: 'DeductionsBreakdown' })

export type DeductionsBreakdown = typeof DeductionsBreakdownSchema.infer

export const TotalCanonicalDescriptionSchema = type(
  "'BONUS' | 'COMMISSION' | 'OVERTIME' | 'PAID TIME OFF' | 'REGULAR PAY' | 'VACATION' | 'EMPLOYEE MEDICARE' | 'FICA' | 'SOCIAL SECURITY EMPLOYEE TAX' | 'MEDICAL' | 'VISION' | 'DENTAL' | 'NET PAY' | 'TAXES' | 'NOT_FOUND' | 'OTHER'",
)
  .or('null')
  .describe('Commonly used term to describe the line item.')
  .configure({ ref: 'TotalCanonicalDescription' })

export type TotalCanonicalDescription = typeof TotalCanonicalDescriptionSchema.infer

export const PaySchema = type({
  'amount?': type('number | null').describe('A numerical amount of a specific currency.'),
  'currency?': type('string | null').describe('Currency code, e.g. USD'),
  '+': 'delete',
})
  .describe('An object representing a monetary amount.')
  .configure({ ref: 'Pay' })

export type Pay = typeof PaySchema.infer

export const TotalSchema = type({
  'canonical_description?': TotalCanonicalDescriptionSchema,
  'current_pay?': PaySchema,
  'description?': type('string | null').describe(
    'Text of the line item as printed on the paystub.',
  ),
  'ytd_pay?': PaySchema,
  '+': 'delete',
})
  .describe(
    'An object representing both the current pay period and year to date amount for a category.',
  )
  .configure({ ref: 'Total' })

export type Total = typeof TotalSchema.infer

export const DeductionsTotalSchema = type({
  'current_amount?': type('number | null').describe('Raw amount of the deduction'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'ytd_amount?': type('number | null').describe('The year-to-date total amount of the deductions'),
  '+': 'delete',
})
  .describe('An object representing the total deductions for the pay period')
  .configure({ ref: 'DeductionsTotal' })

export type DeductionsTotal = typeof DeductionsTotalSchema.infer

export const DeductionsSchema = type({
  breakdown: type(DeductionsBreakdownSchema).array(),
  'subtotals?': type(TotalSchema).array(),
  total: DeductionsTotalSchema,
  'totals?': type(TotalSchema).array(),
  '+': 'delete',
})
  .describe('An object with the deduction information found on a paystub.')
  .configure({ ref: 'Deductions' })

export type Deductions = typeof DeductionsSchema.infer

export const DefaultUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: type('string').describe('The `item_id` of the Item the webhook relates to.'),
  new_transactions: type('number').describe(
    'The number of new transactions detected since the last time this webhook was fired.',
  ),
  webhook_code: type('string').describe('`DEFAULT_UPDATE`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    'Fired when new transaction data is available for an Item. Plaid will typically check for new transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.\n',
  )
  .configure({ ref: 'DefaultUpdateWebhook' })

export type DefaultUpdateWebhook = typeof DefaultUpdateWebhookSchema.infer

export const DepositSwitchAddressDataSchema = type({
  city: type('string').describe('The full city name'),
  country: type('string').describe('The ISO 3166-1 alpha-2 country code'),
  postal_code: type('string').describe('The postal code'),
  region: type('string').describe('The region or state\nExample: `"NC"`'),
  street: type('string').describe('The full street address\nExample: `"564 Main Street, APT 15"`'),
  '+': 'delete',
})
  .describe("The user's address.")
  .configure({ ref: 'DepositSwitchAddressData' })

export type DepositSwitchAddressData = typeof DepositSwitchAddressDataSchema.infer

export const DepositSwitchCreateRequestOptionsSchema = type({
  'transaction_item_access_tokens?': type(type(AccessTokenSchema).array())
    .and(type('1 <= unknown[] <= 99'))
    .describe(
      'An array of access tokens corresponding to transaction items to use when attempting to match the user to their Payroll Provider. These tokens must be created by the same client id as the one creating the switch, and have access to the transactions product.',
    ),
  'webhook?': type('string | null').describe(
    'The URL registered to receive webhooks when the status of a deposit switch request has changed.\n',
  ),
})
  .describe(
    'Options to configure the `/deposit_switch/create` request. If provided, cannot be `null`.',
  )
  .configure({ ref: 'DepositSwitchCreateRequestOptions' })

export type DepositSwitchCreateRequestOptions = typeof DepositSwitchCreateRequestOptionsSchema.infer

export const DepositSwitchTargetAccountSchema = type({
  account_name: type('string').describe(
    'The name of the deposit switch destination account, as it will be displayed to the end user in the Deposit Switch interface. It is not required to match the name used in online banking.',
  ),
  account_number: type('string').describe('Account number for deposit switch destination'),
  account_subtype: type("'checking' | 'savings'").describe(
    'The account subtype of the account, either `checking` or `savings`.',
  ),
  routing_number: type('string').describe('Routing number for deposit switch destination'),
  '+': 'delete',
})
  .describe('The deposit switch destination account')
  .configure({ ref: 'DepositSwitchTargetAccount' })

export type DepositSwitchTargetAccount = typeof DepositSwitchTargetAccountSchema.infer

export const DepositSwitchTargetUserSchema = type({
  'address?': DepositSwitchAddressDataSchema,
  email: type('string').describe('The email address of the user.'),
  family_name: type('string').describe('The family name (last name) of the user.'),
  given_name: type('string').describe('The given name (first name) of the user.'),
  phone: type('string').describe(
    'The phone number of the user. The endpoint can accept a variety of phone number formats, including E.164.',
  ),
  'tax_payer_id?': type('string').describe(
    'The taxpayer ID of the user, generally their SSN, EIN, or TIN.',
  ),
  '+': 'delete',
})
  .describe('The deposit switch target user')
  .configure({ ref: 'DepositSwitchTargetUser' })

export type DepositSwitchTargetUser = typeof DepositSwitchTargetUserSchema.infer

export const DepositSwitchAltCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'country_code?': type("'US' | 'CA' | null").describe('ISO-3166-1 alpha-2 country code standard.'),
  'options?': DepositSwitchCreateRequestOptionsSchema,
  'secret?': APISecretSchema,
  target_account: DepositSwitchTargetAccountSchema,
  target_user: DepositSwitchTargetUserSchema,
})
  .describe(
    'DepositSwitchAltCreateRequest defines the request schema for `/deposit_switch/alt/create`',
  )
  .configure({ ref: 'DepositSwitchAltCreateRequest' })

export type DepositSwitchAltCreateRequest = typeof DepositSwitchAltCreateRequestSchema.infer

export const DepositSwitchAltCreateResponseSchema = type({
  deposit_switch_id: type('string').describe(
    'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'DepositSwitchAltCreateResponse defines the response schema for `/deposit_switch/alt/create`',
  )
  .configure({ ref: 'DepositSwitchAltCreateResponse' })

export type DepositSwitchAltCreateResponse = typeof DepositSwitchAltCreateResponseSchema.infer

export const DepositSwitchCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'country_code?': type("'US' | 'CA' | null").describe('ISO-3166-1 alpha-2 country code standard.'),
  'options?': DepositSwitchCreateRequestOptionsSchema,
  'secret?': APISecretSchema,
  target_access_token: type('string').describe(
    'Access token for the target Item, typically provided in the Import Item response. ',
  ),
  target_account_id: type('string').describe(
    "Plaid Account ID that specifies the target bank account. This account will become the recipient for a user's direct deposit.",
  ),
})
  .describe('DepositSwitchCreateRequest defines the request schema for `/deposit_switch/create`')
  .configure({ ref: 'DepositSwitchCreateRequest' })

export type DepositSwitchCreateRequest = typeof DepositSwitchCreateRequestSchema.infer

export const DepositSwitchCreateResponseSchema = type({
  deposit_switch_id: type('string').describe(
    'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('DepositSwitchCreateResponse defines the response schema for `/deposit_switch/create`')
  .configure({ ref: 'DepositSwitchCreateResponse' })

export type DepositSwitchCreateResponse = typeof DepositSwitchCreateResponseSchema.infer

export const DepositSwitchGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  deposit_switch_id: type('string').describe('The ID of the deposit switch'),
  'secret?': APISecretSchema,
})
  .describe('DepositSwitchGetRequest defines the request schema for `/deposit_switch/get`')
  .configure({ ref: 'DepositSwitchGetRequest' })

export type DepositSwitchGetRequest = typeof DepositSwitchGetRequestSchema.infer

export const DepositSwitchGetResponseSchema = type({
  account_has_multiple_allocations: type('boolean | null').describe(
    'When `true`, user’s direct deposit goes to multiple banks. When false, user’s direct deposit only goes to the target account. Always `null` if the deposit switch has not been completed.',
  ),
  amount_allocated: type('number | null').describe(
    'The dollar amount of direct deposit allocated to the target account. Always `null` if the target account is not allocated an amount or if the deposit switch has not been completed.',
  ),
  date_completed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was completed. Always `null` if the deposit switch has not been completed.\n',
    ),
  date_created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was created.\n',
  ),
  deposit_switch_id: type('string').describe('The ID of the deposit switch.'),
  'employer_id?': type('string | null').describe(
    'The ID of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
  ),
  'employer_name?': type('string | null').describe(
    'The name of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
  ),
  'institution_id?': type('string | null').describe(
    'The ID of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
  ),
  'institution_name?': type('string | null').describe(
    'The name of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
  ),
  is_allocated_remainder: type('boolean | null').describe(
    'When `true`, the target account is allocated the remainder of direct deposit after all other allocations have been deducted. When `false`, user’s direct deposit is allocated as a percent or amount. Always `null` if the deposit switch has not been completed.',
  ),
  percent_allocated: type('number | null').describe(
    'The percentage of direct deposit allocated to the target account. Always `null` if the target account is not allocated a percentage or if the deposit switch has not been completed or if `is_allocated_remainder` is true.',
  ),
  request_id: RequestIDSchema,
  state: type("'initialized' | 'processing' | 'completed' | 'error'").describe(
    "\nThe state, or status, of the deposit switch.\n\n- `initialized` – The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n- `processing` – The deposit switch request has been submitted and is being processed.\n\n- `completed` – The user's employer has fulfilled the deposit switch request.\n\n- `error` – There was an error processing the deposit switch request.",
  ),
  'switch_method?': type("'instant' | 'mail' | 'pdf' | null").describe(
    "The method used to make the deposit switch.\n\n- `instant` – User instantly switched their direct deposit to a new or existing bank account by connecting their payroll or employer account.\n\n- `mail` – User requested that Plaid contact their employer by mail to make the direct deposit switch.\n\n- `pdf` – User generated a PDF or email to be sent to their employer with the information necessary to make the deposit switch.'",
  ),
  target_account_id: type('string | null').describe(
    'The ID of the bank account the direct deposit was switched to.',
  ),
  target_item_id: type('string | null').describe(
    'The ID of the Item the direct deposit was switched to.',
  ),
  '+': 'delete',
})
  .describe('DepositSwitchGetResponse defines the response schema for `/deposit_switch/get`')
  .configure({ ref: 'DepositSwitchGetResponse' })

export type DepositSwitchGetResponse = typeof DepositSwitchGetResponseSchema.infer

export const DepositSwitchStateUpdateWebhookSchema = type({
  'deposit_switch_id?': type('string').describe('The ID of the deposit switch.'),
  'environment?': WebhookEnvironmentValuesSchema,
  'state?': type('string').describe(
    "\nThe state, or status, of the deposit switch.\n\n`initialized`: The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n`processing`: The deposit switch request has been submitted and is being processed.\n\n`completed`: The user's employer has fulfilled and completed the deposit switch request.\n\n`error`: There was an error processing the deposit switch request.\n\nFor more information, see the [Deposit Switch API reference](/docs/deposit-switch/reference#deposit_switchget).",
  ),
  'webhook_code?': type('string').describe('`"SWITCH_STATE_UPDATE"`'),
  'webhook_type?': type('string').describe('`"DEPOSIT_SWITCH"`'),
})
  .describe('Fired when the status of a deposit switch request has changed.')
  .configure({ ref: 'DepositSwitchStateUpdateWebhook' })

export type DepositSwitchStateUpdateWebhook = typeof DepositSwitchStateUpdateWebhookSchema.infer

export const DepositSwitchTokenCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  deposit_switch_id: type('string').describe('The ID of the deposit switch'),
  'secret?': APISecretSchema,
})
  .describe(
    'DepositSwitchTokenCreateRequest defines the request schema for `/deposit_switch/token/create`',
  )
  .configure({ ref: 'DepositSwitchTokenCreateRequest' })

export type DepositSwitchTokenCreateRequest = typeof DepositSwitchTokenCreateRequestSchema.infer

export const DepositSwitchTokenCreateResponseSchema = type({
  deposit_switch_token: type('string').describe(
    'Deposit switch token, used to initialize Link for the Deposit Switch product',
  ),
  deposit_switch_token_expiration_time: type('string').describe(
    'Expiration time of the token, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'DepositSwitchTokenCreateResponse defines the response schema for `/deposit_switch/token/create`',
  )
  .configure({ ref: 'DepositSwitchTokenCreateResponse' })

export type DepositSwitchTokenCreateResponse = typeof DepositSwitchTokenCreateResponseSchema.infer

export const DepositoryAccountSchema = type({
  'cash management': type('string').describe(
    'A cash management account, typically a cash account at a brokerage',
  ),
  cd: type('string').describe('Certificate of deposit account'),
  checking: type('string').describe('Checking account'),
  ebt: type('string').describe(
    'An Electronic Benefit Transfer (EBT) account, used by certain public assistance programs to distribute funds (US only)',
  ),
  hsa: type('string').describe('Health Savings Account (US only) that can only hold cash'),
  'money market': type('string').describe('Money market account'),
  paypal: type('string').describe('PayPal depository account'),
  prepaid: type('string').describe('Prepaid debit card'),
  savings: type('string').describe('Savings account'),
})
  .describe(
    'An account type holding cash, in which funds are deposited. Supported products for `depository` accounts are: Auth (`checking` and `savings` types only), Balance, Transactions, Identity, Payment Initiation, and Assets.',
  )
  .configure({ ref: 'DepositoryAccount' })

export type DepositoryAccount = typeof DepositoryAccountSchema.infer

export const TransferDiligenceStatusSchema = type("'under_review' | 'approved' | 'denied'")
  .describe('Originator’s diligence status.')
  .configure({ ref: 'TransferDiligenceStatus' })

export type TransferDiligenceStatus = typeof TransferDiligenceStatusSchema.infer

export const DetailedOriginatorSchema = type({
  client_id: type('string').describe('Originator’s client ID.'),
  company_name: 'string',
  transfer_diligence_status: TransferDiligenceStatusSchema,
  '+': 'delete',
})
  .describe('Originator and their status.')
  .configure({ ref: 'DetailedOriginator' })

export type DetailedOriginator = typeof DetailedOriginatorSchema.infer

export const DistributionBreakdownSchema = type({
  'account_name?': type('string | null').describe(
    'Name of the account for the given distribution.',
  ),
  'bank_name?': type('string | null').describe(
    'The name of the bank that the payment is being deposited to.',
  ),
  'current_amount?': type('number | null').describe('The amount distributed to this account.'),
  'current_pay?': PaySchema,
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'mask?': type('string | null').describe(
    "The last 2-4 alphanumeric characters of an account's official account number.",
  ),
  'type?': type('string | null').describe(
    "Type of the account that the paystub was sent to (e.g. 'checking').",
  ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe('Information about the accounts that the payment was distributed to.')
  .configure({ ref: 'DistributionBreakdown' })

export type DistributionBreakdown = typeof DistributionBreakdownSchema.infer

export const DocTypeSchema = type(
  "'UNKNOWN' | 'DOCUMENT_TYPE_PAYSTUB' | 'DOCUMENT_TYPE_BANK_STATEMENT' | 'DOCUMENT_TYPE_US_TAX_W2' | 'DOCUMENT_TYPE_US_MILITARY_ERAS' | 'DOCUMENT_TYPE_US_MILITARY_LES' | 'DOCUMENT_TYPE_US_MILITARY_CLES' | 'DOCUMENT_TYPE_GIG' | 'DOCUMENT_TYPE_NONE' | 'DOCUMENT_TYPE_US_TAX_1099_MISC' | 'DOCUMENT_TYPE_US_TAX_1099_K' | 'DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF'",
)
  .describe(
    'The type of document.\n\n`DOCUMENT_TYPE_PAYSTUB`: A paystub.\n\n`DOCUMENT_TYPE_BANK_STATEMENT`: A bank statement.\n\n`DOCUMENT_TYPE_US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`DOCUMENT_TYPE_US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_CLES`: A Civilian Leave and Earnings Statement (CLES) issued by the US military.\n\n`DOCUMENT_TYPE_GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`DOCUMENT_TYPE_NONE`: Used to indicate that there is no underlying document for the data.\n\n`DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`UNKNOWN`: Document type could not be determined.',
  )
  .configure({ ref: 'DocType' })

export type DocType = typeof DocTypeSchema.infer

export const DocumentAuthenticityMatchCodeSchema = type(
  "'match' | 'partial_match' | 'no_match' | 'no_data'",
)
  .describe(
    "High level summary of whether the document in the provided image matches the formatting rules and security checks for the associated jurisdiction.\n\nFor example, most identity documents have formatting rules like the following:\n\n\nThe image of the person's face must have a certain contrast in order to highlight skin tone\n\n\nThe subject in the document's image must remove eye glasses and pose in a certain way\n\n\nThe informational fields (name, date of birth, ID number, etc.) must be colored and aligned according to specific rules\n\n\nSecurity features like watermarks and background patterns must be present\n\nSo a `match` status for this field indicates that the document in the provided image seems to conform to the various formatting and security rules associated with the detected document.",
  )
  .configure({ ref: 'DocumentAuthenticityMatchCode' })

export type DocumentAuthenticityMatchCode = typeof DocumentAuthenticityMatchCodeSchema.infer

export const DocumentDateOfBirthMatchCodeSchema = type("'match' | 'partial_match' | 'no_match'")
  .describe(
    "A match summary describing the cross comparison between the subject's date of birth, extracted from the document image, and the date of birth they separately provided to the identity verification attempt.",
  )
  .configure({ ref: 'DocumentDateOfBirthMatchCode' })

export type DocumentDateOfBirthMatchCode = typeof DocumentDateOfBirthMatchCodeSchema.infer

export const ExpirationDateSchema = type("'not_expired' | 'expired' | 'no_data'")
  .describe(
    'A description of whether the associated document was expired when the verification was performed.\n\nNote: In the case where an expiration date is not present on the document or failed to be extracted, this value will be `no_data`.',
  )
  .configure({ ref: 'ExpirationDate' })

export type ExpirationDate = typeof ExpirationDateSchema.infer

export const IssuingCountrySchema = type("'match' | 'no_match'")
  .describe(
    'A binary match indicator specifying whether the country that issued the provided document matches the country that the user separately provided to Plaid.\n\nNote: You can configure whether a `no_match` on `issuing_country` fails the `documentary_verification` by editing your Plaid Template.',
  )
  .configure({ ref: 'IssuingCountry' })

export type IssuingCountry = typeof IssuingCountrySchema.infer

export const DocumentNameMatchCodeSchema = type("'match' | 'partial_match' | 'no_match'")
  .describe(
    "A match summary describing the cross comparison between the subject's name, extracted from the document image, and the name they separately provided to identity verification attempt.",
  )
  .configure({ ref: 'DocumentNameMatchCode' })

export type DocumentNameMatchCode = typeof DocumentNameMatchCodeSchema.infer

export const PhysicalDocumentExtractedDataAnalysisSchema = type(
  type({
    date_of_birth: DocumentDateOfBirthMatchCodeSchema,
    expiration_date: ExpirationDateSchema,
    issuing_country: IssuingCountrySchema,
    name: DocumentNameMatchCodeSchema,
  }),
)
  .or('null')
  .describe('Analysis of the data extracted from the submitted document.')
  .configure({ ref: 'PhysicalDocumentExtractedDataAnalysis' })

export type PhysicalDocumentExtractedDataAnalysis =
  typeof PhysicalDocumentExtractedDataAnalysisSchema.infer

export const ImageQualitySchema = type("'high' | 'medium' | 'low'")
  .describe(
    'A high level description of the quality of the image the user submitted.\n\nFor example, an image that is blurry, distorted by glare from a nearby light source, or improperly framed might be marked as low or medium quality. Poor quality images are more likely to fail OCR and/or template conformity checks.\n\nNote: By default, Plaid will let a user recapture document images twice before failing the entire session if we attribute the failure to low image quality.',
  )
  .configure({ ref: 'ImageQuality' })

export type ImageQuality = typeof ImageQualitySchema.infer

export const DocumentAnalysisSchema = type({
  authenticity: DocumentAuthenticityMatchCodeSchema,
  extracted_data: PhysicalDocumentExtractedDataAnalysisSchema,
  image_quality: ImageQualitySchema,
})
  .describe(
    'High level descriptions of how the associated document was processed. If a document fails verification, the details in the `analysis` object should help clarify why the document was rejected.',
  )
  .configure({ ref: 'DocumentAnalysis' })

export type DocumentAnalysis = typeof DocumentAnalysisSchema.infer

export const DocumentImageBackSchema = type('string | null')
  .describe(
    'Temporary URL that expires after 60 seconds for downloading the original image of the back of the document. Might be null if the back of the document was not collected.',
  )
  .configure({ ref: 'DocumentImage__Back' })

export type DocumentImageBack = typeof DocumentImageBackSchema.infer

export const DocumentImageCroppedBackSchema = type('string | null')
  .describe(
    'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the back of the document. Might be null if the back of the document was not collected.',
  )
  .configure({ ref: 'DocumentImage__CroppedBack' })

export type DocumentImageCroppedBack = typeof DocumentImageCroppedBackSchema.infer

export const DocumentImageCroppedFrontSchema = type('string | null')
  .describe(
    'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the front of the document.',
  )
  .configure({ ref: 'DocumentImage__CroppedFront' })

export type DocumentImageCroppedFront = typeof DocumentImageCroppedFrontSchema.infer

export const DocumentImageFaceSchema = type('string | null')
  .describe(
    "Temporary URL that expires after 60 seconds for downloading a crop of just the user's face from the document image. Might be null if the document does not contain a face photo.",
  )
  .configure({ ref: 'DocumentImage__Face' })

export type DocumentImageFace = typeof DocumentImageFaceSchema.infer

export const DocumentImageFrontSchema = type('string | null')
  .describe(
    'Temporary URL that expires after 60 seconds for downloading the uncropped original image of the front of the document.',
  )
  .configure({ ref: 'DocumentImage__Front' })

export type DocumentImageFront = typeof DocumentImageFrontSchema.infer

export const DocumentMetadataSchema = type({
  'doc_id?': type('string').describe(
    'An identifier of the document that is also present in the paystub response.',
  ),
  'doc_type?': DocTypeSchema,
  'name?': type('string').describe('The name of the document.'),
  'status?': type('string | null').describe(
    'The processing status of the document.\n\n`PROCESSING_COMPLETE`: The document was successfully processed.\n\n`DOCUMENT_ERROR`: The document could not be processed. Possible causes include: The document was an unacceptable document type such as an offer letter or bank statement, the document image was cropped or blurry, or the document was corrupted.\n\n`UNKNOWN` or `null`: An internal error occured. If this happens repeatedly, contact support or your Plaid account manager.',
  ),
  '+': 'delete',
})
  .describe("An object representing metadata from the end user's uploaded document.")
  .configure({ ref: 'DocumentMetadata' })

export type DocumentMetadata = typeof DocumentMetadataSchema.infer

export const DocumentStatusSchema = type("'success' | 'failed' | 'manually_approved'")
  .describe(
    'An outcome status for this specific document submission. Distinct from the overall `documentary_verification.status` that summarizes the verification outcome from one or more documents.',
  )
  .configure({ ref: 'DocumentStatus' })

export type DocumentStatus = typeof DocumentStatusSchema.infer

export const PhysicalDocumentCategorySchema = type(
  "'drivers_license' | 'id_card' | 'passport' | 'residence_permit_card' | 'resident_card'",
)
  .describe(
    "The type of identity document detected in the images provided. Will always be one of the following values:\n\n  `drivers_license` - A driver's license for the associated country\n\n  `id_card` - A general national identification card, distinct from driver's licenses\n\n  `passport` - A passport for the associated country\n\n  `residence_permit_card` - An identity document permitting a foreign citizen to <em>temporarily</em> reside in the associated country\n\n  `resident_card` - An identity document permitting a foreign citizen to <em>permanently</em> reside in the associated country\n\nNote: This value may be different from the ID type that the user selects within Link. For example, if they select \"Driver's License\" but then submit a picture of a passport, this field will say `passport`",
  )
  .configure({ ref: 'PhysicalDocumentCategory' })

export type PhysicalDocumentCategory = typeof PhysicalDocumentCategorySchema.infer

export const ISO8601DateNullableSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
  .or('null')
  .describe('A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).')
  .configure({ ref: 'ISO8601DateNullable' })

export type ISO8601DateNullable = typeof ISO8601DateNullableSchema.infer

export const PhysicalDocumentIDNumberSchema = type('string | null')
  .describe("Alpha-numeric ID number extracted via OCR from the user's document image.")
  .configure({ ref: 'PhysicalDocumentIDNumber' })

export type PhysicalDocumentIDNumber = typeof PhysicalDocumentIDNumberSchema.infer

export const GenericCountryCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .describe(
    'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
  )
  .configure({ ref: 'GenericCountryCode' })

export type GenericCountryCode = typeof GenericCountryCodeSchema.infer

export const RegionNullableSchema = type('string | null')
  .describe(
    'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
  )
  .configure({ ref: 'RegionNullable' })

export type RegionNullable = typeof RegionNullableSchema.infer

export const PhysicalDocumentExtractedDataSchema = type(
  type({
    category: PhysicalDocumentCategorySchema,
    expiration_date: ISO8601DateNullableSchema,
    id_number: PhysicalDocumentIDNumberSchema,
    issuing_country: GenericCountryCodeSchema,
    issuing_region: RegionNullableSchema,
  }),
)
  .or('null')
  .describe('Data extracted from a user-submitted document.')
  .configure({ ref: 'PhysicalDocumentExtractedData' })

export type PhysicalDocumentExtractedData = typeof PhysicalDocumentExtractedDataSchema.infer

export const PhysicalDocumentImagesSchema = type({
  cropped_back: DocumentImageCroppedBackSchema,
  cropped_front: DocumentImageCroppedFrontSchema,
  face: DocumentImageFaceSchema,
  original_back: DocumentImageBackSchema,
  original_front: DocumentImageFrontSchema,
})
  .describe(
    'URLs for downloading original and cropped images for this document submission. The URLs are designed to only allow downloading, not hot linking, so the URL will only serve the document image for 60 seconds before expiring. The expiration time is 60 seconds after the `GET` request for the associated Identity Verification attempt. A new expiring URL is generated with each request, so you can always rerequest the Identity Verification attempt if one of your URLs expires.',
  )
  .configure({ ref: 'PhysicalDocumentImages' })

export type PhysicalDocumentImages = typeof PhysicalDocumentImagesSchema.infer

export const TimestampNullableSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('An ISO8601 formatted timestamp.')
  .configure({ ref: 'TimestampNullable' })

export type TimestampNullable = typeof TimestampNullableSchema.infer

export const DocumentaryVerificationDocumentSchema = type({
  analysis: DocumentAnalysisSchema,
  attempt: type('number').describe(
    'The `attempt` field begins with 1 and increments with each subsequent document upload.',
  ),
  extracted_data: PhysicalDocumentExtractedDataSchema,
  images: PhysicalDocumentImagesSchema,
  redacted_at: TimestampNullableSchema,
  status: DocumentStatusSchema,
  '+': 'delete',
})
  .describe("Images, extracted data, and analysis from a user's identity document")
  .configure({ ref: 'DocumentaryVerificationDocument' })

export type DocumentaryVerificationDocument = typeof DocumentaryVerificationDocumentSchema.infer

export const DocumentaryVerificationSchema = type(
  type({
    documents: type(DocumentaryVerificationDocumentSchema)
      .array()
      .describe(
        'An array of documents submitted to the `documentary_verification` step. Each entry represents one user submission, where each submission will contain both a front and back image, or just a front image, depending on the document type.\n\nNote: Plaid will automatically let a user submit a new set of document images up to three times if we detect that a previous attempt might have failed due to user error. For example, if the first set of document images are blurry or obscured by glare, the user will be asked to capture their documents again, resulting in at least two separate entries within `documents`. If the overall `documentary_verification` is `failed`, the user has exhausted their retry attempts.',
      ),
    status: type('string').describe(
      "The outcome status for the associated Identity Verification attempt's `documentary_verification` step. This field will always have the same value as `steps.documentary_verification`.",
    ),
  }),
)
  .or('null')
  .describe(
    'Data, images, analysis, and results from the `documentary_verification` step. This field will be `null` unless `steps.documentary_verification` has reached a terminal state of either `success` or `failed`.',
  )
  .configure({ ref: 'DocumentaryVerification' })

export type DocumentaryVerification = typeof DocumentaryVerificationSchema.infer

export const EarningsBreakdownCanonicalDescriptionSchema = type(
  "'BONUS' | 'COMMISSION' | 'OVERTIME' | 'PAID TIME OFF' | 'REGULAR PAY' | 'VACATION' | 'BASIC ALLOWANCE HOUSING' | 'BASIC ALLOWANCE SUBSISTENCE' | 'OTHER' | null",
)
  .describe('Commonly used term to describe the earning line item.')
  .configure({ ref: 'EarningsBreakdownCanonicalDescription' })

export type EarningsBreakdownCanonicalDescription =
  typeof EarningsBreakdownCanonicalDescriptionSchema.infer

export const EarningsBreakdownSchema = type({
  'canonical_description?': EarningsBreakdownCanonicalDescriptionSchema,
  'current_amount?': type('number | null').describe('Raw amount of the earning line item.'),
  'description?': type('string | null').describe('Description of the earning line item.'),
  'hours?': type('number | null').describe('Number of hours applicable for this earning.'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'rate?': type('number | null').describe('Hourly rate applicable for this earning.'),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'ytd_amount?': type('number | null').describe('The year-to-date amount of the deduction.'),
  '+': 'delete',
})
  .describe('An object representing the earnings line items for the pay period.')
  .configure({ ref: 'EarningsBreakdown' })

export type EarningsBreakdown = typeof EarningsBreakdownSchema.infer

export const EarningsTotalSchema = type({
  'current_amount?': type('number | null').describe(
    'Total amount of the earnings for this pay period',
  ),
  'current_pay?': PaySchema,
  'hours?': type('number | null').describe('Total number of hours worked for this pay period'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'ytd_amount?': type('number | null').describe('The total year-to-date amount of the earnings'),
  'ytd_pay?': PaySchema,
  '+': 'delete',
})
  .describe(
    'An object representing both the current pay period and year to date amount for an earning category.',
  )
  .configure({ ref: 'EarningsTotal' })

export type EarningsTotal = typeof EarningsTotalSchema.infer

export const EarningsSchema = type({
  'breakdown?': type(EarningsBreakdownSchema).array(),
  'subtotals?': type(EarningsTotalSchema).array(),
  'total?': EarningsTotalSchema,
  'totals?': type(EarningsTotalSchema).array(),
  '+': 'delete',
})
  .describe(
    'An object representing both a breakdown of earnings on a paystub and the total earnings.',
  )
  .configure({ ref: 'Earnings' })

export type Earnings = typeof EarningsSchema.infer

export const EmailAddressNullableSchema = type('string.email | null')
  .describe('A valid email address.')
  .configure({ ref: 'EmailAddressNullable' })

export type EmailAddressNullable = typeof EmailAddressNullableSchema.infer

export const PaystubAddressSchema = type({
  'city?': type('string | null').describe('The full city name.'),
  'country?': type('string | null').describe('The ISO 3166-1 alpha-2 country code.'),
  'line1?': type('string | null').describe('Street address line 1.'),
  'line2?': type('string | null').describe('Street address line 2.'),
  'postal_code?': type('string | null').describe('The postal code of the address.'),
  'region?': type('string | null').describe('The region or state\nExample: `"NC"`'),
  'state_code?': type('string | null').describe('The region or state\nExample: `"NC"`'),
  'street?': type('string | null').describe('The full street address.'),
  '+': 'delete',
})
  .describe('Address on the paystub')
  .configure({ ref: 'PaystubAddress' })

export type PaystubAddress = typeof PaystubAddressSchema.infer

export const TaxpayerIDSchema = type({
  'id_mask?': type('string | null').describe('ID mask; i.e. last 4 digits of the taxpayer ID'),
  'id_type?': type('string | null').describe("Type of ID, e.g. 'SSN'"),
  'last_4_digits?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
    ),
  )
    .or('null')
    .describe('Last 4 digits of unique number of ID.'),
  '+': 'delete',
})
  .describe('Taxpayer ID of the individual receiving the paystub.')
  .configure({ ref: 'TaxpayerID' })

export type TaxpayerID = typeof TaxpayerIDSchema.infer

export const EmployeeSchema = type({
  address: PaystubAddressSchema,
  'marital_status?': type('string | null').describe(
    'Marital status of the employee - either `single` or `married`.',
  ),
  name: type('string | null').describe('The name of the employee.'),
  'taxpayer_id?': TaxpayerIDSchema,
  '+': 'delete',
})
  .describe('Data about the employee.')
  .configure({ ref: 'Employee' })

export type Employee = typeof EmployeeSchema.infer

export const VerificationStatusSchema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'NEEDS_INFO' | 'UNABLE_TO_VERIFY' | 'UNKNOWN'",
)
  .describe(
    'The verification status. One of the following:\n\n`"VERIFIED"`: The information was successfully verified.\n\n`"UNVERIFIED"`: The verification has not yet been performed.\n\n`"NEEDS_INFO"`: The verification was attempted but could not be completed due to missing information.\n\n"`UNABLE_TO_VERIFY`": The verification was performed and the information could not be verified.\n\n`"UNKNOWN"`: The verification status is unknown.',
  )
  .configure({ ref: 'VerificationStatus' })

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const IncomeSummaryFieldStringSchema = type(
  type({
    value: type('string').describe('The value of the field.'),
    verification_status: VerificationStatusSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Data about the income summary')
  .configure({ ref: 'IncomeSummaryFieldString' })

export type IncomeSummaryFieldString = typeof IncomeSummaryFieldStringSchema.infer

export const EmployeeIncomeSummaryFieldStringSchema = type(IncomeSummaryFieldStringSchema)
  .and('unknown')
  .describe('The name of the employee, as reported on the paystub.')
  .configure({ ref: 'EmployeeIncomeSummaryFieldString' })

export type EmployeeIncomeSummaryFieldString = typeof EmployeeIncomeSummaryFieldStringSchema.infer

export const EmployerSchema = type({
  address: AddressDataNullableSchema,
  confidence_score: type('number').describe(
    "A number from 0 to 1 indicating Plaid's level of confidence in the pairing between the employer and the institution (not yet implemented).",
  ),
  employer_id: type('string').describe("Plaid's unique identifier for the employer."),
  name: type('string').describe('The name of the employer'),
  '+': 'delete',
})
  .describe('Data about the employer.')
  .configure({ ref: 'Employer' })

export type Employer = typeof EmployerSchema.infer

export const EmployerIncomeSummaryFieldStringSchema = type(IncomeSummaryFieldStringSchema)
  .and('unknown')
  .describe('The name of the employer, as reported on the paystub.')
  .configure({ ref: 'EmployerIncomeSummaryFieldString' })

export type EmployerIncomeSummaryFieldString = typeof EmployerIncomeSummaryFieldStringSchema.infer

export const EmployerVerificationSchema = type({
  'name?': type('string | null').describe('Name of employer.'),
  '+': 'delete',
})
  .describe('An object containing employer data.')
  .configure({ ref: 'EmployerVerification' })

export type EmployerVerification = typeof EmployerVerificationSchema.infer

export const EmployersSearchRequestSchema = type({
  'client_id?': APIClientIDSchema,
  products: type('string[]').describe(
    'The Plaid products the returned employers should support. Currently, this field must be set to `"deposit_switch"`.',
  ),
  query: type('string').describe('The employer name to be searched for.'),
  'secret?': APISecretSchema,
})
  .describe('EmployersSearchRequest defines the request schema for `/employers/search`.')
  .configure({ ref: 'EmployersSearchRequest' })

export type EmployersSearchRequest = typeof EmployersSearchRequestSchema.infer

export const EmployersSearchResponseSchema = type({
  employers: type(EmployerSchema)
    .array()
    .describe('A list of employers matching the search criteria.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('EmployersSearchResponse defines the response schema for `/employers/search`.')
  .configure({ ref: 'EmployersSearchResponse' })

export type EmployersSearchResponse = typeof EmployersSearchResponseSchema.infer

export const EmploymentDetailsSchema = type({
  'annual_salary?': PaySchema,
  'hire_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date on which the employee was hired, in the YYYY-MM-DD format.'),
  '+': 'delete',
})
  .describe('An object representing employment details found on a paystub.')
  .configure({ ref: 'EmploymentDetails' })

export type EmploymentDetails = typeof EmploymentDetailsSchema.infer

export const EmploymentSourceTypeSchema = type("'bank' | 'payroll'")
  .describe('The types of source employment data that users should be able to share')
  .configure({ ref: 'EmploymentSourceType' })

export type EmploymentSourceType = typeof EmploymentSourceTypeSchema.infer

export const PlatformIdsSchema = type({
  'employee_id?': type('string | null').describe(
    'The ID of an employee as given by their employer',
  ),
  'payroll_id?': type('string | null').describe('The ID of an employee as given by their payroll'),
  'position_id?': type('string | null').describe('The ID of the position of the employee'),
  '+': 'delete',
})
  .describe('An object containing a set of ids related to an employee')
  .configure({ ref: 'PlatformIds' })

export type PlatformIds = typeof PlatformIdsSchema.infer

export const EmploymentVerificationStatusSchema = type(
  "'EMPLOYMENT_STATUS_ACTIVE' | 'EMPLOYMENT_STATUS_INACTIVE' | null",
)
  .describe('Current employment status.')
  .configure({ ref: 'EmploymentVerificationStatus' })

export type EmploymentVerificationStatus = typeof EmploymentVerificationStatusSchema.infer

export const EmploymentVerificationSchema = type({
  'employer?': EmployerVerificationSchema,
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).'),
  'platform_ids?': PlatformIdsSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Start of employment in ISO 8601 format (YYYY-MM-DD).'),
  'status?': EmploymentVerificationStatusSchema,
  'title?': type('string | null').describe('Current title of employee.'),
  '+': 'delete',
})
  .describe('An object containing proof of employment data for an individual')
  .configure({ ref: 'EmploymentVerification' })

export type EmploymentVerification = typeof EmploymentVerificationSchema.infer

export const EmploymentVerificationGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'EmploymentVerificationGetRequest defines the request schema for `/employment/verification/get`.',
  )
  .configure({ ref: 'EmploymentVerificationGetRequest' })

export type EmploymentVerificationGetRequest = typeof EmploymentVerificationGetRequestSchema.infer

export const EmploymentVerificationGetResponseSchema = type({
  employments: type(EmploymentVerificationSchema)
    .array()
    .describe('A list of employment verification summaries.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'EmploymentVerificationGetResponse defines the response schema for `/employment/verification/get`.',
  )
  .configure({ ref: 'EmploymentVerificationGetResponse' })

export type EmploymentVerificationGetResponse = typeof EmploymentVerificationGetResponseSchema.infer

export const WatchlistScreeningDocumentValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .describe('The numeric or alphanumeric identifier associated with this document.')
  .configure({ ref: 'WatchlistScreeningDocumentValue' })

export type WatchlistScreeningDocumentValue = typeof WatchlistScreeningDocumentValueSchema.infer

export const EntityDocumentTypeSchema = type(
  "'bik' | 'business_number' | 'imo' | 'other' | 'swift' | 'tax_id'",
)
  .describe(
    'The kind of official document represented by this object.\n\n`bik` - Russian bank code\n\n`business_number` - A number that uniquely identifies the business within a category of businesses\n\n`imo` - Number assigned to the entity by the International Maritime Organization\n\n`other` - Any document not covered by other categories\n\n`swift` - Number identifying a bank and branch.\n\n`tax_id` - Identification issued for the purpose of collecting taxes',
  )
  .configure({ ref: 'EntityDocumentType' })

export type EntityDocumentType = typeof EntityDocumentTypeSchema.infer

export const EntityDocumentSchema = type({
  number: WatchlistScreeningDocumentValueSchema,
  type: EntityDocumentTypeSchema,
})
  .describe(
    'An official document, usually issued by a governing body or institution, with an associated identifier.',
  )
  .configure({ ref: 'EntityDocument' })

export type EntityDocument = typeof EntityDocumentSchema.infer

export const MatchSummaryCodeSchema = type(
  "'match' | 'partial_match' | 'no_match' | 'no_data' | 'no_input'",
)
  .describe(
    'An enum indicating the match type between data provided by user and data checked against an external data source.\n\n\n`match` indicates that the provided input data was a strong match against external data.\n\n`partial_match` indicates the data approximately matched against external data. For example, "Knope" vs. "Knope-Wyatt" for last name.\n\n`no_match` indicates that Plaid was able to perform a check against an external data source and it did not match the provided input data.\n\n`no_data` indicates that Plaid was unable to find external data to compare against the provided input data.\n\n`no_input` indicates that Plaid was unable to perform a check because no information was provided for this field by the end user.',
  )
  .configure({ ref: 'MatchSummaryCode' })

export type MatchSummaryCode = typeof MatchSummaryCodeSchema.infer

export const EntityScreeningHitAnalysisSchema = type({
  'documents?': MatchSummaryCodeSchema,
  'email_addresses?': MatchSummaryCodeSchema,
  'locations?': MatchSummaryCodeSchema,
  'names?': MatchSummaryCodeSchema,
  'phone_numbers?': MatchSummaryCodeSchema,
  search_terms_version: type('number').describe(
    "The version of the entity screening's `search_terms` that were compared when the entity screening hit was added. entity screening hits are immutable once they have been reviewed. If changes are detected due to updates to the entity screening's `search_terms`, the associated entity program, or the list's source data prior to review, the entity screening hit will be updated to reflect those changes.",
  ),
  'urls?': MatchSummaryCodeSchema,
})
  .describe(
    'Analysis information describing why a screening hit matched the provided entity information',
  )
  .configure({ ref: 'EntityScreeningHitAnalysis' })

export type EntityScreeningHitAnalysis = typeof EntityScreeningHitAnalysisSchema.infer

export const MatchSummarySchema = type({ summary: MatchSummaryCodeSchema })
  .describe('Summary object reflecting the match result of the associated data')
  .configure({ ref: 'MatchSummary' })

export type MatchSummary = typeof MatchSummarySchema.infer

export const EntityScreeningHitDocumentsItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': EntityDocumentSchema,
})
  .describe('Analyzed documents for the associated hit')
  .configure({ ref: 'EntityScreeningHitDocumentsItems' })

export type EntityScreeningHitDocumentsItems = typeof EntityScreeningHitDocumentsItemsSchema.infer

export const EntityScreeningHitEmailsSchema = type({ email_address: EmailAddressSchema })
  .describe('Email address information for the associated entity watchlist hit')
  .configure({ ref: 'EntityScreeningHitEmails' })

export type EntityScreeningHitEmails = typeof EntityScreeningHitEmailsSchema.infer

export const EntityScreeningHitEmailsItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': EntityScreeningHitEmailsSchema,
})
  .describe('Analyzed emails for the associated hit')
  .configure({ ref: 'EntityScreeningHitEmailsItems' })

export type EntityScreeningHitEmailsItems = typeof EntityScreeningHitEmailsItemsSchema.infer

export const WatchlistScreeningHitLocationsSchema = type({
  country: GenericCountryCodeSchema,
  full: type('string').describe(
    'The full location string, potentially including elements like street, city, postal codes and country codes. Note that this is not necessarily a complete or well-formatted address.',
  ),
})
  .describe('Location information for the associated individual watchlist hit')
  .configure({ ref: 'WatchlistScreeningHitLocations' })

export type WatchlistScreeningHitLocations = typeof WatchlistScreeningHitLocationsSchema.infer

export const GenericScreeningHitLocationItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': WatchlistScreeningHitLocationsSchema,
})
  .describe('Analyzed location information for the associated hit')
  .configure({ ref: 'GenericScreeningHitLocationItems' })

export type GenericScreeningHitLocationItems = typeof GenericScreeningHitLocationItemsSchema.infer

export const WeakAliasDeterminationSchema = type("'none' | 'source' | 'plaid'")
  .describe(
    'Names that are explicitly marked as low quality either by their `source` list, or by `plaid` by a series of additional checks done by Plaid. Plaid does not ever surface a hit as a result of a weak name alone. If a name has no quality issues, this value will be `none`.',
  )
  .configure({ ref: 'WeakAliasDetermination' })

export type WeakAliasDetermination = typeof WeakAliasDeterminationSchema.infer

export const EntityScreeningHitNamesSchema = type({
  full: type('string').describe('The full name of the entity.'),
  is_primary: type('boolean').describe(
    'Primary names are those most commonly used to refer to this entity. Only one name will ever be marked as primary.',
  ),
  weak_alias_determination: WeakAliasDeterminationSchema,
})
  .describe('Name information for the associated entity watchlist hit')
  .configure({ ref: 'EntityScreeningHitNames' })

export type EntityScreeningHitNames = typeof EntityScreeningHitNamesSchema.infer

export const EntityScreeningHitNamesItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': EntityScreeningHitNamesSchema,
})
  .describe('Analyzed names for the associated hit')
  .configure({ ref: 'EntityScreeningHitNamesItems' })

export type EntityScreeningHitNamesItems = typeof EntityScreeningHitNamesItemsSchema.infer

export const WatchlistScreeningPhoneNumberSchema = type('string')
  .describe('A phone number in E.164 format.')
  .configure({ ref: 'WatchlistScreeningPhoneNumber' })

export type WatchlistScreeningPhoneNumber = typeof WatchlistScreeningPhoneNumberSchema.infer

export const PhoneTypeSchema = type("'phone' | 'fax'")
  .describe('An enum indicating whether a phone number is a phone line or a fax line.')
  .configure({ ref: 'PhoneType' })

export type PhoneType = typeof PhoneTypeSchema.infer

export const EntityScreeningHitPhoneNumbersSchema = type({
  phone_number: WatchlistScreeningPhoneNumberSchema,
  type: PhoneTypeSchema,
})
  .describe('Phone number information associated with the entity screening hit')
  .configure({ ref: 'EntityScreeningHitPhoneNumbers' })

export type EntityScreeningHitPhoneNumbers = typeof EntityScreeningHitPhoneNumbersSchema.infer

export const EntityScreeningHitsPhoneNumberItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': EntityScreeningHitPhoneNumbersSchema,
})
  .describe('Analyzed phone numbers for the associated hit')
  .configure({ ref: 'EntityScreeningHitsPhoneNumberItems' })

export type EntityScreeningHitsPhoneNumberItems =
  typeof EntityScreeningHitsPhoneNumberItemsSchema.infer

export const URLSchema = type('string.url')
  .describe("An 'http' or 'https' URL (must begin with either of those).")
  .configure({ ref: 'URL' })

export type URL = typeof URLSchema.infer

export const EntityScreeningHitUrlsSchema = type({ url: URLSchema })
  .describe('URLs associated with the entity screening hit')
  .configure({ ref: 'EntityScreeningHitUrls' })

export type EntityScreeningHitUrls = typeof EntityScreeningHitUrlsSchema.infer

export const EntityScreeningHitUrlsItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': EntityScreeningHitUrlsSchema,
})
  .describe('Analyzed URLs for the associated hit')
  .configure({ ref: 'EntityScreeningHitUrlsItems' })

export type EntityScreeningHitUrlsItems = typeof EntityScreeningHitUrlsItemsSchema.infer

export const EntityScreeningHitDataSchema = type({
  'documents?': type(EntityScreeningHitDocumentsItemsSchema)
    .array()
    .describe('Documents associated with the watchlist hit'),
  'email_addresses?': type(EntityScreeningHitEmailsItemsSchema)
    .array()
    .describe('Email addresses associated with the watchlist hit'),
  'locations?': type(GenericScreeningHitLocationItemsSchema)
    .array()
    .describe('Locations associated with the watchlist hit'),
  'names?': type(EntityScreeningHitNamesItemsSchema)
    .array()
    .describe('Names associated with the watchlist hit'),
  'phone_numbers?': type(EntityScreeningHitsPhoneNumberItemsSchema)
    .array()
    .describe('Phone numbers associated with the watchlist hit'),
  'urls?': type(EntityScreeningHitUrlsItemsSchema)
    .array()
    .describe('URLs associated with the watchlist hit'),
})
  .describe('Information associated with the entity watchlist hit')
  .configure({ ref: 'EntityScreeningHitData' })

export type EntityScreeningHitData = typeof EntityScreeningHitDataSchema.infer

export const EntityScreeningStatusUpdatedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  screening_id: type('string').describe('The ID of the associated screening.'),
  webhook_code: type('string').describe('`STATUS_UPDATED`'),
  webhook_type: type('string').describe('`ENTITY_SCREENING`'),
  '+': 'delete',
})
  .describe(
    'Fired when an entity screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  )
  .configure({ ref: 'EntityScreeningStatusUpdatedWebhook' })

export type EntityScreeningStatusUpdatedWebhook =
  typeof EntityScreeningStatusUpdatedWebhookSchema.infer

export const EntityWatchlistCodeSchema = type(
  "'CA_CON' | 'EU_CON' | 'IZ_SOE' | 'IZ_UNC' | 'IZ_WBK' | 'US_CAP' | 'US_FSE' | 'US_MBS' | 'US_SDN' | 'US_SSI' | 'US_CMC' | 'US_UVL' | 'AU_CON' | 'UK_HMC'",
)
  .describe('Shorthand identifier for a specific screening list for entities.')
  .configure({ ref: 'EntityWatchlistCode' })

export type EntityWatchlistCode = typeof EntityWatchlistCodeSchema.infer

export const SourceSchema = type("'dashboard' | 'link' | 'api' | 'system'")
  .describe(
    'A type indicating whether a dashboard user, an API-based user, or Plaid last touched this object.',
  )
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const WatchlistScreeningAuditTrailSchema = type({
  dashboard_user_id: DashboardUserIDNullableSchema,
  source: SourceSchema,
  timestamp: TimestampSchema,
})
  .describe(
    'Information about the last change made to the parent object specifying what caused the change as well as when it occurred.',
  )
  .configure({ ref: 'WatchlistScreeningAuditTrail' })

export type WatchlistScreeningAuditTrail = typeof WatchlistScreeningAuditTrailSchema.infer

export const EntityWatchlistProgramIDSchema = type('string')
  .describe('ID of the associated entity program.')
  .configure({ ref: 'EntityWatchlistProgramID' })

export type EntityWatchlistProgramID = typeof EntityWatchlistProgramIDSchema.infer

export const ProgramArchivedSchema = type('boolean')
  .describe(
    'Archived programs are read-only and cannot screen new customers nor participate in ongoing monitoring.',
  )
  .configure({ ref: 'ProgramArchived' })

export type ProgramArchived = typeof ProgramArchivedSchema.infer

export const EntityWatchlistScreeningProgramNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'A name for the entity program to define its purpose. For example, "High Risk Organizations" or "Applicants".',
  )
  .configure({ ref: 'EntityWatchlistScreeningProgramName' })

export type EntityWatchlistScreeningProgramName =
  typeof EntityWatchlistScreeningProgramNameSchema.infer

export const ProgramNameSensitivitySchema = type("'coarse' | 'balanced' | 'strict' | 'exact'")
  .describe(
    'The valid name matching sensitivity configurations for a screening program. Note that while certain matching techniques may be more prevalent on less strict settings, all matching algorithms are enabled for every sensitivity.\n\n`coarse` - See more potential matches. This sensitivity will see more broad phonetic matches across alphabets that make missing a potential hit very unlikely. This setting is noisier and will require more manual review.\n\n`balanced` - A good default for most companies. This sensitivity is balanced to show high quality hits with reduced noise.\n\n`strict` - Aggressive false positive reduction. This sensitivity will require names to be more similar than `coarse` and `balanced` settings, relying less on phonetics, while still accounting for character transpositions, missing tokens, and other common permutations.\n\n`exact` - Matches must be nearly exact. This sensitivity will only show hits with exact or nearly exact name matches with only basic correction such as extraneous symbols and capitalization. This setting is generally not recommended unless you have a very specific use case.',
  )
  .configure({ ref: 'ProgramNameSensitivity' })

export type ProgramNameSensitivity = typeof ProgramNameSensitivitySchema.infer

export const EntityWatchlistProgramSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  created_at: TimestampSchema,
  id: EntityWatchlistProgramIDSchema,
  is_archived: ProgramArchivedSchema,
  is_rescanning_enabled: type('boolean').describe(
    'Indicator specifying whether the program is enabled and will perform daily rescans.',
  ),
  lists_enabled: type(EntityWatchlistCodeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Watchlists enabled for the associated program'),
  name: EntityWatchlistScreeningProgramNameSchema,
  name_sensitivity: ProgramNameSensitivitySchema,
})
  .describe(
    'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  )
  .configure({ ref: 'EntityWatchlistProgram' })

export type EntityWatchlistProgram = typeof EntityWatchlistProgramSchema.infer

export const EntityWatchlistScreeningIDSchema = type('string')
  .describe('ID of the associated entity screening.')
  .configure({ ref: 'EntityWatchlistScreeningID' })

export type EntityWatchlistScreeningID = typeof EntityWatchlistScreeningIDSchema.infer

export const GenericCountryCodeNullableSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
  ),
)
  .or('null')
  .describe(
    'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
  )
  .configure({ ref: 'GenericCountryCodeNullable' })

export type GenericCountryCodeNullable = typeof GenericCountryCodeNullableSchema.infer

export const WatchlistScreeningDocumentValueNullableSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
  ),
)
  .or('null')
  .describe('The numeric or alphanumeric identifier associated with this document.')
  .configure({ ref: 'WatchlistScreeningDocumentValueNullable' })

export type WatchlistScreeningDocumentValueNullable =
  typeof WatchlistScreeningDocumentValueNullableSchema.infer

export const EntityWatchlistScreeningNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('The name of the organization being screened.')
  .configure({ ref: 'EntityWatchlistScreeningName' })

export type EntityWatchlistScreeningName = typeof EntityWatchlistScreeningNameSchema.infer

export const WatchlistScreeningPhoneNumberNullableSchema = type('string | null')
  .describe('A phone number in E.164 format.')
  .configure({ ref: 'WatchlistScreeningPhoneNumberNullable' })

export type WatchlistScreeningPhoneNumberNullable =
  typeof WatchlistScreeningPhoneNumberNullableSchema.infer

export const URLNullableSchema = type('string.url | null')
  .describe("An 'http' or 'https' URL (must begin with either of those).")
  .configure({ ref: 'URLNullable' })

export type URLNullable = typeof URLNullableSchema.infer

export const EntityWatchlistScreeningSearchTermsSchema = type({
  country: GenericCountryCodeNullableSchema,
  document_number: WatchlistScreeningDocumentValueNullableSchema,
  email_address: EmailAddressNullableSchema,
  entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
  legal_name: EntityWatchlistScreeningNameSchema,
  phone_number: WatchlistScreeningPhoneNumberNullableSchema,
  url: URLNullableSchema,
  version: type('number').describe(
    'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
  ),
})
  .describe('Search terms associated with an entity used for searching against watchlists')
  .configure({ ref: 'EntityWatchlistScreeningSearchTerms' })

export type EntityWatchlistScreeningSearchTerms =
  typeof EntityWatchlistScreeningSearchTermsSchema.infer

export const WatchlistScreeningStatusSchema = type("'rejected' | 'pending_review' | 'cleared'")
  .describe(
    'A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared.',
  )
  .configure({ ref: 'WatchlistScreeningStatus' })

export type WatchlistScreeningStatus = typeof WatchlistScreeningStatusSchema.infer

export const EntityWatchlistScreeningSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: EntityWatchlistScreeningIDSchema,
  search_terms: EntityWatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
})
  .describe(
    'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  )
  .configure({ ref: 'EntityWatchlistScreening' })

export type EntityWatchlistScreening = typeof EntityWatchlistScreeningSchema.infer

export const EntityWatchlistScreeningHitIDSchema = type('string')
  .describe('ID of the associated entity screening hit.')
  .configure({ ref: 'EntityWatchlistScreeningHitID' })

export type EntityWatchlistScreeningHitID = typeof EntityWatchlistScreeningHitIDSchema.infer

export const InternalUIDSchema = type('string')
  .describe(
    'A universal identifier for a watchlist individual that is stable across searches and updates.',
  )
  .configure({ ref: 'InternalUID' })

export type InternalUID = typeof InternalUIDSchema.infer

export const WatchlistScreeningHitStatusSchema = type(
  "'confirmed' | 'pending_review' | 'dismissed'",
)
  .describe(
    'The current state of review. All watchlist screening hits begin in a `pending_review` state but can be changed by creating a review. When a hit is in the `pending_review` state, it will always show the latest version of the watchlist data Plaid has available and be compared against the latest customer information saved in the watchlist screening. Once a hit has been marked as `confirmed` or `dismissed` it will no longer be updated so that the state is as it was when the review was first conducted.',
  )
  .configure({ ref: 'WatchlistScreeningHitStatus' })

export type WatchlistScreeningHitStatus = typeof WatchlistScreeningHitStatusSchema.infer

export const SourceUIDSchema = type(
  type('string').narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
)
  .or('null')
  .describe(
    'The identifier provided by the source sanction or watchlist. When one is not provided by the source, this is `null`.',
  )
  .configure({ ref: 'SourceUID' })

export type SourceUID = typeof SourceUIDSchema.infer

export const EntityWatchlistScreeningHitSchema = type({
  'analysis?': EntityScreeningHitAnalysisSchema,
  'data?': EntityScreeningHitDataSchema,
  first_active: TimestampSchema,
  historical_since: TimestampNullableSchema,
  id: EntityWatchlistScreeningHitIDSchema,
  inactive_since: TimestampNullableSchema,
  list_code: EntityWatchlistCodeSchema,
  plaid_uid: InternalUIDSchema,
  review_status: WatchlistScreeningHitStatusSchema,
  source_uid: SourceUIDSchema,
})
  .describe('Data from a government watchlist that has been attached to the screening.')
  .configure({ ref: 'EntityWatchlistScreeningHit' })

export type EntityWatchlistScreeningHit = typeof EntityWatchlistScreeningHitSchema.infer

export const ReviewCommentSchema = type(
  type('string').narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
)
  .or('null')
  .describe('A comment submitted by a team member as part of reviewing a watchlist screening.')
  .configure({ ref: 'ReviewComment' })

export type ReviewComment = typeof ReviewCommentSchema.infer

export const EntityWatchlistScreeningReviewIDSchema = type('string')
  .describe('ID of the associated entity review.')
  .configure({ ref: 'EntityWatchlistScreeningReviewID' })

export type EntityWatchlistScreeningReviewID = typeof EntityWatchlistScreeningReviewIDSchema.infer

export const EntityWatchlistScreeningReviewSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  comment: ReviewCommentSchema,
  confirmed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  id: EntityWatchlistScreeningReviewIDSchema,
})
  .describe(
    'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  )
  .configure({ ref: 'EntityWatchlistScreeningReview' })

export type EntityWatchlistScreeningReview = typeof EntityWatchlistScreeningReviewSchema.infer

export const EntityWatchlistSearchTermsSchema = type({
  'country?': GenericCountryCodeNullableSchema,
  'document_number?': WatchlistScreeningDocumentValueNullableSchema,
  'email_address?': EmailAddressNullableSchema,
  entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
  legal_name: EntityWatchlistScreeningNameSchema,
  'phone_number?': WatchlistScreeningPhoneNumberNullableSchema,
  'url?': URLNullableSchema,
})
  .describe('Search inputs for creating an entity watchlist screening')
  .configure({ ref: 'EntityWatchlistSearchTerms' })

export type EntityWatchlistSearchTerms = typeof EntityWatchlistSearchTermsSchema.infer

export const RecipientBACSSchema = type(
  type({
    'account?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
      .describe('The account number of the account. Maximum of 10 characters.'),
    'sort_code?': type('string')
      .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
      .describe('The 6-character sort code of the account.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'An object containing a BACS account number and sort code. If an IBAN is not provided or if you need to accept domestic GBP-denominated payments, BACS data is required.',
  )
  .configure({ ref: 'RecipientBACS' })

export type RecipientBACS = typeof RecipientBACSSchema.infer

export const PaymentInitiationOptionalRestrictionBacsSchema = type(
  type(RecipientBACSSchema).and('unknown'),
)
  .or('null')
  .describe(
    'An optional object used to restrict the accounts used for payments. If provided, the end user will be able to send payments only from the specified bank account.',
  )
  .configure({ ref: 'PaymentInitiationOptionalRestrictionBacs' })

export type PaymentInitiationOptionalRestrictionBacs =
  typeof PaymentInitiationOptionalRestrictionBacsSchema.infer

export const ExternalPaymentInitiationConsentOptionsSchema = type(
  type({
    'bacs?': PaymentInitiationOptionalRestrictionBacsSchema,
    'iban?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
    )
      .or('null')
      .describe(
        "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to set up payment consent using only the specified bank account.",
      ),
    'request_refund_details?': type('boolean | null').describe(
      "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Additional payment consent options')
  .configure({ ref: 'ExternalPaymentInitiationConsentOptions' })

export type ExternalPaymentInitiationConsentOptions =
  typeof ExternalPaymentInitiationConsentOptionsSchema.infer

export const PaymentSchemeSchema = type(
  "'LOCAL_DEFAULT' | 'LOCAL_INSTANT' | 'SEPA_CREDIT_TRANSFER' | 'SEPA_CREDIT_TRANSFER_INSTANT' | null",
)
  .describe(
    'Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). Using unsupported values will result in a failed payment.\n\n`LOCAL_DEFAULT`: The default payment scheme for the selected market and currency will be used.\n\n`LOCAL_INSTANT`: The instant payment scheme for the selected market and currency will be used (if applicable). Fees may be applied by the institution. If the market does not support an Instant Scheme (e.g. Denmark), the default in the region will be used.\n\n`SEPA_CREDIT_TRANSFER`: The standard payment to a beneficiary within the SEPA area.\n\n`SEPA_CREDIT_TRANSFER_INSTANT`: Instant payment within the SEPA area. May involve additional fees and may not be available at some banks.',
  )
  .configure({ ref: 'PaymentScheme' })

export type PaymentScheme = typeof PaymentSchemeSchema.infer

export const ExternalPaymentOptionsSchema = type(
  type({
    'bacs?': PaymentInitiationOptionalRestrictionBacsSchema,
    'iban?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
    )
      .or('null')
      .describe(
        "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to send payments only from the specified bank account.",
      ),
    'request_refund_details?': type('boolean | null').describe(
      "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
    ),
    'scheme?': PaymentSchemeSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Additional payment options')
  .configure({ ref: 'ExternalPaymentOptions' })

export type ExternalPaymentOptions = typeof ExternalPaymentOptionsSchema.infer

export const RecipientBACSNullableSchema = type(
  type(RecipientBACSSchema).and(
    type('unknown').describe("The account number and sort code of the recipient's account."),
  ),
)
  .or('null')
  .describe(
    'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
  )
  .configure({ ref: 'RecipientBACSNullable' })

export type RecipientBACSNullable = typeof RecipientBACSNullableSchema.infer

export const ExternalPaymentRefundDetailsSchema = type(
  type({
    bacs: RecipientBACSNullableSchema,
    iban: type('string | null').describe(
      'The International Bank Account Number (IBAN) for the account.',
    ),
    name: type('string').describe('The name of the account holder.'),
  }),
)
  .or('null')
  .describe('Details about external payment refund')
  .configure({ ref: 'ExternalPaymentRefundDetails' })

export type ExternalPaymentRefundDetails = typeof ExternalPaymentRefundDetailsSchema.infer

export const PaymentScheduleIntervalSchema = type("'WEEKLY' | 'MONTHLY'")
  .describe('The frequency interval of the payment.')
  .configure({ ref: 'PaymentScheduleInterval' })

export type PaymentScheduleInterval = typeof PaymentScheduleIntervalSchema.infer

export const ExternalPaymentScheduleBaseSchema = type(
  type({
    'adjusted_start_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`.',
      ),
    'end_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`.\nIf the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
      ),
    'interval?': PaymentScheduleIntervalSchema,
    'interval_execution_day?': type('number.integer').describe(
      'The day of the interval on which to schedule the payment.\n\nIf the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday).\n\nIf the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make the payment on. Integers from 1 to 28 can be used to make a payment on that day of the month. Negative integers from -1 to -5 can be used to make a payment relative to the end of the month. To make a payment on the last day of the month, use -1; to make the payment on the second-to-last day, use -2, and so on.',
    ),
    'start_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe(
      'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  )
  .configure({ ref: 'ExternalPaymentScheduleBase' })

export type ExternalPaymentScheduleBase = typeof ExternalPaymentScheduleBaseSchema.infer

export const ExternalPaymentScheduleGetSchema = type(
  type(ExternalPaymentScheduleBaseSchema).and(type({})),
)
  .or('null')
  .describe(
    'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  )
  .configure({ ref: 'ExternalPaymentScheduleGet' })

export type ExternalPaymentScheduleGet = typeof ExternalPaymentScheduleGetSchema.infer

export const ExternalPaymentScheduleRequestSchema = type(ExternalPaymentScheduleBaseSchema)
  .and(type({}))
  .describe(
    'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  )
  .configure({ ref: 'ExternalPaymentScheduleRequest' })

export type ExternalPaymentScheduleRequest = typeof ExternalPaymentScheduleRequestSchema.infer

export const FDXContentTypesSchema = type(
  "'application/pdf' | 'image/gif' | 'image/jpeg' | 'image/tiff' | 'image/png' | 'application/json'",
)
  .describe('Types of document formats. (Suggested values)')
  .configure({ ref: 'FDXContentTypes' })

export type FDXContentTypes = typeof FDXContentTypesSchema.infer

export const FDXFiAttributeSchema = type({
  'name?': type('string').describe('Name of attribute'),
  'value?': type('string').describe('Value of attribute'),
})
  .describe('Financial Institution provider-specific attribute')
  .configure({ ref: 'FDXFiAttribute' })

export type FDXFiAttribute = typeof FDXFiAttributeSchema.infer

export const FDXHateoasLinkActionSchema = type("'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT'")
  .describe('HTTP Method to use for the request')
  .configure({ ref: 'FDXHateoasLinkAction' })

export type FDXHateoasLinkAction = typeof FDXHateoasLinkActionSchema.infer

export const FDXHateoasLinkSchema = type({
  'action?': FDXHateoasLinkActionSchema,
  href: type('string').describe('URL to invoke the action on the resource'),
  'rel?': type('string').describe(
    'Relation of this link to its containing entity, as defined by and with many example relation values at [IETF RFC5988](https://datatracker.ietf.org/doc/html/rfc5988)',
  ),
  'types?': type(FDXContentTypesSchema)
    .array()
    .describe('Content-types that can be used in the Accept header'),
})
  .describe('REST application constraint (Hypermedia As The Engine Of Application State)')
  .configure({ ref: 'FDXHateoasLink' })

export type FDXHateoasLink = typeof FDXHateoasLinkSchema.infer

export const FDXNotificationCategorySchema = type(
  "'SECURITY' | 'MAINTENANCE' | 'FRAUD' | 'CONSENT' | 'NEW_DATA'",
)
  .describe('Category of Notification')
  .configure({ ref: 'FDXNotificationCategory' })

export type FDXNotificationCategory = typeof FDXNotificationCategorySchema.infer

export const FDXNotificationPayloadIdTypeSchema = type(
  "'ACCOUNT' | 'CUSTOMER' | 'PARTY' | 'MAINTENANCE' | 'CONSENT'",
)
  .describe('Type of entity causing origination of a notification')
  .configure({ ref: 'FDXNotificationPayloadIdType' })

export type FDXNotificationPayloadIdType = typeof FDXNotificationPayloadIdTypeSchema.infer

export const FDXNotificationPayloadSchema = type({
  'customFields?': FDXFiAttributeSchema,
  'id?': type('string').describe('ID for the origination entity related to the notification'),
  'idType?': FDXNotificationPayloadIdTypeSchema,
})
  .describe('Custom key-value pairs payload for a notification')
  .configure({ ref: 'FDXNotificationPayload' })

export type FDXNotificationPayload = typeof FDXNotificationPayloadSchema.infer

export const FDXNotificationPrioritySchema = type("'HIGH' | 'MEDIUM' | 'LOW'")
  .describe('Priority of notification')
  .configure({ ref: 'FDXNotificationPriority' })

export type FDXNotificationPriority = typeof FDXNotificationPrioritySchema.infer

export const FDXPartyRegistrySchema = type("'FDX' | 'GLEIF' | 'ICANN' | 'PRIVATE'")
  .describe('The registry containing the party’s registration with name and id')
  .configure({ ref: 'FDXPartyRegistry' })

export type FDXPartyRegistry = typeof FDXPartyRegistrySchema.infer

export const FDXPartyTypeSchema = type(
  "'DATA_ACCESS_PLATFORM' | 'DATA_PROVIDER' | 'DATA_RECIPIENT' | 'INDIVIDUAL' | 'MERCHANT' | 'VENDOR'",
)
  .describe('Identifies the type of a party')
  .configure({ ref: 'FDXPartyType' })

export type FDXPartyType = typeof FDXPartyTypeSchema.infer

export const FDXPartySchema = type({
  'homeUri?': type('string.url').describe(
    'URI for party, where an end user could learn more about the company or application involved in the data sharing chain',
  ),
  'logoUri?': type('string.url').describe('URI for a logo asset to be displayed to the end user'),
  name: type('string').describe('Human recognizable common name'),
  'registeredEntityId?': type('string').describe('Registered id of party'),
  'registeredEntityName?': type('string').describe('Registered name of party'),
  'registry?': FDXPartyRegistrySchema,
  type: FDXPartyTypeSchema,
})
  .describe('FDX Participant - an entity or person that is a part of a FDX API transaction')
  .configure({ ref: 'FDXParty' })

export type FDXParty = typeof FDXPartySchema.infer

export const FDXTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    "ISO 8601 date-time in format 'YYYY-MM-DDThh:mm:ss.nnn[Z|[+|-]hh:mm]' according to [IETF RFC3339](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#anchor14)",
  )
  .configure({ ref: 'FDXTimestamp' })

export type FDXTimestamp = typeof FDXTimestampSchema.infer

export const FDXNotificationSeveritySchema = type(
  "'EMERGENCY' | 'ALERT' | 'WARNING' | 'NOTICE' | 'INFO'",
)
  .describe('Severity level of notification')
  .configure({ ref: 'FDXNotificationSeverity' })

export type FDXNotificationSeverity = typeof FDXNotificationSeveritySchema.infer

export const FDXNotificationTypeSchema = type(
  "'CONSENT_REVOKED' | 'CONSENT_UPDATED' | 'CUSTOM' | 'SERVICE' | 'BALANCE' | 'PLANNED_OUTAGE'",
)
  .describe('Type of Notification')
  .configure({ ref: 'FDXNotificationType' })

export type FDXNotificationType = typeof FDXNotificationTypeSchema.infer

export const FDXNotificationSchema = type({
  category: FDXNotificationCategorySchema,
  notificationId: type('string').describe('Id of notification'),
  notificationPayload: FDXNotificationPayloadSchema,
  'priority?': FDXNotificationPrioritySchema,
  publisher: FDXPartySchema,
  sentOn: FDXTimestampSchema,
  'severity?': FDXNotificationSeveritySchema,
  'subscriber?': FDXPartySchema,
  type: FDXNotificationTypeSchema,
  'url?': FDXHateoasLinkSchema,
})
  .describe(
    'Provides the base fields of a notification. Clients will read the `type` property to determine the expected notification payload',
  )
  .configure({ ref: 'FDXNotification' })

export type FDXNotification = typeof FDXNotificationSchema.infer

export const FallbackAuthMicrodepositAutoVerifiedWebhookSchema = type({
  account_id: type('string').describe('The external account ID associated with the micro-deposit'),
  environment: WebhookEnvironmentValuesSchema,
  'error?': type('string | null').describe('The error code associated with the webhook.'),
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`AUTOMATICALLY_VERIFIED`'),
  webhook_type: type('string').describe('`AUTH`'),
  '+': 'delete',
})
  .describe('Fires when an account is automatically verified using micro-deposits')
  .configure({ ref: 'FallbackAuthMicrodepositAutoVerifiedWebhook' })

export type FallbackAuthMicrodepositAutoVerifiedWebhook =
  typeof FallbackAuthMicrodepositAutoVerifiedWebhookSchema.infer

export const FallbackAuthMicrodepositVerificationExpiredWebhookSchema = type({
  account_id: type('string').describe('The external account ID associated with the micro-deposit'),
  environment: WebhookEnvironmentValuesSchema,
  'error?': type('string | null').describe('The error code associated with the webhook.'),
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`VERIFICATION_EXPIRED`'),
  webhook_type: type('string').describe('`AUTH`'),
  '+': 'delete',
})
  .describe('Fires when an account has an expired verification when using micro-deposits')
  .configure({ ref: 'FallbackAuthMicrodepositVerificationExpiredWebhook' })

export type FallbackAuthMicrodepositVerificationExpiredWebhook =
  typeof FallbackAuthMicrodepositVerificationExpiredWebhookSchema.infer

export const FamilyNameFieldSchema = type('string')
  .describe(
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
  )
  .configure({ ref: 'FamilyNameField' })

export type FamilyNameField = typeof FamilyNameFieldSchema.infer

export const GivenNameFieldSchema = type('string')
  .describe(
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
  )
  .configure({ ref: 'GivenNameField' })

export type GivenNameField = typeof GivenNameFieldSchema.infer

export const IncidentUpdateSchema = type({
  'description?': type('string').describe('The content of the update.'),
  'status?': type("'INVESTIGATING' | 'IDENTIFIED' | 'SCHEDULED' | 'RESOLVED' | 'UNKNOWN'").describe(
    'The status of the incident.',
  ),
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the update was published, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
  ),
  '+': 'delete',
})
  .describe('An update on the health incident')
  .configure({ ref: 'IncidentUpdate' })

export type IncidentUpdate = typeof IncidentUpdateSchema.infer

export const HealthIncidentSchema = type({
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
    ),
  incident_updates: type(IncidentUpdateSchema).array().describe('Updates on the health incident.'),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
  ),
  title: type('string').describe('The title of the incident'),
  '+': 'delete',
})
  .describe('A status health incident')
  .configure({ ref: 'HealthIncident' })

export type HealthIncident = typeof HealthIncidentSchema.infer

export const HistoricalUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  new_transactions: type('number').describe('The number of new, unfetched transactions available'),
  webhook_code: type('string').describe('`HISTORICAL_UPDATE`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    "Fired when an Item's historical transaction pull is completed and Plaid has prepared as much historical transaction data as possible for the Item. Once this webhook has been fired, transaction data beyond the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  )
  .configure({ ref: 'HistoricalUpdateWebhook' })

export type HistoricalUpdateWebhook = typeof HistoricalUpdateWebhookSchema.infer

export const HoldingSchema = type({
  account_id: type('string').describe('The Plaid `account_id` associated with the holding.'),
  cost_basis: type('number | null').describe(
    'The original total value of the holding. This field is calculated by Plaid as the sum of the purchase price of all of the shares in the holding.',
  ),
  institution_price: type('number').describe(
    'The last price given by the institution for this security.',
  ),
  'institution_price_as_of?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date at which `institution_price` was current.'),
  'institution_price_datetime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time at which `institution_price` was current, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00).\n',
    ),
  institution_value: type('number').describe(
    'The value of the holding, as reported by the institution.',
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`.',
  ),
  quantity: type('number').describe(
    'The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts.',
  ),
  security_id: type('string').describe(
    "The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same across different institutions, but this is not guaranteed. The `security_id` does not typically change, but may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.",
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.\n',
  ),
  '+': 'delete',
})
  .describe('A securities holding at an institution.')
  .configure({ ref: 'Holding' })

export type Holding = typeof HoldingSchema.infer

export const HoldingsDefaultUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  new_holdings: type('number').describe(
    'The number of new holdings reported since the last time this webhook was fired.',
  ),
  updated_holdings: type('number').describe(
    'The number of updated holdings reported since the last time this webhook was fired.',
  ),
  webhook_code: type('string').describe('`DEFAULT_UPDATE`'),
  webhook_type: type('string').describe('`HOLDINGS`'),
  '+': 'delete',
})
  .describe(
    'Fired when new or updated holdings have been detected on an investment account. The webhook typically fires in response to any newly added holdings or price changes to existing holdings, most commonly after market close.',
  )
  .configure({ ref: 'HoldingsDefaultUpdateWebhook' })

export type HoldingsDefaultUpdateWebhook = typeof HoldingsDefaultUpdateWebhookSchema.infer

export const SecurityOverrideSchema = type({
  'currency?': type('string').describe(
    'Either a valid `iso_currency_code` or `unofficial_currency_code`',
  ),
  'cusip?': type('string').describe(
    "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
  ),
  'isin?': type('string').describe(
    "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
  ),
  'name?': type('string').describe('A descriptive name for the security, suitable for display.'),
  'sedol?': type('string').describe(
    '7-character SEDOL, an identifier assigned to securities in the UK.',
  ),
  'ticker_symbol?': type('string').describe(
    'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
  ),
})
  .describe(
    'Specify the security associated with the holding or investment transaction. When inputting custom security data to the Sandbox, Plaid will perform post-data-retrieval normalization and enrichment. These processes may cause the data returned by the Sandbox to be slightly different from the data you input. An ISO-4217 currency code and a security identifier (`ticker_symbol`, `cusip`, `isin`, or `sedol`) are required.',
  )
  .configure({ ref: 'SecurityOverride' })

export type SecurityOverride = typeof SecurityOverrideSchema.infer

export const HoldingsOverrideSchema = type({
  'cost_basis?': type('number').describe(
    'The average original value of the holding. Multiple cost basis values for the same security purchased at different prices are not supported.',
  ),
  currency: type('string').describe(
    'Either a valid `iso_currency_code` or `unofficial_currency_code`',
  ),
  institution_price: type('number').describe(
    'The last price given by the institution for this security',
  ),
  'institution_price_as_of?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date at which `institution_price` was current. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
  ),
  quantity: type('number').describe(
    'The total quantity of the asset held, as reported by the financial institution.',
  ),
  security: SecurityOverrideSchema,
})
  .describe('Specify the holdings on the account.')
  .configure({ ref: 'HoldingsOverride' })

export type HoldingsOverride = typeof HoldingsOverrideSchema.infer

export const IDNumberTypeSchema = type
  .enumerated(
    'ar_dni',
    'au_drivers_license',
    'au_passport',
    'br_cpf',
    'ca_sin',
    'cl_run',
    'cn_resident_card',
    'co_nit',
    'dk_cpr',
    'eg_national_id',
    'es_dni',
    'es_nie',
    'hk_hkid',
    'in_pan',
    'it_cf',
    'jo_civil_id',
    'jp_my_number',
    'ke_huduma_namba',
    'kw_civil_id',
    'mx_curp',
    'mx_rfc',
    'my_nric',
    'ng_nin',
    'nz_drivers_license',
    'om_civil_id',
    'ph_psn',
    'pl_pesel',
    'ro_cnp',
    'sa_national_id',
    'se_pin',
    'sg_nric',
    'tr_tc_kimlik',
    'us_ssn',
    'us_ssn_last_4',
    'za_smart_id',
  )
  .describe(
    'A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Hybrid Input Validation](https://plaid.com/docs/identity-verification/hybrid-input-validation).',
  )
  .configure({ ref: 'IDNumberType' })

export type IDNumberType = typeof IDNumberTypeSchema.infer

export const IDNumberValueSchema = type('string')
  .describe(
    'Value of identity document value typed in by user. Alpha-numeric, with all formatting characters stripped.',
  )
  .configure({ ref: 'IDNumberValue' })

export type IDNumberValue = typeof IDNumberValueSchema.infer

export const IPAddressSchema = type('string | null')
  .describe('An IPv4 or IPV6 address.')
  .configure({ ref: 'IPAddress' })

export type IPAddress = typeof IPAddressSchema.infer

export const IdempotencyFlagSchema = type('boolean | null')
  .describe(
    'An optional flag specifying how you would like Plaid to handle attempts to create an Identity Verification when an Identity Verification already exists for the provided `client_user_id` and `template_id`.\nIf idempotency is enabled, Plaid will return the existing Identity Verification. If idempotency is disabled, Plaid will reject the request with a `400 Bad Request` status code if an Identity Verification already exists for the supplied `client_user_id` and `template_id`.',
  )
  .configure({ ref: 'IdempotencyFlag' })

export type IdempotencyFlag = typeof IdempotencyFlagSchema.infer

export const IdentityDefaultUpdateWebhookSchema = type({
  account_ids_with_updated_identity: AccountIdsWithUpdatedIdentitySchema,
  environment: WebhookEnvironmentValuesSchema,
  error: PlaidErrorSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`DEFAULT_UPDATE`'),
  webhook_type: type('string').describe('`IDENTITY`'),
  '+': 'delete',
})
  .describe('Fired when a change to identity data has been detected on an Item.')
  .configure({ ref: 'IdentityDefaultUpdateWebhook' })

export type IdentityDefaultUpdateWebhook = typeof IdentityDefaultUpdateWebhookSchema.infer

export const IdentityGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
})
  .describe('An optional object to filter `/identity/get` results.')
  .configure({ ref: 'IdentityGetRequestOptions' })

export type IdentityGetRequestOptions = typeof IdentityGetRequestOptionsSchema.infer

export const IdentityGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': IdentityGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('IdentityGetRequest defines the request schema for `/identity/get`')
  .configure({ ref: 'IdentityGetRequest' })

export type IdentityGetRequest = typeof IdentityGetRequestSchema.infer

export const IdentityGetResponseSchema = type({
  accounts: type(AccountIdentitySchema)
    .array()
    .describe('The accounts for which Identity data has been requested'),
  item: ItemSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('IdentityGetResponse defines the response schema for `/identity/get`')
  .configure({ ref: 'IdentityGetResponse' })

export type IdentityGetResponse = typeof IdentityGetResponseSchema.infer

export const IdentityMatchRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe('An array of `account_ids` to perform fuzzy match'),
})
  .describe('An optional object to filter /identity/match results')
  .configure({ ref: 'IdentityMatchRequestOptions' })

export type IdentityMatchRequestOptions = typeof IdentityMatchRequestOptionsSchema.infer

export const IdentityMatchUserSchema = type({
  'address?': AddressDataNullableSchema,
  'email_address?': type('string | null').describe("The user's email address."),
  'legal_name?': type('string | null').describe("The user's full legal name."),
  'phone_number?': type('string | null').describe(
    'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
  ),
  '+': 'delete',
})
  .describe(
    "The user's legal name, phone number, email address and address used to perform fuzzy match.",
  )
  .configure({ ref: 'IdentityMatchUser' })

export type IdentityMatchUser = typeof IdentityMatchUserSchema.infer

export const IdentityMatchRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': IdentityMatchRequestOptionsSchema,
  'secret?': APISecretSchema,
  'user?': IdentityMatchUserSchema,
})
  .describe('IdentityMatchRequest defines the request schema for `/identity/match`')
  .configure({ ref: 'IdentityMatchRequest' })

export type IdentityMatchRequest = typeof IdentityMatchRequestSchema.infer

export const IdentityMatchResponseSchema = type({
  accounts: type(AccountIdentityMatchScoreSchema)
    .array()
    .describe('The accounts for which Identity match has been requested'),
  item: ItemSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('IdentityMatchResponse defines the response schema for `/identity/match`')
  .configure({ ref: 'IdentityMatchResponse' })

export type IdentityMatchResponse = typeof IdentityMatchResponseSchema.infer

export const IdentityVerificationIDSchema = type('string')
  .describe('ID of the associated Identity Verification attempt.')
  .configure({ ref: 'IdentityVerificationID' })

export type IdentityVerificationID = typeof IdentityVerificationIDSchema.infer

export const POBoxStatusSchema = type("'yes' | 'no' | 'no_data'")
  .describe(
    'Field describing whether the associated address is a post office box. Will be `yes` when a P.O. box is detected, `no` when Plaid confirmed the address is not a P.O. box, and `no_data` when Plaid was not able to determine if the address is a P.O. box.',
  )
  .configure({ ref: 'POBoxStatus' })

export type POBoxStatus = typeof POBoxStatusSchema.infer

export const KYCCheckAddressSummarySchema = type({
  po_box: POBoxStatusSchema,
  summary: MatchSummaryCodeSchema,
  type: AddressPurposeLabelSchema,
})
  .describe('Result summary object specifying how the `address` field matched.')
  .configure({ ref: 'KYCCheckAddressSummary' })

export type KYCCheckAddressSummary = typeof KYCCheckAddressSummarySchema.infer

export const KYCCheckDateOfBirthSummarySchema = type({ summary: MatchSummaryCodeSchema })
  .describe('Result summary object specifying how the `date_of_birth` field matched.')
  .configure({ ref: 'KYCCheckDateOfBirthSummary' })

export type KYCCheckDateOfBirthSummary = typeof KYCCheckDateOfBirthSummarySchema.infer

export const KYCCheckIDNumberSummarySchema = type({ summary: MatchSummaryCodeSchema })
  .describe('Result summary object specifying how the `id_number` field matched.')
  .configure({ ref: 'KYCCheckIDNumberSummary' })

export type KYCCheckIDNumberSummary = typeof KYCCheckIDNumberSummarySchema.infer

export const KYCCheckNameSummarySchema = type({ summary: MatchSummaryCodeSchema })
  .describe('Result summary object specifying how the `name` field matched.')
  .configure({ ref: 'KYCCheckNameSummary' })

export type KYCCheckNameSummary = typeof KYCCheckNameSummarySchema.infer

export const KYCCheckPhoneSummarySchema = type({ summary: MatchSummaryCodeSchema })
  .describe('Result summary object specifying how the `phone` field matched.')
  .configure({ ref: 'KYCCheckPhoneSummary' })

export type KYCCheckPhoneSummary = typeof KYCCheckPhoneSummarySchema.infer

export const KYCCheckDetailsSchema = type(
  type({
    address: KYCCheckAddressSummarySchema,
    date_of_birth: KYCCheckDateOfBirthSummarySchema,
    id_number: KYCCheckIDNumberSummarySchema,
    name: KYCCheckNameSummarySchema,
    phone_number: KYCCheckPhoneSummarySchema,
    status: type('string').describe(
      "The outcome status for the associated Identity Verification attempt's `kyc_check` step. This field will always have the same value as `steps.kyc_check`.",
    ),
  }),
)
  .or('null')
  .describe(
    'Additional information for the `kyc_check` step. This field will be `null` unless `steps.kyc_check` has reached a terminal state of either `success` or `failed`.',
  )
  .configure({ ref: 'KYCCheckDetails' })

export type KYCCheckDetails = typeof KYCCheckDetailsSchema.infer

export const PreviousIdentityVerificationAttemptIDSchema = type('string | null')
  .describe(
    'The ID for the Identity Verification preceding this session. This field will only be filled if the current Identity Verification is a retry of a previous attempt.',
  )
  .configure({ ref: 'PreviousIdentityVerificationAttemptID' })

export type PreviousIdentityVerificationAttemptID =
  typeof PreviousIdentityVerificationAttemptIDSchema.infer

export const ShareableURLSchema = type('string | null')
  .describe('A shareable URL that can be sent directly to the user to complete verification')
  .configure({ ref: 'ShareableURL' })

export type ShareableURL = typeof ShareableURLSchema.infer

export const IdentityVerificationStatusSchema = type(
  "'active' | 'success' | 'failed' | 'expired' | 'canceled' | 'pending_review'",
)
  .describe(
    'The status of this Identity Verification attempt.\n\n\n`active` - The Identity Verification attempt is incomplete. The user may have completed part of the session, but has neither failed or passed.\n\n`success` - The Identity Verification attempt has completed, passing all steps defined to the associated Identity Verification template\n\n`failed` - The user failed one or more steps in the session and was told to contact support.\n\n`expired` - The Identity Verification attempt was active for a long period of time without being completed and was automatically marked as expired. Note that sessions currently do not expire. Automatic expiration is expected to be enabled in the future.\n\n`canceled` - The Identity Verification attempt was canceled, either via the dashboard by a user, or via API. The user may have completed part of the session, but has neither failed or passed.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.',
  )
  .configure({ ref: 'IdentityVerificationStatus' })

export type IdentityVerificationStatus = typeof IdentityVerificationStatusSchema.infer

export const IdentityVerificationStepStatusSchema = type(
  "'success' | 'active' | 'failed' | 'waiting_for_prerequisite' | 'not_applicable' | 'skipped' | 'expired' | 'canceled' | 'pending_review' | 'manually_approved' | 'manually_rejected'",
)
  .describe('The status of a step in the identity verification process.')
  .configure({ ref: 'IdentityVerificationStepStatus' })

export type IdentityVerificationStepStatus = typeof IdentityVerificationStepStatusSchema.infer

export const IdentityVerificationStepSummarySchema = type({
  accept_tos: IdentityVerificationStepStatusSchema,
  documentary_verification: IdentityVerificationStepStatusSchema,
  kyc_check: IdentityVerificationStepStatusSchema,
  risk_check: IdentityVerificationStepStatusSchema,
  selfie_check: IdentityVerificationStepStatusSchema,
  verify_sms: IdentityVerificationStepStatusSchema,
  watchlist_screening: IdentityVerificationStepStatusSchema,
})
  .describe(
    "Each step will be one of the following values:\n\n\n`active` - This step is the user's current step. They are either in the process of completing this step, or they recently closed their Identity Verification attempt while in the middle of this step. Only one step will be marked as `active` at any given point.\n\n`success` - The Identity Verification attempt has completed this step.\n\n`failed` - The user failed this step. This can either call the user to fail the session as a whole, or cause them to fallback to another step depending on how the Identity Verification template is configured. A failed step does not imply a failed session.\n\n`waiting_for_prerequisite` - The user needs to complete another step first, before they progress to this step. This step may never run, depending on if the user fails an earlier step or if the step is only run as a fallback.\n\n`not_applicable` - This step will not be run for this session.\n\n`skipped` - The retry instructions that created this Identity Verification attempt specified that this step should be skipped.\n\n`expired` - This step had not yet been completed when the Identity Verification attempt as a whole expired.\n\n`canceled` - The Identity Verification attempt was canceled before the user completed this step.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.\n\n`manually_approved` - The step was manually overridden to pass by a team member in the dashboard.\n\n`manually_rejected` - The step was manually overridden to fail by a team member in the dashboard.",
  )
  .configure({ ref: 'IdentityVerificationStepSummary' })

export type IdentityVerificationStepSummary = typeof IdentityVerificationStepSummarySchema.infer

export const IdentityVerificationTemplateIDSchema = type('string')
  .describe('ID of the associated Identity Verification template.')
  .configure({ ref: 'IdentityVerificationTemplateID' })

export type IdentityVerificationTemplateID = typeof IdentityVerificationTemplateIDSchema.infer

export const IdentityVerificationTemplateVersionSchema = type('number')
  .describe('Version of the associated Identity Verification template.')
  .configure({ ref: 'IdentityVerificationTemplateVersion' })

export type IdentityVerificationTemplateVersion =
  typeof IdentityVerificationTemplateVersionSchema.infer

export const IdentityVerificationTemplateReferenceSchema = type({
  id: IdentityVerificationTemplateIDSchema,
  version: IdentityVerificationTemplateVersionSchema,
})
  .describe(
    'The resource ID and version number of the template configuring the behavior of a given identity verification.',
  )
  .configure({ ref: 'IdentityVerificationTemplateReference' })

export type IdentityVerificationTemplateReference =
  typeof IdentityVerificationTemplateReferenceSchema.infer

export const PostalCodeNullableSchema = type('string | null')
  .describe(
    'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
  )
  .configure({ ref: 'PostalCodeNullable' })

export type PostalCodeNullable = typeof PostalCodeNullableSchema.infer

export const StreetNullableSchema = type('string | null')
  .describe(
    'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
  )
  .configure({ ref: 'StreetNullable' })

export type StreetNullable = typeof StreetNullableSchema.infer

export const Street2Schema = type('string | null')
  .describe('Extra street information, like an apartment or suite number.')
  .configure({ ref: 'Street2' })

export type Street2 = typeof Street2Schema.infer

export const IdentityVerificationUserAddressSchema = type(
  type({
    city: CityNullableSchema,
    country: GenericCountryCodeSchema,
    postal_code: PostalCodeNullableSchema,
    region: RegionNullableSchema,
    street: StreetNullableSchema,
    street2: Street2Schema,
  }),
)
  .or('null')
  .describe(
    "Even if an address has been collected, some fields may be null depending on the region's addressing system. For example:\n\nAddresses from the United Kingdom will not include a region\n\nAddresses from Hong Kong will not include postal code",
  )
  .configure({ ref: 'IdentityVerificationUserAddress' })

export type IdentityVerificationUserAddress = typeof IdentityVerificationUserAddressSchema.infer

export const UserIDNumberSchema = type(
  type({ type: IDNumberTypeSchema, value: IDNumberValueSchema }),
)
  .or('null')
  .describe(
    'ID number submitted by the user, currently used only for the Identity Verification product. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled.',
  )
  .configure({ ref: 'UserIDNumber' })

export type UserIDNumber = typeof UserIDNumberSchema.infer

export const UserNameSchema = type(
  type({ family_name: FamilyNameFieldSchema, given_name: GivenNameFieldSchema }),
)
  .or('null')
  .describe(
    'The full name provided by the user. If the user has not submitted their name, this field will be null. Otherwise, both fields are guaranteed to be filled.',
  )
  .configure({ ref: 'UserName' })

export type UserName = typeof UserNameSchema.infer

export const IdentityVerificationUserPhoneNumberSchema = type('string | null')
  .describe('A phone number in E.164 format.')
  .configure({ ref: 'IdentityVerificationUserPhoneNumber' })

export type IdentityVerificationUserPhoneNumber =
  typeof IdentityVerificationUserPhoneNumberSchema.infer

export const IdentityVerificationUserDataSchema = type({
  address: IdentityVerificationUserAddressSchema,
  date_of_birth: ISO8601DateNullableSchema,
  email_address: EmailAddressNullableSchema,
  id_number: UserIDNumberSchema,
  ip_address: IPAddressSchema,
  name: UserNameSchema,
  'phone_number?': IdentityVerificationUserPhoneNumberSchema,
})
  .describe(
    'The identity data that was either collected from the user or provided via API in order to perform an identity verification.',
  )
  .configure({ ref: 'IdentityVerificationUserData' })

export type IdentityVerificationUserData = typeof IdentityVerificationUserDataSchema.infer

export const WatchlistScreeningIndividualIDNullableSchema = type('string | null')
  .describe('ID of the associated screening.')
  .configure({ ref: 'WatchlistScreeningIndividualIDNullable' })

export type WatchlistScreeningIndividualIDNullable =
  typeof WatchlistScreeningIndividualIDNullableSchema.infer

export const IdentityVerificationSchema = type({
  client_user_id: ClientUserIDSchema,
  completed_at: TimestampNullableSchema,
  created_at: TimestampSchema,
  documentary_verification: DocumentaryVerificationSchema,
  id: IdentityVerificationIDSchema,
  kyc_check: KYCCheckDetailsSchema,
  previous_attempt_id: PreviousIdentityVerificationAttemptIDSchema,
  redacted_at: TimestampNullableSchema,
  shareable_url: ShareableURLSchema,
  status: IdentityVerificationStatusSchema,
  steps: IdentityVerificationStepSummarySchema,
  template: IdentityVerificationTemplateReferenceSchema,
  user: IdentityVerificationUserDataSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDNullableSchema,
  '+': 'delete',
})
  .describe(
    "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  )
  .configure({ ref: 'IdentityVerification' })

export type IdentityVerification = typeof IdentityVerificationSchema.infer

export const IdentityVerificationConsentSchema = type('boolean')
  .describe(
    "A flag specifying whether the end user has already agreed to a privacy policy specifying that their data will be shared with Plaid for verification purposes.\n\nIf `gave_consent` is set to `true`, the `accept_tos` step will be marked as `skipped` and the end user's session will start at the next step requirement.",
  )
  .configure({ ref: 'IdentityVerificationConsent' })

export type IdentityVerificationConsent = typeof IdentityVerificationConsentSchema.infer

export const PostalCodeSchema = type('string')
  .describe(
    'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
  )
  .configure({ ref: 'PostalCode' })

export type PostalCode = typeof PostalCodeSchema.infer

export const RegionSchema = type('string')
  .describe(
    'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
  )
  .configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const StreetSchema = type('string')
  .describe(
    'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
  )
  .configure({ ref: 'Street' })

export type Street = typeof StreetSchema.infer

export const UserAddressSchema = type(
  type({
    city: CitySchema,
    country: GenericCountryCodeSchema,
    postal_code: PostalCodeSchema,
    region: RegionSchema,
    street: StreetSchema,
    'street2?': Street2Schema,
  }),
)
  .or('null')
  .describe('Home address for the user.')
  .configure({ ref: 'UserAddress' })

export type UserAddress = typeof UserAddressSchema.infer

export const IdentityVerificationRequestUserSchema = type({
  'address?': UserAddressSchema,
  client_user_id: ClientUserIDSchema,
  'date_of_birth?': ISO8601DateSchema,
  'email_address?': EmailAddressSchema,
  'id_number?': UserIDNumberSchema,
  'name?': UserNameSchema,
  'phone_number?': IdentityVerificationUserPhoneNumberSchema,
})
  .describe(
    'User information collected outside of Link, most likely via your own onboarding process.\n\nEach of the following identity fields are optional:\n\n`email_address`\n\n`phone_number`\n\n`date_of_birth`\n\n`name`\n\n`address`\n\n`id_number`\n\nSpecifically, these fields are optional in that they can either be fully provided (satisfying every required field in their subschema) or omitted from the request entirely by not providing the key or value.\nProviding these fields via the API will result in Link skipping the data collection process for the associated user. All verification steps enabled in the associated Identity Verification Template will still be run. Verification steps will either be run immediately, or once the user completes the `accept_tos` step, depending on the value provided to the `gave_consent` field.',
  )
  .configure({ ref: 'IdentityVerificationRequestUser' })

export type IdentityVerificationRequestUser = typeof IdentityVerificationRequestUserSchema.infer

export const IdentityVerificationCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  gave_consent: IdentityVerificationConsentSchema,
  'is_idempotent?': IdempotencyFlagSchema,
  is_shareable: type('boolean').describe(
    'A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created.',
  ),
  'secret?': APISecretSchema,
  template_id: IdentityVerificationTemplateIDSchema,
  user: IdentityVerificationRequestUserSchema,
})
  .describe("Request schema for '/identity_verification/create'")
  .configure({ ref: 'IdentityVerificationCreateRequest' })

export type IdentityVerificationCreateRequest = typeof IdentityVerificationCreateRequestSchema.infer

export const IdentityVerificationCreateResponseSchema = type({
  client_user_id: ClientUserIDSchema,
  completed_at: TimestampNullableSchema,
  created_at: TimestampSchema,
  documentary_verification: DocumentaryVerificationSchema,
  id: IdentityVerificationIDSchema,
  kyc_check: KYCCheckDetailsSchema,
  previous_attempt_id: PreviousIdentityVerificationAttemptIDSchema,
  redacted_at: TimestampNullableSchema,
  request_id: RequestIDSchema,
  shareable_url: ShareableURLSchema,
  status: IdentityVerificationStatusSchema,
  steps: IdentityVerificationStepSummarySchema,
  template: IdentityVerificationTemplateReferenceSchema,
  user: IdentityVerificationUserDataSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDNullableSchema,
  '+': 'delete',
})
  .describe(
    "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  )
  .configure({ ref: 'IdentityVerificationCreateResponse' })

export type IdentityVerificationCreateResponse =
  typeof IdentityVerificationCreateResponseSchema.infer

export const IdentityVerificationGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  identity_verification_id: IdentityVerificationIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for fetching an identity verification')
  .configure({ ref: 'IdentityVerificationGetRequest' })

export type IdentityVerificationGetRequest = typeof IdentityVerificationGetRequestSchema.infer

export const IdentityVerificationGetResponseSchema = type({
  client_user_id: ClientUserIDSchema,
  completed_at: TimestampNullableSchema,
  created_at: TimestampSchema,
  documentary_verification: DocumentaryVerificationSchema,
  id: IdentityVerificationIDSchema,
  kyc_check: KYCCheckDetailsSchema,
  previous_attempt_id: PreviousIdentityVerificationAttemptIDSchema,
  redacted_at: TimestampNullableSchema,
  request_id: RequestIDSchema,
  shareable_url: ShareableURLSchema,
  status: IdentityVerificationStatusSchema,
  steps: IdentityVerificationStepSummarySchema,
  template: IdentityVerificationTemplateReferenceSchema,
  user: IdentityVerificationUserDataSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDNullableSchema,
  '+': 'delete',
})
  .describe(
    "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  )
  .configure({ ref: 'IdentityVerificationGetResponse' })

export type IdentityVerificationGetResponse = typeof IdentityVerificationGetResponseSchema.infer

export const IdentityVerificationListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  client_user_id: ClientUserIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
  template_id: IdentityVerificationTemplateIDSchema,
})
  .describe('Request input for listing identity verifications')
  .configure({ ref: 'IdentityVerificationListRequest' })

export type IdentityVerificationListRequest = typeof IdentityVerificationListRequestSchema.infer

export const IdentityVerificationListResponseSchema = type({
  identity_verifications: type(IdentityVerificationSchema)
    .array()
    .describe('List of Plaid sessions'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of Plaid sessions.')
  .configure({ ref: 'IdentityVerificationListResponse' })

export type IdentityVerificationListResponse = typeof IdentityVerificationListResponseSchema.infer

export const IdentityVerificationRetriedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  identity_verification_id: type('string').describe(
    'The ID of the associated Identity Verification attempt.',
  ),
  webhook_code: type('string').describe('`RETRIED`'),
  webhook_type: type('string').describe('`IDENTITY_VERIFICATION`'),
  '+': 'delete',
})
  .describe(
    'Fired when identity verification has been retried, which can be triggered via the dashboard or the API.',
  )
  .configure({ ref: 'IdentityVerificationRetriedWebhook' })

export type IdentityVerificationRetriedWebhook =
  typeof IdentityVerificationRetriedWebhookSchema.infer

export const IdentityVerificationRetryRequestStepsObjectSchema = type(
  type({
    documentary_verification: type('boolean').describe(
      'A boolean field specifying whether the new session should require or skip the `documentary_verification` step.',
    ),
    kyc_check: type('boolean').describe(
      'A boolean field specifying whether the new session should require or skip the `kyc_check` step.',
    ),
    selfie_check: type('boolean').describe(
      'A boolean field specifying whether the new session should require or skip the `selfie_check` step.',
    ),
    verify_sms: type('boolean').describe(
      'A boolean field specifying whether the new session should require or skip the `verify_sms` step.',
    ),
  }),
)
  .or('null')
  .describe(
    'Instructions for the `custom` retry strategy specifying which steps should be required or skipped.\n\n\nNote:\n\n\nThis field must be provided when the retry strategy is `custom` and must be omitted otherwise.\n\nCustom retries override settings in your Plaid Template. For example, if your Plaid Template has `verify_sms` disabled, a custom retry with `verify_sms` enabled will still require the step.\n\nThe `selfie_check` step is currently not supported on the sandbox server. Sandbox requests will silently disable the `selfie_check` step when provided.',
  )
  .configure({ ref: 'IdentityVerificationRetryRequestStepsObject' })

export type IdentityVerificationRetryRequestStepsObject =
  typeof IdentityVerificationRetryRequestStepsObjectSchema.infer

export const StrategySchema = type("'reset' | 'incomplete' | 'infer' | 'custom'")
  .describe(
    "An instruction specifying what steps the new Identity Verification attempt should require the user to complete:\n\n\n`reset` - Restart the user at the beginning of the session, regardless of whether they successfully completed part of their previous session.\n\n`incomplete` - Start the new session at the step that the user failed in the previous session, skipping steps that have already been successfully completed.\n\n`infer` - If the most recent Identity Verification attempt associated with the given `client_user_id` has a status of `failed` or `expired`, retry using the `incomplete` strategy. Otherwise, use the `reset` strategy.\n\n`custom` - Start the new session with a custom configuration, specified by the value of the `steps` field\n\nNote:\n\nThe `incomplete` strategy cannot be applied if the session's failing step is `screening` or `risk_check`.\n\nThe `infer` strategy cannot be applied if the session's status is still `active`",
  )
  .configure({ ref: 'Strategy' })

export type Strategy = typeof StrategySchema.infer

export const IdentityVerificationRetryRequestSchema = type({
  'client_id?': APIClientIDSchema,
  client_user_id: ClientUserIDSchema,
  'secret?': APISecretSchema,
  'steps?': IdentityVerificationRetryRequestStepsObjectSchema,
  strategy: StrategySchema,
  template_id: IdentityVerificationTemplateIDSchema,
})
  .describe('Request input for retrying an identity verification attempt')
  .configure({ ref: 'IdentityVerificationRetryRequest' })

export type IdentityVerificationRetryRequest = typeof IdentityVerificationRetryRequestSchema.infer

export const IdentityVerificationRetryResponseSchema = type({
  client_user_id: ClientUserIDSchema,
  completed_at: TimestampNullableSchema,
  created_at: TimestampSchema,
  documentary_verification: DocumentaryVerificationSchema,
  id: IdentityVerificationIDSchema,
  kyc_check: KYCCheckDetailsSchema,
  previous_attempt_id: PreviousIdentityVerificationAttemptIDSchema,
  redacted_at: TimestampNullableSchema,
  request_id: RequestIDSchema,
  shareable_url: ShareableURLSchema,
  status: IdentityVerificationStatusSchema,
  steps: IdentityVerificationStepSummarySchema,
  template: IdentityVerificationTemplateReferenceSchema,
  user: IdentityVerificationUserDataSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDNullableSchema,
  '+': 'delete',
})
  .describe(
    "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  )
  .configure({ ref: 'IdentityVerificationRetryResponse' })

export type IdentityVerificationRetryResponse = typeof IdentityVerificationRetryResponseSchema.infer

export const IdentityVerificationStatusUpdatedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  identity_verification_id: type('string').describe(
    'The ID of the associated Identity Verification attempt.',
  ),
  webhook_code: type('string').describe('`STATUS_UPDATED`'),
  webhook_type: type('string').describe('`IDENTITY_VERIFICATION`'),
  '+': 'delete',
})
  .describe(
    'Fired when the status of an identity verification has been updated, which can be triggered via the dashboard or the API.',
  )
  .configure({ ref: 'IdentityVerificationStatusUpdatedWebhook' })

export type IdentityVerificationStatusUpdatedWebhook =
  typeof IdentityVerificationStatusUpdatedWebhookSchema.infer

export const IdentityVerificationStepUpdatedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  identity_verification_id: type('string').describe(
    'The ID of the associated Identity Verification attempt.',
  ),
  webhook_code: type('string').describe('`STEP_UPDATED`'),
  webhook_type: type('string').describe('`IDENTITY_VERIFICATION`'),
  '+': 'delete',
})
  .describe('Fired when an end user has completed a step of the Identity Verification process.')
  .configure({ ref: 'IdentityVerificationStepUpdatedWebhook' })

export type IdentityVerificationStepUpdatedWebhook =
  typeof IdentityVerificationStepUpdatedWebhookSchema.infer

export const IncomeBreakdownTypeSchema = type("'bonus' | 'overtime' | 'regular' | null")
  .describe(
    'The type of income. Possible values include:\n  `"regular"`: regular income\n  `"overtime"`: overtime income\n  `"bonus"`: bonus income',
  )
  .configure({ ref: 'IncomeBreakdownType' })

export type IncomeBreakdownType = typeof IncomeBreakdownTypeSchema.infer

export const IncomeBreakdownSchema = type({
  hours: type('number | null').describe(
    'The number of hours logged for this income for this pay period.',
  ),
  rate: type('number | null').describe('The hourly rate at which the income is paid.'),
  total: type('number | null').describe('The total pay for this pay period.'),
  type: IncomeBreakdownTypeSchema,
  '+': 'delete',
})
  .describe('An object representing a breakdown of the different income types on the paystub.')
  .configure({ ref: 'IncomeBreakdown' })

export type IncomeBreakdown = typeof IncomeBreakdownSchema.infer

export const PaystubOverrideEmployeeAddressSchema = type({
  'city?': type('string').describe('The full city name.'),
  'country?': type('string').describe('The country of the address.'),
  'postal_code?': type('string').describe('5 digit postal code.'),
  'region?': type('string').describe('The region or state\nExample: `"NC"`'),
  'street?': type('string').describe(
    'The full street address\nExample: `"564 Main Street, APT 15"`',
  ),
})
  .describe('The address of the employee.')
  .configure({ ref: 'PaystubOverrideEmployeeAddress' })

export type PaystubOverrideEmployeeAddress = typeof PaystubOverrideEmployeeAddressSchema.infer

export const PaystubOverrideEmployeeSchema = type({
  'address?': PaystubOverrideEmployeeAddressSchema,
  'name?': type('string').describe('The name of the employee.'),
})
  .describe('The employee on the paystub.')
  .configure({ ref: 'PaystubOverrideEmployee' })

export type PaystubOverrideEmployee = typeof PaystubOverrideEmployeeSchema.infer

export const PaystubOverrideEmployerSchema = type({
  'name?': type('string').describe('The name of the employer.'),
})
  .describe('The employer on the paystub.')
  .configure({ ref: 'PaystubOverrideEmployer' })

export type PaystubOverrideEmployer = typeof PaystubOverrideEmployerSchema.infer

export const PayPeriodDetailsSchema = type({
  'check_amount?': type('number | null').describe('The amount of the paycheck.'),
  'distribution_breakdown?': type(DistributionBreakdownSchema).array(),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The pay period end date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
    ),
  'gross_earnings?': type('number | null').describe('Total earnings before tax/deductions.'),
  'pay_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
  'pay_day?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
  'pay_frequency?': type(
    "'PAY_FREQUENCY_UNKNOWN' | 'PAY_FREQUENCY_WEEKLY' | 'PAY_FREQUENCY_BIWEEKLY' | 'PAY_FREQUENCY_SEMIMONTHLY' | 'PAY_FREQUENCY_MONTHLY' | null",
  ).describe('The frequency at which an individual is paid.'),
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The pay period start date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
    ),
  '+': 'delete',
})
  .describe('Details about the pay period.')
  .configure({ ref: 'PayPeriodDetails' })

export type PayPeriodDetails = typeof PayPeriodDetailsSchema.infer

export const PaystubOverrideSchema = type({
  'employee?': PaystubOverrideEmployeeSchema,
  'employer?': PaystubOverrideEmployerSchema,
  'income_breakdown?': type(IncomeBreakdownSchema).array(),
  'pay_period_details?': PayPeriodDetailsSchema,
})
  .describe('An object representing data from a paystub.')
  .configure({ ref: 'PaystubOverride' })

export type PaystubOverride = typeof PaystubOverrideSchema.infer

export const IncomeOverrideSchema = type({
  'paystubs?': type(PaystubOverrideSchema)
    .array()
    .describe('A list of paystubs associated with the account.'),
})
  .describe('Specify payroll data on the account.')
  .configure({ ref: 'IncomeOverride' })

export type IncomeOverride = typeof IncomeOverrideSchema.infer

export const PayFrequencyValueSchema = type(
  "'monthly' | 'semimonthly' | 'weekly' | 'biweekly' | 'unknown' | null",
)
  .describe('The frequency of the pay period.')
  .configure({ ref: 'PayFrequencyValue' })

export type PayFrequencyValue = typeof PayFrequencyValueSchema.infer

export const PayFrequencySchema = type(
  type({
    value: PayFrequencyValueSchema,
    verification_status: VerificationStatusSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('The frequency of the pay period.')
  .configure({ ref: 'PayFrequency' })

export type PayFrequency = typeof PayFrequencySchema.infer

export const IncomeSummaryFieldNumberSchema = type(
  type({
    value: type('number').describe('The value of the field.'),
    verification_status: VerificationStatusSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Field number for income summary')
  .configure({ ref: 'IncomeSummaryFieldNumber' })

export type IncomeSummaryFieldNumber = typeof IncomeSummaryFieldNumberSchema.infer

export const ProjectedIncomeSummaryFieldNumberSchema = type(IncomeSummaryFieldNumberSchema)
  .and(
    type('unknown').describe(
      "The employee's estimated annual salary, as derived from information reported on the paystub.",
    ),
  )
  .describe(
    "The employee's estimated annual salary, as derived from information reported on the paystub.",
  )
  .configure({ ref: 'ProjectedIncomeSummaryFieldNumber' })

export type ProjectedIncomeSummaryFieldNumber = typeof ProjectedIncomeSummaryFieldNumberSchema.infer

export const TransactionDataSchema = type(
  type({
    account_id: type('string').describe("A unique identifier for the end user's account."),
    amount: type('number').describe('The amount of the transaction.'),
    date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe(
      'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
    ),
    description: type('string').describe('The description of the transaction.'),
    transaction_id: type('string').describe('A unique identifier for the transaction.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    "Information about the matched direct deposit transaction used to verify a user's payroll information.",
  )
  .configure({ ref: 'TransactionData' })

export type TransactionData = typeof TransactionDataSchema.infer

export const YTDGrossIncomeSummaryFieldNumberSchema = type(IncomeSummaryFieldNumberSchema)
  .and(type('unknown').describe('Year-to-date pre-tax earnings, as reported on the paystub.'))
  .describe('Year-to-date pre-tax earnings, as reported on the paystub.')
  .configure({ ref: 'YTDGrossIncomeSummaryFieldNumber' })

export type YTDGrossIncomeSummaryFieldNumber = typeof YTDGrossIncomeSummaryFieldNumberSchema.infer

export const YTDNetIncomeSummaryFieldNumberSchema = type(IncomeSummaryFieldNumberSchema)
  .and(
    type('unknown').describe(
      'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
    ),
  )
  .describe(
    'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
  )
  .configure({ ref: 'YTDNetIncomeSummaryFieldNumber' })

export type YTDNetIncomeSummaryFieldNumber = typeof YTDNetIncomeSummaryFieldNumberSchema.infer

export const IncomeSummarySchema = type({
  employee_name: EmployeeIncomeSummaryFieldStringSchema,
  employer_name: EmployerIncomeSummaryFieldStringSchema,
  pay_frequency: PayFrequencySchema,
  projected_wage: ProjectedIncomeSummaryFieldNumberSchema,
  verified_transaction: TransactionDataSchema,
  ytd_gross_income: YTDGrossIncomeSummaryFieldNumberSchema,
  ytd_net_income: YTDNetIncomeSummaryFieldNumberSchema,
  '+': 'delete',
})
  .describe(
    'The verified fields from a paystub verification. All fields are provided as reported on the paystub.',
  )
  .configure({ ref: 'IncomeSummary' })

export type IncomeSummary = typeof IncomeSummarySchema.infer

export const IncomeVerificationCreateRequestOptionsSchema = type({
  'access_tokens?': type(AccessTokenSchema)
    .array()
    .describe(
      "An array of access tokens corresponding to the Items that will be cross-referenced with the product data. Plaid will attempt to correlate transaction history from these Items with data from the user's paystub, such as date and amount. The `verification` status of the paystub as returned by `/income/verification/paystubs/get` will indicate if the verification status was successful, or, if not, why it failed. If the `transactions` product was not initialized for the Items during Link, it will be initialized after this Link session.",
    ),
})
  .describe('Optional arguments for `/income/verification/create`')
  .configure({ ref: 'IncomeVerificationCreateRequestOptions' })

export type IncomeVerificationCreateRequestOptions =
  typeof IncomeVerificationCreateRequestOptionsSchema.infer

export const IncomeVerificationCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'options?': IncomeVerificationCreateRequestOptionsSchema,
  'precheck_id?': type('string').describe(
    'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow.',
  ),
  'secret?': APISecretSchema,
  webhook: type('string').describe(
    'The URL endpoint to which Plaid should send webhooks related to the progress of the income verification process.',
  ),
})
  .describe(
    'IncomeVerificationCreateRequest defines the request schema for `/income/verification/create`',
  )
  .configure({ ref: 'IncomeVerificationCreateRequest' })

export type IncomeVerificationCreateRequest = typeof IncomeVerificationCreateRequestSchema.infer

export const IncomeVerificationCreateResponseSchema = type({
  income_verification_id: type('string').describe(
    'ID of the verification. This ID is persisted throughout the lifetime of the verification.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'IncomeVerificationCreateResponse defines the response schema for `/income/verification/create`.',
  )
  .configure({ ref: 'IncomeVerificationCreateResponse' })

export type IncomeVerificationCreateResponse = typeof IncomeVerificationCreateResponseSchema.infer

export const IncomeVerificationDocumentsDownloadRequestSchema = type({
  'access_token?': AccessTokenNullableSchema,
  'client_id?': APIClientIDSchema,
  'document_id?': type('string | null').describe(
    'The document ID to download. If passed, a single document will be returned in the resulting zip file, rather than all document',
  ),
  'income_verification_id?': type('string | null').describe('The ID of the verification.'),
  'secret?': APISecretSchema,
})
  .describe(
    'IncomeVerificationDocumentsDownloadRequest defines the request schema for `/income/verification/documents/download`.',
  )
  .configure({ ref: 'IncomeVerificationDocumentsDownloadRequest' })

export type IncomeVerificationDocumentsDownloadRequest =
  typeof IncomeVerificationDocumentsDownloadRequestSchema.infer

export const IncomeVerificationPayrollFlowTypeSchema = type(
  "'payroll_digital_income' | 'payroll_document_income'",
)
  .describe('Flow types to retrieve payroll income data')
  .configure({ ref: 'IncomeVerificationPayrollFlowType' })

export type IncomeVerificationPayrollFlowType = typeof IncomeVerificationPayrollFlowTypeSchema.infer

export const IncomeVerificationPaystubsGetRequestSchema = type({
  'access_token?': AccessTokenNullableSchema,
  'client_id?': APIClientIDSchema,
  'income_verification_id?': type('string | null').describe(
    'The ID of the verification for which to get paystub information.',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'IncomeVerificationPaystubsGetRequest defines the request schema for `/income/verification/paystubs/get`.',
  )
  .configure({ ref: 'IncomeVerificationPaystubsGetRequest' })

export type IncomeVerificationPaystubsGetRequest =
  typeof IncomeVerificationPaystubsGetRequestSchema.infer

export const PaystubEmployerSchema = type({
  'address?': PaystubAddressSchema,
  name: type('string | null').describe('The name of the employer on the paystub.'),
  '+': 'delete',
})
  .describe('Information about the employer on the paystub')
  .configure({ ref: 'PaystubEmployer' })

export type PaystubEmployer = typeof PaystubEmployerSchema.infer

export const NetPaySchema = type({
  'current_amount?': type('number | null').describe('Raw amount of the net pay for the pay period'),
  'description?': type('string | null').describe('Description of the net pay'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
  ),
  'total?': TotalSchema,
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'ytd_amount?': type('number | null').describe('The year-to-date amount of the net pay'),
  '+': 'delete',
})
  .describe('An object representing information about the net pay amount on the paystub.')
  .configure({ ref: 'NetPay' })

export type NetPay = typeof NetPaySchema.infer

export const PaystubPayFrequencySchema = type(
  "'MONTHLY' | 'BI-WEEKLY' | 'WEEKLY' | 'SEMI-MONTHLY' | null",
)
  .describe(
    'The frequency at which the employee is paid. Possible values: `MONTHLY`, `BI-WEEKLY`, `WEEKLY`, `SEMI-MONTHLY`.',
  )
  .configure({ ref: 'PaystubPayFrequency' })

export type PaystubPayFrequency = typeof PaystubPayFrequencySchema.infer

export const PaystubDetailsSchema = type({
  'pay_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("Pay date on the paystub in the 'YYYY-MM-DD' format."),
  'pay_frequency?': PaystubPayFrequencySchema,
  'pay_period_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("Ending date of the pay period on the paystub in the 'YYYY-MM-DD' format."),
  'pay_period_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("Beginning date of the pay period on the paystub in the 'YYYY-MM-DD' format."),
  'paystub_provider?': type('string | null').describe(
    'The name of the payroll provider that generated the paystub, e.g. ADP',
  ),
  '+': 'delete',
})
  .describe('An object representing details that can be found on the paystub.')
  .configure({ ref: 'PaystubDetails' })

export type PaystubDetails = typeof PaystubDetailsSchema.infer

export const PaystubYTDDetailsSchema = type({
  'gross_earnings?': type('number | null').describe('Year-to-date gross earnings.'),
  'net_earnings?': type('number | null').describe('Year-to-date net (take home) earnings.'),
  '+': 'delete',
})
  .describe('The amount of income earned year to date, as based on paystub data.')
  .configure({ ref: 'PaystubYTDDetails' })

export type PaystubYTDDetails = typeof PaystubYTDDetailsSchema.infer

export const PaystubSchema = type({
  deductions: DeductionsSchema,
  doc_id: type('string').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  earnings: EarningsSchema,
  employee: EmployeeSchema,
  employer: PaystubEmployerSchema,
  'employment_details?': EmploymentDetailsSchema,
  'income_breakdown?': type(IncomeBreakdownSchema).array(),
  net_pay: NetPaySchema,
  pay_period_details: PayPeriodDetailsSchema,
  'paystub_details?': PaystubDetailsSchema,
  'ytd_earnings?': PaystubYTDDetailsSchema,
  '+': 'delete',
})
  .describe("An object representing data extracted from the end user's paystub.")
  .configure({ ref: 'Paystub' })

export type Paystub = typeof PaystubSchema.infer

export const IncomeVerificationPaystubsGetResponseSchema = type({
  'document_metadata?': type(DocumentMetadataSchema)
    .array()
    .describe('Metadata for an income document.'),
  'error?': PlaidErrorSchema,
  paystubs: type(PaystubSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'IncomeVerificationPaystubsGetResponse defines the response schema for `/income/verification/paystubs/get`.',
  )
  .configure({ ref: 'IncomeVerificationPaystubsGetResponse' })

export type IncomeVerificationPaystubsGetResponse =
  typeof IncomeVerificationPaystubsGetResponseSchema.infer

export const SignalAddressDataSchema = type(
  type({
    'city?': type('string').describe('The full city name'),
    'country?': type('string | null').describe('The ISO 3166-1 alpha-2 country code'),
    'postal_code?': type('string | null').describe('The postal code'),
    'region?': type('string | null').describe('The region or state\nExample: `"NC"`'),
    'street?': type('string').describe(
      'The full street address\nExample: `"564 Main Street, APT 15"`',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Data about the components comprising an address.')
  .configure({ ref: 'SignalAddressData' })

export type SignalAddressData = typeof SignalAddressDataSchema.infer

export const IncomeVerificationPrecheckUserSchema = type(
  type({
    'email_address?': type('string | null').describe("The user's email address"),
    'first_name?': type('string | null').describe("The user's first name"),
    'home_address?': SignalAddressDataSchema,
    'last_name?': type('string | null').describe("The user's last name"),
  }),
)
  .or('null')
  .describe('Information about the user whose eligibility is being evaluated.')
  .configure({ ref: 'IncomeVerificationPrecheckUser' })

export type IncomeVerificationPrecheckUser = typeof IncomeVerificationPrecheckUserSchema.infer

export const IncomeVerificationPrecheckRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'employer?': IncomeVerificationPrecheckEmployerSchema,
  'payroll_institution?': IncomeVerificationPrecheckPayrollInstitutionSchema,
  'secret?': APISecretSchema,
  'transactions_access_token?': AccessTokenNullableSchema,
  'transactions_access_tokens?': type(AccessTokenSchema)
    .array()
    .describe(
      'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
    ),
  'us_military_info?': IncomeVerificationPrecheckMilitaryInfoSchema,
  'user?': IncomeVerificationPrecheckUserSchema,
})
  .describe(
    'IncomeVerificationPrecheckRequest defines the request schema for `/income/verification/precheck`',
  )
  .configure({ ref: 'IncomeVerificationPrecheckRequest' })

export type IncomeVerificationPrecheckRequest = typeof IncomeVerificationPrecheckRequestSchema.infer

export const IncomeVerificationPrecheckResponseSchema = type({
  confidence: IncomeVerificationPrecheckConfidenceSchema,
  precheck_id: type('string').describe(
    'ID of the precheck. Provide this value when calling `/link/token/create` in order to optimize Link conversion.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'IncomeVerificationPrecheckResponse defines the response schema for `/income/verification/precheck`.',
  )
  .configure({ ref: 'IncomeVerificationPrecheckResponse' })

export type IncomeVerificationPrecheckResponse =
  typeof IncomeVerificationPrecheckResponseSchema.infer

export const IncomeVerificationSourceTypeSchema = type("'bank' | 'payroll'")
  .describe('The types of source income data that users should be able to share')
  .configure({ ref: 'IncomeVerificationSourceType' })

export type IncomeVerificationSourceType = typeof IncomeVerificationSourceTypeSchema.infer

export const UserIdSchema = type('string')
  .describe('The Plaid `user_id` of the User associated with this webhook, warning, or error.')
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const IncomeVerificationStatusWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  item_id: type('string').describe('The Item ID associated with the verification.'),
  'user_id?': UserIdSchema,
  verification_status: type('string').describe(
    '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
  ),
  webhook_code: type('string').describe('`INCOME_VERIFICATION`'),
  webhook_type: type('string').describe('`"INCOME"`'),
  '+': 'delete',
})
  .describe(
    'Fired when the status of an income verification instance has changed. It will typically take several minutes for this webhook to fire after the end user has uploaded their documents in the Document Income flow.',
  )
  .configure({ ref: 'IncomeVerificationStatusWebhook' })

export type IncomeVerificationStatusWebhook = typeof IncomeVerificationStatusWebhookSchema.infer

export const IncomeVerificationTaxformsGetRequestSchema = type({
  'access_token?': AccessTokenNullableSchema,
  'client_id?': APIClientIDSchema,
  'income_verification_id?': type('string | null').describe('The ID of the verification.'),
  'secret?': APISecretSchema,
  '+': 'delete',
})
  .describe(
    'IncomeVerificationTaxformsGetRequest defines the request schema for `/income/verification/taxforms/get`',
  )
  .configure({ ref: 'IncomeVerificationTaxformsGetRequest' })

export type IncomeVerificationTaxformsGetRequest =
  typeof IncomeVerificationTaxformsGetRequestSchema.infer

export const W2Schema = type({
  'allocated_tips?': type('string | null').describe('Allocated tips.'),
  'box_12?': type(W2Box12Schema).array(),
  'box_9?': type('string | null').describe('Contents from box 9 on the W2.'),
  'dependent_care_benefits?': type('string | null').describe('Dependent care benefits.'),
  'employee?': EmployeeSchema,
  'employer?': PaystubEmployerSchema,
  'employer_id_number?': type('string | null').describe(
    'An employee identification number or EIN.',
  ),
  'federal_income_tax_withheld?': type('string | null').describe(
    'Federal income tax withheld for the tax year.',
  ),
  'medicare_tax_withheld?': type('string | null').describe(
    'Medicare tax withheld for the tax year.',
  ),
  'medicare_wages_and_tips?': type('string | null').describe('Wages and tips from medicare.'),
  'nonqualified_plans?': type('string | null').describe('Nonqualified plans.'),
  'other?': type('string | null').describe('Other.'),
  'retirement_plan?': type('string | null').describe('Retirement plan.'),
  'social_security_tax_withheld?': type('string | null').describe(
    'Social security tax withheld for the tax year.',
  ),
  'social_security_tips?': type('string | null').describe('Tips from social security.'),
  'social_security_wages?': type('string | null').describe('Wages from social security.'),
  'state_and_local_wages?': type(W2StateAndLocalWagesSchema).array(),
  'statutory_employee?': type('string | null').describe('Statutory employee.'),
  'tax_year?': type('string | null').describe('The tax year of the W2 document.'),
  'third_party_sick_pay?': type('string | null').describe('Third party sick pay.'),
  'wages_tips_other_comp?': type('string | null').describe(
    'Wages from tips and other compensation.',
  ),
  '+': 'delete',
})
  .describe('W2 is an object that represents income data taken from a W2 tax document.')
  .configure({ ref: 'W2' })

export type W2 = typeof W2Schema.infer

export const TaxformSchema = type({
  'doc_id?': type('string').describe(
    'An identifier of the document referenced by the document metadata.',
  ),
  document_type: type('string').describe(
    'The type of tax document. Currently, the only supported value is `w2`.',
  ),
  'w2?': W2Schema,
  '+': 'delete',
})
  .describe("Data about an official document used to report the user's income to the IRS.")
  .configure({ ref: 'Taxform' })

export type Taxform = typeof TaxformSchema.infer

export const IncomeVerificationTaxformsGetResponseSchema = type({
  document_metadata: type(DocumentMetadataSchema).array(),
  'error?': PlaidErrorSchema,
  'request_id?': RequestIDSchema,
  taxforms: type(TaxformSchema).array().describe('A list of forms.'),
  '+': 'delete',
})
  .describe(
    'IncomeVerificationTaxformsGetResponse defines the response schema for `/income/verification/taxforms/get`',
  )
  .configure({ ref: 'IncomeVerificationTaxformsGetResponse' })

export type IncomeVerificationTaxformsGetResponse =
  typeof IncomeVerificationTaxformsGetResponseSchema.infer

export const IncomeVerificationWebhookStatusSchema = type({ id: 'string', '+': 'delete' })
  .describe('Status of the income verification webhook')
  .configure({ ref: 'IncomeVerificationWebhookStatus' })

export type IncomeVerificationWebhookStatus = typeof IncomeVerificationWebhookStatusSchema.infer

export const IndividualScreeningHitNamesSchema = type({
  full: type('string').describe('The full name of the individual, including all parts.'),
  is_primary: type('boolean').describe(
    'Primary names are those most commonly used to refer to this person. Only one name will ever be marked as primary.',
  ),
  weak_alias_determination: WeakAliasDeterminationSchema,
})
  .describe('Name information for the associated individual watchlist hit')
  .configure({ ref: 'IndividualScreeningHitNames' })

export type IndividualScreeningHitNames = typeof IndividualScreeningHitNamesSchema.infer

export const IndividualWatchlistCodeSchema = type
  .enumerated(
    'AU_CON',
    'CA_CON',
    'EU_CON',
    'IZ_CIA',
    'IZ_IPL',
    'IZ_PEP',
    'IZ_UNC',
    'IZ_WBK',
    'UK_HMC',
    'US_DPL',
    'US_DTC',
    'US_FBI',
    'US_FSE',
    'US_ISN',
    'US_MBS',
    'US_PLC',
    'US_SDN',
    'US_SSI',
    'SG_SOF',
    'TR_TWL',
    'TR_DFD',
    'TR_FOR',
    'TR_WMD',
    'TR_CMB',
  )
  .describe('Shorthand identifier for a specific screening list for individuals.')
  .configure({ ref: 'IndividualWatchlistCode' })

export type IndividualWatchlistCode = typeof IndividualWatchlistCodeSchema.infer

export const WatchlistProgramIDSchema = type('string')
  .describe('ID of the associated program.')
  .configure({ ref: 'WatchlistProgramID' })

export type WatchlistProgramID = typeof WatchlistProgramIDSchema.infer

export const IndividualWatchlistScreeningProgramNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'A name for the program to define its purpose. For example, "High Risk Individuals", "US Cardholders", or "Applicants".',
  )
  .configure({ ref: 'IndividualWatchlistScreeningProgramName' })

export type IndividualWatchlistScreeningProgramName =
  typeof IndividualWatchlistScreeningProgramNameSchema.infer

export const IndividualWatchlistProgramSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  created_at: TimestampSchema,
  id: WatchlistProgramIDSchema,
  is_archived: ProgramArchivedSchema,
  is_rescanning_enabled: type('boolean').describe(
    'Indicator specifying whether the program is enabled and will perform daily rescans.',
  ),
  lists_enabled: type(IndividualWatchlistCodeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Watchlists enabled for the associated program'),
  name: IndividualWatchlistScreeningProgramNameSchema,
  name_sensitivity: ProgramNameSensitivitySchema,
})
  .describe(
    'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  )
  .configure({ ref: 'IndividualWatchlistProgram' })

export type IndividualWatchlistProgram = typeof IndividualWatchlistProgramSchema.infer

export const InflowModelSchema = type({
  income_amount: type('number').describe(
    'Amount of income per month. This value is required if `type` is `monthly-income`.',
  ),
  payment_day_of_month: type('number').describe(
    'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the income transaction will appear. The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
  ),
  statement_day_of_month: type('string').describe(
    'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the balance is calculated for the next payment. The name of the income transaction. This field is required if `type` is `monthly-balance-payment` or `monthly-interest-only-payment`.',
  ),
  transaction_name: type('string').describe(
    'The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
  ),
  type: type('string').describe(
    'Inflow model. One of the following:\n\n`none`: No income\n\n`monthly-income`: Income occurs once per month `monthly-balance-payment`: Pays off the balance on a liability account at the given statement day of month.\n\n`monthly-interest-only-payment`: Makes an interest-only payment on a liability account at the given statement day of month.\n\nNote that account types supported by Liabilities will accrue interest in the Sandbox. The types impacted are account type `credit` with subtype `credit` or `paypal`, and account type `loan` with subtype `student` or `mortgage`.',
  ),
  '+': 'delete',
})
  .describe(
    'The `inflow_model` allows you to model a test account that receives regular income or make regular payments on a loan. Any transactions generated by the `inflow_model` will appear in addition to randomly generated test data or transactions specified by `override_accounts`.',
  )
  .configure({ ref: 'InflowModel' })

export type InflowModel = typeof InflowModelSchema.infer

export const InitialUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': type('string | null').describe('The error code associated with the webhook.'),
  item_id: ItemIdSchema,
  new_transactions: type('number').describe('The number of new, unfetched transactions available.'),
  webhook_code: type('string').describe('`INITIAL_UPDATE`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    "Fired when an Item's initial transaction pull is completed. Once this webhook has been fired, transaction data for the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  )
  .configure({ ref: 'InitialUpdateWebhook' })

export type InitialUpdateWebhook = typeof InitialUpdateWebhookSchema.infer

export const PaymentInitiationMaximumPaymentAmountSchema = type({ '[string]': 'string' })
  .describe(
    'A mapping of currency to maximum payment amount (denominated in the smallest unit of currency) supported by the institution.\n\nExample: `{"GBP": "10000"}`\n',
  )
  .configure({ ref: 'PaymentInitiationMaximumPaymentAmount' })

export type PaymentInitiationMaximumPaymentAmount =
  typeof PaymentInitiationMaximumPaymentAmountSchema.infer

export const PaymentInitiationStandingOrderMetadataSchema = type(
  type({
    supports_standing_order_end_date: type('boolean').describe(
      'Indicates whether the institution supports closed-ended standing orders by providing an end date.',
    ),
    supports_standing_order_negative_execution_days: type('boolean').describe(
      'This is only applicable to `MONTHLY` standing orders. Indicates whether the institution supports negative integers (-1 to -5) for setting up a `MONTHLY` standing order relative to the end of the month.',
    ),
    valid_standing_order_intervals: type(PaymentScheduleIntervalSchema)
      .array()
      .describe('A list of the valid standing order intervals supported by the institution.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Metadata specifically related to valid Payment Initiation standing order configurations for the institution.',
  )
  .configure({ ref: 'PaymentInitiationStandingOrderMetadata' })

export type PaymentInitiationStandingOrderMetadata =
  typeof PaymentInitiationStandingOrderMetadataSchema.infer

export const PaymentInitiationMetadataSchema = type(
  type({
    maximum_payment_amount: PaymentInitiationMaximumPaymentAmountSchema,
    standing_order_metadata: PaymentInitiationStandingOrderMetadataSchema,
    supports_international_payments: type('boolean').describe(
      'Indicates whether the institution supports payments from a different country.',
    ),
    supports_refund_details: type('boolean').describe(
      'Indicates whether the institution supports returning refund details when initiating a payment.',
    ),
    supports_sepa_instant: type('boolean').describe(
      'Indicates whether the institution supports SEPA Instant payments.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Metadata that captures what specific payment configurations an institution supports when making Payment Initiation requests.',
  )
  .configure({ ref: 'PaymentInitiationMetadata' })

export type PaymentInitiationMetadata = typeof PaymentInitiationMetadataSchema.infer

export const ProductStatusBreakdownSchema = type({
  error_institution: type('number').describe(
    "The percentage of logins that are failing due to an issue in the institution's system, expressed as a decimal.",
  ),
  error_plaid: type('number').describe(
    'The percentage of logins that are failing due to an internal Plaid issue, expressed as a decimal.\n',
  ),
  'refresh_interval?': type("'NORMAL' | 'DELAYED' | 'STOPPED'").describe(
    'The `refresh_interval` may be `DELAYED` or `STOPPED` even when the success rate is high. This value is only returned for Transactions status breakdowns.',
  ),
  success: type('number').describe(
    'The percentage of login attempts that are successful, expressed as a decimal.',
  ),
  '+': 'delete',
})
  .describe(
    "A detailed breakdown of the institution's performance for a request type. The values for `success`, `error_plaid`, and `error_institution` sum to 1. The time range used for calculating the breakdown may range from the most recent few minutes to the past six hours. In general, smaller institutions will show status that was calculated over a longer period of time. For Investment updates, which are refreshed less frequently, the period assessed may be 24 hours or more. For more details, see [Institution status details](https://plaid.com/docs/account/activity/#institution-status-details).",
  )
  .configure({ ref: 'ProductStatusBreakdown' })

export type ProductStatusBreakdown = typeof ProductStatusBreakdownSchema.infer

export const ProductStatusSchema = type(
  type({
    breakdown: ProductStatusBreakdownSchema,
    last_status_change: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) formatted timestamp of the last status change for the institution.\n',
    ),
    status: type("'HEALTHY' | 'DEGRADED' | 'DOWN'").describe(
      'This field is deprecated in favor of the `breakdown` object, which provides more granular institution health data.\n\n`HEALTHY`: the majority of requests are successful\n`DEGRADED`: only some requests are successful\n`DOWN`: all requests are failing',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'A representation of the status health of a request type. Auth requests, Balance requests, Identity requests, Investments requests, Liabilities requests, Transactions updates, Investments updates, Liabilities updates, and Item logins each have their own status object.',
  )
  .configure({ ref: 'ProductStatus' })

export type ProductStatus = typeof ProductStatusSchema.infer

export const InstitutionStatusSchema = type(
  type({
    'auth?': ProductStatusSchema,
    'health_incidents?': type(type(HealthIncidentSchema).array())
      .or('null')
      .describe('Details of recent health incidents associated with the institution.'),
    'identity?': ProductStatusSchema,
    'investments?': ProductStatusSchema,
    'investments_updates?': ProductStatusSchema,
    'item_logins?': ProductStatusSchema,
    'liabilities?': ProductStatusSchema,
    'liabilities_updates?': ProductStatusSchema,
    'transactions_updates?': ProductStatusSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    "The status of an institution is determined by the health of its Item logins, Transactions updates, Investments updates, Liabilities updates, Auth requests, Balance requests, Identity requests, Investments requests, and Liabilities requests. A login attempt is conducted during the initial Item add in Link. If there is not enough traffic to accurately calculate an institution's status, Plaid will return null rather than potentially inaccurate data.\n\nInstitution status is accessible in the Dashboard and via the API using the `/institutions/get_by_id` endpoint with the `include_status` option set to true. Note that institution status is not available in the Sandbox environment.\n",
  )
  .configure({ ref: 'InstitutionStatus' })

export type InstitutionStatus = typeof InstitutionStatusSchema.infer

export const InstitutionSchema = type({
  'auth_metadata?': AuthMetadataSchema,
  country_codes: type(CountryCodeSchema)
    .array()
    .describe('A list of the country codes supported by the institution.'),
  institution_id: type('string').describe('Unique identifier for the institution'),
  'logo?': type('string | null').describe(
    "Base64 encoded representation of the institution's logo",
  ),
  name: type('string').describe('The official name of the institution'),
  oauth: type('boolean').describe(
    'Indicates that the institution has a mandatory OAuth login flow. Note that `oauth` may be `false` even for institutions that support OAuth, if the institution is in the process of migrating to OAuth and some active Items still exist that do not use OAuth.',
  ),
  'payment_initiation_metadata?': PaymentInitiationMetadataSchema,
  'primary_color?': type('string | null').describe(
    'Hexadecimal representation of the primary color used by the institution',
  ),
  products: type(ProductsSchema)
    .array()
    .describe(
      'A list of the Plaid products supported by the institution. Note that only institutions that support Instant Auth will return `auth` in the product array; institutions that do not list `auth` may still support other Auth methods such as Instant Match or Automated Micro-deposit Verification. To identify institutions that support those methods, use the `auth_metadata` object. For more details, see [Full Auth coverage](https://plaid.com/docs/auth/coverage/).',
    ),
  routing_numbers: type('string[]').describe(
    'A partial list of routing numbers associated with the institution. This list is provided for the purpose of looking up institutions by routing number. It is not comprehensive and should never be used as a complete list of routing numbers for an institution.',
  ),
  'status?': InstitutionStatusSchema,
  'url?': type('string | null').describe("The URL for the institution's website"),
  '+': 'delete',
})
  .describe('Details relating to a specific financial institution')
  .configure({ ref: 'Institution' })

export type Institution = typeof InstitutionSchema.infer

export const TransferCapabilitiesGetRTPSchema = type({
  'credit?': type('boolean').describe(
    "When `true`, the linked Item's institution supports RTP credit transfer.",
  ),
  '+': 'delete',
})
  .describe('Contains the supported service types in RTP')
  .configure({ ref: 'TransferCapabilitiesGetRTP' })

export type TransferCapabilitiesGetRTP = typeof TransferCapabilitiesGetRTPSchema.infer

export const InstitutionSupportedNetworksSchema = type({
  rtp: TransferCapabilitiesGetRTPSchema,
  '+': 'delete',
})
  .describe("Contains the RTP network and types supported by the linked Item's institution.")
  .configure({ ref: 'InstitutionSupportedNetworks' })

export type InstitutionSupportedNetworks = typeof InstitutionSupportedNetworksSchema.infer

export const InstitutionsGetByIdRequestOptionsSchema = type({
  'include_auth_metadata?': type('boolean').describe(
    'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
  ),
  'include_optional_metadata?': type('boolean').describe(
    "When `true`, return an institution's logo, brand color, and URL. When available, the bank's logo is returned as a base64 encoded 152x152 PNG, the brand color is in hexadecimal format. The default value is `false`.\n\nNote that Plaid does not own any of the logos shared by the API and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
  ),
  'include_payment_initiation_metadata?': type('boolean').describe(
    'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
  ),
  'include_status?': type('boolean').describe(
    'If `true`, the response will include status information about the institution. Default value is `false`.',
  ),
})
  .describe(
    'Specifies optional parameters for `/institutions/get_by_id`. If provided, must not be `null`.',
  )
  .configure({ ref: 'InstitutionsGetByIdRequestOptions' })

export type InstitutionsGetByIdRequestOptions = typeof InstitutionsGetByIdRequestOptionsSchema.infer

export const InstitutionsGetByIdRequestSchema = type({
  'client_id?': APIClientIDSchema,
  country_codes: type(CountryCodeSchema)
    .array()
    .describe(
      'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    ),
  institution_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the institution to get details about'),
  'options?': InstitutionsGetByIdRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('InstitutionsGetByIdRequest defines the request schema for `/institutions/get_by_id`')
  .configure({ ref: 'InstitutionsGetByIdRequest' })

export type InstitutionsGetByIdRequest = typeof InstitutionsGetByIdRequestSchema.infer

export const InstitutionsGetByIdResponseSchema = type({
  institution: InstitutionSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('InstitutionsGetByIdResponse defines the response schema for `/institutions/get_by_id`')
  .configure({ ref: 'InstitutionsGetByIdResponse' })

export type InstitutionsGetByIdResponse = typeof InstitutionsGetByIdResponseSchema.infer

export const InstitutionsGetRequestOptionsSchema = type({
  'include_auth_metadata?': type('boolean').describe(
    'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
  ),
  'include_optional_metadata?': type('boolean').describe(
    "When `true`, return the institution's homepage URL, logo and primary brand color.\n\nNote that Plaid does not own any of the logos shared by the API, and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
  ),
  'include_payment_initiation_metadata?': type('boolean').describe(
    'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
  ),
  'oauth?': type('boolean | null').describe(
    'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
  ),
  'products?': type(type(type(ProductsSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe('Filter the Institutions based on which products they support. '),
  'routing_numbers?': type('string[] | null').describe(
    'Specify an array of routing numbers to filter institutions. The response will only return institutions that match all of the routing numbers in the array. Routing number records used for this matching are not comprehensive; failure to match a given routing number to an institution does not mean that the institution is unsupported by Plaid.',
  ),
})
  .describe('An optional object to filter `/institutions/get` results.')
  .configure({ ref: 'InstitutionsGetRequestOptions' })

export type InstitutionsGetRequestOptions = typeof InstitutionsGetRequestOptionsSchema.infer

export const InstitutionsGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  count: type('number.integer >= 1 & number.integer <= 500').describe(
    'The total number of Institutions to return.',
  ),
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard.\n\nIn API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    ),
  offset: type('number.integer >= 0').describe('The number of Institutions to skip.'),
  'options?': InstitutionsGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('InstitutionsGetRequest defines the request schema for `/institutions/get`')
  .configure({ ref: 'InstitutionsGetRequest' })

export type InstitutionsGetRequest = typeof InstitutionsGetRequestSchema.infer

export const InstitutionsGetResponseSchema = type({
  institutions: type(InstitutionSchema).array().describe('A list of Plaid institutions'),
  request_id: RequestIDSchema,
  total: type('number.integer').describe(
    'The total number of institutions available via this endpoint',
  ),
  '+': 'delete',
})
  .describe('InstitutionsGetResponse defines the response schema for `/institutions/get`')
  .configure({ ref: 'InstitutionsGetResponse' })

export type InstitutionsGetResponse = typeof InstitutionsGetResponseSchema.infer

export const InstitutionsSearchAccountFilterSchema = type({
  'credit?': type(AccountSubtypeSchema).array(),
  'depository?': type(AccountSubtypeSchema).array(),
  'investment?': type(AccountSubtypeSchema).array(),
  'loan?': type(AccountSubtypeSchema).array(),
  '+': 'delete',
})
  .describe('An account filter to apply to institutions search requests')
  .configure({ ref: 'InstitutionsSearchAccountFilter' })

export type InstitutionsSearchAccountFilter = typeof InstitutionsSearchAccountFilterSchema.infer

export const InstitutionsSearchPaymentInitiationOptionsSchema = type(
  type({
    'consent_id?': type('string | null').describe('A unique ID identifying the payment consent'),
    'payment_id?': type('string | null').describe('A unique ID identifying the payment'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Additional options that will be used to filter institutions by various Payment Initiation configurations.',
  )
  .configure({ ref: 'InstitutionsSearchPaymentInitiationOptions' })

export type InstitutionsSearchPaymentInitiationOptions =
  typeof InstitutionsSearchPaymentInitiationOptionsSchema.infer

export const InstitutionsSearchRequestOptionsSchema = type({
  'include_auth_metadata?': type('boolean | null').describe(
    'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
  ),
  'include_optional_metadata?': type('boolean').describe(
    "When true, return the institution's homepage URL, logo and primary brand color.",
  ),
  'include_payment_initiation_metadata?': type('boolean | null').describe(
    'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
  ),
  'oauth?': type('boolean | null').describe(
    'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
  ),
  'payment_initiation?': InstitutionsSearchPaymentInitiationOptionsSchema,
})
  .describe('An optional object to filter `/institutions/search` results.')
  .configure({ ref: 'InstitutionsSearchRequestOptions' })

export type InstitutionsSearchRequestOptions = typeof InstitutionsSearchRequestOptionsSchema.infer

export const InstitutionsSearchRequestSchema = type({
  'client_id?': APIClientIDSchema,
  country_codes: type(CountryCodeSchema)
    .array()
    .describe(
      'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    ),
  'options?': InstitutionsSearchRequestOptionsSchema,
  products: type(type(type(ProductsSchema).array()).and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      'Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that support those products will be returned even if `auth` is not present in their product array.',
    ),
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The search query. Institutions with names matching the query are returned'),
  'secret?': APISecretSchema,
})
  .describe('InstitutionsSearchRequest defines the request schema for `/institutions/search`')
  .configure({ ref: 'InstitutionsSearchRequest' })

export type InstitutionsSearchRequest = typeof InstitutionsSearchRequestSchema.infer

export const InstitutionsSearchResponseSchema = type({
  institutions: type(InstitutionSchema)
    .array()
    .describe('An array of institutions matching the search criteria'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('InstitutionsSearchResponse defines the response schema for `/institutions/search`')
  .configure({ ref: 'InstitutionsSearchResponse' })

export type InstitutionsSearchResponse = typeof InstitutionsSearchResponseSchema.infer

export const InvestmentAccountSubtypeStandaloneSchema = type({
  '529': type('string').describe(
    'Tax-advantaged college savings and prepaid tuition 529 plans (US)\n',
  ),
  '401a': type('string').describe('Employer-sponsored money-purchase 401(a) retirement plan (US)'),
  '401k': type('string').describe('Standard 401(k) retirement account (US)'),
  '403B': type('string').describe(
    '403(b) retirement savings account for non-profits and schools (US)',
  ),
  '457b': type('string').describe(
    'Tax-advantaged deferred-compensation 457(b) retirement plan for governments and non-profits (US)',
  ),
  brokerage: type('string').describe('Standard brokerage account'),
  'cash isa': type('string').describe(
    'Individual Savings Account (ISA) that pays interest tax-free (UK)',
  ),
  'crypto exchange': type('string').describe('Standard cryptocurrency exchange account'),
  'education savings account': type('string').describe(
    'Tax-advantaged Coverdell Education Savings Account (ESA) (US)',
  ),
  'fixed annuity': type('string').describe('Fixed annuity'),
  gic: type('string').describe('Guaranteed Investment Certificate (Canada)'),
  'health reimbursement arrangement': type('string').describe(
    'Tax-advantaged Health Reimbursement Arrangement (HRA) benefit plan (US)',
  ),
  hsa: type('string').describe(
    'Non-cash tax-advantaged medical Health Savings Account (HSA) (US)\n',
  ),
  ira: type('string').describe('Traditional Individual Retirement Account (IRA) (US)'),
  isa: type('string').describe('Non-cash Individual Savings Account (ISA) (UK)'),
  keogh: type('string').describe('Keogh self-employed retirement plan (US)'),
  lif: type('string').describe('Life Income Fund (LIF) retirement account (Canada)\n'),
  'life insurance': type('string').describe('Life insurance account'),
  lira: type('string').describe('Locked-in Retirement Account (LIRA) (Canada)'),
  lrif: type('string').describe('Locked-in Retirement Income Fund (LRIF) (Canada)'),
  lrsp: type('string').describe('Locked-in Retirement Savings Plan (Canada)'),
  'mutual fund': type('string').describe('Mutual fund account'),
  'non-custodial wallet': type('string').describe(
    'A cryptocurrency wallet where the user controls the private key',
  ),
  'non-taxable brokerage account': type('string').describe(
    'A non-taxable brokerage account that is not covered by a more specific subtype',
  ),
  other: type('string').describe('An account whose type could not be determined'),
  'other annuity': type('string').describe('An annuity account not covered by other subtypes'),
  'other insurance': type('string').describe('An insurance account not covered by other subtypes'),
  pension: type('string').describe('Standard pension account'),
  prif: type('string').describe('Prescribed Registered Retirement Income Fund (Canada)'),
  'profit sharing plan': type('string').describe(
    'Plan that gives employees share of company profits',
  ),
  qshr: type('string').describe('Qualifying share account'),
  rdsp: type('string').describe('Registered Disability Savings Plan (RSDP) (Canada)'),
  resp: type('string').describe('Registered Education Savings Plan (Canada)'),
  retirement: type('string').describe('Retirement account not covered by other subtypes'),
  rlif: type('string').describe('Restricted Life Income Fund (RLIF) (Canada)'),
  roth: type('string').describe('Roth IRA (US)'),
  'roth 401k': type('string').describe('Employer-sponsored Roth 401(k) plan (US)'),
  rrif: type('string').describe('Registered Retirement Income Fund (RRIF) (Canada)'),
  rrsp: type('string').describe(
    'Registered Retirement Savings Plan (Canadian, similar to US 401(k))',
  ),
  sarsep: type('string').describe(
    'Salary Reduction Simplified Employee Pension Plan (SARSEP), discontinued retirement plan (US)',
  ),
  'sep ira': type('string').describe(
    'Simplified Employee Pension IRA (SEP IRA), retirement plan for small businesses and self-employed (US)',
  ),
  'simple ira': type('string').describe(
    'Savings Incentive Match Plan for Employees IRA, retirement plan for small businesses (US)',
  ),
  sipp: type('string').describe('Self-Invested Personal Pension (SIPP) (UK)'),
  'stock plan': type('string').describe('Standard stock plan account'),
  tfsa: type('string').describe(
    'Tax-Free Savings Account (TFSA), a retirement plan similar to a Roth IRA (Canada)',
  ),
  trust: type('string').describe(
    'Account representing funds or assets held by a trustee for the benefit of a beneficiary. Includes both revocable and irrevocable trusts.',
  ),
  ugma: type('string').describe("'Uniform Gift to Minors Act' (brokerage account for minors, US)"),
  utma: type('string').describe(
    "'Uniform Transfers to Minors Act' (brokerage account for minors, US)\n",
  ),
  'variable annuity': type('string').describe('Tax-deferred capital accumulation annuity contract'),
})
  .describe(
    'An investment account. Supported products for `investment` accounts are: Balance and Investments. In API versions 2018-05-22 and earlier, this type is called `brokerage`.',
  )
  .configure({ ref: 'InvestmentAccountSubtypeStandalone' })

export type InvestmentAccountSubtypeStandalone =
  typeof InvestmentAccountSubtypeStandaloneSchema.infer

export const InvestmentHoldingsGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'An array of `account_id`s to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
})
  .describe(
    'An optional object to filter `/investments/holdings/get` results. If provided, must not be `null`.',
  )
  .configure({ ref: 'InvestmentHoldingsGetRequestOptions' })

export type InvestmentHoldingsGetRequestOptions =
  typeof InvestmentHoldingsGetRequestOptionsSchema.infer

export const InvestmentTransactionSubtypeSchema = type
  .enumerated(
    'account fee',
    'adjustment',
    'assignment',
    'buy',
    'buy to cover',
    'contribution',
    'deposit',
    'distribution',
    'dividend',
    'dividend reinvestment',
    'exercise',
    'expire',
    'fund fee',
    'interest',
    'interest receivable',
    'interest reinvestment',
    'legal fee',
    'loan payment',
    'long-term capital gain',
    'long-term capital gain reinvestment',
    'management fee',
    'margin expense',
    'merger',
    'miscellaneous fee',
    'non-qualified dividend',
    'non-resident tax',
    'pending credit',
    'pending debit',
    'qualified dividend',
    'rebalance',
    'return of principal',
    'request',
    'sell',
    'sell short',
    'send',
    'short-term capital gain',
    'short-term capital gain reinvestment',
    'spin off',
    'split',
    'stock distribution',
    'tax',
    'tax withheld',
    'trade',
    'transfer',
    'transfer fee',
    'trust fee',
    'unqualified gain',
    'withdrawal',
  )
  .describe(
    'For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  )
  .configure({ ref: 'InvestmentTransactionSubtype' })

export type InvestmentTransactionSubtype = typeof InvestmentTransactionSubtypeSchema.infer

export const InvestmentTransactionTypeSchema = type(
  "'buy' | 'sell' | 'cancel' | 'cash' | 'fee' | 'transfer'",
)
  .describe(
    'Value is one of the following:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cancel`: A cancellation of a pending transaction\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity which modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer\n\nFor descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  )
  .configure({ ref: 'InvestmentTransactionType' })

export type InvestmentTransactionType = typeof InvestmentTransactionTypeSchema.infer

export const InvestmentTransactionSchema = type({
  account_id: type('string').describe(
    'The `account_id` of the account against which this transaction posted.',
  ),
  amount: type('number').describe(
    'The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities.',
  ),
  'cancel_transaction_id?': type('string | null').describe(
    'A legacy field formerly used internally by Plaid to identify certain canceled transactions.',
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction.',
  ),
  fees: type('number | null').describe(
    'The combined value of all fees applied to this transaction',
  ),
  investment_transaction_id: type('string').describe(
    'The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive.',
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`.',
  ),
  name: type('string').describe('The institution’s description of the transaction.'),
  price: type('number').describe('The price of the security at which this transaction occurred.'),
  quantity: type('number').describe(
    'The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions.',
  ),
  security_id: type('string | null').describe(
    'The `security_id` to which this transaction is related.',
  ),
  subtype: InvestmentTransactionSubtypeSchema,
  type: InvestmentTransactionTypeSchema,
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  '+': 'delete',
})
  .describe('A transaction within an investment account.')
  .configure({ ref: 'InvestmentTransaction' })

export type InvestmentTransaction = typeof InvestmentTransactionSchema.infer

export const InvestmentsDefaultUpdateWebhookSchema = type({
  canceled_investments_transactions: type('number').describe(
    'The number of canceled transactions reported since the last time this webhook was fired.',
  ),
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  new_investments_transactions: type('number').describe(
    'The number of new transactions reported since the last time this webhook was fired.',
  ),
  webhook_code: type('string').describe('`DEFAULT_UPDATE`'),
  webhook_type: type('string').describe('`INVESTMENTS_TRANSACTIONS`'),
  '+': 'delete',
})
  .describe('Fired when new transactions have been detected on an investment account.')
  .configure({ ref: 'InvestmentsDefaultUpdateWebhook' })

export type InvestmentsDefaultUpdateWebhook = typeof InvestmentsDefaultUpdateWebhookSchema.infer

export const InvestmentsHoldingsGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': InvestmentHoldingsGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'InvestmentsHoldingsGetRequest defines the request schema for `/investments/holdings/get`',
  )
  .configure({ ref: 'InvestmentsHoldingsGetRequest' })

export type InvestmentsHoldingsGetRequest = typeof InvestmentsHoldingsGetRequestSchema.infer

export const SecuritySchema = type({
  close_price: type('number | null').describe(
    'Price of the security at the close of the previous trading session. Null for non-public securities.\n\nIf the security is a foreign currency this field will be updated daily and will be priced in USD.\n\nIf the security is a cryptocurrency, this field will be updated multiple times a day. As crypto prices can fluctuate quickly and data may become stale sooner than other asset classes, refer to `update_datetime` with the time when the price was last updated.\n',
  ),
  close_price_as_of: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'Date for which `close_price` is accurate. Always `null` if `close_price` is `null`.',
    ),
  cusip: type('string | null').describe(
    "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
  ),
  institution_id: type('string | null').describe(
    'If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs.',
  ),
  institution_security_id: type('string | null').describe(
    'An identifier given to the security by the institution',
  ),
  is_cash_equivalent: type('boolean | null').describe(
    'Indicates that a security is a highly liquid asset and can be treated like cash.',
  ),
  isin: type('string | null').describe(
    "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
  ),
  iso_currency_code: type('string | null').describe(
    'The ISO-4217 currency code of the price given. Always `null` if `unofficial_currency_code` is non-`null`.',
  ),
  name: type('string | null').describe(
    'A descriptive name for the security, suitable for display.',
  ),
  proxy_security_id: type('string | null').describe(
    'In certain cases, Plaid will provide the ID of another security whose performance resembles this security, typically when the original security has low volume, or when a private security can be modeled with a publicly traded security.',
  ),
  security_id: type('string').describe(
    'A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.',
  ),
  sedol: type('string | null').describe(
    '7-character SEDOL, an identifier assigned to securities in the UK.',
  ),
  ticker_symbol: type('string | null').describe(
    'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
  ),
  type: type('string | null').describe(
    'The security type of the holding. Valid security types are:\n\n`cash`: Cash, currency, and money market funds\n\n`cryptocurrency`: Digital or virtual currencies\n\n`derivative`: Options, warrants, and other derivative instruments\n\n`equity`: Domestic and foreign equities\n\n`etf`: Multi-asset exchange-traded investment funds\n\n`fixed income`: Bonds and certificates of deposit (CDs)\n\n`loan`: Loans and loan receivables\n\n`mutual fund`: Open- and closed-end vehicles pooling funds of multiple investors\n\n`other`: Unknown or other investment types',
  ),
  unofficial_currency_code: type('string | null').describe(
    'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'update_datetime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time at which `close_price` is accurate, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). Always `null` if `close_price` is `null`.',
    ),
  '+': 'delete',
})
  .describe('Contains details about a security')
  .configure({ ref: 'Security' })

export type Security = typeof SecuritySchema.infer

export const InvestmentsHoldingsGetResponseSchema = type({
  accounts: type(AccountBaseSchema).array().describe('The accounts associated with the Item'),
  holdings: type(HoldingSchema)
    .array()
    .describe(
      'The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. ',
    ),
  item: ItemSchema,
  request_id: RequestIDSchema,
  securities: type(SecuritySchema)
    .array()
    .describe('Objects describing the securities held in the accounts associated with the Item. '),
  '+': 'delete',
})
  .describe(
    'InvestmentsHoldingsGetResponse defines the response schema for `/investments/holdings/get`',
  )
  .configure({ ref: 'InvestmentsHoldingsGetResponse' })

export type InvestmentsHoldingsGetResponse = typeof InvestmentsHoldingsGetResponseSchema.infer

export const InvestmentsTransactionsGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe('An array of `account_ids` to retrieve for the Item.'),
  'count?': type('number.integer >= 1 & number.integer <= 500').describe(
    'The number of transactions to fetch.\n',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of transactions to skip when fetching transaction history',
  ),
})
  .describe(
    'An optional object to filter `/investments/transactions/get` results. If provided, must be non-`null`.',
  )
  .configure({ ref: 'InvestmentsTransactionsGetRequestOptions' })

export type InvestmentsTransactionsGetRequestOptions =
  typeof InvestmentsTransactionsGetRequestOptionsSchema.infer

export const InvestmentsTransactionsGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
  ),
  'options?': InvestmentsTransactionsGetRequestOptionsSchema,
  'secret?': APISecretSchema,
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
  ),
})
  .describe(
    'InvestmentsTransactionsGetRequest defines the request schema for `/investments/transactions/get`',
  )
  .configure({ ref: 'InvestmentsTransactionsGetRequest' })

export type InvestmentsTransactionsGetRequest = typeof InvestmentsTransactionsGetRequestSchema.infer

export const InvestmentsTransactionsGetResponseSchema = type({
  accounts: type(AccountBaseSchema)
    .array()
    .describe('The accounts for which transaction history is being fetched.'),
  investment_transactions: type(InvestmentTransactionSchema)
    .array()
    .describe('The transactions being fetched'),
  item: ItemSchema,
  request_id: RequestIDSchema,
  securities: type(SecuritySchema)
    .array()
    .describe('All securities for which there is a corresponding transaction being fetched.'),
  total_investment_transactions: type('number.integer').describe(
    'The total number of transactions available within the date range specified. If `total_investment_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
  ),
  '+': 'delete',
})
  .describe(
    'InvestmentsTransactionsGetResponse defines the response schema for `/investments/transactions/get`',
  )
  .configure({ ref: 'InvestmentsTransactionsGetResponse' })

export type InvestmentsTransactionsGetResponse =
  typeof InvestmentsTransactionsGetResponseSchema.infer

export const InvestmentsTransactionsOverrideSchema = type({
  currency: type('string').describe(
    'Either a valid `iso_currency_code` or `unofficial_currency_code`',
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Posting date for the transaction. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
  ),
  'fees?': type('number').describe('The combined value of all fees applied to this transaction.'),
  name: type('string').describe("The institution's description of the transaction."),
  price: type('number').describe('The price of the security at which this transaction occurred.'),
  quantity: type('number').describe(
    'The number of units of the security involved in this transaction. Must be positive if the type is a buy and negative if the type is a sell.',
  ),
  'security?': SecurityOverrideSchema,
  type: type('string').describe(
    'The type of the investment transaction. Possible values are:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
  ),
})
  .describe('Specify the list of investments transactions on the account.')
  .configure({ ref: 'Investments_TransactionsOverride' })

export type InvestmentsTransactionsOverride = typeof InvestmentsTransactionsOverrideSchema.infer

export const ItemAccessTokenInvalidateRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'ItemAccessTokenInvalidateRequest defines the request schema for `/item/access_token/invalidate`',
  )
  .configure({ ref: 'ItemAccessTokenInvalidateRequest' })

export type ItemAccessTokenInvalidateRequest = typeof ItemAccessTokenInvalidateRequestSchema.infer

export const ItemAccessTokenInvalidateResponseSchema = type({
  new_access_token: AccessTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ItemAccessTokenInvalidateResponse defines the response schema for `/item/access_token/invalidate`',
  )
  .configure({ ref: 'ItemAccessTokenInvalidateResponse' })

export type ItemAccessTokenInvalidateResponse = typeof ItemAccessTokenInvalidateResponseSchema.infer

export const ItemActivityListRequestSchema = type({
  'access_token?': AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'count?': 'number.integer >= 1 & number.integer <= 50',
  'cursor?': type('string').describe('Cursor used for pagination.'),
  'secret?': APISecretSchema,
})
  .describe('Request to list a historical log of user consent events.')
  .configure({ ref: 'ItemActivityListRequest' })

export type ItemActivityListRequest = typeof ItemActivityListRequestSchema.infer

export const ItemActivityListResponseSchema = type({
  activities: type(ActivitySchema).array().describe('A list of activities.'),
  'cursor?': type('string').describe('Cursor used for pagination.'),
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Describes a historical log of user consent events.')
  .configure({ ref: 'ItemActivityListResponse' })

export type ItemActivityListResponse = typeof ItemActivityListResponseSchema.infer

export const ItemApplicationListRequestSchema = type({
  'access_token?': AccessTokenNullableSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request to list connected applications for a user.')
  .configure({ ref: 'ItemApplicationListRequest' })

export type ItemApplicationListRequest = typeof ItemApplicationListRequestSchema.infer

export const ItemApplicationListResponseSchema = type({
  applications: type(ConnectedApplicationSchema)
    .array()
    .describe('A list of connected applications.'),
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Describes the connected application for a particular end user.')
  .configure({ ref: 'ItemApplicationListResponse' })

export type ItemApplicationListResponse = typeof ItemApplicationListResponseSchema.infer

export const ItemApplicationListUserAuthSchema = type(
  type({
    'fi_username_hash?': type('string | null').describe('Account username hashed by FI.'),
    'user_id?': type('string | null').describe('Account username.'),
  }),
)
  .or('null')
  .describe(
    'User authentication parameters, for clients making a request without an `access_token`. This is only allowed for select clients and will not be supported in the future. Most clients should call /item/import to obtain an access token before making a request.',
  )
  .configure({ ref: 'ItemApplicationListUserAuth' })

export type ItemApplicationListUserAuth = typeof ItemApplicationListUserAuthSchema.infer

export const ScopesContextSchema = type("'ENROLLMENT' | 'PORTAL'")
  .describe(
    'An indicator for when scopes are being updated. When scopes are updated via enrollment (i.e. OAuth), the partner must send `ENROLLMENT`. When scopes are updated in a post-enrollment view, the partner must send `PORTAL`.',
  )
  .configure({ ref: 'ScopesContext' })

export type ScopesContext = typeof ScopesContextSchema.infer

export const ScopesStateSchema = type('string')
  .describe(
    'When scopes are updated during enrollment, this field must be populated with the state sent to the partner in the OAuth Login URI. This field is required when the context is `ENROLLMENT`.',
  )
  .configure({ ref: 'ScopesState' })

export type ScopesState = typeof ScopesStateSchema.infer

export const ItemApplicationScopesUpdateRequestSchema = type({
  access_token: AccessTokenSchema,
  application_id: ApplicationIDSchema,
  'client_id?': APIClientIDSchema,
  context: ScopesContextSchema,
  scopes: ScopesSchema,
  'secret?': APISecretSchema,
  'state?': ScopesStateSchema,
})
  .describe(
    'ItemApplicationScopesUpdateRequest defines the request schema for `/item/application/scopes/update`',
  )
  .configure({ ref: 'ItemApplicationScopesUpdateRequest' })

export type ItemApplicationScopesUpdateRequest =
  typeof ItemApplicationScopesUpdateRequestSchema.infer

export const ItemApplicationScopesUpdateResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ItemApplicationScopesUpdateResponse defines the response schema for `/item/application/scopes/update`',
  )
  .configure({ ref: 'ItemApplicationScopesUpdateResponse' })

export type ItemApplicationScopesUpdateResponse =
  typeof ItemApplicationScopesUpdateResponseSchema.infer

export const ItemErrorWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  error: PlaidErrorSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`ERROR`'),
  webhook_type: type('string').describe('`ITEM`'),
  '+': 'delete',
})
  .describe(
    'Fired when an error is encountered with an Item. The error can be resolved by having the user go through Link’s update mode.',
  )
  .configure({ ref: 'ItemErrorWebhook' })

export type ItemErrorWebhook = typeof ItemErrorWebhookSchema.infer

export const ItemGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('ItemGetRequest defines the request schema for `/item/get`')
  .configure({ ref: 'ItemGetRequest' })

export type ItemGetRequest = typeof ItemGetRequestSchema.infer

export const ItemStatusInvestmentsSchema = type(
  type({
    'last_failed_update?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed investments update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
      ),
    'last_successful_update?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful investments update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
      ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Information about the last successful and failed investments update for the Item.')
  .configure({ ref: 'ItemStatusInvestments' })

export type ItemStatusInvestments = typeof ItemStatusInvestmentsSchema.infer

export const ItemStatusLastWebhookSchema = type(
  type({
    'code_sent?': type('string | null').describe('The last webhook code sent.'),
    'sent_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of when the webhook was fired.\n',
      ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Information about the last webhook fired for the Item.')
  .configure({ ref: 'ItemStatusLastWebhook' })

export type ItemStatusLastWebhook = typeof ItemStatusLastWebhookSchema.infer

export const ItemStatusTransactionsSchema = type(
  type({
    'last_failed_update?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed transactions update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
      ),
    'last_successful_update?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful transactions update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
      ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Information about the last successful and failed transactions update for the Item.')
  .configure({ ref: 'ItemStatusTransactions' })

export type ItemStatusTransactions = typeof ItemStatusTransactionsSchema.infer

export const ItemStatusSchema = type(
  type({
    'investments?': ItemStatusInvestmentsSchema,
    'last_webhook?': ItemStatusLastWebhookSchema,
    'transactions?': ItemStatusTransactionsSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe('An object with information about the status of the Item.')
  .configure({ ref: 'ItemStatus' })

export type ItemStatus = typeof ItemStatusSchema.infer

export const ItemStatusNullableSchema = type(type(ItemStatusSchema).and('unknown'))
  .or('null')
  .describe('Information about the last successful and failed transactions update for the Item.')
  .configure({ ref: 'ItemStatusNullable' })

export type ItemStatusNullable = typeof ItemStatusNullableSchema.infer

export const ItemGetResponseSchema = type({
  item: ItemSchema,
  request_id: RequestIDSchema,
  'status?': ItemStatusNullableSchema,
  '+': 'delete',
})
  .describe(
    'ItemGetResponse defines the response schema for `/item/get` and `/item/webhook/update`',
  )
  .configure({ ref: 'ItemGetResponse' })

export type ItemGetResponse = typeof ItemGetResponseSchema.infer

export const ItemImportRequestOptionsSchema = type({
  'webhook?': type('string').describe(
    'Specifies a webhook URL to associate with an Item. Plaid fires a webhook if credentials fail.\n',
  ),
})
  .describe('An optional object to configure `/item/import` request.')
  .configure({ ref: 'ItemImportRequestOptions' })

export type ItemImportRequestOptions = typeof ItemImportRequestOptionsSchema.infer

export const ItemImportRequestUserAuthSchema = type({
  auth_token: type('string').describe(
    'Authorization token Plaid will use to aggregate this user’s accounts',
  ),
  user_id: type('string').describe('Opaque user identifier'),
})
  .describe(
    'Object of user ID and auth token pair, permitting Plaid to aggregate a user’s accounts',
  )
  .configure({ ref: 'ItemImportRequestUserAuth' })

export type ItemImportRequestUserAuth = typeof ItemImportRequestUserAuthSchema.infer

export const ItemImportRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'options?': ItemImportRequestOptionsSchema,
  products: type(type(ProductsSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Array of product strings'),
  'secret?': APISecretSchema,
  user_auth: ItemImportRequestUserAuthSchema,
})
  .describe('ItemImportRequest defines the request schema for `/item/import`')
  .configure({ ref: 'ItemImportRequest' })

export type ItemImportRequest = typeof ItemImportRequestSchema.infer

export const ItemImportResponseSchema = type({
  access_token: AccessTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('ItemImportResponse defines the response schema for `/item/import`')
  .configure({ ref: 'ItemImportResponse' })

export type ItemImportResponse = typeof ItemImportResponseSchema.infer

export const ItemProductReadyWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`PRODUCT_READY`'),
  webhook_type: type('string').describe('`INCOME`'),
  '+': 'delete',
})
  .describe('Fired once Plaid calculates income from an Item.')
  .configure({ ref: 'ItemProductReadyWebhook' })

export type ItemProductReadyWebhook = typeof ItemProductReadyWebhookSchema.infer

export const ItemPublicTokenCreateRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'ItemPublicTokenCreateRequest defines the request schema for `/item/public_token/create`',
  )
  .configure({ ref: 'ItemPublicTokenCreateRequest' })

export type ItemPublicTokenCreateRequest = typeof ItemPublicTokenCreateRequestSchema.infer

export const ItemPublicTokenCreateResponseSchema = type({
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  public_token: type('string').describe(
    'A `public_token` for the particular Item corresponding to the specified `access_token`',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ItemPublicTokenCreateResponse defines the response schema for `/item/public_token/create`',
  )
  .configure({ ref: 'ItemPublicTokenCreateResponse' })

export type ItemPublicTokenCreateResponse = typeof ItemPublicTokenCreateResponseSchema.infer

export const ItemPublicTokenExchangeRequestSchema = type({
  'client_id?': APIClientIDSchema,
  public_token: type('string').describe(
    'Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/item/public_token/create`.',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'ItemPublicTokenExchangeRequest defines the request schema for `/item/public_token/exchange`',
  )
  .configure({ ref: 'ItemPublicTokenExchangeRequest' })

export type ItemPublicTokenExchangeRequest = typeof ItemPublicTokenExchangeRequestSchema.infer

export const ItemPublicTokenExchangeResponseSchema = type({
  access_token: AccessTokenSchema,
  item_id: type('string').describe(
    'The `item_id` value of the Item associated with the returned `access_token`',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ItemPublicTokenExchangeResponse defines the response schema for `/item/public_token/exchange`',
  )
  .configure({ ref: 'ItemPublicTokenExchangeResponse' })

export type ItemPublicTokenExchangeResponse = typeof ItemPublicTokenExchangeResponseSchema.infer

export const ItemRemoveRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('ItemRemoveRequest defines the request schema for `/item/remove`')
  .configure({ ref: 'ItemRemoveRequest' })

export type ItemRemoveRequest = typeof ItemRemoveRequestSchema.infer

export const ItemRemoveResponseSchema = type({ request_id: RequestIDSchema, '+': 'delete' })
  .describe('ItemRemoveResponse defines the response schema for `/item/remove`')
  .configure({ ref: 'ItemRemoveResponse' })

export type ItemRemoveResponse = typeof ItemRemoveResponseSchema.infer

export const ItemWebhookUpdateRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  'webhook?': type('string | null').describe(
    'The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`.',
  ),
})
  .describe('ItemWebhookUpdateRequest defines the request schema for `/item/webhook/update`')
  .configure({ ref: 'ItemWebhookUpdateRequest' })

export type ItemWebhookUpdateRequest = typeof ItemWebhookUpdateRequestSchema.infer

export const ItemWebhookUpdateResponseSchema = type({
  item: ItemSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('ItemWebhookUpdateResponse defines the response schema for `/item/webhook/update`')
  .configure({ ref: 'ItemWebhookUpdateResponse' })

export type ItemWebhookUpdateResponse = typeof ItemWebhookUpdateResponseSchema.infer

export const JWKPublicKeySchema = type({
  alg: type('string').describe(
    'The alg member identifies the cryptographic algorithm family used with the key.',
  ),
  created_at: type('number.integer').describe(
    'The timestamp when the key was created, in Unix time.',
  ),
  crv: type('string').describe(
    'The crv member identifies the cryptographic curve used with the key.',
  ),
  expired_at: type('number.integer | null').describe(
    'The timestamp when the key expired, in Unix time.',
  ),
  kid: type('string').describe(
    'The kid (Key ID) member can be used to match a specific key. This can be used, for instance, to choose among a set of keys within the JWK during key rollover.',
  ),
  kty: type('string').describe(
    'The kty (key type) parameter identifies the cryptographic algorithm family used with the key, such as RSA or EC.',
  ),
  use: type('string').describe(
    'The use (public key use) parameter identifies the intended use of the public key.',
  ),
  x: type('string').describe(
    "The x member contains the x coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
  ),
  y: type('string').describe(
    "The y member contains the y coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
  ),
  '+': 'delete',
})
  .describe(
    'A JSON Web Key (JWK) that can be used in conjunction with [JWT libraries](https://jwt.io/#libraries-io) to verify Plaid webhooks',
  )
  .configure({ ref: 'JWKPublicKey' })

export type JWKPublicKey = typeof JWKPublicKeySchema.infer

export const JWTHeaderSchema = type({ id: 'string', '+': 'delete' })
  .describe('A JWT Header, used for webhook validation')
  .configure({ ref: 'JWTHeader' })

export type JWTHeader = typeof JWTHeaderSchema.infer

export const LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema = type({ '[string]': 'string[]' })
  .describe(
    'An object with keys of `account_id`\'s that are mapped to their respective liabilities fields that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["past_amount_due"] }`\n',
  )
  .configure({ ref: 'LiabilitiesAccountIdsWithUpdatedLiabilities' })

export type LiabilitiesAccountIdsWithUpdatedLiabilities =
  typeof LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema.infer

export const LiabilitiesDefaultUpdateWebhookSchema = type({
  account_ids_with_new_liabilities: type('string[]').describe(
    "An array of `account_id`'s for accounts that contain new liabilities.'",
  ),
  account_ids_with_updated_liabilities: LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema,
  environment: WebhookEnvironmentValuesSchema,
  error: PlaidErrorSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`DEFAULT_UPDATE`'),
  webhook_type: type('string').describe('`LIABILITIES`'),
})
  .describe(
    'The webhook of type `LIABILITIES` and code `DEFAULT_UPDATE` will be fired when new or updated liabilities have been detected on a liabilities item.',
  )
  .configure({ ref: 'LiabilitiesDefaultUpdateWebhook' })

export type LiabilitiesDefaultUpdateWebhook = typeof LiabilitiesDefaultUpdateWebhookSchema.infer

export const LiabilitiesGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'A list of accounts to retrieve for the Item.\n\nAn error will be returned if a provided `account_id` is not associated with the Item',
  ),
})
  .describe(
    'An optional object to filter `/liabilities/get` results. If provided, `options` cannot be null.',
  )
  .configure({ ref: 'LiabilitiesGetRequestOptions' })

export type LiabilitiesGetRequestOptions = typeof LiabilitiesGetRequestOptionsSchema.infer

export const LiabilitiesGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'options?': LiabilitiesGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('LiabilitiesGetRequest defines the request schema for `/liabilities/get`')
  .configure({ ref: 'LiabilitiesGetRequest' })

export type LiabilitiesGetRequest = typeof LiabilitiesGetRequestSchema.infer

export const MortgageInterestRateSchema = type({
  percentage: type('number | null').describe(
    'Percentage value (interest rate of current mortgage, not APR) of interest payable on a loan.',
  ),
  type: type('string | null').describe('The type of interest charged (fixed or variable).'),
  '+': 'delete',
})
  .describe('Object containing metadata about the interest rate for the mortgage.')
  .configure({ ref: 'MortgageInterestRate' })

export type MortgageInterestRate = typeof MortgageInterestRateSchema.infer

export const MortgagePropertyAddressSchema = type({
  city: type('string | null').describe('The city name.'),
  country: type('string | null').describe('The ISO 3166-1 alpha-2 country code.'),
  postal_code: type('string | null').describe('The five or nine digit postal code.'),
  region: type('string | null').describe('The region or state (example "NC").'),
  street: type('string | null').describe(
    'The full street address (example "564 Main Street, Apt 15").',
  ),
  '+': 'delete',
})
  .describe('Object containing fields describing property address.')
  .configure({ ref: 'MortgagePropertyAddress' })

export type MortgagePropertyAddress = typeof MortgagePropertyAddressSchema.infer

export const MortgageLiabilitySchema = type({
  account_id: type('string').describe('The ID of the account that this liability belongs to.'),
  account_number: type('string').describe('The account number of the loan.'),
  current_late_fee: type('number | null').describe(
    'The current outstanding amount charged for late payment.',
  ),
  escrow_balance: type('number | null').describe(
    'Total amount held in escrow to pay taxes and insurance on behalf of the borrower.',
  ),
  has_pmi: type('boolean | null').describe(
    'Indicates whether the borrower has private mortgage insurance in effect.',
  ),
  has_prepayment_penalty: type('boolean | null').describe(
    'Indicates whether the borrower will pay a penalty for early payoff of mortgage.',
  ),
  interest_rate: MortgageInterestRateSchema,
  last_payment_amount: type('number | null').describe('The amount of the last payment.'),
  last_payment_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  loan_term: type('string | null').describe(
    'Full duration of mortgage as at origination (e.g. `10 year`).',
  ),
  loan_type_description: type('string | null').describe(
    'Description of the type of loan, for example `conventional`, `fixed`, or `variable`. This field is provided directly from the loan servicer and does not have an enumerated set of possible values.',
  ),
  maturity_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'Original date on which mortgage is due in full. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  next_monthly_payment: type('number | null').describe('The amount of the next payment.'),
  next_payment_due_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The due date for the next payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  origination_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  origination_principal_amount: type('number | null').describe(
    'The original principal balance of the mortgage.',
  ),
  past_due_amount: type('number | null').describe(
    'Amount of loan (principal + interest) past due for payment.',
  ),
  property_address: MortgagePropertyAddressSchema,
  ytd_interest_paid: type('number | null').describe('The year to date (YTD) interest paid.'),
  ytd_principal_paid: type('number | null').describe('The YTD principal paid.'),
  '+': 'delete',
})
  .describe('Contains details about a mortgage account.')
  .configure({ ref: 'MortgageLiability' })

export type MortgageLiability = typeof MortgageLiabilitySchema.infer

export const StudentLoanStatusSchema = type({
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date until which the loan will be in its current status. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
    ),
  type: type(
    type.enumerated(
      'cancelled',
      'charged off',
      'claim',
      'consolidated',
      'deferment',
      'delinquent',
      'discharged',
      'extension',
      'forbearance',
      'in grace',
      'in military',
      'in school',
      'not fully disbursed',
      'other',
      'paid in full',
      'refunded',
      'repayment',
      'transferred',
    ),
  )
    .or('null')
    .describe('The status type of the student loan'),
  '+': 'delete',
})
  .describe('An object representing the status of the student loan')
  .configure({ ref: 'StudentLoanStatus' })

export type StudentLoanStatus = typeof StudentLoanStatusSchema.infer

export const PSLFStatusSchema = type({
  estimated_eligibility_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The estimated date borrower will have completed 120 qualifying monthly payments. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  payments_made: type('number | null').describe(
    'The number of qualifying payments that have been made.',
  ),
  payments_remaining: type('number | null').describe(
    'The number of qualifying payments remaining.',
  ),
  '+': 'delete',
})
  .describe(
    "Information about the student's eligibility in the Public Service Loan Forgiveness program. This is only returned if the institution is FedLoan (`ins_116527`). ",
  )
  .configure({ ref: 'PSLFStatus' })

export type PSLFStatus = typeof PSLFStatusSchema.infer

export const StudentRepaymentPlanSchema = type({
  description: type('string | null').describe(
    'The description of the repayment plan as provided by the servicer.',
  ),
  type: type(
    "'extended graduated' | 'extended standard' | 'graduated' | 'income-contingent repayment' | 'income-based repayment' | 'interest-only' | 'other' | 'pay as you earn' | 'revised pay as you earn' | 'standard' | null",
  ).describe('The type of the repayment plan.'),
  '+': 'delete',
})
  .describe('An object representing the repayment plan for the student loan')
  .configure({ ref: 'StudentRepaymentPlan' })

export type StudentRepaymentPlan = typeof StudentRepaymentPlanSchema.infer

export const ServicerAddressDataSchema = type({
  city: type('string | null').describe('The full city name'),
  country: type('string | null').describe('The ISO 3166-1 alpha-2 country code'),
  postal_code: type('string | null').describe('The postal code'),
  region: type('string | null').describe('The region or state\nExample: `"NC"`'),
  street: type('string | null').describe(
    'The full street address\nExample: `"564 Main Street, APT 15"`',
  ),
  '+': 'delete',
})
  .describe(
    'The address of the student loan servicer. This is generally the remittance address to which payments should be sent.',
  )
  .configure({ ref: 'ServicerAddressData' })

export type ServicerAddressData = typeof ServicerAddressDataSchema.infer

export const StudentLoanSchema = type({
  account_id: type('string | null').describe(
    'The ID of the account that this liability belongs to.',
  ),
  account_number: type('string | null').describe(
    'The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number).',
  ),
  disbursement_dates: type(
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'The dates on which loaned funds were disbursed or will be disbursed. These are often in the past. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  expected_payoff_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the student loan is expected to be paid off. Availability for this field is limited. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  guarantor: type('string | null').describe('The guarantor of the student loan.'),
  interest_rate_percentage: type('number').describe(
    'The interest rate on the loan as a percentage.',
  ),
  is_overdue: type('boolean | null').describe(
    '`true` if a payment is currently overdue. Availability for this field is limited.',
  ),
  last_payment_amount: type('number | null').describe('The amount of the last payment.'),
  last_payment_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  last_statement_issue_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  loan_name: type('string | null').describe('The type of loan, e.g., "Consolidation Loans".'),
  loan_status: StudentLoanStatusSchema,
  minimum_payment_amount: type('number | null').describe(
    'The minimum payment due for the next billing cycle. There are some exceptions:\nSome institutions require a minimum payment across all loans associated with an account number. Our API presents that same minimum payment amount on each loan. The institutions that do this are: Great Lakes ( `ins_116861`), Firstmark (`ins_116295`), Commonbond Firstmark Services (`ins_116950`), Nelnet (`ins_116528`), EdFinancial Services (`ins_116304`), Granite State (`ins_116308`), and Oklahoma Student Loan Authority (`ins_116945`).\nFirstmark (`ins_116295` ) and Navient (`ins_116248`) will display as $0 if there is an autopay program in effect.',
  ),
  next_payment_due_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The due date for the next payment. The due date is `null` if a payment is not expected. A payment is not expected if `loan_status.type` is `deferment`, `in_school`, `consolidated`, `paid in full`, or `transferred`. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
    ),
  origination_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
    ),
  origination_principal_amount: type('number | null').describe(
    'The original principal balance of the loan.',
  ),
  outstanding_interest_amount: type('number | null').describe(
    'The total dollar amount of the accrued interest balance. For Sallie Mae ( `ins_116944`), this amount is included in the current balance of the loan, so this field will return as `null`.',
  ),
  payment_reference_number: type('string | null').describe(
    'The relevant account number that should be used to reference this loan for payments. In the majority of cases, `payment_reference_number` will match `account_number,` but in some institutions, such as Great Lakes (`ins_116861`), it will be different.',
  ),
  pslf_status: PSLFStatusSchema,
  repayment_plan: StudentRepaymentPlanSchema,
  sequence_number: type('string | null').describe(
    'The sequence number of the student loan. Heartland ECSI (`ins_116948`) does not make this field available.',
  ),
  servicer_address: ServicerAddressDataSchema,
  ytd_interest_paid: type('number | null').describe(
    'The year to date (YTD) interest paid. Availability for this field is limited.',
  ),
  ytd_principal_paid: type('number | null').describe(
    'The year to date (YTD) principal paid. Availability for this field is limited.',
  ),
  '+': 'delete',
})
  .describe('Contains details about a student loan account')
  .configure({ ref: 'StudentLoan' })

export type StudentLoan = typeof StudentLoanSchema.infer

export const LiabilitiesObjectSchema = type({
  credit: type(type(CreditCardLiabilitySchema).array())
    .or('null')
    .describe('The credit accounts returned.'),
  mortgage: type(type(MortgageLiabilitySchema).array())
    .or('null')
    .describe('The mortgage accounts returned.'),
  student: type(type(StudentLoanSchema).array())
    .or('null')
    .describe('The student loan accounts returned.'),
  '+': 'delete',
})
  .describe('An object containing liability accounts')
  .configure({ ref: 'LiabilitiesObject' })

export type LiabilitiesObject = typeof LiabilitiesObjectSchema.infer

export const LiabilitiesGetResponseSchema = type({
  accounts: type(AccountBaseSchema)
    .array()
    .describe('An array of accounts associated with the Item'),
  item: ItemSchema,
  liabilities: LiabilitiesObjectSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('LiabilitiesGetResponse defines the response schema for `/liabilities/get`')
  .configure({ ref: 'LiabilitiesGetResponse' })

export type LiabilitiesGetResponse = typeof LiabilitiesGetResponseSchema.infer

export const StudentLoanRepaymentModelSchema = type({
  non_repayment_months: type('number').describe(
    'Configures the number of months before repayment starts.',
  ),
  repayment_months: type('number').describe(
    'Configures the number of months of repayments before the loan is paid off.',
  ),
  type: type('string').describe('The only currently supported value for this field is `standard`.'),
  '+': 'delete',
})
  .describe(
    'Student loan repayment information used to configure Sandbox test data for the Liabilities product',
  )
  .configure({ ref: 'StudentLoanRepaymentModel' })

export type StudentLoanRepaymentModel = typeof StudentLoanRepaymentModelSchema.infer

export const LiabilityOverrideSchema = type({
  balance_transfer_apr: type('number').describe(
    'The balance transfer APR percentage value. Can only be set if `type` is `credit`.',
  ),
  cash_apr: type('number').describe(
    'The cash APR percentage value. Can only be set if `type` is `credit`.',
  ),
  expected_payoff_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Override the `expected_payoff_date` field. Can only be set if `type` is `student`.'),
  guarantor: type('string').describe(
    'Override the `guarantor` field. Can only be set if `type` is `student`.',
  ),
  interest_capitalization_grace_period_months: type('number').describe(
    'If set, interest capitalization begins at the given number of months after loan origination. By default interest is never capitalized. Can only be set if `type` is `student`.',
  ),
  is_federal: type('boolean').describe(
    'Override the `is_federal` field. Can only be set if `type` is `student`.',
  ),
  is_overdue: type('boolean').describe('Override the `is_overdue` field'),
  last_payment_amount: type('number').describe(
    'Override the `last_payment_amount` field. Can only be set if `type` is `credit`.',
  ),
  loan_name: type('string').describe(
    'Override the `loan_name` field. Can only be set if `type` is `student`.',
  ),
  loan_status: StudentLoanStatusSchema,
  minimum_payment_amount: type('number').describe(
    'Override the `minimum_payment_amount` field. Can only be set if `type` is `credit` or `student`.',
  ),
  nominal_apr: type('number').describe(
    'The interest rate on the loan as a percentage. Can only be set if `type` is `student`.',
  ),
  origination_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date on which the loan was initially lent, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Can only be set if `type` is `student`.',
  ),
  payment_reference_number: type('string').describe(
    'Override the `payment_reference_number` field. Can only be set if `type` is `student`.',
  ),
  principal: type('number').describe(
    'The original loan principal. Can only be set if `type` is `student`.',
  ),
  pslf_status: PSLFStatusSchema,
  purchase_apr: type('number').describe(
    'The purchase APR percentage value. For simplicity, this is the only interest rate used to calculate interest charges. Can only be set if `type` is `credit`.',
  ),
  repayment_model: StudentLoanRepaymentModelSchema,
  repayment_plan_description: type('string').describe(
    'Override the `repayment_plan.description` field. Can only be set if `type` is `student`.',
  ),
  repayment_plan_type: type('string').describe(
    'Override the `repayment_plan.type` field. Can only be set if `type` is `student`. Possible values are: `"extended graduated"`, `"extended standard"`, `"graduated"`, `"income-contingent repayment"`, `"income-based repayment"`, `"interest only"`, `"other"`, `"pay as you earn"`, `"revised pay as you earn"`, or `"standard"`.',
  ),
  sequence_number: type('string').describe(
    'Override the `sequence_number` field. Can only be set if `type` is `student`.',
  ),
  servicer_address: AddressSchema,
  special_apr: type('number').describe(
    'The special APR percentage value. Can only be set if `type` is `credit`.',
  ),
  type: type('string').describe(
    'The type of the liability object, either `credit` or `student`. Mortgages are not currently supported in the custom Sandbox.',
  ),
  '+': 'delete',
})
  .describe('Used to configure Sandbox test data for the Liabilities product')
  .configure({ ref: 'LiabilityOverride' })

export type LiabilityOverride = typeof LiabilityOverrideSchema.infer

export const LinkDeliveryVerificationStatusSchema = type(
  "'automatically_verified' | 'pending_automatic_verification' | 'pending_manual_verification' | 'manually_verified' | 'verification_expired' | 'verification_failed'",
)
  .describe("Indicates an Item's micro-deposit-based verification status.")
  .configure({ ref: 'LinkDeliveryVerificationStatus' })

export type LinkDeliveryVerificationStatus = typeof LinkDeliveryVerificationStatusSchema.infer

export const LinkDeliveryAccountSchema = type({
  'class_type?': type('string').describe(
    'If micro-deposit verification is being used, indicates whether the account being verified is a `business` or `personal` account.',
  ),
  'id?': type('string').describe('The Plaid `account_id`'),
  'mask?': type('string').describe(
    "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts. It may also not match the mask that the bank displays to the user.",
  ),
  'name?': type('string').describe('The official account name'),
  'subtype?': type('string').describe(
    'The account subtype. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
  ),
  'type?': type('string').describe(
    'The account type. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
  ),
  'verification_status?': LinkDeliveryVerificationStatusSchema,
  '+': 'delete',
})
  .describe('Information related to account attached to the connected Item')
  .configure({ ref: 'LinkDeliveryAccount' })

export type LinkDeliveryAccount = typeof LinkDeliveryAccountSchema.infer

export const LinkDeliveryInstitutionSchema = type({
  'institution_id?': type('string').describe('The Plaid institution identifier'),
  'name?': type('string').describe("The full institution name, such as 'Wells Fargo'"),
  '+': 'delete',
})
  .describe('Information related to the financial institution.')
  .configure({ ref: 'LinkDeliveryInstitution' })

export type LinkDeliveryInstitution = typeof LinkDeliveryInstitutionSchema.infer

export const LinkCallbackMetadataSchema = type({
  'accounts?': type(LinkDeliveryAccountSchema)
    .array()
    .describe(
      'A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, accounts will only include selected accounts.',
    ),
  'event_name?': type('string').describe(
    'Name of the Link callback e.g `onEvent`, `onExit`, `onSuccess`',
  ),
  'institution?': LinkDeliveryInstitutionSchema,
  'link_session_id?': type('string').describe(
    "A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround.",
  ),
  'request_id?': type('string').describe(
    'The request ID for the last request made by Link. This can be shared with Plaid Support to expedite investigation.',
  ),
  'status?': type('string').describe('Indicates where in the flow the Link user exited'),
  '+': 'delete',
})
  .describe('Information related to the callback from the hosted Link session.')
  .configure({ ref: 'LinkCallbackMetadata' })

export type LinkCallbackMetadata = typeof LinkCallbackMetadataSchema.infer

export const LinkDeliveryCallbackWebhookSchema = type({
  'error?': PlaidErrorSchema,
  link_callback_metadata: LinkCallbackMetadataSchema,
  link_delivery_session_id: type('string').describe('The ID of the link delivery session.'),
  timestamp: type('string').describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
  ),
  webhook_code: type('string').describe('`LINK_CALLBACK`'),
  webhook_type: type('string').describe('`LINK_DELIVERY`'),
  '+': 'delete',
})
  .describe(
    'Webhook containing metadata proxied over from Link callback e.g `onEvent`, `onExit`, `onSuccess`.',
  )
  .configure({ ref: 'LinkDeliveryCallbackWebhook' })

export type LinkDeliveryCallbackWebhook = typeof LinkDeliveryCallbackWebhookSchema.infer

export const LinkDeliveryDeliveryMethodSchema = type("'SMS' | 'EMAIL'")
  .describe(
    'The delivery method to be used to deliver the Link Delivery URL.\n\n`SMS`: The URL will be delivered through SMS\n\n`EMAIL`: The URL will be delivered through email',
  )
  .configure({ ref: 'LinkDeliveryDeliveryMethod' })

export type LinkDeliveryDeliveryMethod = typeof LinkDeliveryDeliveryMethodSchema.infer

export const LinkDeliveryCommunicationMethodSchema = type({
  'address?': type('string').describe('The address to deliver the Link Delivery URL'),
  'method?': LinkDeliveryDeliveryMethodSchema,
})
  .describe('The communication method containing both the type and address to send the URL.')
  .configure({ ref: 'LinkDeliveryCommunicationMethod' })

export type LinkDeliveryCommunicationMethod = typeof LinkDeliveryCommunicationMethodSchema.infer

export const LinkDeliveryCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  communication_methods: type(LinkDeliveryCommunicationMethodSchema)
    .array()
    .describe('The list of communication methods to send the Link Delivery URL to.'),
  link_token: type('string').describe(
    'A `link_token` from a previous invocation of `/link/token/create` with Link Delivery enabled.',
  ),
  'secret?': APISecretSchema,
})
  .describe('LinkDeliveryCreateRequest defines the request schema for `/link_delivery/create`')
  .configure({ ref: 'LinkDeliveryCreateRequest' })

export type LinkDeliveryCreateRequest = typeof LinkDeliveryCreateRequestSchema.infer

export const LinkDeliveryCreateResponseSchema = type({
  link_delivery_session_id: type('string').describe(
    'The ID for the Link Delivery session. Same as the `link_token` string excluding the "link-{env}-" prefix.',
  ),
  link_delivery_url: type('string').describe(
    'The URL to the Link Delivery session, which will be delivered by the specified delivery method.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('LinkDeliveryCreateResponse defines the response schema for `/link_delivery/create`')
  .configure({ ref: 'LinkDeliveryCreateResponse' })

export type LinkDeliveryCreateResponse = typeof LinkDeliveryCreateResponseSchema.infer

export const LinkDeliveryGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  link_delivery_session_id: type('string').describe(
    'The ID for the Link Delivery session from a previous invocation of `/link_delivery/create`.',
  ),
  'secret?': APISecretSchema,
})
  .describe('LinkDeliveryGetRequest defines the request schema for `/link_delivery/get`')
  .configure({ ref: 'LinkDeliveryGetRequest' })

export type LinkDeliveryGetRequest = typeof LinkDeliveryGetRequestSchema.infer

export const LinkDeliverySessionStatusSchema = type(
  "'CREATED' | 'OPENED' | 'COMPLETED' | 'EXPIRED'",
)
  .describe(
    'The status of the given Link Delivery Session.\n\n`CREATED`: The session is created but not yet accessed by the user\n\n`OPENED`: The session is opened by the user but not yet completed\n\n`COMPLETED`: The session has been completed by the user\n\n`EXPIRED`: The session has expired',
  )
  .configure({ ref: 'LinkDeliverySessionStatus' })

export type LinkDeliverySessionStatus = typeof LinkDeliverySessionStatusSchema.infer

export const LinkDeliveryGetResponseSchema = type({
  'access_tokens?': type(type(AccessTokenSchema).array())
    .or('null')
    .describe('An array of access tokens associated with the Link Delivery session.'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was completed at.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was created at.',
  ),
  'item_ids?': type(type(ItemIdSchema).array())
    .or('null')
    .describe('An array of `item_id`s associated with the Link Delivery session.'),
  request_id: RequestIDSchema,
  status: LinkDeliverySessionStatusSchema,
  '+': 'delete',
})
  .describe('LinkDeliveryGetRequest defines the response schema for `/link_delivery/get`')
  .configure({ ref: 'LinkDeliveryGetResponse' })

export type LinkDeliveryGetResponse = typeof LinkDeliveryGetResponseSchema.infer

export const LinkDeliveryWebhookCommunicationMethodSchema = type("'sms' | 'email'")
  .describe('The communication method used to deliver the hosted link session')
  .configure({ ref: 'LinkDeliveryWebhookCommunicationMethod' })

export type LinkDeliveryWebhookCommunicationMethod =
  typeof LinkDeliveryWebhookCommunicationMethodSchema.infer

export const LinkDeliveryWebhookDeliveryStatusSchema = type("'succeeded' | 'failed'")
  .describe('The status of the delivery of the hosted link to the user')
  .configure({ ref: 'LinkDeliveryWebhookDeliveryStatus' })

export type LinkDeliveryWebhookDeliveryStatus = typeof LinkDeliveryWebhookDeliveryStatusSchema.infer

export const LinkDeliveryMetadataSchema = type({
  'communication_method?': LinkDeliveryWebhookCommunicationMethodSchema,
  'delivery_status?': LinkDeliveryWebhookDeliveryStatusSchema,
  '+': 'delete',
})
  .describe('Information related to the related to the delivery of the link session to users')
  .configure({ ref: 'LinkDeliveryMetadata' })

export type LinkDeliveryMetadata = typeof LinkDeliveryMetadataSchema.infer

export const LinkOAuthCorrelationIdExchangeRequestSchema = type({
  'client_id?': APIClientIDSchema,
  link_correlation_id: type('string').describe(
    'A `link_correlation_id` from a received OAuth redirect URI callback',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'LinkOAuthCorrelationIdExchangeRequest defines the request schema for `/link/oauth/correlation_id/exchange`',
  )
  .configure({ ref: 'LinkOAuthCorrelationIdExchangeRequest' })

export type LinkOAuthCorrelationIdExchangeRequest =
  typeof LinkOAuthCorrelationIdExchangeRequestSchema.infer

export const LinkOAuthCorrelationIdExchangeResponseSchema = type({
  link_token: type('string').describe(
    'The `link_token` associated to the given `link_correlation_id`, which can be used to re-initialize Link.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'LinkOAuthCorrelationIdExchangeResponse defines the response schema for `/link/oauth/correlation_id/exchange`',
  )
  .configure({ ref: 'LinkOAuthCorrelationIdExchangeResponse' })

export type LinkOAuthCorrelationIdExchangeResponse =
  typeof LinkOAuthCorrelationIdExchangeResponseSchema.infer

export const LinkTokenAccountFiltersSchema = type({
  'credit?': CreditFilterSchema,
  'depository?': DepositoryFilterSchema,
  'investment?': InvestmentFilterSchema,
  'loan?': LoanFilterSchema,
  '+': 'delete',
})
  .describe(
    'By default, Link will provide limited account filtering: it will only display Institutions that are compatible with all products supplied in the `products` parameter of `/link/token/create`, and, if `auth` is specified in the `products` array, will also filter out accounts other than `checking` and `savings` accounts on the Account Select pane. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of accounts shown by the bank in the OAuth window.\n',
  )
  .configure({ ref: 'LinkTokenAccountFilters' })

export type LinkTokenAccountFilters = typeof LinkTokenAccountFiltersSchema.infer

export const LinkTokenCreateCreditFilterSchema = type({
  'account_subtypes?': CreditAccountSubtypesSchema,
  '+': 'delete',
})
  .describe('A filter to apply to `credit`-type accounts')
  .configure({ ref: 'LinkTokenCreateCreditFilter' })

export type LinkTokenCreateCreditFilter = typeof LinkTokenCreateCreditFilterSchema.infer

export const LinkTokenCreateDepositoryFilterSchema = type({
  'account_subtypes?': DepositoryAccountSubtypesSchema,
  '+': 'delete',
})
  .describe('A filter to apply to `depository`-type accounts')
  .configure({ ref: 'LinkTokenCreateDepositoryFilter' })

export type LinkTokenCreateDepositoryFilter = typeof LinkTokenCreateDepositoryFilterSchema.infer

export const LinkTokenCreateInstitutionDataSchema = type({
  'routing_number?': type('string').describe('The routing number of the bank to highlight.'),
})
  .describe('A map containing data used to highlight institutions in Link.')
  .configure({ ref: 'LinkTokenCreateInstitutionData' })

export type LinkTokenCreateInstitutionData = typeof LinkTokenCreateInstitutionDataSchema.infer

export const LinkTokenCreateInvestmentFilterSchema = type({
  'account_subtypes?': InvestmentAccountSubtypesSchema,
  '+': 'delete',
})
  .describe(
    'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  )
  .configure({ ref: 'LinkTokenCreateInvestmentFilter' })

export type LinkTokenCreateInvestmentFilter = typeof LinkTokenCreateInvestmentFilterSchema.infer

export const LinkTokenCreateLoanFilterSchema = type({
  'account_subtypes?': LoanAccountSubtypesSchema,
  '+': 'delete',
})
  .describe('A filter to apply to `loan`-type accounts')
  .configure({ ref: 'LinkTokenCreateLoanFilter' })

export type LinkTokenCreateLoanFilter = typeof LinkTokenCreateLoanFilterSchema.infer

export const LinkTokenCreateRequestAuthSchema = type({
  'auth_type_select_enabled?': type('boolean').describe(
    'Specifies whether Auth Type Select is enabled for the Link session, allowing the end user to choose between linking instantly or manually prior to selecting their financial institution. Note that this can only be true if `same_day_microdeposits_enabled` is set to true.',
  ),
  'automated_microdeposits_enabled?': type('boolean').describe(
    'Specifies whether the Link session is enabled for the Automated Micro-deposits flow.',
  ),
  'flow_type?': type("'FLEXIBLE_AUTH'").describe(
    'This field has been deprecated in favor of `auth_type_select_enabled`.',
  ),
  'instant_match_enabled?': type('boolean').describe(
    'Specifies whether the Link session is enabled for the Instant Match flow. As of November 2022, Instant Match will be enabled by default. Instant Match can be disabled by setting this field to `false`.',
  ),
  'same_day_microdeposits_enabled?': type('boolean').describe(
    'Specifies whether the Link session is enabled for the Same Day Micro-deposits flow.',
  ),
})
  .describe(
    'Specifies options for initializing Link for use with the Auth product. This field can be used to enable or disable extended Auth flows for the resulting Link session. Omitting any field will result in a default that can be configured by your account manager.',
  )
  .configure({ ref: 'LinkTokenCreateRequestAuth' })

export type LinkTokenCreateRequestAuth = typeof LinkTokenCreateRequestAuthSchema.infer

export const LinkTokenCreateRequestDepositSwitchSchema = type({
  deposit_switch_id: type('string').describe(
    'The `deposit_switch_id` provided by the `/deposit_switch/create` endpoint.',
  ),
})
  .describe(
    'Specifies options for initializing Link for use with the Deposit Switch (beta) product. This field is required if `deposit_switch` is included in the `products` array.',
  )
  .configure({ ref: 'LinkTokenCreateRequestDepositSwitch' })

export type LinkTokenCreateRequestDepositSwitch =
  typeof LinkTokenCreateRequestDepositSwitchSchema.infer

export const LinkTokenCreateRequestEmploymentBankIncomeSchema = type({
  days_requested: type('number.integer').describe(
    'The number of days of data to request for the Bank Employment product.',
  ),
})
  .describe(
    'Specifies options for initializing Link for use with Bank Employment. This field is required if `employment` is included in the `products` array and `bank` is specified in `employment_source_types`.',
  )
  .configure({ ref: 'LinkTokenCreateRequestEmploymentBankIncome' })

export type LinkTokenCreateRequestEmploymentBankIncome =
  typeof LinkTokenCreateRequestEmploymentBankIncomeSchema.infer

export const LinkTokenCreateRequestEmploymentSchema = type({
  'bank_employment?': LinkTokenCreateRequestEmploymentBankIncomeSchema,
  'employment_source_types?': type(EmploymentSourceTypeSchema)
    .array()
    .describe(
      'The types of source employment data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
    ),
})
  .describe(
    'Specifies options for initializing Link for use with the Employment product. This field is required if `employment` is included in the `products` array.',
  )
  .configure({ ref: 'LinkTokenCreateRequestEmployment' })

export type LinkTokenCreateRequestEmployment = typeof LinkTokenCreateRequestEmploymentSchema.infer

export const LinkTokenEUConfigSchema = type({
  'headless?': type('boolean').describe(
    'If `true`, open Link without an initial UI. Defaults to `false`.',
  ),
})
  .describe('Configuration parameters for EU flows')
  .configure({ ref: 'LinkTokenEUConfig' })

export type LinkTokenEUConfig = typeof LinkTokenEUConfigSchema.infer

export const LinkTokenCreateRequestIdentityVerificationSchema = type({
  'consent?': IdentityVerificationConsentSchema,
  'gave_consent?': IdentityVerificationConsentSchema,
  template_id: IdentityVerificationTemplateIDSchema,
})
  .describe(
    'Specifies option for initializing Link for use with the Identity Verification product.',
  )
  .configure({ ref: 'LinkTokenCreateRequestIdentityVerification' })

export type LinkTokenCreateRequestIdentityVerification =
  typeof LinkTokenCreateRequestIdentityVerificationSchema.infer

export const LinkTokenCreateRequestIncomeVerificationBankIncomeSchema = type({
  days_requested: type('number.integer').describe(
    'The number of days of data to request for the Bank Income product',
  ),
  'enable_multiple_items?': type('boolean | null').describe(
    'Whether to enable multiple Items to be added in the Link session',
  ),
})
  .describe(
    'Specifies options for initializing Link for use with Bank Income. This field is required if `income_verification` is included in the `products` array and `bank` is specified in `income_source_types`.',
  )
  .configure({ ref: 'LinkTokenCreateRequestIncomeVerificationBankIncome' })

export type LinkTokenCreateRequestIncomeVerificationBankIncome =
  typeof LinkTokenCreateRequestIncomeVerificationBankIncomeSchema.infer

export const LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema = type({
  'flow_types?': type(type(IncomeVerificationPayrollFlowTypeSchema).array())
    .or('null')
    .describe(
      'The types of payroll income verification to enable for the Link session. If none are specified, then users will see both document and digital payroll income.',
    ),
  'is_update_mode?': type('boolean').describe(
    'An identifier to indicate whether the income verification Link token will be used for an update or not',
  ),
})
  .describe('Specifies options for initializing Link for use with Payroll Income.')
  .configure({ ref: 'LinkTokenCreateRequestIncomeVerificationPayrollIncome' })

export type LinkTokenCreateRequestIncomeVerificationPayrollIncome =
  typeof LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema.infer

export const UserStatedIncomeSourceCategorySchema = type(
  "'OTHER' | 'SALARY' | 'UNEMPLOYMENT' | 'CASH' | 'GIG_ECONOMY' | 'RENTAL' | 'CHILD_SUPPORT' | 'MILITARY' | 'RETIREMENT' | 'LONG_TERM_DISABILITY' | 'BANK_INTEREST'",
)
  .describe('The income category for a specified income source')
  .configure({ ref: 'UserStatedIncomeSourceCategory' })

export type UserStatedIncomeSourceCategory = typeof UserStatedIncomeSourceCategorySchema.infer

export const UserStatedIncomeSourceFrequencySchema = type(
  "'UNKNOWN' | 'WEEKLY' | 'BIWEEKLY' | 'SEMI_MONTHLY' | 'MONTHLY'",
)
  .describe('The pay frequency of a specified income source')
  .configure({ ref: 'UserStatedIncomeSourceFrequency' })

export type UserStatedIncomeSourceFrequency = typeof UserStatedIncomeSourceFrequencySchema.infer

export const UserStatedIncomeSourcePayTypeSchema = type("'UNKNOWN' | 'GROSS' | 'NET'")
  .describe('The pay type - `GROSS`, `NET`, or `UNKNOWN` for a specified income source')
  .configure({ ref: 'UserStatedIncomeSourcePayType' })

export type UserStatedIncomeSourcePayType = typeof UserStatedIncomeSourcePayTypeSchema.infer

export const LinkTokenCreateRequestUserStatedIncomeSourceSchema = type({
  'category?': UserStatedIncomeSourceCategorySchema,
  'employer?': type('string').describe(
    'The employer corresponding to an income source specified by the user',
  ),
  'pay_annual?': type('number').describe(
    'The income amount paid annually for a specified income source',
  ),
  'pay_frequency?': UserStatedIncomeSourceFrequencySchema,
  'pay_per_cycle?': type('number').describe(
    'The income amount paid per cycle for a specified income source',
  ),
  'pay_type?': UserStatedIncomeSourcePayTypeSchema,
})
  .describe('Specifies user stated income sources for the Income product')
  .configure({ ref: 'LinkTokenCreateRequestUserStatedIncomeSource' })

export type LinkTokenCreateRequestUserStatedIncomeSource =
  typeof LinkTokenCreateRequestUserStatedIncomeSourceSchema.infer

export const LinkTokenCreateRequestIncomeVerificationSchema = type({
  'access_tokens?': type(AccessTokenSchema)
    .array()
    .describe(
      'An array of access tokens corresponding to Items that a user has previously connected with. Data from these institutions will be cross-referenced with document data received during the Document Income flow to help verify that the uploaded documents are accurate. If the `transactions` product was not initialized for these Items during link, it will be initialized after this Link session.\n\nThis field should only be used with the `payroll` income source type.',
    ),
  'asset_report_id?': type('string').describe(
    'The `asset_report_id` of an asset report associated with the user, as provided by `/asset_report/create`. Providing an `asset_report_id` is optional and can be used to verify the user through a streamlined flow. If provided, the bank linking flow will be skipped.',
  ),
  'bank_income?': LinkTokenCreateRequestIncomeVerificationBankIncomeSchema,
  'income_source_types?': type(IncomeVerificationSourceTypeSchema)
    .array()
    .describe(
      'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
    ),
  'income_verification_id?': type('string').describe(
    'The `income_verification_id` of the verification instance, as provided by `/income/verification/create`.',
  ),
  'payroll_income?': LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema,
  'precheck_id?': type('string').describe(
    'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow by streamlining the Link interface presented to the end user.',
  ),
  'stated_income_sources?': type(LinkTokenCreateRequestUserStatedIncomeSourceSchema)
    .array()
    .describe('A list of user stated income sources'),
})
  .describe(
    'Specifies options for initializing Link for use with the Income product. This field is required if `income_verification` is included in the `products` array.',
  )
  .configure({ ref: 'LinkTokenCreateRequestIncomeVerification' })

export type LinkTokenCreateRequestIncomeVerification =
  typeof LinkTokenCreateRequestIncomeVerificationSchema.infer

export const LinkTokenInvestmentsSchema = type({
  'allow_unverified_crypto_wallets?': type('boolean').describe(
    'If `true`, allow self-custody crypto wallets to be added without requiring signature verification. Defaults to `false`.',
  ),
})
  .describe('Configuration parameters for the Investments product')
  .configure({ ref: 'LinkTokenInvestments' })

export type LinkTokenInvestments = typeof LinkTokenInvestmentsSchema.infer

export const LinkTokenCreateRequestPaymentInitiationSchema = type({
  'consent_id?': type('string').describe(
    'The `consent_id` provided by the `/payment_initiation/consent/create` endpoint.',
  ),
  'payment_id?': type('string').describe(
    'The `payment_id` provided by the `/payment_initiation/payment/create` endpoint.',
  ),
})
  .describe(
    'Specifies options for initializing Link for use with the Payment Initiation (Europe) product. This field is required if `payment_initiation` is included in the `products` array. Either `payment_id` or `consent_id` must be provided.',
  )
  .configure({ ref: 'LinkTokenCreateRequestPaymentInitiation' })

export type LinkTokenCreateRequestPaymentInitiation =
  typeof LinkTokenCreateRequestPaymentInitiationSchema.infer

export const LinkTokenCreateRequestTransferSchema = type({
  'intent_id?': type('string').describe(
    'The `id` returned by the `/transfer/intent/create` endpoint.',
  ),
  'payment_profile_token?': type('string').describe(
    'The `payment_profile_token` returned by the `/payment_profile/create` endpoint.',
  ),
})
  .describe('Specifies options for initializing Link for use with the Transfer product.')
  .configure({ ref: 'LinkTokenCreateRequestTransfer' })

export type LinkTokenCreateRequestTransfer = typeof LinkTokenCreateRequestTransferSchema.infer

export const LinkTokenCreateRequestUpdateSchema = type({
  'account_selection_enabled?': type('boolean').describe(
    'If `true`, enables [update mode with Account Select](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
  ),
})
  .describe(
    'Specifies options for initializing Link for [update mode](https://plaid.com/docs/link/update-mode).',
  )
  .configure({ ref: 'LinkTokenCreateRequestUpdate' })

export type LinkTokenCreateRequestUpdate = typeof LinkTokenCreateRequestUpdateSchema.infer

export const LinkTokenCreateRequestUserSchema = type({
  'address?': UserAddressSchema,
  client_user_id: type('string').describe(
    'A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in the Plaid Dashboard.',
  ),
  'date_of_birth?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('To be provided in the format "yyyy-mm-dd". Not currently used.'),
  'email_address?': type('string').describe(
    "The user's email address. This field is optional, but required to enable the [pre-authenticated returning user flow](https://plaid.com/docs/link/returning-user/#pre-authenticated-rux).",
  ),
  'email_address_verified_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time the email address was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for an email address that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`',
    ),
  'id_number?': UserIDNumberSchema,
  'legal_name?': type('string').describe(
    "The user's full legal name, used for [micro-deposit based verification flows](https://plaid.com/docs/auth/coverage/). For a small number of customers on legacy flows, providing this field is required to enable micro-deposit-based flows. For all other customers, this field is optional, but providing the user's name in this field when using micro-deposit-based verification will enable certain risk checks and can reduce micro-deposit fraud.",
  ),
  'name?': type(UserNameSchema).and(
    type('unknown').describe(
      "The user's full name. Optional if using the [Identity Verification](https://plaid.com/docs/api/products/identity-verification) product; if not using Identity Verification, this field is not allowed. Users will not be asked for their name when this field is provided.",
    ),
  ),
  'phone_number?': type('string').describe(
    "The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. This field is optional, but required to enable the [returning user experience](https://plaid.com/docs/link/returning-user).",
  ),
  'phone_number_verified_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time the phone number was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for a phone number that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`\n',
    ),
  'ssn?': type('string').describe(
    'To be provided in the format "ddd-dd-dddd". Not currently used.',
  ),
})
  .describe(
    'An object specifying information about the end user who will be linking their account.',
  )
  .configure({ ref: 'LinkTokenCreateRequestUser' })

export type LinkTokenCreateRequestUser = typeof LinkTokenCreateRequestUserSchema.infer

export const LinkTokenCreateRequestSchema = type({
  'access_token?': type('string').describe(
    'The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-day (manual) Micro-deposit flow, or (optionally) when initializing Link for a returning user as part of the Transfer UI flow.',
  ),
  'account_filters?': LinkTokenAccountFiltersSchema,
  'additional_consented_products?': type(ProductsSchema)
    .array()
    .describe(
      '(Beta) This field has no effect unless you are participating in the Product Scope Transparency beta program.\nList of additional Plaid product(s) you wish to collect consent for. These products will not be billed until you start using them by calling the relevant endpoints.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically have consent collected.\n\nInstitutions that do not support these products will still be shown in Link',
    ),
  'android_package_name?': type('string').describe(
    "The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. When creating a `link_token` for initializing Link on other platforms, this field must be left blank. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). ",
  ),
  'auth?': LinkTokenCreateRequestAuthSchema,
  'client_id?': APIClientIDSchema,
  client_name: type('string').describe(
    'The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead.',
  ),
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see https://plaid.com/global/.\n\nIf Link is launched with multiple country codes, only products that you are enabled for in all countries will be used by Link. Note that while all countries are enabled by default in Sandbox and Development, in Production only US and Canada are enabled by default. To gain access to European institutions in the Production environment, [file a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access) via the Plaid dashboard. If you initialize with a European country code, your users will see the European consent panel during the Link flow.\n\nIf using a Link customization, make sure the country codes in the customization match those specified in `country_codes`. If both `country_codes` and a Link customization are used, the value in `country_codes` may override the value in the customization.\n\nIf using the Auth features Instant Match, Same-day Micro-deposits, or Automated Micro-deposits, `country_codes` must be set to `['US']`.",
    ),
  'deposit_switch?': LinkTokenCreateRequestDepositSwitchSchema,
  'employment?': LinkTokenCreateRequestEmploymentSchema,
  'eu_config?': LinkTokenEUConfigSchema,
  'identity_verification?': LinkTokenCreateRequestIdentityVerificationSchema,
  'income_verification?': LinkTokenCreateRequestIncomeVerificationSchema,
  'institution_data?': LinkTokenCreateInstitutionDataSchema,
  'institution_id?': type('string').describe(
    'Used for certain Europe-only configurations, as well as certain legacy use cases in other regions.',
  ),
  'investments?': LinkTokenInvestmentsSchema,
  language: type('string').describe(
    "The language that Link should be displayed in.\n\nSupported languages are:\n- Danish (`'da'`)\n- Dutch (`'nl'`)\n- English (`'en'`)\n- Estonian (`'et'`)\n- French (`'fr'`)\n- German (`'de'`)\n- Italian (`'it'`)\n- Latvian (`'lv'`)\n- Lithuanian (`'lt'`)\n- Norwegian (`'no'`)\n- Polish (`'po'`)\n- Romanian (`'ro'`)\n- Spanish (`'es'`)\n- Swedish (`'se'`)\n\nWhen using a Link customization, the language configured here must match the setting in the customization, or the customization will not be applied.",
  ),
  'link_customization_name?': type('string').describe(
    'The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in the customization should match the country codes selected via `country_codes`.',
  ),
  'payment_initiation?': LinkTokenCreateRequestPaymentInitiationSchema,
  'products?': type(ProductsSchema)
    .array()
    .describe(
      'List of Plaid product(s) you wish to use. If launching Link in update mode, should be omitted; required otherwise.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically be initialized when any other product is initialized.\n\nThe products specified here will determine which institutions will be available to your users in Link. Only institutions that support *all* requested products can be selected; a if a user attempts to select an institution that does not support a listed product, a "Connectivity not supported" error message will appear in Link. To maximize the number of institutions available, initialize Link with the minimal product set required for your use case. Additional products can be added after Link initialization by calling the relevant endpoints. For details and exceptions, see [Choosing when to initialize products](https://plaid.com/docs/link/initializing-products/).\n\nNote that, unless you have opted to disable Instant Match support, institutions that support Instant Match will also be shown in Link if `auth` is specified as a product, even though these institutions do not contain `auth` in their product array.\n\nIn Production, you will be billed for each product that you specify when initializing Link. Note that a product cannot be removed from an Item once the Item has been initialized with that product. To stop billing on an Item for subscription-based products, such as Liabilities, Investments, and Transactions, remove the Item via `/item/remove`.',
    ),
  'redirect_uri?': type('string').describe(
    'A URI indicating the destination where a user should be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. The `redirect_uri` should not contain any query parameters. When used in Production or Development, must be an https URI. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. If `android_package_name` is specified, this field should be left blank.  Note that any redirect URI must also be added to the Allowed redirect URIs list in the [developer dashboard](https://dashboard.plaid.com/team/api).',
  ),
  'secret?': APISecretSchema,
  'transfer?': LinkTokenCreateRequestTransferSchema,
  'update?': LinkTokenCreateRequestUpdateSchema,
  user: LinkTokenCreateRequestUserSchema,
  'user_token?': type('string').describe(
    'A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user.',
  ),
  'webhook?': type('string').describe('The destination URL to which any webhooks should be sent.'),
})
  .describe('LinkTokenCreateRequest defines the request schema for `/link/token/create`')
  .configure({ ref: 'LinkTokenCreateRequest' })

export type LinkTokenCreateRequest = typeof LinkTokenCreateRequestSchema.infer

export const LinkTokenCreateRequestAccountSubtypesSchema = type({
  'credit?': LinkTokenCreateCreditFilterSchema,
  'depository?': LinkTokenCreateDepositoryFilterSchema,
  'investment?': LinkTokenCreateInvestmentFilterSchema,
  'loan?': LinkTokenCreateLoanFilterSchema,
})
  .describe(
    'By default, Link will only display account types that are compatible with all products supplied in the `products` parameter of `/link/token/create`. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link.\n\nFor a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of institutions or accounts shown by the bank in the OAuth window.\n',
  )
  .configure({ ref: 'LinkTokenCreateRequestAccountSubtypes' })

export type LinkTokenCreateRequestAccountSubtypes =
  typeof LinkTokenCreateRequestAccountSubtypesSchema.infer

export const LinkTokenCreateResponseSchema = type({
  expiration: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The expiration date for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours. A `link_token` created for an existing Item (such as when updating an existing `access_token` by launching Link in update mode) expires after 30 minutes.',
  ),
  link_token: type('string').describe(
    'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('LinkTokenCreateResponse defines the response schema for `/link/token/create`')
  .configure({ ref: 'LinkTokenCreateResponse' })

export type LinkTokenCreateResponse = typeof LinkTokenCreateResponseSchema.infer

export const LinkTokenGetMetadataResponseSchema = type({
  'account_filters?': AccountFiltersResponseSchema,
  client_name: type('string | null').describe(
    'The `client_name` specified in the `/link/token/create` call.',
  ),
  country_codes: type(CountryCodeSchema)
    .array()
    .describe('The `country_codes` specified in the `/link/token/create` call.'),
  initial_products: type(ProductsSchema)
    .array()
    .describe('The `products` specified in the `/link/token/create` call.'),
  'institution_data?': LinkTokenCreateInstitutionDataSchema,
  language: type('string | null').describe(
    'The `language` specified in the `/link/token/create` call.',
  ),
  redirect_uri: type('string | null').describe(
    'The `redirect_uri` specified in the `/link/token/create` call.',
  ),
  webhook: type('string | null').describe(
    'The `webhook` specified in the `/link/token/create` call.',
  ),
  '+': 'delete',
})
  .describe(
    'An object specifying the arguments originally provided to the `/link/token/create` call.',
  )
  .configure({ ref: 'LinkTokenGetMetadataResponse' })

export type LinkTokenGetMetadataResponse = typeof LinkTokenGetMetadataResponseSchema.infer

export const LinkTokenGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  link_token: type('string').describe(
    'A `link_token` from a previous invocation of `/link/token/create`',
  ),
  'secret?': APISecretSchema,
})
  .describe('LinkTokenGetRequest defines the request schema for `/link/token/get`')
  .configure({ ref: 'LinkTokenGetRequest' })

export type LinkTokenGetRequest = typeof LinkTokenGetRequestSchema.infer

export const LinkTokenGetResponseSchema = type({
  created_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The creation timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    ),
  expiration: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The expiration timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    ),
  link_token: type('string').describe(
    'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
  ),
  metadata: LinkTokenGetMetadataResponseSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('LinkTokenGetResponse defines the response schema for `/link/token/get`')
  .configure({ ref: 'LinkTokenGetResponse' })

export type LinkTokenGetResponse = typeof LinkTokenGetResponseSchema.infer

export const LinkUserDeliveryStatusWebhookSchema = type({
  link_delivery_metadata: LinkDeliveryMetadataSchema,
  link_delivery_session_id: type('string').describe('The ID of the link delivery session.'),
  timestamp: type('string').describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
  ),
  webhook_code: type('string').describe('`DELIVERY_STATUS`'),
  webhook_type: type('string').describe('`LINK_DELIVERY`'),
  '+': 'delete',
})
  .describe(
    'Webhook indicating that the status of the delivery of the hosted link session to a user',
  )
  .configure({ ref: 'LinkUserDeliveryStatusWebhook' })

export type LinkUserDeliveryStatusWebhook = typeof LinkUserDeliveryStatusWebhookSchema.infer

export const LoanAccountSchema = type({
  auto: type('string').describe('Auto loan'),
  business: type('string').describe('Business loan'),
  commercial: type('string').describe('Commercial loan'),
  construction: type('string').describe('Construction loan'),
  consumer: type('string').describe('Consumer loan'),
  'home equity': type('string').describe('Home Equity Line of Credit (HELOC)'),
  'line of credit': type('string').describe('Pre-approved line of credit'),
  loan: type('string').describe('General loan'),
  mortgage: type('string').describe('Mortgage loan'),
  other: type('string').describe('Other loan type or unknown loan type'),
  overdraft: type('string').describe(
    'Pre-approved overdraft account, usually tied to a checking account',
  ),
  student: type('string').describe('Student loan'),
})
  .describe(
    'A loan type account. Supported products for `loan` accounts are: Balance, Liabilities, and Transactions.',
  )
  .configure({ ref: 'LoanAccount' })

export type LoanAccount = typeof LoanAccountSchema.infer

export const MFASchema = type({
  question_rounds: type('number').describe(
    'Number of rounds of questions. Required if value of `type` is `questions`. ',
  ),
  questions_per_round: type('number').describe(
    'Number of questions per round. Required if value of `type` is `questions`. If value of type is `selections`, default value is 2.',
  ),
  selection_rounds: type('number').describe(
    'Number of rounds of selections, used if `type` is `selections`. Defaults to 1.',
  ),
  selections_per_question: type('number').describe(
    'Number of available answers per question, used if `type` is `selection`. Defaults to 2.\n',
  ),
  type: type('string').describe(
    'Possible values are `device`, `selections`, or `questions`.\n\nIf value is `device`, the MFA answer is `1234`.\n\nIf value is `selections`, the MFA answer is always the first option.\n\nIf value is `questions`, the MFA answer is  `answer_<i>_<j>` for the j-th question in the i-th round, starting from 0. For example, the answer to the first question in the second round is `answer_1_0`.',
  ),
  '+': 'delete',
})
  .describe('Specifies the multi-factor authentication settings to use with this test account')
  .configure({ ref: 'MFA' })

export type MFA = typeof MFASchema.infer

export const MetaSchema = type({
  limit: type('number').describe("The account's limit"),
  mask: type('string')
    .and(/^[A-Za-z0-9]{2,4}$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      "The account's mask. Should be a string of 2-4 alphanumeric characters. This allows you to model a mask which does not match the account number (such as with a virtual account number).",
    ),
  name: type('string').describe("The account's name"),
  official_name: type('string').describe("The account's official name"),
  '+': 'delete',
})
  .describe('Allows specifying the metadata of the test account')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const NewAccountsAvailableWebhookSchema = type({
  'environment?': WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  'item_id?': ItemIdSchema,
  'webhook_code?': type('string').describe('`NEW_ACCOUNTS_AVAILABLE`'),
  'webhook_type?': type('string').describe('`ITEM`'),
})
  .describe(
    'Fired when Plaid detects a new account for Items created or updated with [Account Select v2](https://plaid.com/docs/link/customization/#account-select). Upon receiving this webhook, you can prompt your users to share new accounts with you through [Account Select v2 update mode](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
  )
  .configure({ ref: 'NewAccountsAvailableWebhook' })

export type NewAccountsAvailableWebhook = typeof NewAccountsAvailableWebhookSchema.infer

export const NumbersSchema = type({
  'account?': type('string').describe('Will be used for the account number.'),
  'ach_routing?': type('string').describe('Must be a valid ACH routing number.'),
  'ach_wire_routing?': type('string').describe('Must be a valid wire transfer routing number.'),
  'bacs_sort_code?': type('string').describe('BACS sort code'),
  'eft_branch?': type('string').describe(
    'EFT branch number. Must be specified alongside `eft_institution`.',
  ),
  'eft_institution?': type('string').describe(
    'EFT institution number. Must be specified alongside `eft_branch`.',
  ),
  'international_bic?': type('string').describe(
    'Bank identifier code (BIC). Must be specified alongside `international_iban`.',
  ),
  'international_iban?': type('string').describe(
    'International bank account number (IBAN). If no account number is specified via `account`, will also be used as the account number by default. Must be specified alongside `international_bic`.',
  ),
  '+': 'delete',
})
  .describe(
    'Account and bank identifier number data used to configure the test account. All values are optional.',
  )
  .configure({ ref: 'Numbers' })

export type Numbers = typeof NumbersSchema.infer

export const NumbersACHNullableSchema = type(type(NumbersACHSchema).and('unknown'))
  .or('null')
  .describe(
    'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  )
  .configure({ ref: 'NumbersACHNullable' })

export type NumbersACHNullable = typeof NumbersACHNullableSchema.infer

export const NumbersBACSNullableSchema = type(type(NumbersBACSSchema).and('unknown'))
  .or('null')
  .describe('Identifying information for transferring money to or from a UK bank account via BACS.')
  .configure({ ref: 'NumbersBACSNullable' })

export type NumbersBACSNullable = typeof NumbersBACSNullableSchema.infer

export const NumbersEFTNullableSchema = type(type(NumbersEFTSchema).and('unknown'))
  .or('null')
  .describe(
    'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  )
  .configure({ ref: 'NumbersEFTNullable' })

export type NumbersEFTNullable = typeof NumbersEFTNullableSchema.infer

export const NumbersIBANSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe('International Bank Account Number (IBAN).')
  .configure({ ref: 'NumbersIBAN' })

export type NumbersIBAN = typeof NumbersIBANSchema.infer

export const NumbersIBANNullableSchema = type(NumbersIBANSchema)
  .or('null')
  .describe('International Bank Account Number (IBAN).')
  .configure({ ref: 'NumbersIBANNullable' })

export type NumbersIBANNullable = typeof NumbersIBANNullableSchema.infer

export const NumbersInternationalIBANSchema = type(
  type({
    bic: type('string')
      .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
      .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
      .describe('The Business Identifier Code, also known as SWIFT code, for this bank account.'),
    iban: NumbersIBANSchema,
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Account numbers using the International Bank Account Number and BIC/SWIFT code format.',
  )
  .configure({ ref: 'NumbersInternationalIBAN' })

export type NumbersInternationalIBAN = typeof NumbersInternationalIBANSchema.infer

export const NumbersInternationalNullableSchema = type(
  type(NumbersInternationalSchema).and('unknown'),
)
  .or('null')
  .describe(
    'Identifying information for transferring money to or from an international bank account via wire transfer.',
  )
  .configure({ ref: 'NumbersInternationalNullable' })

export type NumbersInternationalNullable = typeof NumbersInternationalNullableSchema.infer

export const OriginatorSchema = type({
  client_id: type('string').describe('Originator’s client ID.'),
  transfer_diligence_status: TransferDiligenceStatusSchema,
  '+': 'delete',
})
  .describe('Originator and their status.')
  .configure({ ref: 'Originator' })

export type Originator = typeof OriginatorSchema.infer

export const OverrideAccountTypeSchema = type(
  "'investment' | 'credit' | 'depository' | 'loan' | 'payroll' | 'other'",
)
  .describe(
    '`investment:` Investment account.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`payroll:` Payroll account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  )
  .configure({ ref: 'OverrideAccountType' })

export type OverrideAccountType = typeof OverrideAccountTypeSchema.infer

export const OwnerOverrideSchema = type({
  addresses: type(AddressSchema)
    .array()
    .describe('Data about the various addresses associated with the account.'),
  emails: type(EmailSchema)
    .array()
    .describe('A list of email addresses associated with the account.'),
  names: type('string[]').describe(
    'A list of names associated with the account by the financial institution. These should always be the names of individuals, even for business accounts. Note that the same name data will be used for all accounts associated with an Item.',
  ),
  phone_numbers: type(PhoneNumberSchema)
    .array()
    .describe('A list of phone numbers associated with the account.'),
  '+': 'delete',
})
  .describe(
    'Data about the owner or owners of an account. Any fields not specified will be filled in with default Sandbox information.',
  )
  .configure({ ref: 'OwnerOverride' })

export type OwnerOverride = typeof OwnerOverrideSchema.infer

export const TransactionOverrideSchema = type({
  amount: type('number').describe('The transaction amount. Can be negative.'),
  'currency?': type('string').describe('The ISO-4217 format currency code for the transaction.'),
  date_posted: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Posted dates in the past or present will result in posted transactions; posted dates in the future will result in pending transactions.',
  ),
  date_transacted: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Transactions in Sandbox will move from pending to posted once their transaction date has been reached. If a `date_transacted` is not provided by the institution, a transaction date may be available in the [`authorized_date`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-authorized-date) field.',
  ),
  description: type('string').describe('The transaction description.'),
  '+': 'delete',
})
  .describe(
    'Data to populate as test transaction data. If not specified, random transactions will be generated instead.',
  )
  .configure({ ref: 'TransactionOverride' })

export type TransactionOverride = typeof TransactionOverrideSchema.infer

export const OverrideAccountsSchema = type({
  currency: type('string').describe(
    'ISO-4217 currency code. If provided, the account will be denominated in the given currency. Transactions will also be in this currency by default.',
  ),
  force_available_balance: type('number').describe(
    'If provided, the account will always have this amount as its  available balance, regardless of current balance or changes in transactions over time.',
  ),
  'holdings?': HoldingsOverrideSchema,
  identity: OwnerOverrideSchema,
  'income?': IncomeOverrideSchema,
  inflow_model: InflowModelSchema,
  'investment_transactions?': InvestmentsTransactionsOverrideSchema,
  liability: LiabilityOverrideSchema,
  meta: MetaSchema,
  numbers: NumbersSchema,
  starting_balance: type('number').describe(
    'If provided, the account will start with this amount as the current balance.\n',
  ),
  subtype: AccountSubtypeSchema,
  transactions: type(TransactionOverrideSchema)
    .array()
    .describe('Specify the list of transactions on the account.'),
  type: OverrideAccountTypeSchema,
  '+': 'delete',
})
  .describe(
    'Data to use to set values of test accounts. Some values cannot be specified in the schema and will instead will be calculated from other test data in order to achieve more consistent, realistic test data.',
  )
  .configure({ ref: 'OverrideAccounts' })

export type OverrideAccounts = typeof OverrideAccountsSchema.infer

export const PartnerEndCustomerAddressSchema = type({
  'city?': 'string',
  'country_code?': type('string').describe('ISO-3166-1 alpha-2 country code standard.'),
  'postal_code?': 'string',
  'region?': 'string',
  'street?': 'string',
  '+': 'delete',
})
  .describe("The end customer's address.")
  .configure({ ref: 'PartnerEndCustomerAddress' })

export type PartnerEndCustomerAddress = typeof PartnerEndCustomerAddressSchema.infer

export const PartnerEndCustomerAssetsUnderManagementSchema = type({
  amount: 'number',
  iso_currency_code: 'string',
  '+': 'delete',
})
  .describe(
    'Assets under management for the given end customer. Required for end customers with monthly service commitments.',
  )
  .configure({ ref: 'PartnerEndCustomerAssetsUnderManagement' })

export type PartnerEndCustomerAssetsUnderManagement =
  typeof PartnerEndCustomerAssetsUnderManagementSchema.infer

export const PartnerEndCustomerBillingContactSchema = type({
  'email?': 'string',
  'family_name?': 'string',
  'given_name?': 'string',
  '+': 'delete',
})
  .describe(
    "The billing contact for the end customer. Defaults to partner's technical contact if omitted.",
  )
  .configure({ ref: 'PartnerEndCustomerBillingContact' })

export type PartnerEndCustomerBillingContact = typeof PartnerEndCustomerBillingContactSchema.infer

export const PartnerEndCustomerCustomerSupportInfoSchema = type({
  'contact_url?': 'string',
  'email?': 'string',
  'link_update_url?': 'string',
  'phone_number?': 'string',
  '+': 'delete',
})
  .describe(
    "This information is public. Users of your app will see this information when managing connections between your app and their bank accounts in Plaid Portal. Defaults to partner's customer support info if omitted.",
  )
  .configure({ ref: 'PartnerEndCustomerCustomerSupportInfo' })

export type PartnerEndCustomerCustomerSupportInfo =
  typeof PartnerEndCustomerCustomerSupportInfoSchema.infer

export const PartnerEndCustomerTechnicalContactSchema = type({
  'email?': 'string',
  'family_name?': 'string',
  'given_name?': 'string',
  '+': 'delete',
})
  .describe(
    "The technical contact for the end customer. Defaults to partner's technical contact if omitted.",
  )
  .configure({ ref: 'PartnerEndCustomerTechnicalContact' })

export type PartnerEndCustomerTechnicalContact =
  typeof PartnerEndCustomerTechnicalContactSchema.infer

export const PartnerCustomerCreateRequestSchema = type({
  address: PartnerEndCustomerAddressSchema,
  application_name: type('string').describe(
    "The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow.",
  ),
  'assets_under_management?': PartnerEndCustomerAssetsUnderManagementSchema,
  'billing_contact?': PartnerEndCustomerBillingContactSchema,
  'client_id?': APIClientIDSchema,
  company_name: type('string').describe(
    'The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users.',
  ),
  'create_link_customization?': type('boolean').describe(
    "If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information.",
  ),
  'customer_support_info?': PartnerEndCustomerCustomerSupportInfoSchema,
  is_bank_addendum_completed: type('boolean').describe(
    'Denotes whether the partner has forwarded the Plaid bank addendum to the end customer.',
  ),
  is_diligence_attested: type('boolean').describe(
    'Denotes whether or not the partner has completed attestation of diligence for the end customer to be created.',
  ),
  legal_entity_name: type('string').describe(
    "The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users.",
  ),
  'logo?': type('string').describe(
    "Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, a stock logo will be used.",
  ),
  products: type(ProductsSchema)
    .array()
    .describe('The products to be enabled for the end customer.'),
  'redirect_uris?': type('string[]').describe(
    "A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. URIs should not contain any query parameters. When used in Production or Development, URIs must use https. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard.",
  ),
  'secret?': APISecretSchema,
  'technical_contact?': PartnerEndCustomerTechnicalContactSchema,
  website: type('string').describe("The end customer's website."),
})
  .describe('Request schema for `/partner/customer/create`.')
  .configure({ ref: 'PartnerCustomerCreateRequest' })

export type PartnerCustomerCreateRequest = typeof PartnerCustomerCreateRequestSchema.infer

export const PartnerEndCustomerStatusSchema = type(
  "'UNDER_REVIEW' | 'PENDING_ENABLEMENT' | 'ACTIVE' | 'DENIED'",
)
  .describe(
    'The status of the given end customer.\n\n`UNDER_REVIEW`: The end customer has been created and enabled in the non-Production environments. The end customer must be manually reviewed by the Plaid team before it can be enabled in production, at which point its status will automatically transition to `PENDING_ENABLEMENT` or `DENIED`.\n\n`PENDING_ENABLEMENT`: The end customer is ready to be enabled in the Production environment. Call the `/partner/customer/enable` endpoint to enable the end customer in Production.\n\n`ACTIVE`: The end customer has been enabled in all environments.\n\n`DENIED`: The end customer has been created and enabled in the non-Production environments, but it did not pass review by the Plaid team and therefore cannot be enabled in the Production environment. Talk to your Account Manager for more information.',
  )
  .configure({ ref: 'PartnerEndCustomerStatus' })

export type PartnerEndCustomerStatus = typeof PartnerEndCustomerStatusSchema.infer

export const PartnerEndCustomerSchema = type({
  'client_id?': 'string',
  'company_name?': 'string',
  'status?': PartnerEndCustomerStatusSchema,
  '+': 'delete',
})
  .describe('The details for an end customer.')
  .configure({ ref: 'PartnerEndCustomer' })

export type PartnerEndCustomer = typeof PartnerEndCustomerSchema.infer

export const PartnerEndCustomerSecretsSchema = type({
  'development?': type('string').describe(
    "The end customer's secret key for the Development environment.",
  ),
  'sandbox?': type('string').describe("The end customer's secret key for the Sandbox environment."),
  '+': 'delete',
})
  .describe('The secrets for the newly created end customer in non-Production environments.')
  .configure({ ref: 'PartnerEndCustomerSecrets' })

export type PartnerEndCustomerSecrets = typeof PartnerEndCustomerSecretsSchema.infer

export const PartnerEndCustomerWithSecretsSchema = type(PartnerEndCustomerSchema)
  .and(type({ 'secrets?': PartnerEndCustomerSecretsSchema }))
  .describe(
    'The details for the newly created end customer, including secrets for non-Production environments.',
  )
  .configure({ ref: 'PartnerEndCustomerWithSecrets' })

export type PartnerEndCustomerWithSecrets = typeof PartnerEndCustomerWithSecretsSchema.infer

export const PartnerCustomerCreateResponseSchema = type({
  'end_customer?': PartnerEndCustomerWithSecretsSchema,
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Response schema for `/partner/customer/create`.')
  .configure({ ref: 'PartnerCustomerCreateResponse' })

export type PartnerCustomerCreateResponse = typeof PartnerCustomerCreateResponseSchema.infer

export const PartnerCustomerEnableRequestSchema = type({
  'client_id?': APIClientIDSchema,
  end_customer_client_id: 'string',
  'secret?': APISecretSchema,
})
  .describe('Request schema for `/partner/customer/enable`.')
  .configure({ ref: 'PartnerCustomerEnableRequest' })

export type PartnerCustomerEnableRequest = typeof PartnerCustomerEnableRequestSchema.infer

export const PartnerCustomerEnableResponseSchema = type({
  'production_secret?': type('string').describe(
    "The end customer's secret key for the Production environment.",
  ),
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Response schema for `/partner/customer/enable`.')
  .configure({ ref: 'PartnerCustomerEnableResponse' })

export type PartnerCustomerEnableResponse = typeof PartnerCustomerEnableResponseSchema.infer

export const PartnerCustomerGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  end_customer_client_id: 'string',
  'secret?': APISecretSchema,
})
  .describe('Request schema for `/partner/customer/get`.')
  .configure({ ref: 'PartnerCustomerGetRequest' })

export type PartnerCustomerGetRequest = typeof PartnerCustomerGetRequestSchema.infer

export const PartnerCustomerGetResponseSchema = type({
  'end_customer?': PartnerEndCustomerSchema,
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Response schema for `/partner/customer/get`.')
  .configure({ ref: 'PartnerCustomerGetResponse' })

export type PartnerCustomerGetResponse = typeof PartnerCustomerGetResponseSchema.infer

export const PartnerCustomerOAuthInstitutionsGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  end_customer_client_id: 'string',
  'secret?': APISecretSchema,
})
  .describe('Request schema for `/partner/customer/oauth_institutions/get`.')
  .configure({ ref: 'PartnerCustomerOAuthInstitutionsGetRequest' })

export type PartnerCustomerOAuthInstitutionsGetRequest =
  typeof PartnerCustomerOAuthInstitutionsGetRequestSchema.infer

export const PartnerEndCustomerFlowdownStatusSchema = type(
  "'NOT_STARTED' | 'IN_REVIEW' | 'NEGOTIATION' | 'COMPLETE'",
)
  .describe('The status of the addendum to the Plaid MSA ("flowdown") for the end customer.')
  .configure({ ref: 'PartnerEndCustomerFlowdownStatus' })

export type PartnerEndCustomerFlowdownStatus = typeof PartnerEndCustomerFlowdownStatusSchema.infer

export const PartnerEndCustomerOAuthInstitutionApplicationStatusSchema = type(
  "'NOT_STARTED' | 'PROCESSING' | 'APPROVED' | 'ENABLED' | 'ATTENTION_REQUIRED'",
)
  .describe("The registration status for the end customer's application.")
  .configure({ ref: 'PartnerEndCustomerOAuthInstitutionApplicationStatus' })

export type PartnerEndCustomerOAuthInstitutionApplicationStatus =
  typeof PartnerEndCustomerOAuthInstitutionApplicationStatusSchema.infer

export const PartnerEndCustomerOAuthInstitutionEnvironmentsSchema = type({
  'development?': PartnerEndCustomerOAuthInstitutionApplicationStatusSchema,
  'production?': PartnerEndCustomerOAuthInstitutionApplicationStatusSchema,
  '+': 'delete',
})
  .describe('Registration statuses by environment.')
  .configure({ ref: 'PartnerEndCustomerOAuthInstitutionEnvironments' })

export type PartnerEndCustomerOAuthInstitutionEnvironments =
  typeof PartnerEndCustomerOAuthInstitutionEnvironmentsSchema.infer

export const PartnerEndCustomerOAuthInstitutionSchema = type({
  'classic_disablement_date?': type('string | null').describe(
    'The date on which non-OAuth Item adds will no longer be supported for this institution, or an empty string if no such date has been set by the institution.',
  ),
  'environments?': PartnerEndCustomerOAuthInstitutionEnvironmentsSchema,
  'institution_id?': 'string',
  'name?': 'string',
  'production_enablement_date?': type('string | null').describe(
    "The date on which the end customer's application was approved by the institution, or an empty string if their application has not yet been approved.",
  ),
  '+': 'delete',
})
  .describe('The OAuth registration information for an institution.')
  .configure({ ref: 'PartnerEndCustomerOAuthInstitution' })

export type PartnerEndCustomerOAuthInstitution =
  typeof PartnerEndCustomerOAuthInstitutionSchema.infer

export const PartnerEndCustomerQuestionnaireStatusSchema = type(
  "'NOT_STARTED' | 'RECEIVED' | 'COMPLETE'",
)
  .describe("The status of the end customer's security questionnaire.")
  .configure({ ref: 'PartnerEndCustomerQuestionnaireStatus' })

export type PartnerEndCustomerQuestionnaireStatus =
  typeof PartnerEndCustomerQuestionnaireStatusSchema.infer

export const PartnerCustomerOAuthInstitutionsGetResponseSchema = type({
  'flowdown_status?': PartnerEndCustomerFlowdownStatusSchema,
  'institutions?': type(PartnerEndCustomerOAuthInstitutionSchema)
    .array()
    .describe(
      "The OAuth institutions with which the end customer's application is being registered.",
    ),
  'questionnaire_status?': PartnerEndCustomerQuestionnaireStatusSchema,
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Response schema for `/partner/customer/oauth_institutions/get`.')
  .configure({ ref: 'PartnerCustomerOAuthInstitutionsGetResponse' })

export type PartnerCustomerOAuthInstitutionsGetResponse =
  typeof PartnerCustomerOAuthInstitutionsGetResponseSchema.infer

export const PartnerCustomerRemoveRequestSchema = type({
  'client_id?': APIClientIDSchema,
  end_customer_client_id: 'string',
  'secret?': APISecretSchema,
})
  .describe('Request schema for `/partner/customer/remove`.')
  .configure({ ref: 'PartnerCustomerRemoveRequest' })

export type PartnerCustomerRemoveRequest = typeof PartnerCustomerRemoveRequestSchema.infer

export const PartnerCustomerRemoveResponseSchema = type({
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('Response schema for `/partner/customer/remove`.')
  .configure({ ref: 'PartnerCustomerRemoveResponse' })

export type PartnerCustomerRemoveResponse = typeof PartnerCustomerRemoveResponseSchema.infer

export const PartnerEndCustomerOAuthStatusUpdatedValuesSchema = type(
  "'not-started' | 'processing' | 'approved' | 'enabled' | 'attention-required'",
)
  .describe('The OAuth status of the update')
  .configure({ ref: 'PartnerEndCustomerOAuthStatusUpdatedValues' })

export type PartnerEndCustomerOAuthStatusUpdatedValues =
  typeof PartnerEndCustomerOAuthStatusUpdatedValuesSchema.infer

export const PartnerEndCustomerOAuthStatusUpdatedWebhookSchema = type({
  end_customer_client_id: type('string').describe('The client ID of the end customer'),
  environment: WebhookEnvironmentValuesSchema,
  institution_id: type('string').describe('The institution ID'),
  institution_name: type('string').describe('The institution name'),
  status: PartnerEndCustomerOAuthStatusUpdatedValuesSchema,
  webhook_code: type('string').describe('`END_CUSTOMER_OAUTH_STATUS_UPDATED`'),
  webhook_type: type('string').describe('`PARTNER`'),
})
  .describe(
    "The webhook of type `PARTNER` and code `END_CUSTOMER_OAUTH_STATUS_UPDATED` will be fired when a partner's end customer has an update on their OAuth registration status with an institution.",
  )
  .configure({ ref: 'PartnerEndCustomerOAuthStatusUpdatedWebhook' })

export type PartnerEndCustomerOAuthStatusUpdatedWebhook =
  typeof PartnerEndCustomerOAuthStatusUpdatedWebhookSchema.infer

export const PaymentAmountCurrencySchema = type("'GBP' | 'EUR' | 'PLN' | 'SEK' | 'DKK' | 'NOK'")
  .describe(
    'The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used.',
  )
  .configure({ ref: 'PaymentAmountCurrency' })

export type PaymentAmountCurrency = typeof PaymentAmountCurrencySchema.infer

export const PaymentAmountSchema = type({
  currency: PaymentAmountCurrencySchema,
  value: type('number').describe(
    'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
  ),
  '+': 'delete',
})
  .describe('The amount and currency of a payment')
  .configure({ ref: 'PaymentAmount' })

export type PaymentAmount = typeof PaymentAmountSchema.infer

export const PaymentAmountNullableSchema = type(
  type({
    currency: PaymentAmountCurrencySchema,
    value: type('number').describe(
      'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('The amount and currency of a payment')
  .configure({ ref: 'PaymentAmountNullable' })

export type PaymentAmountNullable = typeof PaymentAmountNullableSchema.infer

export const PaymentAmountRefundedSchema = type(PaymentAmountNullableSchema)
  .and(
    type('unknown').describe(
      'The amount that has been refunded already. Subtract this from the payment amount to calculate the amount still available to refund.',
    ),
  )
  .describe('The amount and currency of a payment')
  .configure({ ref: 'PaymentAmountRefunded' })

export type PaymentAmountRefunded = typeof PaymentAmountRefundedSchema.infer

export const PaymentAmountToRefundSchema = type(PaymentAmountNullableSchema)
  .and(
    type('unknown').describe(
      'An amount to refund the payment partially. If this amount is not specified, the payment is refunded fully for the remaining amount.',
    ),
  )
  .describe('The amount and currency of a payment')
  .configure({ ref: 'PaymentAmountToRefund' })

export type PaymentAmountToRefund = typeof PaymentAmountToRefundSchema.infer

export const PaymentConsentMaxPaymentAmountSchema = PaymentAmountSchema.describe(
  'Maximum amount of a single payment initiated using the payment consent.',
).configure({ ref: 'PaymentConsentMaxPaymentAmount' })

export type PaymentConsentMaxPaymentAmount = typeof PaymentConsentMaxPaymentAmountSchema.infer

export const PaymentConsentPeriodicAlignmentSchema = type("'CALENDAR' | 'CONSENT'")
  .describe(
    'Where the payment consent period should start.\n\n`CALENDAR`: line up with a calendar.\n\n`CONSENT`: on the date of consent creation.',
  )
  .configure({ ref: 'PaymentConsentPeriodicAlignment' })

export type PaymentConsentPeriodicAlignment = typeof PaymentConsentPeriodicAlignmentSchema.infer

export const PaymentConsentPeriodicAmountAmountSchema = PaymentAmountSchema.describe(
  'Maximum cumulative amount for all payments in the specified interval.',
).configure({ ref: 'PaymentConsentPeriodicAmountAmount' })

export type PaymentConsentPeriodicAmountAmount =
  typeof PaymentConsentPeriodicAmountAmountSchema.infer

export const PaymentConsentPeriodicIntervalSchema = type("'DAY' | 'WEEK' | 'MONTH' | 'YEAR'")
  .describe('Payment consent periodic interval.')
  .configure({ ref: 'PaymentConsentPeriodicInterval' })

export type PaymentConsentPeriodicInterval = typeof PaymentConsentPeriodicIntervalSchema.infer

export const PaymentConsentPeriodicAmountSchema = type({
  alignment: PaymentConsentPeriodicAlignmentSchema,
  amount: PaymentConsentPeriodicAmountAmountSchema,
  interval: PaymentConsentPeriodicIntervalSchema,
  '+': 'delete',
})
  .describe('Defines consent payments limitations per period.')
  .configure({ ref: 'PaymentConsentPeriodicAmount' })

export type PaymentConsentPeriodicAmount = typeof PaymentConsentPeriodicAmountSchema.infer

export const PaymentConsentValidDateTimeSchema = type(
  type({
    'from?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      ),
    'to?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation.',
  )
  .configure({ ref: 'PaymentConsentValidDateTime' })

export type PaymentConsentValidDateTime = typeof PaymentConsentValidDateTimeSchema.infer

export const PaymentInitiationAddressSchema = type(
  type({
    city: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe('The city where the recipient is located. Maximum of 35 characters.'),
    country: type('string')
      .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
      .describe('The ISO 3166-1 alpha-2 country code where the recipient is located.'),
    postal_code: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
      .describe('The postal code where the recipient is located. Maximum of 16 characters.'),
    street: type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe(
        'An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters.',
      ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('The optional address of the payment recipient.')
  .configure({ ref: 'PaymentInitiationAddress' })

export type PaymentInitiationAddress = typeof PaymentInitiationAddressSchema.infer

export const PaymentInitiationConsentConstraintsSchema = type({
  max_payment_amount: PaymentConsentMaxPaymentAmountSchema,
  periodic_amounts: type(type(PaymentConsentPeriodicAmountSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of amount limitations per period of time.'),
  'valid_date_time?': PaymentConsentValidDateTimeSchema,
  '+': 'delete',
})
  .describe('Limitations that will be applied to payments initiated using the payment consent.')
  .configure({ ref: 'PaymentInitiationConsentConstraints' })

export type PaymentInitiationConsentConstraints =
  typeof PaymentInitiationConsentConstraintsSchema.infer

export const PaymentInitiationConsentScopeSchema = type("'ME_TO_ME' | 'EXTERNAL'")
  .describe(
    "Payment consent scope. Defines possible directions for payments made with the given consent.\n\n`ME_TO_ME`: Allows moving money between accounts owned by the same user.\n\n`EXTERNAL`: Allows initiating payments from the user's account to third parties.",
  )
  .configure({ ref: 'PaymentInitiationConsentScope' })

export type PaymentInitiationConsentScope = typeof PaymentInitiationConsentScopeSchema.infer

export const PaymentInitiationConsentStatusSchema = type(
  "'UNAUTHORISED' | 'AUTHORISED' | 'REVOKED' | 'REJECTED' | 'EXPIRED'",
)
  .describe(
    'The status of the payment consent.\n\n`UNAUTHORISED`: Consent created, but requires user authorisation.\n\n`REJECTED`: Consent authorisation was rejected by the user and/or the bank.\n\n`AUTHORISED`: Consent is active and ready to be used.\n\n`REVOKED`: Consent has been revoked and can no longer be used.\n\n`EXPIRED`: Consent is no longer valid.',
  )
  .configure({ ref: 'PaymentInitiationConsentStatus' })

export type PaymentInitiationConsentStatus = typeof PaymentInitiationConsentStatusSchema.infer

export const PaymentInitiationConsentSchema = type({
  consent_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The consent ID.'),
  constraints: PaymentInitiationConsentConstraintsSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Consent creation timestamp, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
  ),
  recipient_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the recipient the payment consent is for.'),
  reference: type('string').describe('A reference for the payment consent.'),
  scopes: type(PaymentInitiationConsentScopeSchema)
    .array()
    .describe('An array of payment consent scopes.'),
  status: PaymentInitiationConsentStatusSchema,
  '+': 'delete',
})
  .describe('PaymentInitiationConsent defines a payment initiation consent.')
  .configure({ ref: 'PaymentInitiationConsent' })

export type PaymentInitiationConsent = typeof PaymentInitiationConsentSchema.infer

export const PaymentInitiationConsentCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  constraints: PaymentInitiationConsentConstraintsSchema,
  'options?': ExternalPaymentInitiationConsentOptionsSchema,
  recipient_id: type('string').describe(
    'The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only.',
  ),
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe(
      'A reference for the payment consent. This must be an alphanumeric string with at most 18 characters and must not contain any special characters.',
    ),
  scopes: type(type(PaymentInitiationConsentScopeSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('An array of payment consent scopes.'),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationConsentCreateRequest defines the request schema for `/payment_initiation/consent/create`',
  )
  .configure({ ref: 'PaymentInitiationConsentCreateRequest' })

export type PaymentInitiationConsentCreateRequest =
  typeof PaymentInitiationConsentCreateRequestSchema.infer

export const PaymentInitiationConsentCreateResponseSchema = type({
  consent_id: type('string').describe('A unique ID identifying the payment consent.'),
  request_id: RequestIDSchema,
  status: PaymentInitiationConsentStatusSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationConsentCreateResponse defines the response schema for `/payment_initiation/consent/create`',
  )
  .configure({ ref: 'PaymentInitiationConsentCreateResponse' })

export type PaymentInitiationConsentCreateResponse =
  typeof PaymentInitiationConsentCreateResponseSchema.infer

export const PaymentInitiationConsentGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  consent_id: type('string').describe(
    'The `consent_id` returned from `/payment_initiation/consent/create`.',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationConsentGetRequest defines the request schema for `/payment_initiation/consent/get`',
  )
  .configure({ ref: 'PaymentInitiationConsentGetRequest' })

export type PaymentInitiationConsentGetRequest =
  typeof PaymentInitiationConsentGetRequestSchema.infer

export const PaymentInitiationConsentGetResponseSchema = type(PaymentInitiationConsentSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe(
    'PaymentInitiationConsentGetResponse defines the response schema for `/payment_initation/consent/get`',
  )
  .configure({ ref: 'PaymentInitiationConsentGetResponse' })

export type PaymentInitiationConsentGetResponse =
  typeof PaymentInitiationConsentGetResponseSchema.infer

export const PaymentInitiationConsentPaymentExecuteRequestSchema = type({
  amount: PaymentAmountSchema,
  'client_id?': APIClientIDSchema,
  consent_id: type('string').describe('The consent ID.'),
  idempotency_key: ConsentPaymentIdempotencyKeySchema,
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationConsentPaymentExecuteRequest defines the request schema for `/payment_initiation/consent/payment/execute`',
  )
  .configure({ ref: 'PaymentInitiationConsentPaymentExecuteRequest' })

export type PaymentInitiationConsentPaymentExecuteRequest =
  typeof PaymentInitiationConsentPaymentExecuteRequestSchema.infer

export const PaymentInitiationPaymentStatusSchema = type(
  "'PAYMENT_STATUS_INPUT_NEEDED' | 'PAYMENT_STATUS_PROCESSING' | 'PAYMENT_STATUS_INITIATED' | 'PAYMENT_STATUS_COMPLETED' | 'PAYMENT_STATUS_INSUFFICIENT_FUNDS' | 'PAYMENT_STATUS_FAILED' | 'PAYMENT_STATUS_BLOCKED' | 'PAYMENT_STATUS_UNKNOWN' | 'PAYMENT_STATUS_EXECUTED' | 'PAYMENT_STATUS_SETTLED' | 'PAYMENT_STATUS_AUTHORISING' | 'PAYMENT_STATUS_CANCELLED' | 'PAYMENT_STATUS_ESTABLISHED' | 'PAYMENT_STATUS_REJECTED'",
)
  .describe(
    'The status of the payment.\n\n`PAYMENT_STATUS_INPUT_NEEDED`: This is the initial state of all payments. It indicates that the payment is waiting on user input to continue processing. A payment may re-enter this state later on if further input is needed.\n\n`PAYMENT_STATUS_INITIATED`: The payment has been successfully authorised and accepted by the financial institution but has not been executed.\n\n`PAYMENT_STATUS_INSUFFICIENT_FUNDS`: The payment has failed due to insufficient funds.\n\n`PAYMENT_STATUS_FAILED`: The payment has failed to be initiated. This error is retryable once the root cause is resolved.\n\n`PAYMENT_STATUS_BLOCKED`: The payment has been blocked. This is a retryable error.\n\n`PAYMENT_STATUS_AUTHORISING`: The payment is currently being processed. The payment will automatically exit this state when the financial institution has authorised the transaction.\n\n`PAYMENT_STATUS_CANCELLED`: The payment was cancelled during authorisation.\n\n`PAYMENT_STATUS_EXECUTED`: The payment has been successfully executed and is considered complete.\n\n`PAYMENT_STATUS_SETTLED`: The payment has settled and funds are available for use. Payment settlement can only be guaranteed by using Plaid virtual accounts. A payment will typically settle within seconds to several days, depending on which payment rail is used.\n\n`PAYMENT_STATUS_ESTABLISHED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.\n\n`PAYMENT_STATUS_REJECTED`: The payment was rejected by the financial institution.\n\nDeprecated:\nThese statuses will be removed in a future release.\n\n`PAYMENT_STATUS_UNKNOWN`: The payment status is unknown.\n\n`PAYMENT_STATUS_PROCESSING`: The payment is currently being processed. The payment will automatically exit this state when processing is complete.\n\n`PAYMENT_STATUS_COMPLETED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.',
  )
  .configure({ ref: 'PaymentInitiationPaymentStatus' })

export type PaymentInitiationPaymentStatus = typeof PaymentInitiationPaymentStatusSchema.infer

export const PaymentInitiationConsentPaymentExecuteResponseSchema = type({
  payment_id: type('string').describe('A unique ID identifying the payment'),
  request_id: RequestIDSchema,
  status: PaymentInitiationPaymentStatusSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationConsentPaymentExecuteResponse defines the response schema for `/payment_initiation/consent/payment/execute`',
  )
  .configure({ ref: 'PaymentInitiationConsentPaymentExecuteResponse' })

export type PaymentInitiationConsentPaymentExecuteResponse =
  typeof PaymentInitiationConsentPaymentExecuteResponseSchema.infer

export const PaymentInitiationConsentRevokeRequestSchema = type({
  'client_id?': APIClientIDSchema,
  consent_id: type('string').describe('The consent ID.'),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationConsentRevokeRequest defines the request schema for `/payment_initiation/consent/revoke`',
  )
  .configure({ ref: 'PaymentInitiationConsentRevokeRequest' })

export type PaymentInitiationConsentRevokeRequest =
  typeof PaymentInitiationConsentRevokeRequestSchema.infer

export const PaymentInitiationConsentRevokeResponseSchema = type({
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationConsentRevokeResponse defines the response schema for `/payment_initation/consent/revoke`',
  )
  .configure({ ref: 'PaymentInitiationConsentRevokeResponse' })

export type PaymentInitiationConsentRevokeResponse =
  typeof PaymentInitiationConsentRevokeResponseSchema.infer

export const SenderBACSNullableSchema = type(
  type(RecipientBACSSchema).and(
    type('unknown').describe(
      "The account number and sort code of the sender's account, if specified in the `/payment_initiation/payment/create` call.",
    ),
  ),
)
  .or('null')
  .describe(
    'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
  )
  .configure({ ref: 'SenderBACSNullable' })

export type SenderBACSNullable = typeof SenderBACSNullableSchema.infer

export const PaymentInitiationPaymentSchema = type({
  'adjusted_reference?': type('string | null').describe(
    'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
  ),
  'adjusted_scheme?': PaymentSchemeSchema,
  amount: PaymentAmountSchema,
  'amount_refunded?': PaymentAmountRefundedSchema,
  bacs: SenderBACSNullableSchema,
  'consent_id?': type('string | null').describe(
    'The payment consent ID that this payment was initiated with. Is present only when payment was initiated using the payment consent.',
  ),
  iban: type('string | null').describe(
    'The International Bank Account Number (IBAN) for the sender, if specified in the `/payment_initiation/payment/create` call.',
  ),
  last_status_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of the last time the `status` was updated, in IS0 8601 format'),
  payment_id: type('string').describe(
    'The ID of the payment. Like all Plaid identifiers, the `payment_id` is case sensitive.',
  ),
  recipient_id: type('string').describe('The ID of the recipient'),
  reference: type('string').describe('A reference for the payment.'),
  'refund_details?': ExternalPaymentRefundDetailsSchema,
  'refund_ids?': type('string[] | null').describe('Refund IDs associated with the payment.'),
  'schedule?': ExternalPaymentScheduleGetSchema,
  'scheme?': PaymentSchemeSchema,
  status: PaymentInitiationPaymentStatusSchema,
  'transaction_id?': type('string | null').describe(
    'The transaction ID that this payment is associated with, if any. This is present only when a payment was initiated using virtual accounts.',
  ),
  'wallet_id?': type('string | null').describe(
    'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
  ),
  '+': 'delete',
})
  .describe('PaymentInitiationPayment defines a payment initiation payment')
  .configure({ ref: 'PaymentInitiationPayment' })

export type PaymentInitiationPayment = typeof PaymentInitiationPaymentSchema.infer

export const PaymentInitiationPaymentCreateRequestSchema = type({
  amount: PaymentAmountSchema,
  'client_id?': APIClientIDSchema,
  'options?': ExternalPaymentOptionsSchema,
  recipient_id: type('string').describe('The ID of the recipient the payment is for.'),
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe(
      'A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them).\nIn order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it.\nBoth the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively.',
    ),
  'schedule?': ExternalPaymentScheduleRequestSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationPaymentCreateRequest defines the request schema for `/payment_initiation/payment/create`',
  )
  .configure({ ref: 'PaymentInitiationPaymentCreateRequest' })

export type PaymentInitiationPaymentCreateRequest =
  typeof PaymentInitiationPaymentCreateRequestSchema.infer

export const PaymentInitiationPaymentCreateStatusSchema = type("'PAYMENT_STATUS_INPUT_NEEDED'")
  .describe(
    'For a payment returned by this endpoint, there is only one possible value:\n\n`PAYMENT_STATUS_INPUT_NEEDED`: The initial phase of the payment',
  )
  .configure({ ref: 'PaymentInitiationPaymentCreateStatus' })

export type PaymentInitiationPaymentCreateStatus =
  typeof PaymentInitiationPaymentCreateStatusSchema.infer

export const PaymentInitiationPaymentCreateResponseSchema = type({
  payment_id: type('string').describe('A unique ID identifying the payment'),
  request_id: RequestIDSchema,
  status: PaymentInitiationPaymentCreateStatusSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationPaymentCreateResponse defines the response schema for `/payment_initiation/payment/create`',
  )
  .configure({ ref: 'PaymentInitiationPaymentCreateResponse' })

export type PaymentInitiationPaymentCreateResponse =
  typeof PaymentInitiationPaymentCreateResponseSchema.infer

export const PaymentInitiationPaymentGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  payment_id: type('string').describe(
    'The `payment_id` returned from `/payment_initiation/payment/create`.',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationPaymentGetRequest defines the request schema for `/payment_initiation/payment/get`',
  )
  .configure({ ref: 'PaymentInitiationPaymentGetRequest' })

export type PaymentInitiationPaymentGetRequest =
  typeof PaymentInitiationPaymentGetRequestSchema.infer

export const PaymentInitiationPaymentGetResponseSchema = type(PaymentInitiationPaymentSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe(
    'PaymentInitiationPaymentGetResponse defines the response schema for `/payment_initation/payment/get`',
  )
  .configure({ ref: 'PaymentInitiationPaymentGetResponse' })

export type PaymentInitiationPaymentGetResponse =
  typeof PaymentInitiationPaymentGetResponseSchema.infer

export const PaymentInitiationPaymentListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'consent_id?': type('string | null').describe(
    'The consent ID. If specified, only payments, executed using this consent, will be returned.',
  ),
  'count?': type('number.integer >= 1 & number.integer <= 200 | null').describe(
    'The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified).',
  ),
  'cursor?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned.',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationPaymentListRequest defines the request schema for `/payment_initiation/payment/list`',
  )
  .configure({ ref: 'PaymentInitiationPaymentListRequest' })

export type PaymentInitiationPaymentListRequest =
  typeof PaymentInitiationPaymentListRequestSchema.infer

export const PaymentInitiationPaymentListResponseSchema = type({
  next_cursor: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The value that, when used as the optional `cursor` parameter to `/payment_initiation/payment/list`, will return the next unreturned payment as its first payment.',
    ),
  payments: type(PaymentInitiationPaymentSchema)
    .array()
    .describe(
      'An array of payments that have been created, associated with the given `client_id`.',
    ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationPaymentListResponse defines the response schema for `/payment_initiation/payment/list`',
  )
  .configure({ ref: 'PaymentInitiationPaymentListResponse' })

export type PaymentInitiationPaymentListResponse =
  typeof PaymentInitiationPaymentListResponseSchema.infer

export const WalletTransactionIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A random key provided by the client, per unique wallet transaction. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a wallet transaction fails due to a network connection error, then after a minimum delay of one minute, you can retry the request with the same idempotency key to guarantee that only a single wallet transaction is created. If the request was successfully processed, it will prevent any transaction that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
  )
  .configure({ ref: 'WalletTransactionIdempotencyKey' })

export type WalletTransactionIdempotencyKey = typeof WalletTransactionIdempotencyKeySchema.infer

export const PaymentInitiationPaymentReverseRequestSchema = type({
  'amount?': PaymentAmountToRefundSchema,
  'client_id?': APIClientIDSchema,
  idempotency_key: WalletTransactionIdempotencyKeySchema,
  payment_id: type('string').describe('The ID of the payment to reverse'),
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe(
      'A reference for the refund. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationPaymentReverseRequest defines the request schema for `/payment_initiation/payment/reverse`',
  )
  .configure({ ref: 'PaymentInitiationPaymentReverseRequest' })

export type PaymentInitiationPaymentReverseRequest =
  typeof PaymentInitiationPaymentReverseRequestSchema.infer

export const WalletTransactionStatusSchema = type(
  "'AUTHORISING' | 'INITIATED' | 'EXECUTED' | 'SETTLED' | 'BLOCKED' | 'FAILED'",
)
  .describe(
    'The status of the transaction.\n\n`AUTHORISING`: The transaction is being processed for validation and compliance.\n\n`INITIATED`: The transaction has been initiated and is currently being processed.\n\n`EXECUTED`: The transaction has been successfully executed and is considered complete. This is only applicable for debit transactions.\n\n`SETTLED`: The transaction has settled and funds are available for use. This is only applicable for credit transactions. A transaction will typically settle within seconds to several days, depending on which payment rail is used.\n\n`FAILED`: The transaction failed to process successfully. This is a terminal status.\n\n`BLOCKED`: The transaction has been blocked for violating compliance rules. This is a terminal status.',
  )
  .configure({ ref: 'WalletTransactionStatus' })

export type WalletTransactionStatus = typeof WalletTransactionStatusSchema.infer

export const PaymentInitiationPaymentReverseResponseSchema = type({
  refund_id: type('string').describe('A unique ID identifying the refund'),
  request_id: RequestIDSchema,
  status: WalletTransactionStatusSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationPaymentReverseResponse defines the response schema for `/payment_initation/payment/reverse`',
  )
  .configure({ ref: 'PaymentInitiationPaymentReverseResponse' })

export type PaymentInitiationPaymentReverseResponse =
  typeof PaymentInitiationPaymentReverseResponseSchema.infer

export const PaymentInitiationPaymentTokenCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  payment_id: type('string').describe(
    'The `payment_id` returned from `/payment_initiation/payment/create`.',
  ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationPaymentTokenCreateRequest defines the request schema for `/payment_initiation/payment/token/create`',
  )
  .configure({ ref: 'PaymentInitiationPaymentTokenCreateRequest' })

export type PaymentInitiationPaymentTokenCreateRequest =
  typeof PaymentInitiationPaymentTokenCreateRequestSchema.infer

export const PaymentInitiationPaymentTokenCreateResponseSchema = type({
  payment_token: type('string').describe(
    'A `payment_token` that can be provided to Link initialization to enter the payment initiation flow',
  ),
  payment_token_expiration_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time at which the token will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `payment_token` expires after 15 minutes.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationPaymentTokenCreateResponse defines the response schema for `/payment_initiation/payment/token/create`',
  )
  .configure({ ref: 'PaymentInitiationPaymentTokenCreateResponse' })

export type PaymentInitiationPaymentTokenCreateResponse =
  typeof PaymentInitiationPaymentTokenCreateResponseSchema.infer

export const PaymentInitiationRecipientSchema = type({
  'address?': PaymentInitiationAddressSchema,
  'bacs?': RecipientBACSNullableSchema,
  'iban?': type('string | null').describe(
    'The International Bank Account Number (IBAN) for the recipient.',
  ),
  name: type('string').describe('The name of the recipient.'),
  recipient_id: type('string').describe('The ID of the recipient.'),
  '+': 'delete',
})
  .describe('PaymentInitiationRecipient defines a payment initiation recipient')
  .configure({ ref: 'PaymentInitiationRecipient' })

export type PaymentInitiationRecipient = typeof PaymentInitiationRecipientSchema.infer

export const PaymentInitiationRecipientCreateRequestSchema = type({
  'address?': PaymentInitiationAddressSchema,
  'bacs?': RecipientBACSNullableSchema,
  'client_id?': APIClientIDSchema,
  'iban?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
      .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
  )
    .or('null')
    .describe(
      'The International Bank Account Number (IBAN) for the recipient. If BACS data is not provided, an IBAN is required.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions.',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationRecipientCreateRequest defines the request schema for `/payment_initiation/recipient/create`',
  )
  .configure({ ref: 'PaymentInitiationRecipientCreateRequest' })

export type PaymentInitiationRecipientCreateRequest =
  typeof PaymentInitiationRecipientCreateRequestSchema.infer

export const PaymentInitiationRecipientCreateResponseSchema = type({
  recipient_id: type('string').describe('A unique ID identifying the recipient'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationRecipientCreateResponse defines the response schema for `/payment_initation/recipient/create`',
  )
  .configure({ ref: 'PaymentInitiationRecipientCreateResponse' })

export type PaymentInitiationRecipientCreateResponse =
  typeof PaymentInitiationRecipientCreateResponseSchema.infer

export const PaymentInitiationRecipientGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  recipient_id: type('string').describe('The ID of the recipient'),
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationRecipientGetRequest defines the request schema for `/payment_initiation/recipient/get`',
  )
  .configure({ ref: 'PaymentInitiationRecipientGetRequest' })

export type PaymentInitiationRecipientGetRequest =
  typeof PaymentInitiationRecipientGetRequestSchema.infer

export const PaymentInitiationRecipientGetResponseSchema = type(PaymentInitiationRecipientSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe(
    'PaymentInitiationRecipientGetResponse defines the response schema for `/payment_initiation/recipient/get`',
  )
  .configure({ ref: 'PaymentInitiationRecipientGetResponse' })

export type PaymentInitiationRecipientGetResponse =
  typeof PaymentInitiationRecipientGetResponseSchema.infer

export const PaymentInitiationRecipientListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'PaymentInitiationRecipientListRequest defines the request schema for `/payment_initiation/recipient/list`',
  )
  .configure({ ref: 'PaymentInitiationRecipientListRequest' })

export type PaymentInitiationRecipientListRequest =
  typeof PaymentInitiationRecipientListRequestSchema.infer

export const PaymentInitiationRecipientListResponseSchema = type({
  recipients: type(PaymentInitiationRecipientSchema)
    .array()
    .describe('An array of payment recipients created for Payment Initiation'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentInitiationRecipientListResponse defines the response schema for `/payment_initiation/recipient/list`',
  )
  .configure({ ref: 'PaymentInitiationRecipientListResponse' })

export type PaymentInitiationRecipientListResponse =
  typeof PaymentInitiationRecipientListResponseSchema.infer

export const PaymentProfileCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('PaymentProfileCreateRequest defines the request schema for `/payment_profile/create`')
  .configure({ ref: 'PaymentProfileCreateRequest' })

export type PaymentProfileCreateRequest = typeof PaymentProfileCreateRequestSchema.infer

export const PaymentProfileTokenSchema = type('string')
  .describe(
    'A payment profile token associated with the Payment Profile data that is being requested.',
  )
  .configure({ ref: 'PaymentProfileToken' })

export type PaymentProfileToken = typeof PaymentProfileTokenSchema.infer

export const PaymentProfileCreateResponseSchema = type({
  payment_profile_token: PaymentProfileTokenSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentProfileCreateResponse defines the response schema for `/payment_profile/create`',
  )
  .configure({ ref: 'PaymentProfileCreateResponse' })

export type PaymentProfileCreateResponse = typeof PaymentProfileCreateResponseSchema.infer

export const PaymentProfileGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  payment_profile_token: PaymentProfileTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('PaymentProfileGetRequest defines the request schema for `/payment_profile/get`')
  .configure({ ref: 'PaymentProfileGetRequest' })

export type PaymentProfileGetRequest = typeof PaymentProfileGetRequestSchema.infer

export const PaymentProfileStatusSchema = type("'PENDING' | 'READY' | 'REMOVED'")
  .describe(
    'The status of the given Payment Profile.\n\n`READY`: This Payment Profile is ready to be used to create transfers using `/transfer/authorization/create` and `/transfer/create`.\n\n`PENDING`: This Payment Profile is not ready to be used. You’ll need to call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field to initiate the account linking experience.\n\n`REMOVED`: This Payment Profile has been removed.',
  )
  .configure({ ref: 'PaymentProfileStatus' })

export type PaymentProfileStatus = typeof PaymentProfileStatusSchema.infer

export const PaymentProfileGetResponseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was created at',
  ),
  deleted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was deleted at. Always `null` if the Payment Profile has not been deleted',
    ),
  request_id: RequestIDSchema,
  status: PaymentProfileStatusSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time the given Payment Profile was updated at',
  ),
  '+': 'delete',
})
  .describe('PaymentProfileGetResponse defines the response schema for `/payment_profile/get`')
  .configure({ ref: 'PaymentProfileGetResponse' })

export type PaymentProfileGetResponse = typeof PaymentProfileGetResponseSchema.infer

export const PaymentProfileRemoveRequestSchema = type({
  'client_id?': APIClientIDSchema,
  payment_profile_token: PaymentProfileTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('PaymentProfileRemoveRequest defines the request schema for `/payment_profile/remove`')
  .configure({ ref: 'PaymentProfileRemoveRequest' })

export type PaymentProfileRemoveRequest = typeof PaymentProfileRemoveRequestSchema.infer

export const PaymentProfileRemoveResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'PaymentProfileRemoveResponse defines the response schema for `/payment_profile/remove`',
  )
  .configure({ ref: 'PaymentProfileRemoveResponse' })

export type PaymentProfileRemoveResponse = typeof PaymentProfileRemoveResponseSchema.infer

export const PaymentStatusUpdateWebhookSchema = type({
  'adjusted_reference?': type('string | null').describe(
    'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
  ),
  adjusted_start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, or if the payment is not a standing order, this field will be `null`.',
    ),
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  new_payment_status: PaymentInitiationPaymentStatusSchema,
  old_payment_status: PaymentInitiationPaymentStatusSchema,
  original_reference: type('string | null').describe(
    'The original value of the reference when creating the payment.',
  ),
  original_start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The original value of the `start_date` provided during the creation of a standing order. If the payment is not a standing order, this field will be `null`.',
    ),
  payment_id: type('string').describe('The `payment_id` for the payment being updated'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
  ),
  webhook_code: type('string').describe('`PAYMENT_STATUS_UPDATE`'),
  webhook_type: type('string').describe('`PAYMENT_INITIATION`'),
  '+': 'delete',
})
  .describe('Fired when the status of a payment has changed.')
  .configure({ ref: 'PaymentStatusUpdateWebhook' })

export type PaymentStatusUpdateWebhook = typeof PaymentStatusUpdateWebhookSchema.infer

export const PaystubDeductionSchema = type({
  is_pretax: type('boolean | null').describe(
    '`true` if the deduction is pre-tax; `false` otherwise.',
  ),
  total: type('number | null').describe('The amount of the deduction.'),
  type: type('string | null').describe(
    'The description of the deduction, as provided on the paystub. For example: `"401(k)"`, `"FICA MED TAX"`.',
  ),
  '+': 'delete',
})
  .describe('Deduction on the paystub')
  .configure({ ref: 'PaystubDeduction' })

export type PaystubDeduction = typeof PaystubDeductionSchema.infer

export const PendingExpirationWebhookSchema = type({
  consent_expiration_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The date and time at which the Item's access consent will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format",
  ),
  environment: WebhookEnvironmentValuesSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`PENDING_EXPIRATION`'),
  webhook_type: type('string').describe('`ITEM`'),
  '+': 'delete',
})
  .describe(
    'Fired when an Item’s access consent is expiring in 7 days. Some Items have explicit expiration times and we try to relay this when possible to reduce service disruption. This can be resolved by having the user go through Link’s update mode.',
  )
  .configure({ ref: 'PendingExpirationWebhook' })

export type PendingExpirationWebhook = typeof PendingExpirationWebhookSchema.infer

export const ProcessorApexProcessorTokenCreateRequestSchema = type({
  access_token: AccessTokenSchema,
  account_id: type('string').describe(
    'The `account_id` value obtained from the `onSuccess` callback in Link',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'ProcessorApexProcessorTokenCreateRequest defines the request schema for `/processor/apex/processor_token/create`',
  )
  .configure({ ref: 'ProcessorApexProcessorTokenCreateRequest' })

export type ProcessorApexProcessorTokenCreateRequest =
  typeof ProcessorApexProcessorTokenCreateRequestSchema.infer

export const ProcessorTokenSchema = type('string')
  .describe(
    'The processor token obtained from the Plaid integration partner. Processor tokens are in the format: `processor-<environment>-<identifier>`',
  )
  .configure({ ref: 'ProcessorToken' })

export type ProcessorToken = typeof ProcessorTokenSchema.infer

export const ProcessorAuthGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('ProcessorAuthGetRequest defines the request schema for `/processor/auth/get`')
  .configure({ ref: 'ProcessorAuthGetRequest' })

export type ProcessorAuthGetRequest = typeof ProcessorAuthGetRequestSchema.infer

export const ProcessorNumberSchema = type({
  'ach?': NumbersACHNullableSchema,
  'bacs?': NumbersBACSNullableSchema,
  'eft?': NumbersEFTNullableSchema,
  'international?': NumbersInternationalNullableSchema,
  '+': 'delete',
})
  .describe(
    'An object containing identifying numbers used for making electronic transfers to and from the `account`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by the `account` for which auth data has been requested, a null value will be returned.',
  )
  .configure({ ref: 'ProcessorNumber' })

export type ProcessorNumber = typeof ProcessorNumberSchema.infer

export const ProcessorAuthGetResponseSchema = type({
  account: AccountBaseSchema,
  numbers: ProcessorNumberSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('ProcessorAuthGetResponse defines the response schema for `/processor/auth/get`')
  .configure({ ref: 'ProcessorAuthGetResponse' })

export type ProcessorAuthGetResponse = typeof ProcessorAuthGetResponseSchema.infer

export const ProcessorBalanceGetRequestOptionsSchema = type({
  'min_last_updated_datetime?': MinLastUpdatedDatetimeSchema,
})
  .describe('An optional object to filter `/processor/balance/get` results.')
  .configure({ ref: 'ProcessorBalanceGetRequestOptions' })

export type ProcessorBalanceGetRequestOptions = typeof ProcessorBalanceGetRequestOptionsSchema.infer

export const ProcessorBalanceGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'options?': ProcessorBalanceGetRequestOptionsSchema,
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('ProcessorBalanceGetRequest defines the request schema for `/processor/balance/get`')
  .configure({ ref: 'ProcessorBalanceGetRequest' })

export type ProcessorBalanceGetRequest = typeof ProcessorBalanceGetRequestSchema.infer

export const ProcessorBalanceGetResponseSchema = type({
  account: AccountBaseSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('ProcessorBalanceGetResponse defines the response schema for `/processor/balance/get`')
  .configure({ ref: 'ProcessorBalanceGetResponse' })

export type ProcessorBalanceGetResponse = typeof ProcessorBalanceGetResponseSchema.infer

export const ProcessorBankTransferCreateRequestSchema = type({
  'ach_class?': ACHClassSchema,
  amount: BankTransferAmountSchema,
  'client_id?': APIClientIDSchema,
  'custom_tag?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
    ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The transfer description. Maximum of 10 characters.'),
  idempotency_key: BankTransferIdempotencyKeySchema,
  iso_currency_code: type('string').describe(
    'The currency of the transfer amount – should be set to "USD".',
  ),
  'metadata?': BankTransferMetadataSchema,
  network: BankTransferNetworkSchema,
  'origination_account_id?': type('string | null').describe(
    'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified.',
  ),
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
  type: BankTransferTypeSchema,
  user: BankTransferUserSchema,
})
  .describe('Defines the request schema for `/processor/bank_transfer/create`')
  .configure({ ref: 'ProcessorBankTransferCreateRequest' })

export type ProcessorBankTransferCreateRequest =
  typeof ProcessorBankTransferCreateRequestSchema.infer

export const ProcessorBankTransferCreateResponseSchema = type({
  bank_transfer: BankTransferSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/processor/bank_transfer/create`')
  .configure({ ref: 'ProcessorBankTransferCreateResponse' })

export type ProcessorBankTransferCreateResponse =
  typeof ProcessorBankTransferCreateResponseSchema.infer

export const ProcessorIdentityGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('ProcessorIdentityGetRequest defines the request schema for `/processor/identity/get`')
  .configure({ ref: 'ProcessorIdentityGetRequest' })

export type ProcessorIdentityGetRequest = typeof ProcessorIdentityGetRequestSchema.infer

export const ProcessorIdentityGetResponseSchema = type({
  account: AccountIdentitySchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ProcessorIdentityGetResponse defines the response schema for `/processor/identity/get`',
  )
  .configure({ ref: 'ProcessorIdentityGetResponse' })

export type ProcessorIdentityGetResponse = typeof ProcessorIdentityGetResponseSchema.infer

export const SignalDecisionOutcomeSchema = type(
  "'APPROVE' | 'REVIEW' | 'REJECT' | 'TAKE_OTHER_RISK_MEASURES' | 'NOT_EVALUATED' | null",
)
  .describe(
    'The payment decision from the risk assessment.\n\n`APPROVE`: approve the transaction without requiring further actions from your customers. For example, use this field if you are placing a standard hold for all the approved transactions before making funds available to your customers. You should also use this field if you decide to accelerate the fund availability for your customers.\n\n`REVIEW`: the transaction requires manual review\n\n`REJECT`: reject the transaction\n\n`TAKE_OTHER_RISK_MEASURES`: for example, placing a longer hold on funds than those approved transactions or introducing customer frictions such as step-up verification/authentication\n\n`NOT_EVALUATED`: if only logging the Signal results without using them\n\nPossible values:  `APPROVE`, `REVIEW`, `REJECT`, `TAKE_OTHER_RISK_MEASURES`, `NOT_EVALUATED`\n',
  )
  .configure({ ref: 'SignalDecisionOutcome' })

export type SignalDecisionOutcome = typeof SignalDecisionOutcomeSchema.infer

export const SignalPaymentMethodSchema = type(
  "'SAME_DAY_ACH' | 'NEXT_DAY_ACH' | 'STANDARD_ACH' | 'REAL_TIME_PAYMENTS' | 'DEBIT_CARD' | 'MULTIPLE_PAYMENT_METHODS' | null",
)
  .describe(
    'The payment method to complete the transaction after the risk assessment. It may be different from the default payment method.\n\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n\n`STANDARD_ACH`: standard ACH by NACHA\n\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n\n`DEBIT_CARD`: if the default payment is over debit card networks\n\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\n\nPossible values: `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`\n',
  )
  .configure({ ref: 'SignalPaymentMethod' })

export type SignalPaymentMethod = typeof SignalPaymentMethodSchema.infer

export const ProcessorSignalDecisionReportRequestSchema = type({
  'amount_instantly_available?': type('number | null').describe(
    'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
  ),
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    ),
  'days_funds_on_hold?': type('number.integer >= 0 | null').describe(
    'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
  ),
  'decision_outcome?': SignalDecisionOutcomeSchema,
  initiated: type('boolean').describe(
    '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
  ),
  'payment_method?': SignalPaymentMethodSchema,
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'ProcessorSignalDecisionReportRequest defines the request schema for `/processor/signal/decision/report`',
  )
  .configure({ ref: 'ProcessorSignalDecisionReportRequest' })

export type ProcessorSignalDecisionReportRequest =
  typeof ProcessorSignalDecisionReportRequestSchema.infer

export const ProcessorSignalDecisionReportResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ProcessorSignalDecisionReportResponse defines the response schema for `/processor/signal/decision/report`',
  )
  .configure({ ref: 'ProcessorSignalDecisionReportResponse' })

export type ProcessorSignalDecisionReportResponse =
  typeof ProcessorSignalDecisionReportResponseSchema.infer

export const SignalDeviceSchema = type({
  'ip_address?': type('string | null').describe(
    'The IP address of the device that initiated the transaction',
  ),
  'user_agent?': type('string | null').describe(
    'The user agent of the device that initiated the transaction (e.g. "Mozilla/5.0")',
  ),
})
  .describe("Details about the end user's device")
  .configure({ ref: 'SignalDevice' })

export type SignalDevice = typeof SignalDeviceSchema.infer

export const SignalPersonNameSchema = type(
  type({
    'family_name?': type('string | null').describe("The user's family name / surname"),
    'given_name?': type('string | null').describe(
      "The user's given name. If the user has a one-word name, it should be provided in this field.",
    ),
    'middle_name?': type('string | null').describe("The user's middle name"),
    'prefix?': type('string | null').describe('The user\'s name prefix (e.g. "Mr.")'),
    'suffix?': type('string | null').describe('The user\'s name suffix (e.g. "II")'),
  }),
)
  .or('null')
  .describe("The user's legal name")
  .configure({ ref: 'SignalPersonName' })

export type SignalPersonName = typeof SignalPersonNameSchema.infer

export const SignalUserSchema = type({
  'address?': SignalAddressDataSchema,
  'email_address?': type('string | null').describe("The user's email address."),
  'name?': SignalPersonNameSchema,
  'phone_number?': type('string | null').describe(
    'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567"',
  ),
})
  .describe('Details about the end user initiating the transaction (i.e., the account holder).')
  .configure({ ref: 'SignalUser' })

export type SignalUser = typeof SignalUserSchema.infer

export const ProcessorSignalEvaluateRequestSchema = type({
  amount: type('number').describe('The transaction amount, in USD (e.g. `102.05`)'),
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    ),
  'client_user_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
    ),
  'default_payment_method?': type('string | null').describe(
    'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
  ),
  'device?': SignalDeviceSchema,
  'is_recurring?': type('boolean | null').describe(
    '**true** if the ACH transaction is a recurring transaction; **false** otherwise ',
  ),
  processor_token: ProcessorTokenSchema,
  'secret?': APISecretSchema,
  'user?': SignalUserSchema,
  'user_present?': type('boolean | null').describe(
    '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
  ),
})
  .describe(
    'ProcessorSignalEvaluateRequest defines the request schema for `/processor/signal/evaluate`',
  )
  .configure({ ref: 'ProcessorSignalEvaluateRequest' })

export type ProcessorSignalEvaluateRequest = typeof ProcessorSignalEvaluateRequestSchema.infer

export const SignalEvaluateCoreAttributesSchema = type({
  'address_change_count_28d?': type('number.integer | null').describe(
    "The number of times the account's addresses on file have changed over the past 28 days",
  ),
  'address_change_count_90d?': type('number.integer | null').describe(
    "The number of times the account's addresses on file have changed over the past 90 days",
  ),
  'available_balance?': type('number | null').describe(
    'Available balance, as of the `balance_last_updated` time. The available balance is the current balance less any outstanding holds or debits that have not yet posted to the account.',
  ),
  'balance_last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the balance for the given account has been updated.',
    ),
  'credit_transactions_count_10d?': type('number.integer | null').describe(
    'The total number of credit (inflow) transactions over the past 10 days from the account that will be debited',
  ),
  'credit_transactions_count_30d?': type('number.integer | null').describe(
    'The total number of credit (inflow) transactions over the past 30 days from the account that will be debited',
  ),
  'credit_transactions_count_60d?': type('number.integer | null').describe(
    'The total number of credit (inflow) transactions over the past 60 days from the account that will be debited',
  ),
  'credit_transactions_count_90d?': type('number.integer | null').describe(
    'The total number of credit (inflow) transactions over the past 90 days from the account that will be debited',
  ),
  'current_balance?': type('number | null').describe(
    'Current balance, as of the `balance_last_updated` time. The current balance is the total amount of funds in the account.',
  ),
  'days_since_first_plaid_connection?': type('number.integer | null').describe(
    'The number of days since the first time the Item was connected to an application via Plaid',
  ),
  'days_with_negative_balance_count_90d?': type('number.integer | null').describe(
    'The number of days within the past 90 days when the account that will be debited had a negative end-of-day available balance',
  ),
  'debit_transactions_count_10d?': type('number.integer | null').describe(
    'The total number of debit (outflow) transactions over the past 10 days from the account that will be debited',
  ),
  'debit_transactions_count_30d?': type('number.integer | null').describe(
    'The total number of debit (outflow) transactions over the past 30 days from the account that will be debited',
  ),
  'debit_transactions_count_60d?': type('number.integer | null').describe(
    'The total number of debit (outflow) transactions over the past 60 days from the account that will be debited',
  ),
  'debit_transactions_count_90d?': type('number.integer | null').describe(
    'The total number of debit (outflow) transactions over the past 90 days from the account that will be debited',
  ),
  'email_change_count_28d?': type('number.integer | null').describe(
    "The number of times the account's email addresses on file have changed over the past 28 days",
  ),
  'email_change_count_90d?': type('number.integer | null').describe(
    "The number of times the account's email addresses on file have changed over the past 90 days",
  ),
  'failed_plaid_non_oauth_authentication_attempts_count_30d?': type(
    'number.integer | null',
  ).describe(
    'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
  ),
  'failed_plaid_non_oauth_authentication_attempts_count_3d?': type(
    'number.integer | null',
  ).describe(
    'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
  ),
  'failed_plaid_non_oauth_authentication_attempts_count_7d?': type(
    'number.integer | null',
  ).describe(
    'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
  ),
  'is_savings_or_money_market_account?': type('boolean | null').describe(
    'Indicates if the ACH transaction funding account is a savings/money market account',
  ),
  'nsf_overdraft_transactions_count_30d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 30 days from the account that will be debited.',
  ),
  'nsf_overdraft_transactions_count_60d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 60 days from the account that will be debited.',
  ),
  'nsf_overdraft_transactions_count_7d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 7 days from the account that will be debited.',
  ),
  'nsf_overdraft_transactions_count_90d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 90 days from the account that will be debited.',
  ),
  'p10_eod_balance_30d?': type('number | null').describe(
    'The 10th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
  ),
  'p10_eod_balance_31d_to_60d?': type('number | null').describe(
    'The 10th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
  ),
  'p10_eod_balance_60d?': type('number | null').describe(
    'The 10th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
  ),
  'p10_eod_balance_61d_to_90d?': type('number | null').describe(
    'The 10th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
  ),
  'p10_eod_balance_90d?': type('number | null').describe(
    'The 10th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
  ),
  'p50_credit_transactions_amount_28d?': type('number | null').describe(
    'The 50th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
  ),
  'p50_debit_transactions_amount_28d?': type('number | null').describe(
    'The 50th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
  ),
  'p50_eod_balance_30d?': type('number | null').describe(
    'The 50th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
  ),
  'p50_eod_balance_31d_to_60d?': type('number | null').describe(
    'The 50th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
  ),
  'p50_eod_balance_60d?': type('number | null').describe(
    'The 50th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
  ),
  'p50_eod_balance_61d_to_90d?': type('number | null').describe(
    'The 50th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
  ),
  'p50_eod_balance_90d?': type('number | null').describe(
    'The 50th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
  ),
  'p90_eod_balance_30d?': type('number | null').describe(
    'The 90th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
  ),
  'p90_eod_balance_31d_to_60d?': type('number | null').describe(
    'The 90th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
  ),
  'p90_eod_balance_60d?': type('number | null').describe(
    'The 90th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
  ),
  'p90_eod_balance_61d_to_90d?': type('number | null').describe(
    'The 90th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
  ),
  'p90_eod_balance_90d?': type('number | null').describe(
    'The 90th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
  ),
  'p95_credit_transactions_amount_28d?': type('number | null').describe(
    'The 95th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
  ),
  'p95_debit_transactions_amount_28d?': type('number | null').describe(
    'The 95th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
  ),
  'phone_change_count_28d?': type('number.integer | null').describe(
    "The number of times the account's phone numbers on file have changed over the past 28 days",
  ),
  'phone_change_count_90d?': type('number.integer | null').describe(
    "The number of times the account's phone numbers on file have changed over the past 90 days",
  ),
  'plaid_connections_count_30d?': type('number.integer | null').describe(
    'The number of times the Item has been connected to applications via Plaid over the past 30 days',
  ),
  'plaid_connections_count_7d?': type('number.integer | null').describe(
    'The number of times the Item has been connected to applications via Plaid over the past 7 days',
  ),
  'plaid_non_oauth_authentication_attempts_count_30d?': type('number.integer | null').describe(
    'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
  ),
  'plaid_non_oauth_authentication_attempts_count_3d?': type('number.integer | null').describe(
    'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
  ),
  'plaid_non_oauth_authentication_attempts_count_7d?': type('number.integer | null').describe(
    'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
  ),
  'total_credit_transactions_amount_10d?': type('number | null').describe(
    'The total credit (inflow) transaction amount over the past 10 days from the account that will be debited',
  ),
  'total_credit_transactions_amount_30d?': type('number | null').describe(
    'The total credit (inflow) transaction amount over the past 30 days from the account that will be debited',
  ),
  'total_credit_transactions_amount_60d?': type('number | null').describe(
    'The total credit (inflow) transaction amount over the past 60 days from the account that will be debited',
  ),
  'total_credit_transactions_amount_90d?': type('number | null').describe(
    'The total credit (inflow) transaction amount over the past 90 days from the account that will be debited',
  ),
  'total_debit_transactions_amount_10d?': type('number | null').describe(
    'The total debit (outflow) transaction amount over the past 10 days from the account that will be debited',
  ),
  'total_debit_transactions_amount_30d?': type('number | null').describe(
    'The total debit (outflow) transaction amount over the past 30 days from the account that will be debited',
  ),
  'total_debit_transactions_amount_60d?': type('number | null').describe(
    'The total debit (outflow) transaction amount over the past 60 days from the account that will be debited',
  ),
  'total_debit_transactions_amount_90d?': type('number | null').describe(
    'The total debit (outflow) transaction amount over the past 90 days from the account that will be debited',
  ),
  'total_plaid_connections_count?': type('number.integer | null').describe(
    'The total number of times the Item has been connected to applications via Plaid',
  ),
  'transactions_last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the transactions for the given account have been updated.',
    ),
  'unauthorized_transactions_count_30d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 30 days from the account that will be debited.',
  ),
  'unauthorized_transactions_count_60d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 60 days from the account that will be debited.',
  ),
  'unauthorized_transactions_count_7d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 7 days from the account that will be debited.',
  ),
  'unauthorized_transactions_count_90d?': type('number.integer | null').describe(
    'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 90 days from the account that will be debited.',
  ),
})
  .describe(
    'The core attributes object contains additional data that can be used to assess the ACH return risk. Examples of data include:\n\n`days_since_first_plaid_connection`: The number of days since the first time the Item was connected to an application via Plaid\n`plaid_connections_count_7d`: The number of times the Item has been connected to applications via Plaid over the past 7 days\n`plaid_connections_count_30d`: The number of times the Item has been connected to applications via Plaid over the past 30 days\n`total_plaid_connections_count`: The number of times the Item has been connected to applications via Plaid\n`is_savings_or_money_market_account`: Indicates whether the ACH transaction funding account is a savings/money market account\n\nFor the full list and detailed documentation of core attributes available, or to request that core attributes not be returned, contact Sales or your Plaid account manager',
  )
  .configure({ ref: 'SignalEvaluateCoreAttributes' })

export type SignalEvaluateCoreAttributes = typeof SignalEvaluateCoreAttributesSchema.infer

export const SignalScoresSchema = type({
  'bank_initiated_return_risk?': BankInitiatedReturnRiskSchema,
  'customer_initiated_return_risk?': CustomerInitiatedReturnRiskSchema,
  '+': 'delete',
})
  .describe('Risk scoring details broken down by risk category.')
  .configure({ ref: 'SignalScores' })

export type SignalScores = typeof SignalScoresSchema.infer

export const ProcessorSignalEvaluateResponseSchema = type({
  'core_attributes?': SignalEvaluateCoreAttributesSchema,
  request_id: RequestIDSchema,
  scores: SignalScoresSchema,
  '+': 'delete',
})
  .describe(
    'ProcessorSignalEvaluateResponse defines the response schema for `/processor/signal/evaluate`',
  )
  .configure({ ref: 'ProcessorSignalEvaluateResponse' })

export type ProcessorSignalEvaluateResponse = typeof ProcessorSignalEvaluateResponseSchema.infer

export const ProcessorSignalReturnReportRequestSchema = type({
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate`',
    ),
  processor_token: ProcessorTokenSchema,
  return_code: type('string').describe(
    'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
  ),
  'returned_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
    ),
  'secret?': APISecretSchema,
})
  .describe(
    'ProcessorSignalReturnReportRequest defines the request schema for `/processor/signal/return/report`',
  )
  .configure({ ref: 'ProcessorSignalReturnReportRequest' })

export type ProcessorSignalReturnReportRequest =
  typeof ProcessorSignalReturnReportRequestSchema.infer

export const ProcessorSignalReturnReportResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ProcessorSignalReturnReportResponse defines the response schema for `/processor/signal/return/report`',
  )
  .configure({ ref: 'ProcessorSignalReturnReportResponse' })

export type ProcessorSignalReturnReportResponse =
  typeof ProcessorSignalReturnReportResponseSchema.infer

export const ProcessorStripeBankAccountTokenCreateRequestSchema = type({
  access_token: AccessTokenSchema,
  account_id: type('string').describe(
    'The `account_id` value obtained from the `onSuccess` callback in Link',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'ProcessorStripeBankAccountTokenCreateRequest defines the request schema for `/processor/stripe/bank_account/create`',
  )
  .configure({ ref: 'ProcessorStripeBankAccountTokenCreateRequest' })

export type ProcessorStripeBankAccountTokenCreateRequest =
  typeof ProcessorStripeBankAccountTokenCreateRequestSchema.infer

export const ProcessorStripeBankAccountTokenCreateResponseSchema = type({
  request_id: RequestIDSchema,
  stripe_bank_account_token: type('string').describe(
    'A token that can be sent to Stripe for use in making API calls to Plaid',
  ),
  '+': 'delete',
})
  .describe(
    'ProcessorStripeBankAccountTokenCreateResponse defines the response schema for `/processor/stripe/bank_account/create`',
  )
  .configure({ ref: 'ProcessorStripeBankAccountTokenCreateResponse' })

export type ProcessorStripeBankAccountTokenCreateResponse =
  typeof ProcessorStripeBankAccountTokenCreateResponseSchema.infer

export const ProcessorTokenCreateRequestSchema = type({
  access_token: AccessTokenSchema,
  account_id: type('string').describe(
    'The `account_id` value obtained from the `onSuccess` callback in Link',
  ),
  'client_id?': APIClientIDSchema,
  processor: type
    .enumerated(
      'dwolla',
      'galileo',
      'modern_treasury',
      'ocrolus',
      'prime_trust',
      'vesta',
      'drivewealth',
      'vopay',
      'achq',
      'check',
      'checkbook',
      'circle',
      'sila_money',
      'rize',
      'svb_api',
      'unit',
      'wyre',
      'lithic',
      'alpaca',
      'astra',
      'moov',
      'treasury_prime',
      'marqeta',
      'checkout',
      'solid',
      'highnote',
      'apex_clearing',
      'gusto',
      'adyen',
      'atomic',
      'i2c',
      'wepay',
      'riskified',
    )
    .describe('The processor you are integrating with.'),
  'secret?': APISecretSchema,
})
  .describe('ProcessorTokenCreateRequest defines the request schema for `/processor/token/create`')
  .configure({ ref: 'ProcessorTokenCreateRequest' })

export type ProcessorTokenCreateRequest = typeof ProcessorTokenCreateRequestSchema.infer

export const ProcessorTokenCreateResponseSchema = type({
  processor_token: type('string').describe(
    'The `processor_token` that can then be used by the Plaid partner to make API requests',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'ProcessorTokenCreateResponse defines the response schema for `/processor/token/create` and `/processor/apex/processor_token/create`',
  )
  .configure({ ref: 'ProcessorTokenCreateResponse' })

export type ProcessorTokenCreateResponse = typeof ProcessorTokenCreateResponseSchema.infer

export const RecaptchaRequiredErrorSchema = type({
  common_causes: type('string').describe(
    "Plaid's fraud system detects abusive traffic and considers a variety of parameters throughout Item creation requests. When a request is considered risky or possibly fraudulent, Link presents a reCAPTCHA for the user to solve.",
  ),
  display_message: 'string',
  error_code: type('string').describe('RECAPTCHA_REQUIRED'),
  error_type: type('string').describe('RECAPTCHA_ERROR'),
  http_code: type('string').describe('400'),
  link_user_experience: type('string').describe(
    "Your user will be prompted to solve a Google reCAPTCHA challenge in the Link Recaptcha pane. If they solve the challenge successfully, the user's request is resubmitted and they are directed to the next Item creation step.",
  ),
  troubleshooting_steps: type('string').describe(
    'Link will automatically guide your user through reCAPTCHA verification. As a general rule, we recommend instrumenting basic fraud monitoring to detect and protect your website from spam and abuse.\n\nIf your user cannot verify their session, please submit a Support ticket with the following identifiers: `link_session_id` or `request_id`',
  ),
  '+': 'delete',
})
  .describe(
    "The request was flagged by Plaid's fraud system, and requires additional verification to ensure they are not a bot.",
  )
  .configure({ ref: 'Recaptcha_RequiredError' })

export type RecaptchaRequiredError = typeof RecaptchaRequiredErrorSchema.infer

export const RecurringTransferIDSchema = type('string')
  .describe('Plaid’s unique identifier for a recurring transfer.')
  .configure({ ref: 'RecurringTransferID' })

export type RecurringTransferID = typeof RecurringTransferIDSchema.infer

export const RecurringCancelledWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  recurring_transfer_id: RecurringTransferIDSchema,
  webhook_code: type('string').describe('`RECURRING_CANCELLED`'),
  webhook_type: type('string').describe('`TRANSFER`'),
  '+': 'delete',
})
  .describe('Fired when a recurring transfer is cancelled by Plaid.')
  .configure({ ref: 'RecurringCancelledWebhook' })

export type RecurringCancelledWebhook = typeof RecurringCancelledWebhookSchema.infer

export const TransferIDSchema = type('string')
  .describe('Plaid’s unique identifier for a transfer.')
  .configure({ ref: 'TransferID' })

export type TransferID = typeof TransferIDSchema.infer

export const RecurringNewTransferWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  recurring_transfer_id: RecurringTransferIDSchema,
  transfer_id: TransferIDSchema,
  webhook_code: type('string').describe('`RECURRING_NEW_TRANSFER`'),
  webhook_type: type('string').describe('`TRANSFER`'),
  '+': 'delete',
})
  .describe('Fired when a new transfer of a recurring transfer is originated.')
  .configure({ ref: 'RecurringNewTransferWebhook' })

export type RecurringNewTransferWebhook = typeof RecurringNewTransferWebhookSchema.infer

export const RecurringTransactionFrequencySchema = type(
  "'UNKNOWN' | 'WEEKLY' | 'BIWEEKLY' | 'SEMI_MONTHLY' | 'MONTHLY'",
)
  .describe(
    'Describes the frequency of the transaction stream.\n\n`WEEKLY`: Assigned to a transaction stream that occurs approximately every week.\n\n`BIWEEKLY`: Assigned to a transaction stream that occurs approximately every 2 weeks.\n\n`SEMI_MONTHLY`: Assigned to a transaction stream that occurs approximately twice per month. This frequency is typically seen for inflow transaction streams.\n\n`MONTHLY`: Assigned to a transaction stream that occurs approximately every month.\n\n`UNKNOWN`: Assigned to a transaction stream that does not fit any of the pre-defined frequencies.',
  )
  .configure({ ref: 'RecurringTransactionFrequency' })

export type RecurringTransactionFrequency = typeof RecurringTransactionFrequencySchema.infer

export const RecurringTransactionsUpdateWebhookSchema = type({
  account_ids: type('string[]').describe(
    'A list of `account_ids` for accounts that have new or updated recurring transactions data.',
  ),
  environment: WebhookEnvironmentValuesSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`RECURRING_TRANSACTIONS_UPDATE`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    'Fired when recurring transactions data is updated. This includes when a new recurring stream is detected or when a new transaction is added to an existing recurring stream. The `RECURRING_TRANSACTIONS_UPDATE` webhook will also fire when one or more attributes of the recurring stream changes, which is usually a result of the addition, update, or removal of transactions to the stream.\n\nAfter receipt of this webhook, the updated data can be fetched from `/transactions/recurring/get`.',
  )
  .configure({ ref: 'RecurringTransactionsUpdateWebhook' })

export type RecurringTransactionsUpdateWebhook =
  typeof RecurringTransactionsUpdateWebhookSchema.infer

export const TransferAmountSchema = type('string')
  .describe(
    'The amount of the transfer (decimal string with two digits of precision e.g. "10.00").',
  )
  .configure({ ref: 'TransferAmount' })

export type TransferAmount = typeof TransferAmountSchema.infer

export const TransferFundingAccountIDResponseSchema = type('string')
  .describe(
    'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited.',
  )
  .configure({ ref: 'TransferFundingAccountIDResponse' })

export type TransferFundingAccountIDResponse = typeof TransferFundingAccountIDResponseSchema.infer

export const TransferNetworkSchema = type("'ach' | 'same-day-ach' | 'rtp'")
  .describe(
    'The network or rails used for the transfer.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  )
  .configure({ ref: 'TransferNetwork' })

export type TransferNetwork = typeof TransferNetworkSchema.infer

export const TransferScheduleIntervalCountSchema = type('number.integer')
  .describe(
    'The number of recurring `interval_units` between originations. The recurring interval(before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`.\nFor instance, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week` and `interval_count` = 2.',
  )
  .configure({ ref: 'TransferScheduleIntervalCount' })

export type TransferScheduleIntervalCount = typeof TransferScheduleIntervalCountSchema.infer

export const TransferScheduleIntervalUnitSchema = type("'week' | 'month'")
  .describe('The unit of the recurring interval.')
  .configure({ ref: 'TransferScheduleIntervalUnit' })

export type TransferScheduleIntervalUnit = typeof TransferScheduleIntervalUnitSchema.infer

export const TransferRecurringScheduleSchema = type({
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`.\nIf the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/transfer/recurring/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
    ),
  interval_count: TransferScheduleIntervalCountSchema,
  interval_execution_day: type('number.integer').describe(
    'The day of the interval on which to schedule the transfer.\n\nIf the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday).\n\nIf the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the transfer on. Integers from 1 to 28 can be used to make a transfer on that day of the month. Negative integers from -1 to -5 can be used to make a transfer relative to the end of the month. To make a transfer on the last day of the month, use -1; to make the transfer on the second-to-last day, use -2, and so on.\n\nThe transfer will be originated on next available banking day if the designated day is a non banking day.',
  ),
  interval_unit: TransferScheduleIntervalUnitSchema,
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/transfer/recurring/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
  ),
})
  .describe('The schedule that the recurring transfer will be executed on.')
  .configure({ ref: 'TransferRecurringSchedule' })

export type TransferRecurringSchedule = typeof TransferRecurringScheduleSchema.infer

export const TransferRecurringStatusSchema = type("'active' | 'cancelled' | 'expired'")
  .describe(
    'The status of the recurring transfer.\n\n`active`: The recurring transfer is currently active.\n`cancelled`: The recurring transfer was cancelled by the client or Plaid.\n`expired`: The recurring transfer has completed all originations according to its recurring schedule.',
  )
  .configure({ ref: 'TransferRecurringStatus' })

export type TransferRecurringStatus = typeof TransferRecurringStatusSchema.infer

export const TransferTypeSchema = type("'debit' | 'credit'")
  .describe(
    'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  )
  .configure({ ref: 'TransferType' })

export type TransferType = typeof TransferTypeSchema.infer

export const TransferUserAddressInResponseSchema = type(
  type({
    city: type('string | null').describe('Ex. "San Francisco"'),
    country: type('string | null').describe('A two-letter country code (e.g., "US").'),
    postal_code: type('string | null').describe('The postal code (e.g., "94103").'),
    region: type('string | null').describe('The state or province (e.g., "CA").'),
    street: type('string | null').describe('The street number and name (i.e., "100 Market St.").'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('The address associated with the account holder.')
  .configure({ ref: 'TransferUserAddressInResponse' })

export type TransferUserAddressInResponse = typeof TransferUserAddressInResponseSchema.infer

export const TransferUserInResponseSchema = type({
  address: TransferUserAddressInResponseSchema,
  email_address: type('string | null').describe("The user's email address."),
  legal_name: type('string').describe("The user's legal name."),
  phone_number: type('string | null').describe("The user's phone number."),
  '+': 'delete',
})
  .describe('The legal name and other information for the account holder.')
  .configure({ ref: 'TransferUserInResponse' })

export type TransferUserInResponse = typeof TransferUserInResponseSchema.infer

export const RecurringTransferSchema = type({
  account_id: type('string').describe(
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
  ),
  description: type('string').describe('The description of the recurring transfer.'),
  funding_account_id: TransferFundingAccountIDResponseSchema,
  iso_currency_code: type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  network: TransferNetworkSchema,
  next_origination_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n\nThe next transfer origination date after bank holiday adjustment.',
  ),
  origination_account_id: type('string').describe(
    'Plaid’s unique identifier for the origination account that was used for this transfer.',
  ),
  recurring_transfer_id: RecurringTransferIDSchema,
  schedule: TransferRecurringScheduleSchema,
  status: TransferRecurringStatusSchema,
  'test_clock_id?': type('string | null').describe('Plaid’s unique identifier for a test clock.'),
  transfer_ids: type(TransferIDSchema).array(),
  type: TransferTypeSchema,
  user: TransferUserInResponseSchema,
  '+': 'delete',
})
  .describe('Represents a recurring transfer within the Transfers API.')
  .configure({ ref: 'RecurringTransfer' })

export type RecurringTransfer = typeof RecurringTransferSchema.infer

export const RecurringTransferNullableSchema = type(RecurringTransferSchema)
  .and(type(type({})).or('null'))
  .describe('Represents a recurring transfer within the Transfers API.')
  .configure({ ref: 'RecurringTransferNullable' })

export type RecurringTransferNullable = typeof RecurringTransferNullableSchema.infer

export const TransferAuthorizationDecisionSchema = type("'approved' | 'declined'")
  .describe(
    "\nA decision regarding the proposed transfer.\n\n`approved` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`declined` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  )
  .configure({ ref: 'TransferAuthorizationDecision' })

export type TransferAuthorizationDecision = typeof TransferAuthorizationDecisionSchema.infer

export const TransferAuthorizationDecisionRationaleCodeSchema = type(
  "'NSF' | 'RISK' | 'TRANSFER_LIMIT_REACHED' | 'MANUALLY_VERIFIED_ITEM' | 'ITEM_LOGIN_REQUIRED' | 'PAYMENT_PROFILE_LOGIN_REQUIRED' | 'ERROR' | 'MIGRATED_ACCOUNT_ITEM'",
)
  .describe(
    'A code representing the rationale for approving or declining the proposed transfer. Possible values are:\n\n`MANUALLY_VERIFIED_ITEM` – Item created via same-day micro deposits, limited information available. Plaid will offer `approved` as a transaction decision.\n\n`ITEM_LOGIN_REQUIRED` – Unable to collect the account information due to Item staleness. Can be rectified using Link in update mode. Plaid will offer `approved` as a transaction decision.\n\n`PAYMENT_PROFILE_LOGIN_REQUIRED` - Unable to collect the account information due to invalid login when using Payment Profiles. Can be rectified using update mode for Payment Profile. Plaid will offer `approved` as a transaction decision.\n\n`ERROR` – Unable to collect the account information due to an error. Plaid will offer `approved` as a transaction decision.\n\n`NSF` – Transaction likely to result in a return due to insufficient funds. Plaid will offer `declined` as a transaction decision.\n\n`RISK` - Transaction is high-risk. Plaid will offer `declined` as a transaction decision.\n\n`TRANSFER_LIMIT_REACHED` - One or several transfer limits are reached, e.g. monthly transfer limit. Plaid will offer `declined` as a transaction decision.\n\n`MIGRATED_ACCOUNT_ITEM` - Item created via `/transfer/account_migration` endpoint, limited information available. Plaid will offer `approved` as a transaction decision.',
  )
  .configure({ ref: 'TransferAuthorizationDecisionRationaleCode' })

export type TransferAuthorizationDecisionRationaleCode =
  typeof TransferAuthorizationDecisionRationaleCodeSchema.infer

export const RecurringTransferSkippedWebhookSchema = type({
  authorization_decision: TransferAuthorizationDecisionSchema,
  'authorization_decision_rationale_code?': TransferAuthorizationDecisionRationaleCodeSchema,
  environment: WebhookEnvironmentValuesSchema,
  recurring_transfer_id: RecurringTransferIDSchema,
  skipped_origination_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The planned date on which Plaid is unable to originate a new ACH transaction of the recurring transfer. This will be of the form YYYY-MM-DD.',
  ),
  webhook_code: type('string').describe('`RECURRING_TRANSFER_SKIPPED`'),
  webhook_type: type('string').describe('`TRANSFER`'),
  '+': 'delete',
})
  .describe(
    'Fired when Plaid is unable to originate a new ACH transaction of the recurring transfer on the planned date.',
  )
  .configure({ ref: 'RecurringTransferSkippedWebhook' })

export type RecurringTransferSkippedWebhook = typeof RecurringTransferSkippedWebhookSchema.infer

export const RemovedTransactionSchema = type({
  'transaction_id?': type('string').describe('The ID of the removed transaction.'),
})
  .describe('A representation of a removed transaction')
  .configure({ ref: 'RemovedTransaction' })

export type RemovedTransaction = typeof RemovedTransactionSchema.infer

export const SandboxBankTransferFireWebhookRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  webhook: type('string').describe('The URL to which the webhook should be sent.'),
})
  .describe('Defines the request schema for `/sandbox/bank_transfer/fire_webhook`')
  .configure({ ref: 'SandboxBankTransferFireWebhookRequest' })

export type SandboxBankTransferFireWebhookRequest =
  typeof SandboxBankTransferFireWebhookRequestSchema.infer

export const SandboxBankTransferFireWebhookResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/bank_transfer/fire_webhook`')
  .configure({ ref: 'SandboxBankTransferFireWebhookResponse' })

export type SandboxBankTransferFireWebhookResponse =
  typeof SandboxBankTransferFireWebhookResponseSchema.infer

export const SandboxBankTransferSimulateRequestSchema = type({
  bank_transfer_id: BankTransferIDSchema,
  'client_id?': APIClientIDSchema,
  event_type: type('string').describe(
    'The asynchronous event to be simulated. May be: `posted`, `failed`, or `reversed`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `reversed`\n',
  ),
  'failure_reason?': BankTransferFailureSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/sandbox/bank_transfer/simulate`')
  .configure({ ref: 'SandboxBankTransferSimulateRequest' })

export type SandboxBankTransferSimulateRequest =
  typeof SandboxBankTransferSimulateRequestSchema.infer

export const SandboxBankTransferSimulateResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/bank_transfer/simulate`')
  .configure({ ref: 'SandboxBankTransferSimulateResponse' })

export type SandboxBankTransferSimulateResponse =
  typeof SandboxBankTransferSimulateResponseSchema.infer

export const SandboxIncomeFireWebhookRequestSchema = type({
  'client_id?': APIClientIDSchema,
  item_id: type('string').describe('The Item ID associated with the verification.'),
  'secret?': APISecretSchema,
  'user_id?': UserIdSchema,
  verification_status: type(
    "'VERIFICATION_STATUS_PROCESSING_COMPLETE' | 'VERIFICATION_STATUS_PROCESSING_FAILED' | 'VERIFICATION_STATUS_PENDING_APPROVAL'",
  ).describe(
    '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
  ),
  webhook: type('string').describe('The URL to which the webhook should be sent.'),
})
  .describe(
    'SandboxIncomeFireWebhookRequest defines the request schema for `/sandbox/income/fire_webhook`',
  )
  .configure({ ref: 'SandboxIncomeFireWebhookRequest' })

export type SandboxIncomeFireWebhookRequest = typeof SandboxIncomeFireWebhookRequestSchema.infer

export const SandboxIncomeFireWebhookResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'SandboxIncomeFireWebhookResponse defines the response schema for `/sandbox/income/fire_webhook`',
  )
  .configure({ ref: 'SandboxIncomeFireWebhookResponse' })

export type SandboxIncomeFireWebhookResponse = typeof SandboxIncomeFireWebhookResponseSchema.infer

export const WebhookTypeSchema = type(
  "'AUTH' | 'HOLDINGS' | 'INVESTMENTS_TRANSACTIONS' | 'ITEM' | 'LIABILITIES' | 'TRANSACTIONS'",
)
  .describe('The webhook types that can be fired by this test endpoint.')
  .configure({ ref: 'WebhookType' })

export type WebhookType = typeof WebhookTypeSchema.infer

export const SandboxItemFireWebhookRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  webhook_code: type(
    "'DEFAULT_UPDATE' | 'NEW_ACCOUNTS_AVAILABLE' | 'AUTH_DATA_UPDATE' | 'RECURRING_TRANSACTIONS_UPDATE' | 'SYNC_UPDATES_AVAILABLE'",
  ).describe('The webhook codes that can be fired by this test endpoint.'),
  'webhook_type?': WebhookTypeSchema,
})
  .describe(
    'SandboxItemFireWebhookRequest defines the request schema for `/sandbox/item/fire_webhook`',
  )
  .configure({ ref: 'SandboxItemFireWebhookRequest' })

export type SandboxItemFireWebhookRequest = typeof SandboxItemFireWebhookRequestSchema.infer

export const SandboxItemFireWebhookResponseSchema = type({
  request_id: RequestIDSchema,
  webhook_fired: type('boolean').describe(
    'Value is `true`  if the test` webhook_code`  was successfully fired.',
  ),
  '+': 'delete',
})
  .describe(
    'SandboxItemFireWebhookResponse defines the response schema for `/sandbox/item/fire_webhook`',
  )
  .configure({ ref: 'SandboxItemFireWebhookResponse' })

export type SandboxItemFireWebhookResponse = typeof SandboxItemFireWebhookResponseSchema.infer

export const SandboxItemResetLoginRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'SandboxItemResetLoginRequest defines the request schema for `/sandbox/item/reset_login`',
  )
  .configure({ ref: 'SandboxItemResetLoginRequest' })

export type SandboxItemResetLoginRequest = typeof SandboxItemResetLoginRequestSchema.infer

export const SandboxItemResetLoginResponseSchema = type({
  request_id: RequestIDSchema,
  reset_login: type('boolean').describe('`true` if the call succeeded'),
  '+': 'delete',
})
  .describe(
    'SandboxItemResetLoginResponse defines the response schema for `/sandbox/item/reset_login`',
  )
  .configure({ ref: 'SandboxItemResetLoginResponse' })

export type SandboxItemResetLoginResponse = typeof SandboxItemResetLoginResponseSchema.infer

export const SandboxItemSetVerificationStatusRequestSchema = type({
  access_token: AccessTokenSchema,
  account_id: type('string').describe(
    'The `account_id` of the account whose verification status is to be modified',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  verification_status: type("'automatically_verified' | 'verification_expired'").describe(
    'The verification status to set the account to.',
  ),
})
  .describe(
    'SandboxItemSetVerificationStatusRequest defines the request schema for `/sandbox/item/set_verification_status`',
  )
  .configure({ ref: 'SandboxItemSetVerificationStatusRequest' })

export type SandboxItemSetVerificationStatusRequest =
  typeof SandboxItemSetVerificationStatusRequestSchema.infer

export const SandboxItemSetVerificationStatusResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'SandboxItemSetVerificationStatusResponse defines the response schema for `/sandbox/item/set_verification_status`',
  )
  .configure({ ref: 'SandboxItemSetVerificationStatusResponse' })

export type SandboxItemSetVerificationStatusResponse =
  typeof SandboxItemSetVerificationStatusResponseSchema.infer

export const SandboxOauthSelectAccountsRequestSchema = type({
  accounts: 'string[]',
  oauth_state_id: 'string',
})
  .describe('Defines the request schema for `sandbox/oauth/select_accounts`')
  .configure({ ref: 'SandboxOauthSelectAccountsRequest' })

export type SandboxOauthSelectAccountsRequest = typeof SandboxOauthSelectAccountsRequestSchema.infer

export const SandboxOauthSelectAccountsResponseSchema = type('unknown')
  .describe('Defines the response schema for `/sandbox/oauth/select_accounts`')
  .configure({ ref: 'SandboxOauthSelectAccountsResponse' })

export type SandboxOauthSelectAccountsResponse =
  typeof SandboxOauthSelectAccountsResponseSchema.infer

export const SandboxOverridePasswordSchema = type('string | null')
  .describe(
    'Test password to use for the creation of the Sandbox Item. Default value is `pass_good`.',
  )
  .configure({ ref: 'SandboxOverridePassword' })

export type SandboxOverridePassword = typeof SandboxOverridePasswordSchema.infer

export const SandboxOverrideUsernameSchema = type('string | null')
  .describe(
    'Test username to use for the creation of the Sandbox Item. Default value is `user_good`.',
  )
  .configure({ ref: 'SandboxOverrideUsername' })

export type SandboxOverrideUsername = typeof SandboxOverrideUsernameSchema.infer

export const SandboxPaymentProfileResetLoginRequestSchema = type({
  'client_id?': APIClientIDSchema,
  payment_profile_token: PaymentProfileTokenSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'SandboxPaymentProfileResetLoginRequest defines the request schema for `/sandbox/payment_profile/reset_login`',
  )
  .configure({ ref: 'SandboxPaymentProfileResetLoginRequest' })

export type SandboxPaymentProfileResetLoginRequest =
  typeof SandboxPaymentProfileResetLoginRequestSchema.infer

export const SandboxPaymentProfileResetLoginResponseSchema = type({
  request_id: RequestIDSchema,
  reset_login: type('boolean').describe('`true` if the call succeeded'),
  '+': 'delete',
})
  .describe(
    'SandboxPaymentProfileResetLoginResponse defines the response schema for `/sandbox/payment_profile/reset_login`',
  )
  .configure({ ref: 'SandboxPaymentProfileResetLoginResponse' })

export type SandboxPaymentProfileResetLoginResponse =
  typeof SandboxPaymentProfileResetLoginResponseSchema.infer

export const SandboxProcessorTokenCreateRequestOptionsSchema = type({
  'override_password?': SandboxOverridePasswordSchema,
  'override_username?': SandboxOverrideUsernameSchema,
})
  .describe(
    'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  )
  .configure({ ref: 'SandboxProcessorTokenCreateRequestOptions' })

export type SandboxProcessorTokenCreateRequestOptions =
  typeof SandboxProcessorTokenCreateRequestOptionsSchema.infer

export const SandboxProcessorTokenCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  institution_id: type('string').describe(
    'The ID of the institution the Item will be associated with',
  ),
  'options?': SandboxProcessorTokenCreateRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'SandboxProcessorTokenCreateRequest defines the request schema for `/sandbox/processor_token/create`',
  )
  .configure({ ref: 'SandboxProcessorTokenCreateRequest' })

export type SandboxProcessorTokenCreateRequest =
  typeof SandboxProcessorTokenCreateRequestSchema.infer

export const SandboxProcessorTokenCreateResponseSchema = type({
  processor_token: type('string').describe(
    'A processor token that can be used to call the `/processor/` endpoints.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'SandboxProcessorTokenCreateResponse defines the response schema for `/sandbox/processor_token/create`',
  )
  .configure({ ref: 'SandboxProcessorTokenCreateResponse' })

export type SandboxProcessorTokenCreateResponse =
  typeof SandboxProcessorTokenCreateResponseSchema.infer

export const SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema = type({
  'days_requested?': type('number.integer').describe(
    'The number of days of data to request for the Bank Income product',
  ),
})
  .describe(
    'Specifies options for Bank Income. This field is required if `income_verification` is included in the `initial_products` array and `bank` is specified in `income_source_types`.',
  )
  .configure({ ref: 'SandboxPublicTokenCreateRequestIncomeVerificationBankIncome' })

export type SandboxPublicTokenCreateRequestIncomeVerificationBankIncome =
  typeof SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema.infer

export const SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema = type({
  'bank_income?': SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema,
  'income_source_types?': type(IncomeVerificationSourceTypeSchema)
    .array()
    .describe(
      'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
    ),
})
  .describe(
    'A set of parameters for income verification options. This field is required if `income_verification` is included in the `initial_products` array.',
  )
  .configure({ ref: 'SandboxPublicTokenCreateRequestOptionsIncomeVerification' })

export type SandboxPublicTokenCreateRequestOptionsIncomeVerification =
  typeof SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema.infer

export const SandboxPublicTokenCreateRequestOptionsTransactionsSchema = type({
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
  ),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
  ),
})
  .describe('An optional set of parameters corresponding to transactions options.')
  .configure({ ref: 'SandboxPublicTokenCreateRequestOptionsTransactions' })

export type SandboxPublicTokenCreateRequestOptionsTransactions =
  typeof SandboxPublicTokenCreateRequestOptionsTransactionsSchema.infer

export const SandboxPublicTokenCreateRequestOptionsSchema = type({
  'income_verification?': SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema,
  'override_password?': SandboxOverridePasswordSchema,
  'override_username?': SandboxOverrideUsernameSchema,
  'transactions?': SandboxPublicTokenCreateRequestOptionsTransactionsSchema,
  'webhook?': type('string').describe('Specify a webhook to associate with the new Item.'),
})
  .describe(
    'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  )
  .configure({ ref: 'SandboxPublicTokenCreateRequestOptions' })

export type SandboxPublicTokenCreateRequestOptions =
  typeof SandboxPublicTokenCreateRequestOptionsSchema.infer

export const SandboxPublicTokenCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  initial_products: type(type(ProductsSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The products to initially pull for the Item. May be any products that the specified `institution_id`  supports. This array may not be empty.',
    ),
  institution_id: type('string').describe(
    'The ID of the institution the Item will be associated with',
  ),
  'options?': SandboxPublicTokenCreateRequestOptionsSchema,
  'secret?': APISecretSchema,
  'user_token?': UserTokenSchema,
})
  .describe(
    'SandboxPublicTokenCreateRequest defines the request schema for `/sandbox/public_token/create`',
  )
  .configure({ ref: 'SandboxPublicTokenCreateRequest' })

export type SandboxPublicTokenCreateRequest = typeof SandboxPublicTokenCreateRequestSchema.infer

export const SandboxPublicTokenCreateResponseSchema = type({
  public_token: type('string').describe(
    'A public token that can be exchanged for an access token using `/item/public_token/exchange`',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'SandboxPublicTokenCreateResponse defines the response schema for `/sandbox/public_token/create`',
  )
  .configure({ ref: 'SandboxPublicTokenCreateResponse' })

export type SandboxPublicTokenCreateResponse = typeof SandboxPublicTokenCreateResponseSchema.infer

export const SandboxTransferFireWebhookRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  webhook: type('string').describe('The URL to which the webhook should be sent.'),
})
  .describe('Defines the request schema for `/sandbox/transfer/fire_webhook`')
  .configure({ ref: 'SandboxTransferFireWebhookRequest' })

export type SandboxTransferFireWebhookRequest = typeof SandboxTransferFireWebhookRequestSchema.infer

export const SandboxTransferFireWebhookResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/fire_webhook`')
  .configure({ ref: 'SandboxTransferFireWebhookResponse' })

export type SandboxTransferFireWebhookResponse =
  typeof SandboxTransferFireWebhookResponseSchema.infer

export const SandboxTransferRepaymentSimulateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/repayment/simulate`')
  .configure({ ref: 'SandboxTransferRepaymentSimulateRequest' })

export type SandboxTransferRepaymentSimulateRequest =
  typeof SandboxTransferRepaymentSimulateRequestSchema.infer

export const SandboxTransferRepaymentSimulateResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/repayment/simulate`')
  .configure({ ref: 'SandboxTransferRepaymentSimulateResponse' })

export type SandboxTransferRepaymentSimulateResponse =
  typeof SandboxTransferRepaymentSimulateResponseSchema.infer

export const TransferFailureSchema = type(
  type({
    'ach_return_code?': type('string | null').describe(
      'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `returned`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes).',
    ),
    'description?': type('string').describe(
      'A human-readable description of the reason for the failure or reversal.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'The failure reason if the event type for a transfer is `"failed"` or `"returned"`. Null value otherwise.',
  )
  .configure({ ref: 'TransferFailure' })

export type TransferFailure = typeof TransferFailureSchema.infer

export const SandboxTransferSimulateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  event_type: type('string').describe(
    'The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, or `returned`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `returned`\n\n`posted` --> `settled`\n',
  ),
  'failure_reason?': TransferFailureSchema,
  'secret?': APISecretSchema,
  transfer_id: TransferIDSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/simulate`')
  .configure({ ref: 'SandboxTransferSimulateRequest' })

export type SandboxTransferSimulateRequest = typeof SandboxTransferSimulateRequestSchema.infer

export const SandboxTransferSimulateResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/simulate`')
  .configure({ ref: 'SandboxTransferSimulateResponse' })

export type SandboxTransferSimulateResponse = typeof SandboxTransferSimulateResponseSchema.infer

export const SandboxTransferSweepSimulateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/sweep/simulate`')
  .configure({ ref: 'SandboxTransferSweepSimulateRequest' })

export type SandboxTransferSweepSimulateRequest =
  typeof SandboxTransferSweepSimulateRequestSchema.infer

export const TransferSweepSchema = type({
  amount: type('string').describe(
    'Signed decimal amount of the sweep as it appears on your sweep account ledger (e.g. "-10.00")\n\nIf amount is not present, the sweep was net-settled to zero and outstanding debits and credits between the sweep account and Plaid are balanced.',
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime when the sweep occurred, in RFC 3339 format.'),
  funding_account_id: TransferFundingAccountIDResponseSchema,
  id: type('string').describe('Identifier of the sweep.'),
  iso_currency_code: type('string').describe('The currency of the sweep, e.g. "USD".'),
  settled: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date when the sweep settled, in the YYYY-MM-DD format.'),
  '+': 'delete',
})
  .describe(
    'Describes a sweep of funds to / from the sweep account.\n\nA sweep is associated with many sweep events (events of type `swept` or `return_swept`) which can be retrieved by invoking the `/transfer/event/list` endpoint with the corresponding `sweep_id`.\n\n`swept` events occur when the transfer amount is credited or debited from your sweep account, depending on the `type` of the transfer. `return_swept` events occur when a transfer is returned and Plaid undoes the credit or debit.\n\nThe total sum of the `swept` and `return_swept` events is equal to the `amount` of the sweep Plaid creates and matches the amount of the entry on your sweep account ledger.',
  )
  .configure({ ref: 'TransferSweep' })

export type TransferSweep = typeof TransferSweepSchema.infer

export const SimulatedTransferSweepSchema = type(TransferSweepSchema)
  .and(type(type({})).or('null'))
  .describe(
    'A sweep returned from the `/sandbox/transfer/sweep/simulate` endpoint.\nCan be null if there are no transfers to include in a sweep.',
  )
  .configure({ ref: 'SimulatedTransferSweep' })

export type SimulatedTransferSweep = typeof SimulatedTransferSweepSchema.infer

export const SandboxTransferSweepSimulateResponseSchema = type({
  request_id: RequestIDSchema,
  'sweep?': SimulatedTransferSweepSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/sweep/simulate`')
  .configure({ ref: 'SandboxTransferSweepSimulateResponse' })

export type SandboxTransferSweepSimulateResponse =
  typeof SandboxTransferSweepSimulateResponseSchema.infer

export const VirtualTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`.',
  )
  .configure({ ref: 'VirtualTime' })

export type VirtualTime = typeof VirtualTimeSchema.infer

export const TransferTestClockIDSchema = type('string')
  .describe('Plaid’s unique identifier for a test clock.')
  .configure({ ref: 'TransferTestClockID' })

export type TransferTestClockID = typeof TransferTestClockIDSchema.infer

export const SandboxTransferTestClockAdvanceRequestSchema = type({
  'client_id?': APIClientIDSchema,
  new_virtual_time: VirtualTimeSchema,
  'secret?': APISecretSchema,
  test_clock_id: TransferTestClockIDSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/test_clock/advance`')
  .configure({ ref: 'SandboxTransferTestClockAdvanceRequest' })

export type SandboxTransferTestClockAdvanceRequest =
  typeof SandboxTransferTestClockAdvanceRequestSchema.infer

export const SandboxTransferTestClockAdvanceResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/test_clock/advance`')
  .configure({ ref: 'SandboxTransferTestClockAdvanceResponse' })

export type SandboxTransferTestClockAdvanceResponse =
  typeof SandboxTransferTestClockAdvanceResponseSchema.infer

export const SandboxTransferTestClockCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  virtual_time: VirtualTimeSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/test_clock/create`')
  .configure({ ref: 'SandboxTransferTestClockCreateRequest' })

export type SandboxTransferTestClockCreateRequest =
  typeof SandboxTransferTestClockCreateRequestSchema.infer

export const TransferTestClockSchema = type({
  test_clock_id: TransferTestClockIDSchema,
  virtual_time: VirtualTimeSchema,
  '+': 'delete',
})
  .describe('Defines the test clock for a transfer.')
  .configure({ ref: 'TransferTestClock' })

export type TransferTestClock = typeof TransferTestClockSchema.infer

export const SandboxTransferTestClockCreateResponseSchema = type({
  request_id: RequestIDSchema,
  test_clock: TransferTestClockSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/test_clock/create`')
  .configure({ ref: 'SandboxTransferTestClockCreateResponse' })

export type SandboxTransferTestClockCreateResponse =
  typeof SandboxTransferTestClockCreateResponseSchema.infer

export const SandboxTransferTestClockGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  test_clock_id: TransferTestClockIDSchema,
})
  .describe('Defines the request schema for `/sandbox/transfer/test_clock/get`')
  .configure({ ref: 'SandboxTransferTestClockGetRequest' })

export type SandboxTransferTestClockGetRequest =
  typeof SandboxTransferTestClockGetRequestSchema.infer

export const SandboxTransferTestClockGetResponseSchema = type({
  request_id: RequestIDSchema,
  test_clock: TransferTestClockSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/test_clock/get`')
  .configure({ ref: 'SandboxTransferTestClockGetResponse' })

export type SandboxTransferTestClockGetResponse =
  typeof SandboxTransferTestClockGetResponseSchema.infer

export const SandboxTransferTestClockListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of test clocks to return.',
  ),
  'end_virtual_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'offset?': type('number.integer >= 0').describe(
    'The number of test clocks to skip before returning results.',
  ),
  'secret?': APISecretSchema,
  'start_virtual_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
})
  .describe('Defines the request schema for `/sandbox/transfer/test_clock/list`')
  .configure({ ref: 'SandboxTransferTestClockListRequest' })

export type SandboxTransferTestClockListRequest =
  typeof SandboxTransferTestClockListRequestSchema.infer

export const SandboxTransferTestClockListResponseSchema = type({
  request_id: RequestIDSchema,
  test_clocks: type(TransferTestClockSchema).array(),
  '+': 'delete',
})
  .describe('Defines the response schema for `/sandbox/transfer/test_clock/list`')
  .configure({ ref: 'SandboxTransferTestClockListResponse' })

export type SandboxTransferTestClockListResponse =
  typeof SandboxTransferTestClockListResponseSchema.infer

export const ScreeningHitAnalysisSchema = type({
  'dates_of_birth?': MatchSummaryCodeSchema,
  'documents?': MatchSummaryCodeSchema,
  'locations?': MatchSummaryCodeSchema,
  'names?': MatchSummaryCodeSchema,
  search_terms_version: type('number').describe(
    "The version of the screening's `search_terms` that were compared when the screening hit was added. screening hits are immutable once they have been reviewed. If changes are detected due to updates to the screening's `search_terms`, the associated program, or the list's source data prior to review, the screening hit will be updated to reflect those changes.",
  ),
})
  .describe(
    'Analysis information describing why a screening hit matched the provided user information',
  )
  .configure({ ref: 'ScreeningHitAnalysis' })

export type ScreeningHitAnalysis = typeof ScreeningHitAnalysisSchema.infer

export const ScreeningHitDateOfBirthItemSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': DateRangeSchema,
})
  .describe('Analyzed date of birth for the associated hit')
  .configure({ ref: 'ScreeningHitDateOfBirthItem' })

export type ScreeningHitDateOfBirthItem = typeof ScreeningHitDateOfBirthItemSchema.infer

export const WatchlistScreeningDocumentTypeSchema = type(
  "'birth_certificate' | 'drivers_license' | 'immigration_number' | 'military_id' | 'other' | 'passport' | 'personal_identification' | 'ration_card' | 'ssn' | 'student_id' | 'tax_id' | 'travel_document' | 'voter_id'",
)
  .describe(
    'The kind of official document represented by this object.\n\n`birth_certificate` - A certificate of birth\n\n`drivers_license` - A license to operate a motor vehicle\n\n`immigration_number` - Immigration or residence documents\n\n`military_id` - Identification issued by a military group\n\n`other` - Any document not covered by other categories\n\n`passport` - An official passport issue by a government\n\n`personal_identification` - Any generic personal identification that is not covered by other categories\n\n`ration_card` - Identification that entitles the holder to rations\n\n`ssn` - United States Social Security Number\n\n`student_id` - Identification issued by an educational institution\n\n`tax_id` - Identification issued for the purpose of collecting taxes\n\n`travel_document` - Visas, entry permits, refugee documents, etc.\n\n`voter_id` - Identification issued for the purpose of voting',
  )
  .configure({ ref: 'WatchlistScreeningDocumentType' })

export type WatchlistScreeningDocumentType = typeof WatchlistScreeningDocumentTypeSchema.infer

export const WatchlistScreeningDocumentSchema = type({
  number: WatchlistScreeningDocumentValueSchema,
  type: WatchlistScreeningDocumentTypeSchema,
})
  .describe(
    'An official document, usually issued by a governing body or institution, with an associated identifier.',
  )
  .configure({ ref: 'WatchlistScreeningDocument' })

export type WatchlistScreeningDocument = typeof WatchlistScreeningDocumentSchema.infer

export const ScreeningHitDocumentsItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': WatchlistScreeningDocumentSchema,
})
  .describe('Analyzed document information for the associated hit')
  .configure({ ref: 'ScreeningHitDocumentsItems' })

export type ScreeningHitDocumentsItems = typeof ScreeningHitDocumentsItemsSchema.infer

export const ScreeningHitNamesItemsSchema = type({
  'analysis?': MatchSummarySchema,
  'data?': IndividualScreeningHitNamesSchema,
})
  .describe('Analyzed name information for the associated hit')
  .configure({ ref: 'ScreeningHitNamesItems' })

export type ScreeningHitNamesItems = typeof ScreeningHitNamesItemsSchema.infer

export const ScreeningHitDataSchema = type({
  'dates_of_birth?': type(ScreeningHitDateOfBirthItemSchema)
    .array()
    .describe('Dates of birth associated with the watchlist hit'),
  'documents?': type(ScreeningHitDocumentsItemsSchema)
    .array()
    .describe('Documents associated with the watchlist hit'),
  'locations?': type(GenericScreeningHitLocationItemsSchema)
    .array()
    .describe('Locations associated with the watchlist hit'),
  'names?': type(ScreeningHitNamesItemsSchema)
    .array()
    .describe('Names associated with the watchlist hit'),
})
  .describe('Information associated with the watchlist hit')
  .configure({ ref: 'ScreeningHitData' })

export type ScreeningHitData = typeof ScreeningHitDataSchema.infer

export const ScreeningStatusUpdatedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  screening_id: type('string').describe('The ID of the associated screening.'),
  webhook_code: type('string').describe('`STATUS_UPDATED`'),
  webhook_type: type('string').describe('`SCREENING`'),
  '+': 'delete',
})
  .describe(
    'Fired when an individual screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  )
  .configure({ ref: 'ScreeningStatusUpdatedWebhook' })

export type ScreeningStatusUpdatedWebhook = typeof ScreeningStatusUpdatedWebhookSchema.infer

export const SignalDecisionReportRequestSchema = type({
  'amount_instantly_available?': type('number | null').describe(
    'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
  ),
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    ),
  'days_funds_on_hold?': type('number.integer >= 0 | null').describe(
    'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
  ),
  'decision_outcome?': SignalDecisionOutcomeSchema,
  initiated: type('boolean').describe(
    '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
  ),
  'payment_method?': SignalPaymentMethodSchema,
  'secret?': APISecretSchema,
})
  .describe('SignalDecisionReportRequest defines the request schema for `/signal/decision/report`')
  .configure({ ref: 'SignalDecisionReportRequest' })

export type SignalDecisionReportRequest = typeof SignalDecisionReportRequestSchema.infer

export const SignalDecisionReportResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'SignalDecisionReportResponse defines the response schema for `/signal/decision/report`',
  )
  .configure({ ref: 'SignalDecisionReportResponse' })

export type SignalDecisionReportResponse = typeof SignalDecisionReportResponseSchema.infer

export const SignalEvaluateRequestSchema = type({
  access_token: AccessTokenSchema,
  account_id: type('string').describe(
    'The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.\n\nThis will return an [`INVALID_ACCOUNT_ID`](/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid.',
  ),
  amount: type('number').describe('The transaction amount, in USD (e.g. `102.05`)'),
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    ),
  'client_user_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
    ),
  'default_payment_method?': type('string | null').describe(
    'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
  ),
  'device?': SignalDeviceSchema,
  'is_recurring?': type('boolean | null').describe(
    '`true` if the ACH transaction is a recurring transaction; `false` otherwise ',
  ),
  'secret?': APISecretSchema,
  'user?': SignalUserSchema,
  'user_present?': type('boolean | null').describe(
    '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
  ),
})
  .describe('SignalEvaluateRequest defines the request schema for `/signal/evaluate`')
  .configure({ ref: 'SignalEvaluateRequest' })

export type SignalEvaluateRequest = typeof SignalEvaluateRequestSchema.infer

export const SignalEvaluateResponseSchema = type({
  'core_attributes?': SignalEvaluateCoreAttributesSchema,
  request_id: RequestIDSchema,
  scores: SignalScoresSchema,
  '+': 'delete',
})
  .describe('SignalEvaluateResponse defines the response schema for `/signal/income/evaluate`')
  .configure({ ref: 'SignalEvaluateResponse' })

export type SignalEvaluateResponse = typeof SignalEvaluateResponseSchema.infer

export const SignalPrepareRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('SignalPrepareRequest defines the request schema for `/signal/prepare`')
  .configure({ ref: 'SignalPrepareRequest' })

export type SignalPrepareRequest = typeof SignalPrepareRequestSchema.infer

export const SignalPrepareResponseSchema = type({ request_id: RequestIDSchema, '+': 'delete' })
  .describe('SignalPrepareResponse defines the response schema for `/signal/prepare`')
  .configure({ ref: 'SignalPrepareResponse' })

export type SignalPrepareResponse = typeof SignalPrepareResponseSchema.infer

export const SignalReturnReportRequestSchema = type({
  'client_id?': APIClientIDSchema,
  client_transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    ),
  return_code: type('string').describe(
    'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
  ),
  'returned_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
    ),
  'secret?': APISecretSchema,
})
  .describe('SignalReturnReportRequest defines the request schema for `/signal/return/report`')
  .configure({ ref: 'SignalReturnReportRequest' })

export type SignalReturnReportRequest = typeof SignalReturnReportRequestSchema.infer

export const SignalReturnReportResponseSchema = type({ request_id: RequestIDSchema, '+': 'delete' })
  .describe('SignalReturnReportResponse defines the response schema for `/signal/return/report`')
  .configure({ ref: 'SignalReturnReportResponse' })

export type SignalReturnReportResponse = typeof SignalReturnReportResponseSchema.infer

export const StandaloneAccountTypeSchema = type({
  credit: CreditAccountSchema,
  depository: DepositoryAccountSchema,
  investment: InvestmentAccountSubtypeStandaloneSchema,
  loan: LoanAccountSchema,
  other: type('string').describe(
    'Other or unknown account type. Supported products for `other` accounts are: Balance, Transactions, Identity, and Assets.',
  ),
  '+': 'delete',
})
  .describe(
    'The schema below describes the various `types` and corresponding `subtypes` that Plaid recognizes and reports for financial institution accounts.',
  )
  .configure({ ref: 'StandaloneAccountType' })

export type StandaloneAccountType = typeof StandaloneAccountTypeSchema.infer

export const UnofficialCurrencyCodeListSchema = type({
  ADA: type('string').describe('Cardano'),
  BAT: type('string').describe('Basic Attention Token'),
  BCH: type('string').describe('Bitcoin Cash'),
  BNB: type('string').describe('Binance Coin'),
  'BSV?': type('string').describe('Bitcoin Satoshi Vision'),
  BTC: type('string').describe('Bitcoin'),
  BTG: type('string').describe('Bitcoin Gold'),
  CNH: type('string').describe('Chinese Yuan (offshore)'),
  DASH: type('string').describe('Dash'),
  DOGE: type('string').describe('Dogecoin'),
  ETC: type('string').describe('Ethereum Classic'),
  ETH: type('string').describe('Ethereum'),
  GBX: type('string').describe('Pence sterling, i.e. British penny'),
  LSK: type('string').describe('Lisk'),
  NEO: type('string').describe('Neo'),
  OMG: type('string').describe('OmiseGO'),
  QTUM: type('string').describe('Qtum'),
  USDT: type('string').describe('Tether'),
  XLM: type('string').describe('Stellar Lumen'),
  XMR: type('string').describe('Monero'),
  XRP: type('string').describe('Ripple'),
  ZEC: type('string').describe('Zcash'),
  ZRX: type('string').describe('0x'),
})
  .describe('List of unofficial currency codes')
  .configure({ ref: 'UnofficialCurrencyCodeList' })

export type UnofficialCurrencyCodeList = typeof UnofficialCurrencyCodeListSchema.infer

export const StandaloneCurrencyCodeListSchema = type({
  iso_currency_code: type('string').describe('Plaid supports all ISO 4217 currency codes.'),
  unofficial_currency_code: UnofficialCurrencyCodeListSchema,
  '+': 'delete',
})
  .describe('The following currency codes are supported by Plaid.')
  .configure({ ref: 'StandaloneCurrencyCodeList' })

export type StandaloneCurrencyCodeList = typeof StandaloneCurrencyCodeListSchema.infer

export const StandaloneInvestmentTransactionBuyTypeSchema = type({
  'assignment?': type('string').describe('Assignment of short option holding'),
  'buy?': type('string').describe('Purchase to open or increase a position'),
  'buy to cover?': type('string').describe('Purchase to close a short position'),
  'contribution?': type('string').describe('Inflow of assets into a tax-advantaged account'),
  'dividend reinvestment?': type('string').describe('Purchase using proceeds from a cash dividend'),
  'interest reinvestment?': type('string').describe(
    'Purchase using proceeds from a cash interest payment',
  ),
  'long-term capital gain reinvestment?': type('string').describe(
    'Purchase using long-term capital gain cash proceeds',
  ),
  'short-term capital gain reinvestment?': type('string').describe(
    'Purchase using short-term capital gain cash proceeds',
  ),
})
  .describe('Buying an investment')
  .configure({ ref: 'StandaloneInvestmentTransactionBuyType' })

export type StandaloneInvestmentTransactionBuyType =
  typeof StandaloneInvestmentTransactionBuyTypeSchema.infer

export const StandaloneInvestmentTransactionCashTypeSchema = type({
  'account fee?': type('string').describe('Fees paid for account maintenance'),
  'contribution?': type('string').describe('Inflow of assets into a tax-advantaged account'),
  'deposit?': type('string').describe('Inflow of cash into an account'),
  'dividend?': type('string').describe('Inflow of cash from a dividend'),
  'interest?': type('string').describe('Inflow of cash from interest'),
  'legal fee?': type('string').describe('Fees paid for legal charges or services'),
  'long-term capital gain?': type('string').describe('Long-term capital gain received as cash'),
  'management fee?': type('string').describe(
    'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
  ),
  'margin expense?': type('string').describe('Fees paid for maintaining margin debt'),
  'non-qualified dividend?': type('string').describe(
    'Inflow of cash from a non-qualified dividend',
  ),
  'non-resident tax?': type('string').describe(
    'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
  ),
  'pending credit?': type('string').describe('Pending inflow of cash'),
  'pending debit?': type('string').describe('Pending outflow of cash'),
  'qualified dividend?': type('string').describe('Inflow of cash from a qualified dividend'),
  'short-term capital gain?': type('string').describe('Short-term capital gain received as cash'),
  'stock distribution?': type('string').describe('Inflow of stock from a distribution'),
  'tax?': type('string').describe('Taxes paid on behalf of the investor'),
  'tax withheld?': type('string').describe('Taxes withheld on behalf of the customer'),
  'transfer fee?': type('string').describe('Fees incurred for transfer of a holding or account'),
  'trust fee?': type('string').describe('Fees related to administration of a trust account'),
  'unqualified gain?': type('string').describe('Unqualified capital gain received as cash'),
  'withdrawal?': type('string').describe('Outflow of cash from an account'),
})
  .describe('Activity that modifies a cash position')
  .configure({ ref: 'StandaloneInvestmentTransactionCashType' })

export type StandaloneInvestmentTransactionCashType =
  typeof StandaloneInvestmentTransactionCashTypeSchema.infer

export const StandaloneInvestmentTransactionFeeTypeSchema = type({
  'account fee?': type('string').describe('Fees paid for account maintenance'),
  'adjustment?': type('string').describe('Increase or decrease in quantity of item'),
  'dividend?': type('string').describe('Inflow of cash from a dividend'),
  'interest?': type('string').describe('Inflow of cash from interest'),
  'interest receivable?': type('string').describe('Inflow of cash from interest receivable'),
  'legal fee?': type('string').describe('Fees paid for legal charges or services'),
  'long-term capital gain?': type('string').describe('Long-term capital gain received as cash'),
  'management fee?': type('string').describe(
    'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
  ),
  'margin expense?': type('string').describe('Fees paid for maintaining margin debt'),
  'non-qualified dividend?': type('string').describe(
    'Inflow of cash from a non-qualified dividend',
  ),
  'non-resident tax?': type('string').describe(
    'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
  ),
  'qualified dividend?': type('string').describe('Inflow of cash from a qualified dividend'),
  'return of principal?': type('string').describe('Repayment of loan principal'),
  'short-term capital gain?': type('string').describe('Short-term capital gain received as cash'),
  'stock distribution?': type('string').describe('Inflow of stock from a distribution'),
  'tax?': type('string').describe('Taxes paid on behalf of the investor'),
  'tax withheld?': type('string').describe('Taxes withheld on behalf of the customer'),
  'transfer fee?': type('string').describe('Fees incurred for transfer of a holding or account'),
  'trust fee?': type('string').describe('Fees related to administration of a trust account'),
  'unqualified gain?': type('string').describe('Unqualified capital gain received as cash'),
})
  .describe('Fees on the account, e.g. commission, bookkeeping, options-related.')
  .configure({ ref: 'StandaloneInvestmentTransactionFeeType' })

export type StandaloneInvestmentTransactionFeeType =
  typeof StandaloneInvestmentTransactionFeeTypeSchema.infer

export const StandaloneInvestmentTransactionSellTypeSchema = type({
  'distribution?': type('string').describe('Outflow of assets from a tax-advantaged account'),
  'exercise?': type('string').describe('Exercise of an option or warrant contract'),
  'sell?': type('string').describe('Sell to close or decrease an existing holding'),
  'sell short?': type('string').describe('Sell to open a short position'),
})
  .describe('Selling an investment')
  .configure({ ref: 'StandaloneInvestmentTransactionSellType' })

export type StandaloneInvestmentTransactionSellType =
  typeof StandaloneInvestmentTransactionSellTypeSchema.infer

export const StandaloneInvestmentTransactionTransferTypeSchema = type({
  'adjustment?': type('string').describe('Increase or decrease in quantity of item'),
  'assignment?': type('string').describe('Assignment of short option holding'),
  'exercise?': type('string').describe('Exercise of an option or warrant contract'),
  'expire?': type('string').describe('Expiration of an option or warrant contract'),
  'merger?': type('string').describe(
    'Stock exchanged at a pre-defined ratio as part of a merger between companies',
  ),
  'request?': type('string').describe('Request fiat or cryptocurrency to an address or email'),
  'send?': type('string').describe(
    'Inflow or outflow of fiat or cryptocurrency to an address or email',
  ),
  'spin off?': type('string').describe(
    'Inflow of stock from spin-off transaction of an existing holding',
  ),
  'split?': type('string').describe('Inflow of stock from a forward split of an existing holding'),
  'trade?': type('string').describe('Trade of one cryptocurrency for another'),
  'transfer?': type('string').describe('Movement of assets into or out of an account'),
})
  .describe(
    'Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
  )
  .configure({ ref: 'StandaloneInvestmentTransactionTransferType' })

export type StandaloneInvestmentTransactionTransferType =
  typeof StandaloneInvestmentTransactionTransferTypeSchema.infer

export const StandaloneInvestmentTransactionTypeSchema = type({
  buy: StandaloneInvestmentTransactionBuyTypeSchema,
  cancel: type('string').describe('A cancellation of a pending transaction'),
  cash: StandaloneInvestmentTransactionCashTypeSchema,
  fee: StandaloneInvestmentTransactionFeeTypeSchema,
  sell: StandaloneInvestmentTransactionSellTypeSchema,
  transfer: StandaloneInvestmentTransactionTransferTypeSchema,
  '+': 'delete',
})
  .describe(
    'Valid values for investment transaction types and subtypes. Note that transactions representing inflow of cash will appear as negative amounts, outflow of cash will appear as positive amounts.',
  )
  .configure({ ref: 'StandaloneInvestmentTransactionType' })

export type StandaloneInvestmentTransactionType =
  typeof StandaloneInvestmentTransactionTypeSchema.infer

export const SyncUpdatesAvailableWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  historical_update_complete: type('boolean').describe(
    'Indicates if historical pull information is available.',
  ),
  initial_update_complete: type('boolean').describe(
    'Indicates if initial pull information is available.',
  ),
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`SYNC_UPDATES_AVAILABLE`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    "Fired when an Item's transactions change. This can be due to any event resulting in new changes, such as an initial 30-day transactions fetch upon the initialization of an Item with transactions, the backfill of historical transactions that occurs shortly after, or when changes are populated from a regularly-scheduled transactions update job. It is recommended to listen for the `SYNC_UPDATES_AVAILABLE` webhook when using the `/transactions/sync` endpoint. Note that when using `/transactions/sync` the older webhooks `INITIAL_UPDATE`, `HISTORICAL_UPDATE`, `DEFAULT_UPDATE`, and `TRANSACTIONS_REMOVED`, which are intended for use with `/transactions/get`, will also continue to be sent in order to maintain backwards compatibility. It is not necessary to listen for and respond to those webhooks when using `/transactions/sync`.\n\nAfter receipt of this webhook, the new changes can be fetched for the Item from `/transactions/sync`.\n\nNote that to receive this webhook for an Item, `/transactions/sync` must have been called at least once on that Item. This means that, unlike the `INITIAL_UPDATE` and `HISTORICAL_UPDATE` webhooks, it will not fire immediately upon Item creation. If `/transactions/sync` is called on an Item that was *not* initialized with Transactions, the webhook will fire twice: once the first 30 days of transactions data has been fetched, and a second time when all available historical transactions data has been fetched.\n\nThis webhook will typically not fire in the Sandbox environment, due to the lack of dynamic transactions data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`.",
  )
  .configure({ ref: 'SyncUpdatesAvailableWebhook' })

export type SyncUpdatesAvailableWebhook = typeof SyncUpdatesAvailableWebhookSchema.infer

export const TransactionCounterpartySchema = type({
  logo_url: type('string | null').describe(
    'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG filepath.',
  ),
  name: type('string').describe(
    'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
  ),
  type: CounterpartyTypeSchema,
  website: type('string | null').describe('The website associated with the counterparty.'),
  '+': 'delete',
})
  .describe(
    'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  )
  .configure({ ref: 'TransactionCounterparty' })

export type TransactionCounterparty = typeof TransactionCounterpartySchema.infer

export const TransactionCodeSchema = type(
  "'adjustment' | 'atm' | 'bank charge' | 'bill payment' | 'cash' | 'cashback' | 'cheque' | 'direct debit' | 'interest' | 'purchase' | 'standing order' | 'transfer'",
)
  .or('null')
  .describe(
    'An identifier classifying the transaction type.\n\nThis field is only populated for European institutions. For institutions in the US and Canada, this field is set to `null`.\n\n`adjustment:` Bank adjustment\n\n`atm:` Cash deposit or withdrawal via an automated teller machine\n\n`bank charge:` Charge or fee levied by the institution\n\n`bill payment`: Payment of a bill\n\n`cash:` Cash deposit or withdrawal\n\n`cashback:` Cash withdrawal while making a debit card purchase\n\n`cheque:` Document ordering the payment of money to another person or organization\n\n`direct debit:` Automatic withdrawal of funds initiated by a third party at a regular interval\n\n`interest:` Interest earned or incurred\n\n`purchase:` Purchase made with a debit or credit card\n\n`standing order:` Payment instructed by the account holder to a third party at a regular interval\n\n`transfer:` Transfer of money between accounts',
  )
  .configure({ ref: 'TransactionCode' })

export type TransactionCode = typeof TransactionCodeSchema.infer

export const TransactionSchema = type(TransactionBaseSchema)
  .and(
    type({
      authorized_date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The date that the transaction was authorized. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
        ),
      authorized_datetime: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Date and time when a transaction was authorized in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        ),
      'counterparties?': type(TransactionCounterpartySchema)
        .array()
        .describe(
          'The counterparties present in the transaction. Counterparties, such as the financial institutions, are extracted by Plaid from the raw description.',
        ),
      datetime: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Date and time when a transaction was posted in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        ),
      payment_channel: type("'online' | 'in store' | 'other'").describe(
        'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.\n\nThis field replaces the `transaction_type` field.\n',
      ),
      'personal_finance_category?': PersonalFinanceCategorySchema,
      'personal_finance_category_icon_url?': type('string').describe(
        'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
      ),
      transaction_code: TransactionCodeSchema,
      account_owner: 'unknown',
      pending_transaction_id: 'unknown',
      payment_meta: 'unknown',
      name: 'unknown',
      location: 'unknown',
      category_id: 'unknown',
      category: 'unknown',
      '+': 'delete',
    }),
  )
  .describe('A representation of a transaction')
  .configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const TransactionStreamAmountSchema = type({
  'amount?': type('number').describe('Represents the numerical value of an amount.'),
  'iso_currency_code?': type('string | null').describe(
    'The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
  ),
  'unofficial_currency_code?': type('string | null').describe(
    'The unofficial currency code of the amount. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
  ),
  '+': 'delete',
})
  .describe('Object with data pertaining to an amount on the transaction stream.')
  .configure({ ref: 'TransactionStreamAmount' })

export type TransactionStreamAmount = typeof TransactionStreamAmountSchema.infer

export const TransactionStreamStatusSchema = type(
  "'UNKNOWN' | 'MATURE' | 'EARLY_DETECTION' | 'TOMBSTONED'",
)
  .describe(
    'The current status of the transaction stream.\n\n`MATURE`: A `MATURE` recurring stream should have at least 3 transactions and happen on a regular cadence.\n\n`EARLY_DETECTION`: When a recurring transaction first appears in the transaction history and before it fulfills the requirement of a mature stream, the status will be `EARLY_DETECTION`.\n\n`TOMBSTONED`: A stream that was previously in the `EARLY_DETECTION` status will move to the `TOMBSTONED` status when no further transactions were found at the next expected date.\n\n`UNKNOWN`: A stream is assigned an `UNKNOWN` status when none of the other statuses are applicable.',
  )
  .configure({ ref: 'TransactionStreamStatus' })

export type TransactionStreamStatus = typeof TransactionStreamStatusSchema.infer

export const TransactionStreamSchema = type({
  account_id: type('string').describe('The ID of the account to which the stream belongs'),
  average_amount: TransactionStreamAmountSchema,
  category: type('string[]').describe(
    'A hierarchical array of the categories to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
  ),
  category_id: type('string').describe(
    'The ID of the category to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
  ),
  description: type('string').describe('A description of the transaction stream.'),
  first_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The posted date of the earliest transaction in the stream.'),
  frequency: RecurringTransactionFrequencySchema,
  is_active: type('boolean').describe('Indicates whether the transaction stream is still live.'),
  last_amount: TransactionStreamAmountSchema,
  last_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The posted date of the latest transaction in the stream.'),
  merchant_name: type('string | null').describe(
    'The merchant associated with the transaction stream.',
  ),
  'personal_finance_category?': PersonalFinanceCategorySchema,
  status: TransactionStreamStatusSchema,
  stream_id: type('string').describe('A unique id for the stream'),
  transaction_ids: type('string[]').describe(
    'An array of Plaid transaction IDs belonging to the stream, sorted by posted date.',
  ),
  '+': 'delete',
})
  .describe('A grouping of related transactions')
  .configure({ ref: 'TransactionStream' })

export type TransactionStream = typeof TransactionStreamSchema.infer

export const TransactionsRuleFieldSchema = type("'TRANSACTION_ID' | 'NAME'")
  .describe('Transaction field for which the rule is defined.')
  .configure({ ref: 'TransactionsRuleField' })

export type TransactionsRuleField = typeof TransactionsRuleFieldSchema.infer

export const TransactionsRuleTypeSchema = type("'EXACT_MATCH' | 'SUBSTRING_MATCH'")
  .describe(
    "Transaction rule's match type. For TRANSACTION_ID field, EXACT_MATCH is available.\nMatches are case sensitive.\n",
  )
  .configure({ ref: 'TransactionsRuleType' })

export type TransactionsRuleType = typeof TransactionsRuleTypeSchema.infer

export const TransactionsRuleDetailsSchema = type({
  field: TransactionsRuleFieldSchema,
  query: type('string').describe(
    'For TRANSACTION_ID field, provide transaction_id. For NAME field, provide a string pattern.\n',
  ),
  type: TransactionsRuleTypeSchema,
})
  .describe('A representation of transactions rule details.')
  .configure({ ref: 'TransactionsRuleDetails' })

export type TransactionsRuleDetails = typeof TransactionsRuleDetailsSchema.infer

export const TransactionsCategoryRuleSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time when a rule was created in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n',
  ),
  'id?': type('string').describe('A unique identifier of the rule created'),
  'item_id?': type('string').describe('A unique identifier of the Item the rule was created for.'),
  'personal_finance_category?': type('string').describe(
    'Personal finance category unique identifier.\n\nIn the personal finance category taxonomy, this field is represented by the detailed category field.\n',
  ),
  'rule_details?': TransactionsRuleDetailsSchema,
})
  .describe('A representation of a transactions category rule.')
  .configure({ ref: 'TransactionsCategoryRule' })

export type TransactionsCategoryRule = typeof TransactionsCategoryRuleSchema.infer

export const TransactionsEnhanceGetRequestSchema = type({
  account_type: type('string').describe(
    'The type of account for the requested transactions (`depository` or `credit`).',
  ),
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  transactions: type(ClientProvidedRawTransactionSchema)
    .array()
    .describe('An array of raw transactions to be enhanced.'),
})
  .describe('TransactionsEnhanceGetRequest defines the request schema for `/transactions/enhance`.')
  .configure({ ref: 'TransactionsEnhanceGetRequest' })

export type TransactionsEnhanceGetRequest = typeof TransactionsEnhanceGetRequestSchema.infer

export const TransactionsEnhanceGetResponseSchema = type({
  enhanced_transactions: type(ClientProvidedEnhancedTransactionSchema)
    .array()
    .describe('An array of enhanced transactions.'),
  '+': 'delete',
})
  .describe(
    'TransactionsEnhanceGetResponse defines the response schema for `/beta/transactions/v1/enhance`.',
  )
  .configure({ ref: 'TransactionsEnhanceGetResponse' })

export type TransactionsEnhanceGetResponse = typeof TransactionsEnhanceGetResponseSchema.infer

export const TransactionsEnrichRequestOptionsSchema = type({
  'include_legacy_category?': type('boolean').describe(
    "Include `legacy_category` and `legacy_category_id` in the response (in addition to the default `personal_finance_category`).\n\nCategories are based on Plaid's legacy taxonomy. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).",
  ),
})
  .describe('An optional object to be used with the request.')
  .configure({ ref: 'TransactionsEnrichRequestOptions' })

export type TransactionsEnrichRequestOptions = typeof TransactionsEnrichRequestOptionsSchema.infer

export const TransactionsEnrichGetRequestSchema = type({
  account_type: type('string').describe(
    'The account type for the requested transactions (either `depository` or `credit`).',
  ),
  'client_id?': APIClientIDSchema,
  'options?': TransactionsEnrichRequestOptionsSchema,
  'secret?': APISecretSchema,
  transactions: type(ClientProvidedTransactionSchema)
    .array()
    .describe(
      'An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request.',
    ),
})
  .describe('TransactionsEnrichGetRequest defines the request schema for `/transactions/enrich`.')
  .configure({ ref: 'TransactionsEnrichGetRequest' })

export type TransactionsEnrichGetRequest = typeof TransactionsEnrichGetRequestSchema.infer

export const TransactionsEnrichGetResponseSchema = type({
  enriched_transactions: type(ClientProvidedEnrichedTransactionSchema)
    .array()
    .describe('A list of enriched transactions.'),
  'request_id?': RequestIDSchema,
  '+': 'delete',
})
  .describe('TransactionsEnrichGetResponse defines the response schema for `/transactions/enrich`.')
  .configure({ ref: 'TransactionsEnrichGetResponse' })

export type TransactionsEnrichGetResponse = typeof TransactionsEnrichGetResponseSchema.infer

export const TransactionsGetRequestOptionsSchema = type({
  'account_ids?': type('string[]').describe(
    'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
  'count?': type('number.integer >= 1 & number.integer <= 500').describe(
    'The number of transactions to fetch.',
  ),
  'include_logo_and_counterparty_beta?': type('boolean').describe(
    'Include counterparties and extran merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
  ),
  'include_original_description?': type('boolean | null').describe(
    'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
  ),
  'include_personal_finance_category?': type('boolean').describe(
    'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
  ),
  'include_personal_finance_category_beta?': type('boolean').describe(
    'Please use [`include_personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-request-options-include-personal-finance-category) instead.',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of transactions to skip. The default value is 0.',
  ),
})
  .describe(
    'An optional object to be used with the request. If specified, `options` must not be `null`.',
  )
  .configure({ ref: 'TransactionsGetRequestOptions' })

export type TransactionsGetRequestOptions = typeof TransactionsGetRequestOptionsSchema.infer

export const TransactionsGetRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
  ),
  'options?': TransactionsGetRequestOptionsSchema,
  'secret?': APISecretSchema,
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
  ),
})
  .describe('TransactionsGetRequest defines the request schema for `/transactions/get`')
  .configure({ ref: 'TransactionsGetRequest' })

export type TransactionsGetRequest = typeof TransactionsGetRequestSchema.infer

export const TransactionsGetResponseSchema = type({
  accounts: type(AccountBaseSchema)
    .array()
    .describe(
      'An array containing the `accounts` associated with the Item for which transactions are being returned. Each transaction can be mapped to its corresponding account via the `account_id` field.',
    ),
  item: ItemSchema,
  request_id: RequestIDSchema,
  total_transactions: type('number.integer').describe(
    'The total number of transactions available within the date range specified. If `total_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
  ),
  transactions: type(TransactionSchema)
    .array()
    .describe(
      'An array containing transactions from the account. Transactions are returned in reverse chronological order, with the most recent at the beginning of the array. The maximum number of transactions returned is determined by the `count` parameter.',
    ),
  '+': 'delete',
})
  .describe('TransactionsGetResponse defines the response schema for `/transactions/get`')
  .configure({ ref: 'TransactionsGetResponse' })

export type TransactionsGetResponse = typeof TransactionsGetResponseSchema.infer

export const TransactionsRecurringGetRequestOptionsSchema = type({
  'include_personal_finance_category?': type('boolean').describe(
    'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object for each transaction stream in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
  ),
})
  .describe(
    'An optional object to be used with the request. If specified, `options` must not be `null`.',
  )
  .configure({ ref: 'TransactionsRecurringGetRequestOptions' })

export type TransactionsRecurringGetRequestOptions =
  typeof TransactionsRecurringGetRequestOptionsSchema.infer

export const TransactionsRecurringGetRequestSchema = type({
  access_token: AccessTokenSchema,
  account_ids: type('string[]').describe(
    'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
  ),
  'client_id?': APIClientIDSchema,
  'options?': TransactionsRecurringGetRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'TransactionsRecurringGetRequest defines the request schema for `/transactions/recurring/get`',
  )
  .configure({ ref: 'TransactionsRecurringGetRequest' })

export type TransactionsRecurringGetRequest = typeof TransactionsRecurringGetRequestSchema.infer

export const TransactionsRecurringGetResponseSchema = type({
  inflow_streams: type(TransactionStreamSchema)
    .array()
    .describe('An array of depository transaction streams.'),
  outflow_streams: type(TransactionStreamSchema)
    .array()
    .describe('An array of expense transaction streams.'),
  request_id: RequestIDSchema,
  updated_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time transaction streams for the given account were updated on',
  ),
  '+': 'delete',
})
  .describe(
    'TransactionsRecurringGetResponse defines the response schema for `/transactions/recurring/get`',
  )
  .configure({ ref: 'TransactionsRecurringGetResponse' })

export type TransactionsRecurringGetResponse = typeof TransactionsRecurringGetResponseSchema.infer

export const TransactionsRefreshRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe('TransactionsRefreshRequest defines the request schema for `/transactions/refresh`')
  .configure({ ref: 'TransactionsRefreshRequest' })

export type TransactionsRefreshRequest = typeof TransactionsRefreshRequestSchema.infer

export const TransactionsRefreshResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('TransactionsRefreshResponse defines the response schema for `/transactions/refresh`')
  .configure({ ref: 'TransactionsRefreshResponse' })

export type TransactionsRefreshResponse = typeof TransactionsRefreshResponseSchema.infer

export const TransactionsRemovedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  removed_transactions: type('string[]').describe(
    'An array of `transaction_ids` corresponding to the removed transactions',
  ),
  webhook_code: type('string').describe('`TRANSACTIONS_REMOVED`'),
  webhook_type: type('string').describe('`TRANSACTIONS`'),
  '+': 'delete',
})
  .describe(
    'Fired when transaction(s) for an Item are deleted. The deleted transaction IDs are included in the webhook payload. Plaid will typically check for deleted transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.',
  )
  .configure({ ref: 'TransactionsRemovedWebhook' })

export type TransactionsRemovedWebhook = typeof TransactionsRemovedWebhookSchema.infer

export const TransactionsRulesCreateRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  personal_finance_category: type('string').describe(
    'Personal finance detailed category.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n',
  ),
  rule_details: TransactionsRuleDetailsSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'TransactionsRulesCreateRequest defines the request schema for `beta/transactions/rules/v1/create`',
  )
  .configure({ ref: 'TransactionsRulesCreateRequest' })

export type TransactionsRulesCreateRequest = typeof TransactionsRulesCreateRequestSchema.infer

export const TransactionsRulesCreateResponseSchema = type({
  request_id: RequestIDSchema,
  rule: TransactionsCategoryRuleSchema,
  '+': 'delete',
})
  .describe(
    'TransactionsRulesCreateResponse defines the response schema for `/beta/transactions/rules/v1/create`',
  )
  .configure({ ref: 'TransactionsRulesCreateResponse' })

export type TransactionsRulesCreateResponse = typeof TransactionsRulesCreateResponseSchema.infer

export const TransactionsRulesListRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
})
  .describe(
    'TransactionsRulesListRequest defines the request schema for `/beta/transactions/rules/v1/list`',
  )
  .configure({ ref: 'TransactionsRulesListRequest' })

export type TransactionsRulesListRequest = typeof TransactionsRulesListRequestSchema.infer

export const TransactionsRulesListResponseSchema = type({
  request_id: RequestIDSchema,
  rules: type(TransactionsCategoryRuleSchema)
    .array()
    .describe("A list of the Item's transaction rules"),
  '+': 'delete',
})
  .describe(
    'TransactionsRulesListResponse defines the response schema for `/beta/transactions/rules/v1/list`',
  )
  .configure({ ref: 'TransactionsRulesListResponse' })

export type TransactionsRulesListResponse = typeof TransactionsRulesListResponseSchema.infer

export const TransactionsRulesRemoveRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  rule_id: type('string').describe("A rule's unique identifier"),
  'secret?': APISecretSchema,
})
  .describe(
    'TransactionsRulesRemoveRequest defines the request schema for `/beta/transactions/rules/v1/remove`',
  )
  .configure({ ref: 'TransactionsRulesRemoveRequest' })

export type TransactionsRulesRemoveRequest = typeof TransactionsRulesRemoveRequestSchema.infer

export const TransactionsRulesRemoveResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'TransactionsRulesRemoveResponse defines the response schema for `/beta/transactions/rules/v1/remove`',
  )
  .configure({ ref: 'TransactionsRulesRemoveResponse' })

export type TransactionsRulesRemoveResponse = typeof TransactionsRulesRemoveResponseSchema.infer

export const TransactionsSyncRequestOptionsSchema = type({
  'include_logo_and_counterparty_beta?': type('boolean').describe(
    'Include counterparties and extra merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
  ),
  'include_original_description?': type('boolean | null').describe(
    'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
  ),
  'include_personal_finance_category?': type('boolean').describe(
    'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-sync-response-added-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
  ),
})
  .describe(
    'An optional object to be used with the request. If specified, `options` must not be `null`.',
  )
  .configure({ ref: 'TransactionsSyncRequestOptions' })

export type TransactionsSyncRequestOptions = typeof TransactionsSyncRequestOptionsSchema.infer

export const TransactionsSyncRequestSchema = type({
  access_token: AccessTokenSchema,
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 500').describe(
    'The number of transaction updates to fetch.',
  ),
  'cursor?': type('string').describe(
    'The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update.\nIf omitted, the entire history of updates will be returned, starting with the first-added transactions on the item.\nNote: The upper-bound length of this cursor is 256 characters of base64.',
  ),
  'options?': TransactionsSyncRequestOptionsSchema,
  'secret?': APISecretSchema,
})
  .describe('TransactionsSyncRequest defines the request schema for `/transactions/sync`')
  .configure({ ref: 'TransactionsSyncRequest' })

export type TransactionsSyncRequest = typeof TransactionsSyncRequestSchema.infer

export const TransactionsSyncResponseSchema = type({
  added: type(TransactionSchema)
    .array()
    .describe(
      'Transactions that have been added to the Item since `cursor` ordered by ascending last modified time.',
    ),
  has_more: type('boolean').describe(
    'Represents if more than requested count of transaction updates exist. If true, the additional updates can be fetched by making an additional request with `cursor` set to `next_cursor`. If `has_more` is true, it’s important to pull all available pages, to make it less likely for underlying data changes to conflict with pagination.',
  ),
  modified: type(TransactionSchema)
    .array()
    .describe(
      'Transactions that have been modified on the Item since `cursor` ordered by ascending last modified time.',
    ),
  next_cursor: type('string').describe(
    'Cursor used for fetching any future updates after the latest update provided in this response. The cursor obtained after all pages have been pulled (indicated by `has_more` being `false`) will be valid for at least 1 year. This cursor should be persisted for later calls. If transactions are not yet available, this will be an empty string.',
  ),
  removed: type(RemovedTransactionSchema)
    .array()
    .describe(
      'Transactions that have been removed from the Item since `cursor` ordered by ascending last modified time.',
    ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('TransactionsSyncResponse defines the response schema for `/transactions/sync`')
  .configure({ ref: 'TransactionsSyncResponse' })

export type TransactionsSyncResponse = typeof TransactionsSyncResponseSchema.infer

export const TransferAuthorizationGuaranteeDecisionSchema = type(
  "'GUARANTEED' | 'NOT_GUARANTEED' | null",
)
  .describe(
    'Indicates whether the transfer is guaranteed by Plaid (Guarantee customers only). This field will contain either `GUARANTEED` or `NOT_GUARANTEED` indicating whether Plaid will guarantee the transfer. If the transfer is not guaranteed, additional information will be provided in the `guarantee_decision_rationale` field. Refer to the `code` field in `guarantee_decision_rationale` for details.',
  )
  .configure({ ref: 'TransferAuthorizationGuaranteeDecision' })

export type TransferAuthorizationGuaranteeDecision =
  typeof TransferAuthorizationGuaranteeDecisionSchema.infer

export const TransferAuthorizationGuaranteeDecisionRationaleCodeSchema = type(
  "'RETURN_BANK' | 'RETURN_CUSTOMER' | 'GUARANTEE_LIMIT_REACHED' | 'RISK_ESTIMATE_UNAVAILABLE' | 'REQUIRED_PARAM_MISSING'",
)
  .describe(
    'A code representing the reason Plaid declined to guarantee this transfer:\n\n`RETURN_BANK`: The risk of a bank-initiated return (for example, an R01/NSF) is too high to guarantee this transfer.\n\n`RETURN_CUSTOMER`: The risk of a customer-initiated return (for example, a R10/Unauthorized) is too high to guarantee this transfer.\n\n`GUARANTEE_LIMIT_REACHED`: This transfer is low-risk, but Guarantee has exhausted an internal limit on the number or rate of guarantees that applies to this transfer.\n\n`RISK_ESTIMATE_UNAVAILABLE`: A risk estimate is unavailable for this Item.\n\n`REQUIRED_PARAM_MISSING`: Required fields are missing.',
  )
  .configure({ ref: 'TransferAuthorizationGuaranteeDecisionRationaleCode' })

export type TransferAuthorizationGuaranteeDecisionRationaleCode =
  typeof TransferAuthorizationGuaranteeDecisionRationaleCodeSchema.infer

export const TransferAuthorizationGuaranteeDecisionRationaleSchema = type(
  type({
    code: TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
    description: type('string').describe(
      'A human-readable description of why the transfer cannot be guaranteed.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    "The rationale for Plaid's decision to not guarantee a transfer. Will be `null` unless `guarantee_decision` is `NOT_GUARANTEED`.",
  )
  .configure({ ref: 'TransferAuthorizationGuaranteeDecisionRationale' })

export type TransferAuthorizationGuaranteeDecisionRationale =
  typeof TransferAuthorizationGuaranteeDecisionRationaleSchema.infer

export const TransferMetadataSchema = type(type({ '[string]': 'string' }))
  .or('null')
  .describe(
    'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  )
  .configure({ ref: 'TransferMetadata' })

export type TransferMetadata = typeof TransferMetadataSchema.infer

export const TransferRefundAmountSchema = type('string')
  .describe('The amount of the refund (decimal string with two digits of precision e.g. "10.00").')
  .configure({ ref: 'TransferRefundAmount' })

export type TransferRefundAmount = typeof TransferRefundAmountSchema.infer

export const TransferRefundIDSchema = type('string')
  .describe('Plaid’s unique identifier for a refund.')
  .configure({ ref: 'TransferRefundID' })

export type TransferRefundID = typeof TransferRefundIDSchema.infer

export const TransferRefundStatusSchema = type("'pending' | 'posted' | 'cancelled' | 'failed'")
  .describe(
    'The status of the refund.\n\n`pending`: A new refund was created; it is in the pending state.\n`posted`: The refund has been successfully submitted to the payment network.\n`cancelled`: The refund was cancelled by the client.\n`failed`: The refund failed or was returned.',
  )
  .configure({ ref: 'TransferRefundStatus' })

export type TransferRefundStatus = typeof TransferRefundStatusSchema.infer

export const TransferIDForRefundSchema = type('string')
  .describe('The ID of the transfer to refund.')
  .configure({ ref: 'TransferIDForRefund' })

export type TransferIDForRefund = typeof TransferIDForRefundSchema.infer

export const TransferRefundSchema = type({
  amount: TransferRefundAmountSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this refund was created. This will be of the form `2006-01-02T15:04:05Z`',
  ),
  id: TransferRefundIDSchema,
  status: TransferRefundStatusSchema,
  transfer_id: TransferIDForRefundSchema,
  '+': 'delete',
})
  .describe('Represents a refund within the Transfers API.')
  .configure({ ref: 'TransferRefund' })

export type TransferRefund = typeof TransferRefundSchema.infer

export const TransferStatusSchema = type(
  "'pending' | 'posted' | 'settled' | 'cancelled' | 'failed' | 'returned'",
)
  .describe(
    'The status of the transfer.\n\n`pending`: A new transfer was created; it is in the pending state.\n`posted`: The transfer has been successfully submitted to the payment network.\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n`cancelled`: The transfer was cancelled by the client.\n`failed`: The transfer failed, no funds were moved.\n`returned`: A posted transfer was returned.',
  )
  .configure({ ref: 'TransferStatus' })

export type TransferStatus = typeof TransferStatusSchema.infer

export const TransferSweepStatusSchema = type(
  "'unswept' | 'swept' | 'swept_settled' | 'return_swept' | null",
)
  .describe(
    "The status of the sweep for the transfer.\n\n`unswept`: The transfer hasn't been swept yet.\n`swept`: The transfer was swept to the sweep account.\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n`return_swept`: The transfer was returned, funds were pulled back or pushed back to the sweep account.\n`null`: The transfer will never be swept (e.g. if the transfer is cancelled or returned before being swept)",
  )
  .configure({ ref: 'TransferSweepStatus' })

export type TransferSweepStatus = typeof TransferSweepStatusSchema.infer

export const TransferSchema = type({
  'account_id?': type('string').describe(
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  cancellable: type('boolean').describe('When `true`, you can still cancel this transfer.'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
  ),
  description: type('string').describe('The description of the transfer.'),
  expected_settlement_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'An estimation of the settlement date which can be useful when the transfer is `pending`. Only set for ACH transfers and is `null` for non-ACH transfers. This will be of the form YYYY-MM-DD.',
    ),
  failure_reason: TransferFailureSchema,
  funding_account_id: TransferFundingAccountIDResponseSchema,
  guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
  guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
  id: TransferIDSchema,
  iso_currency_code: type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  metadata: TransferMetadataSchema,
  network: TransferNetworkSchema,
  origination_account_id: type('string').describe(
    'Plaid’s unique identifier for the origination account that was used for this transfer.',
  ),
  originator_client_id: type('string | null').describe(
    'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
  ),
  recurring_transfer_id: type('string | null').describe(
    'The id of the recurring transfer if this transfer belongs to a recurring transfer.',
  ),
  refunds: type(TransferRefundSchema)
    .array()
    .describe('A list of refunds associated with this transfer.'),
  standard_return_window: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date 3 business days from settlement date indicating the following ACH returns can no longer happen: R01, R02, R03, R29. This will be of the form YYYY-MM-DD.',
    ),
  status: TransferStatusSchema,
  'sweep_status?': TransferSweepStatusSchema,
  type: TransferTypeSchema,
  unauthorized_return_window: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date 61 business days from settlement date indicating the following ACH returns can no longer happen: R05, R07, R10, R11, R51, R33, R37, R38, R51, R52, R53. This will be of the form YYYY-MM-DD.',
    ),
  user: TransferUserInResponseSchema,
  '+': 'delete',
})
  .describe('Represents a transfer within the Transfers API.')
  .configure({ ref: 'Transfer' })

export type Transfer = typeof TransferSchema.infer

export const TransferAccessTokenSchema = type('string')
  .describe(
    'The Plaid `access_token` for the account that will be debited or credited. Required if not using `payment_profile_token`.',
  )
  .configure({ ref: 'TransferAccessToken' })

export type TransferAccessToken = typeof TransferAccessTokenSchema.infer

export const TransferAccountIDSchema = type('string')
  .describe(
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
  )
  .configure({ ref: 'TransferAccountID' })

export type TransferAccountID = typeof TransferAccountIDSchema.infer

export const TransferAuthorizationDecisionRationaleSchema = type(
  type({
    code: TransferAuthorizationDecisionRationaleCodeSchema,
    description: type('string').describe(
      'A human-readable description of the code associated with a transfer approval or transfer decline.',
    ),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    "The rationale for Plaid's decision regarding a proposed transfer. It is always set for `declined` decisions, and may or may not be null for `approved` decisions.",
  )
  .configure({ ref: 'TransferAuthorizationDecisionRationale' })

export type TransferAuthorizationDecisionRationale =
  typeof TransferAuthorizationDecisionRationaleSchema.infer

export const TransferAuthorizationIDSchema = type('string')
  .describe('Plaid’s unique identifier for a transfer authorization.')
  .configure({ ref: 'TransferAuthorizationID' })

export type TransferAuthorizationID = typeof TransferAuthorizationIDSchema.infer

export const TransferAuthorizationProposedTransferSchema = type({
  'account_id?': type('string').describe(
    'The Plaid `account_id` for the account that will be debited or credited.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  funding_account_id: TransferFundingAccountIDResponseSchema,
  iso_currency_code: type('string').describe(
    'The currency of the transfer amount. The default value is "USD".',
  ),
  network: type('string').describe('The network or rails used for the transfer.'),
  origination_account_id: type('string').describe(
    "Plaid's unique identifier for the origination account that was used for this transfer.",
  ),
  originator_client_id: type('string | null').describe(
    'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
  ),
  type: TransferTypeSchema,
  user: TransferUserInResponseSchema,
  '+': 'delete',
})
  .describe('Details regarding the proposed transfer.')
  .configure({ ref: 'TransferAuthorizationProposedTransfer' })

export type TransferAuthorizationProposedTransfer =
  typeof TransferAuthorizationProposedTransferSchema.infer

export const TransferAuthorizationSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime representing when the authorization was created, in the format `2006-01-02T15:04:05Z`.',
  ),
  decision: TransferAuthorizationDecisionSchema,
  decision_rationale: TransferAuthorizationDecisionRationaleSchema,
  guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
  guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
  id: TransferAuthorizationIDSchema,
  proposed_transfer: TransferAuthorizationProposedTransferSchema,
  '+': 'delete',
})
  .describe('Contains the authorization decision for a proposed transfer.')
  .configure({ ref: 'TransferAuthorization' })

export type TransferAuthorization = typeof TransferAuthorizationSchema.infer

export const TransferAuthorizationDeviceSchema = type({
  'ip_address?': type('string').describe(
    'The IP address of the device being used to initiate the authorization. Required for Guarantee.',
  ),
  'user_agent?': type('string').describe(
    'The user agent of the device being used to initiate the authorization. Required for Guarantee.',
  ),
  '+': 'delete',
})
  .describe('Information about the device being used to initiate the authorization.')
  .configure({ ref: 'TransferAuthorizationDevice' })

export type TransferAuthorizationDevice = typeof TransferAuthorizationDeviceSchema.infer

export const TransferFundingAccountIDRequestSchema = type('string | null')
  .describe(
    'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited. Defaults to the account configured during onboarding.',
  )
  .configure({ ref: 'TransferFundingAccountIDRequest' })

export type TransferFundingAccountIDRequest = typeof TransferFundingAccountIDRequestSchema.infer

export const TransferAuthorizationIdempotencyKeySchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
)
  .or('null')
  .describe(
    'A random key provided by the client, per unique authorization. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create an authorization fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single authorization is created.\n\nFailure to provide this key may result in duplicate charges.\n\nRequired for guaranteed ACH customers.',
  )
  .configure({ ref: 'TransferAuthorizationIdempotencyKey' })

export type TransferAuthorizationIdempotencyKey =
  typeof TransferAuthorizationIdempotencyKeySchema.infer

export const TransferPaymentProfileTokenSchema = type('string')
  .describe(
    'The payment profile token associated with the Payment Profile that will be debited or credited. Required if not using `access_token`.',
  )
  .configure({ ref: 'TransferPaymentProfileToken' })

export type TransferPaymentProfileToken = typeof TransferPaymentProfileTokenSchema.infer

export const TransferUserAddressInRequestSchema = type({
  'city?': type('string').describe('Ex. "San Francisco"'),
  'country?': type('string').describe('A two-letter country code (e.g., "US").'),
  'postal_code?': type('string').describe('The postal code (e.g., "94103").'),
  'region?': type('string').describe('The state or province (e.g., "CA").'),
  'street?': type('string').describe('The street number and name (i.e., "100 Market St.").'),
  '+': 'delete',
})
  .describe(
    'The address associated with the account holder. Providing this data will improve the likelihood that Plaid will be able to guarantee the transfer, if applicable.',
  )
  .configure({ ref: 'TransferUserAddressInRequest' })

export type TransferUserAddressInRequest = typeof TransferUserAddressInRequestSchema.infer

export const TransferAuthorizationUserInRequestSchema = type({
  'address?': TransferUserAddressInRequestSchema,
  'email_address?': type('string').describe(
    "The user's email address. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
  ),
  legal_name: type('string').describe("The user's legal name."),
  'phone_number?': type('string').describe(
    "The user's phone number. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
  ),
  '+': 'delete',
})
  .describe('The legal name and other information for the account holder.')
  .configure({ ref: 'TransferAuthorizationUserInRequest' })

export type TransferAuthorizationUserInRequest =
  typeof TransferAuthorizationUserInRequestSchema.infer

export const TransferAuthorizationCreateRequestSchema = type({
  'access_token?': TransferAccessTokenSchema,
  'account_id?': TransferAccountIDSchema,
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  'beacon_session_id?': type('string | null').describe(
    "The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. Required for Guarantee customers who are not using [Transfer UI](https://plaid.com/docs/transfer/using-transfer-ui/) and have a web checkout experience.",
  ),
  'client_id?': APIClientIDSchema,
  'device?': TransferAuthorizationDeviceSchema,
  'funding_account_id?': TransferFundingAccountIDRequestSchema,
  'idempotency_key?': TransferAuthorizationIdempotencyKeySchema,
  'iso_currency_code?': type('string').describe(
    'The currency of the transfer amount. The default value is "USD".',
  ),
  network: TransferNetworkSchema,
  'origination_account_id?': type('string').describe(
    "Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used.",
  ),
  'originator_client_id?': type('string | null').describe(
    'The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a third-party sender (TPS).',
  ),
  'payment_profile_token?': TransferPaymentProfileTokenSchema,
  'secret?': APISecretSchema,
  type: TransferTypeSchema,
  user: TransferAuthorizationUserInRequestSchema,
  'user_present?': type('boolean | null').describe(
    'Required for Guarantee. If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
  ),
  'with_guarantee?': type('boolean | null').describe(
    'If set to `false`, Plaid will not offer a `guarantee_decision` for this request(Guarantee customers only).',
  ),
})
  .describe('Defines the request schema for `/transfer/authorization/create`')
  .configure({ ref: 'TransferAuthorizationCreateRequest' })

export type TransferAuthorizationCreateRequest =
  typeof TransferAuthorizationCreateRequestSchema.infer

export const TransferAuthorizationCreateResponseSchema = type({
  authorization: TransferAuthorizationSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/authorization/create`')
  .configure({ ref: 'TransferAuthorizationCreateResponse' })

export type TransferAuthorizationCreateResponse =
  typeof TransferAuthorizationCreateResponseSchema.infer

export const TransferCancelRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  transfer_id: TransferIDSchema,
})
  .describe('Defines the request schema for `/transfer/cancel`')
  .configure({ ref: 'TransferCancelRequest' })

export type TransferCancelRequest = typeof TransferCancelRequestSchema.infer

export const TransferCancelResponseSchema = type({ request_id: RequestIDSchema, '+': 'delete' })
  .describe('Defines the response schema for `/transfer/cancel`')
  .configure({ ref: 'TransferCancelResponse' })

export type TransferCancelResponse = typeof TransferCancelResponseSchema.infer

export const TransferCapabilitiesGetRequestSchema = type({
  'access_token?': TransferAccessTokenSchema,
  'account_id?': TransferAccountIDSchema,
  'client_id?': APIClientIDSchema,
  'payment_profile_token?': PaymentProfileTokenSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/capabilities/get`')
  .configure({ ref: 'TransferCapabilitiesGetRequest' })

export type TransferCapabilitiesGetRequest = typeof TransferCapabilitiesGetRequestSchema.infer

export const TransferCapabilitiesGetResponseSchema = type({
  institution_supported_networks: InstitutionSupportedNetworksSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/capabilities/get`')
  .configure({ ref: 'TransferCapabilitiesGetResponse' })

export type TransferCapabilitiesGetResponse = typeof TransferCapabilitiesGetResponseSchema.infer

export const TransferCreateIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'Deprecated. `authorization_id` is now used as idempotency instead.\n\nA random key provided by the client, per unique transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single transfer is created.',
  )
  .configure({ ref: 'TransferCreateIdempotencyKey' })

export type TransferCreateIdempotencyKey = typeof TransferCreateIdempotencyKeySchema.infer

export const TransferUserInRequestDeprecatedSchema = type(
  type({
    'address?': TransferUserAddressInRequestSchema,
    'email_address?': type('string').describe("The user's email address."),
    'legal_name?': type('string').describe("The user's legal name."),
    'phone_number?': type('string').describe("The user's phone number."),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('The legal name and other information for the account holder.')
  .configure({ ref: 'TransferUserInRequestDeprecated' })

export type TransferUserInRequestDeprecated = typeof TransferUserInRequestDeprecatedSchema.infer

export const TransferCreateRequestSchema = type({
  'access_token?': TransferAccessTokenSchema,
  'account_id?': TransferAccountIDSchema,
  'ach_class?': ACHClassSchema,
  'amount?': TransferAmountSchema,
  authorization_id: type('string').describe(
    'Plaid’s unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier.',
  ),
  'client_id?': APIClientIDSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The transfer description. Maximum of 10 characters.'),
  'idempotency_key?': TransferCreateIdempotencyKeySchema,
  'iso_currency_code?': type('string').describe(
    'The currency of the transfer amount. The default value is "USD".',
  ),
  'metadata?': TransferMetadataSchema,
  'network?': TransferNetworkSchema,
  'origination_account_id?': type('string | null').describe(
    'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
  ),
  'payment_profile_token?': TransferPaymentProfileTokenSchema,
  'secret?': APISecretSchema,
  'type?': TransferTypeSchema,
  'user?': TransferUserInRequestDeprecatedSchema,
})
  .describe('Defines the request schema for `/transfer/create`')
  .configure({ ref: 'TransferCreateRequest' })

export type TransferCreateRequest = typeof TransferCreateRequestSchema.infer

export const TransferCreateResponseSchema = type({
  request_id: RequestIDSchema,
  transfer: TransferSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/create`')
  .configure({ ref: 'TransferCreateResponse' })

export type TransferCreateResponse = typeof TransferCreateResponseSchema.infer

export const TransferDeviceSchema = type({
  ip_address: type('string').describe(
    'The IP address of the device being used to initiate the authorization.',
  ),
  user_agent: type('string').describe(
    'The user agent of the device being used to initiate the authorization.',
  ),
  '+': 'delete',
})
  .describe('Information about the device being used to initiate the authorization.')
  .configure({ ref: 'TransferDevice' })

export type TransferDevice = typeof TransferDeviceSchema.infer

export const TransferEventTypeSchema = type(
  "'pending' | 'cancelled' | 'failed' | 'posted' | 'settled' | 'returned' | 'swept' | 'swept_settled' | 'return_swept'",
)
  .describe(
    'The type of event that this transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n\n`returned`: A posted transfer was returned.\n\n`swept`: The transfer was swept to / from the sweep account.\n\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n\n`return_swept`: Due to the transfer being returned, funds were pulled from or pushed back to the sweep account.',
  )
  .configure({ ref: 'TransferEventType' })

export type TransferEventType = typeof TransferEventTypeSchema.infer

export const TransferSweepAmountSchema = type('string | null')
  .describe(
    'A signed amount of how much was `swept` or `return_swept` (decimal string with two digits of precision e.g. "-5.50").',
  )
  .configure({ ref: 'TransferSweepAmount' })

export type TransferSweepAmount = typeof TransferSweepAmountSchema.infer

export const TransferSweepIDSchema = type('string | null')
  .describe('Plaid’s unique identifier for a sweep.')
  .configure({ ref: 'TransferSweepID' })

export type TransferSweepID = typeof TransferSweepIDSchema.infer

export const TransferEventSchema = type({
  account_id: type('string').describe('The account ID associated with the transfer.'),
  event_id: type('number.integer >= 0').describe(
    'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
  ),
  event_type: TransferEventTypeSchema,
  failure_reason: TransferFailureSchema,
  funding_account_id: TransferFundingAccountIDResponseSchema,
  origination_account_id: type('string | null').describe(
    'The ID of the origination account that this balance belongs to.',
  ),
  originator_client_id: type('string | null').describe(
    'The Plaid client ID that is the originator of the transfer that this event applies to. Only present if the transfer was created on behalf of another client as a third-party sender (TPS).',
  ),
  refund_id: type('string | null').describe(
    'Plaid’s unique identifier for a refund. A non-null value indicates the event is for the associated refund of the transfer.',
  ),
  sweep_amount: TransferSweepAmountSchema,
  sweep_id: TransferSweepIDSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
  ),
  transfer_amount: TransferAmountSchema,
  transfer_id: TransferIDSchema,
  transfer_type: TransferTypeSchema,
  '+': 'delete',
})
  .describe('Represents an event in the Transfers API.')
  .configure({ ref: 'TransferEvent' })

export type TransferEvent = typeof TransferEventSchema.infer

export const TransferEventListTransferTypeSchema = type("'debit' | 'credit' | null")
  .describe(
    'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  )
  .configure({ ref: 'TransferEventListTransferType' })

export type TransferEventListTransferType = typeof TransferEventListTransferTypeSchema.infer

export const TransferEventListRequestSchema = type({
  'account_id?': type('string | null').describe(
    'The account ID to get events for all transactions to/from an account.',
  ),
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
  ),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'event_types?': type(TransferEventTypeSchema).array().describe('Filter events by event type.'),
  'funding_account_id?': type('string | null').describe(
    'Filter transfer events to only those with the specified `funding_account_id`.',
  ),
  'offset?': type('number.integer >= 0 | null').describe(
    'The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned.',
  ),
  'origination_account_id?': type('string | null').describe(
    'The origination account ID to get events for transfers from a specific origination account.',
  ),
  'originator_client_id?': type('string | null').describe(
    'Filter transfer events to only those with the specified originator client.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'sweep_id?': type('string').describe('Plaid’s unique identifier for a sweep.'),
  'transfer_id?': type('string | null').describe('Plaid’s unique identifier for a transfer.'),
  'transfer_type?': TransferEventListTransferTypeSchema,
})
  .describe('Defines the request schema for `/transfer/event/list`')
  .configure({ ref: 'TransferEventListRequest' })

export type TransferEventListRequest = typeof TransferEventListRequestSchema.infer

export const TransferEventListResponseSchema = type({
  request_id: RequestIDSchema,
  transfer_events: type(TransferEventSchema).array(),
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/event/list`')
  .configure({ ref: 'TransferEventListResponse' })

export type TransferEventListResponse = typeof TransferEventListResponseSchema.infer

export const TransferEventSyncRequestSchema = type({
  after_id: type('number.integer >= 0').describe(
    'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
  ),
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of transfer events to return.',
  ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/event/sync`')
  .configure({ ref: 'TransferEventSyncRequest' })

export type TransferEventSyncRequest = typeof TransferEventSyncRequestSchema.infer

export const TransferEventSyncResponseSchema = type({
  request_id: RequestIDSchema,
  transfer_events: type(TransferEventSchema).array(),
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/event/sync`')
  .configure({ ref: 'TransferEventSyncResponse' })

export type TransferEventSyncResponse = typeof TransferEventSyncResponseSchema.infer

export const TransferEventsUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  webhook_code: type('string').describe('`TRANSFER_EVENTS_UPDATE`'),
  webhook_type: type('string').describe('`TRANSFER`'),
  '+': 'delete',
})
  .describe(
    'Fired when new transfer events are available. Receiving this webhook indicates you should fetch the new events from `/transfer/event/sync`.',
  )
  .configure({ ref: 'TransferEventsUpdateWebhook' })

export type TransferEventsUpdateWebhook = typeof TransferEventsUpdateWebhookSchema.infer

export const TransferGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  transfer_id: TransferIDSchema,
})
  .describe('Defines the request schema for `/transfer/get`')
  .configure({ ref: 'TransferGetRequest' })

export type TransferGetRequest = typeof TransferGetRequestSchema.infer

export const TransferGetResponseSchema = type({
  request_id: RequestIDSchema,
  transfer: TransferSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/get`')
  .configure({ ref: 'TransferGetResponse' })

export type TransferGetResponse = typeof TransferGetResponseSchema.infer

export const TransferIntentAuthorizationDecisionSchema = type("'APPROVED' | 'DECLINED' | null")
  .describe(
    "\nA decision regarding the proposed transfer.\n\n`APPROVED` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`DECLINED` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  )
  .configure({ ref: 'TransferIntentAuthorizationDecision' })

export type TransferIntentAuthorizationDecision =
  typeof TransferIntentAuthorizationDecisionSchema.infer

export const TransferIntentCreateModeSchema = type("'PAYMENT' | 'DISBURSEMENT'")
  .describe(
    "The direction of the flow of transfer funds.\n\n`PAYMENT`: Transfers funds from an end user's account to your business account.\n\n`DISBURSEMENT`: Transfers funds from your business account to an end user's account.",
  )
  .configure({ ref: 'TransferIntentCreateMode' })

export type TransferIntentCreateMode = typeof TransferIntentCreateModeSchema.infer

export const TransferIntentCreateNetworkSchema = type("'ach' | 'same-day-ach'")
  .describe(
    'The network or rails used for the transfer. Defaults to `same-day-ach`.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  )
  .configure({ ref: 'TransferIntentCreateNetwork' })

export type TransferIntentCreateNetwork = typeof TransferIntentCreateNetworkSchema.infer

export const TransferIntentStatusSchema = type("'PENDING' | 'SUCCEEDED' | 'FAILED'")
  .describe(
    'The status of the transfer intent.\n\n`PENDING`: The transfer intent is pending.\n`SUCCEEDED`: The transfer intent was successfully created.\n`FAILED`: The transfer intent was unable to be created.',
  )
  .configure({ ref: 'TransferIntentStatus' })

export type TransferIntentStatus = typeof TransferIntentStatusSchema.infer

export const TransferIntentCreateSchema = type({
  'account_id?': type('string | null').describe(
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
  ),
  description: type('string').describe(
    'A description for the underlying transfer. Maximum of 8 characters.',
  ),
  funding_account_id: TransferFundingAccountIDResponseSchema,
  id: type('string').describe("Plaid's unique identifier for the transfer intent object."),
  iso_currency_code: type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  'metadata?': TransferMetadataSchema,
  mode: TransferIntentCreateModeSchema,
  'network?': TransferIntentCreateNetworkSchema,
  origination_account_id: type('string').describe(
    'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
  ),
  'require_guarantee?': type('boolean | null').describe(
    'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
  ),
  status: TransferIntentStatusSchema,
  user: TransferUserInResponseSchema,
  '+': 'delete',
})
  .describe('Represents a transfer intent within Transfer UI.')
  .configure({ ref: 'TransferIntentCreate' })

export type TransferIntentCreate = typeof TransferIntentCreateSchema.infer

export const TransferUserInRequestSchema = type({
  'address?': TransferUserAddressInRequestSchema,
  'email_address?': type('string').describe("The user's email address."),
  legal_name: type('string').describe("The user's legal name."),
  'phone_number?': type('string').describe("The user's phone number."),
  '+': 'delete',
})
  .describe('The legal name and other information for the account holder.')
  .configure({ ref: 'TransferUserInRequest' })

export type TransferUserInRequest = typeof TransferUserInRequestSchema.infer

export const TransferIntentCreateRequestSchema = type({
  'account_id?': type('string | null').describe(
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  'client_id?': APIClientIDSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe('A description for the underlying transfer. Maximum of 8 characters.'),
  'funding_account_id?': TransferFundingAccountIDRequestSchema,
  'iso_currency_code?': type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  'metadata?': TransferMetadataSchema,
  mode: TransferIntentCreateModeSchema,
  'network?': TransferIntentCreateNetworkSchema,
  'origination_account_id?': type('string | null').describe(
    'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
  ),
  'require_guarantee?': type('boolean | null').describe(
    'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
  ),
  'secret?': APISecretSchema,
  user: TransferUserInRequestSchema,
})
  .describe('Defines the request schema for `/transfer/intent/create`')
  .configure({ ref: 'TransferIntentCreateRequest' })

export type TransferIntentCreateRequest = typeof TransferIntentCreateRequestSchema.infer

export const TransferIntentCreateResponseSchema = type({
  request_id: RequestIDSchema,
  transfer_intent: TransferIntentCreateSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/intent/create`')
  .configure({ ref: 'TransferIntentCreateResponse' })

export type TransferIntentCreateResponse = typeof TransferIntentCreateResponseSchema.infer

export const TransferIntentGetFailureReasonSchema = type(
  type({
    'error_code?': type('string').describe(
      'A code representing the reason for a failed transfer intent (i.e., an API error or the authorization being declined).',
    ),
    'error_message?': type('string').describe(
      'A human-readable description of the code associated with a failed transfer intent.',
    ),
    'error_type?': type('string').describe('A broad categorization of the error.'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe(
    'The reason for a failed transfer intent. Returned only if the transfer intent status is `failed`. Null otherwise.',
  )
  .configure({ ref: 'TransferIntentGetFailureReason' })

export type TransferIntentGetFailureReason = typeof TransferIntentGetFailureReasonSchema.infer

export const TransferIntentGetSchema = type({
  'account_id?': type('string | null').describe(
    'The Plaid `account_id` for the account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
  ),
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  authorization_decision: TransferIntentAuthorizationDecisionSchema,
  authorization_decision_rationale: TransferAuthorizationDecisionRationaleSchema,
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
  ),
  description: type('string').describe(
    'A description for the underlying transfer. Maximum of 8 characters.',
  ),
  failure_reason: TransferIntentGetFailureReasonSchema,
  funding_account_id: TransferFundingAccountIDResponseSchema,
  guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
  guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
  id: type('string').describe("Plaid's unique identifier for a transfer intent object."),
  iso_currency_code: type('string').describe('The currency of the transfer amount, e.g. "USD"'),
  'metadata?': TransferMetadataSchema,
  mode: TransferIntentCreateModeSchema,
  'network?': TransferIntentCreateNetworkSchema,
  origination_account_id: type('string').describe(
    'Plaid’s unique identifier for the origination account used for the transfer.',
  ),
  'require_guarantee?': type('boolean | null').describe(
    'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
  ),
  status: TransferIntentStatusSchema,
  transfer_id: type('string | null').describe(
    "Plaid's unique identifier for the transfer created through the UI. Returned only if the transfer was successfully created. Null value otherwise.",
  ),
  user: TransferUserInResponseSchema,
  '+': 'delete',
})
  .describe('Represents a transfer intent within Transfer UI.')
  .configure({ ref: 'TransferIntentGet' })

export type TransferIntentGet = typeof TransferIntentGetSchema.infer

export const TransferIntentGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  transfer_intent_id: type('string').describe(
    "Plaid's unique identifier for a transfer intent object.",
  ),
  '+': 'delete',
})
  .describe('Defines the request schema for `/transfer/intent/get`')
  .configure({ ref: 'TransferIntentGetRequest' })

export type TransferIntentGetRequest = typeof TransferIntentGetRequestSchema.infer

export const TransferIntentGetResponseSchema = type({
  request_id: RequestIDSchema,
  transfer_intent: TransferIntentGetSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/intent/get`')
  .configure({ ref: 'TransferIntentGetResponse' })

export type TransferIntentGetResponse = typeof TransferIntentGetResponseSchema.infer

export const TransferListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25').describe(
    'The maximum number of transfers to return.',
  ),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'funding_account_id?': type('string | null').describe(
    'Filter transfers to only those with the specified `funding_account_id`.',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of transfers to skip before returning results.',
  ),
  'origination_account_id?': type('string | null').describe(
    'Filter transfers to only those originated through the specified origination account.',
  ),
  'originator_client_id?': type('string | null').describe(
    'Filter transfers to only those with the specified originator client.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
})
  .describe('Defines the request schema for `/transfer/list`')
  .configure({ ref: 'TransferListRequest' })

export type TransferListRequest = typeof TransferListRequestSchema.infer

export const TransferListResponseSchema = type({
  request_id: RequestIDSchema,
  transfers: type(TransferSchema).array(),
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/list`')
  .configure({ ref: 'TransferListResponse' })

export type TransferListResponse = typeof TransferListResponseSchema.infer

export const TransferMigrateAccountRequestSchema = type({
  account_number: type('string').describe("The user's account number."),
  account_type: type('string').describe('The type of the bank account (`checking` or `savings`).'),
  'client_id?': APIClientIDSchema,
  routing_number: type('string').describe("The user's routing number."),
  'secret?': APISecretSchema,
  'wire_routing_number?': type('string').describe(
    "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
  ),
})
  .describe('Defines the request schema for `/transfer/migrate_account`')
  .configure({ ref: 'TransferMigrateAccountRequest' })

export type TransferMigrateAccountRequest = typeof TransferMigrateAccountRequestSchema.infer

export const TransferMigrateAccountResponseSchema = type({
  access_token: type('string').describe('The Plaid `access_token` for the newly created Item.'),
  account_id: type('string').describe('The Plaid `account_id` for the newly created Item.'),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/migrate_account`')
  .configure({ ref: 'TransferMigrateAccountResponse' })

export type TransferMigrateAccountResponse = typeof TransferMigrateAccountResponseSchema.infer

export const TransferOriginatorCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  company_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The company name of the end customer being created. This will be displayed in public-facing surfaces, e.g. Plaid Dashboard.',
    ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/originator/create`')
  .configure({ ref: 'TransferOriginatorCreateRequest' })

export type TransferOriginatorCreateRequest = typeof TransferOriginatorCreateRequestSchema.infer

export const TransferOriginatorCreateResponseSchema = type({
  company_name: type('string').describe('The company name of the end customer.'),
  originator_client_id: type('string').describe(
    'Client ID of the originator. This identifier will be used when creating transfers and should be stored associated with end user information.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/originator/create`')
  .configure({ ref: 'TransferOriginatorCreateResponse' })

export type TransferOriginatorCreateResponse = typeof TransferOriginatorCreateResponseSchema.infer

export const TransferOriginatorGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  originator_client_id: type('string').describe(
    'Client ID of the end customer (i.e. the originator).',
  ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/originator/get`')
  .configure({ ref: 'TransferOriginatorGetRequest' })

export type TransferOriginatorGetRequest = typeof TransferOriginatorGetRequestSchema.infer

export const TransferOriginatorGetResponseSchema = type({
  originator: DetailedOriginatorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/originator/get`')
  .configure({ ref: 'TransferOriginatorGetResponse' })

export type TransferOriginatorGetResponse = typeof TransferOriginatorGetResponseSchema.infer

export const TransferOriginatorListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of originators to return.',
  ),
  'offset?': type('number.integer >= 0 | null').describe(
    'The number of originators to skip before returning results.',
  ),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/originator/list`')
  .configure({ ref: 'TransferOriginatorListRequest' })

export type TransferOriginatorListRequest = typeof TransferOriginatorListRequestSchema.infer

export const TransferOriginatorListResponseSchema = type({
  originators: type(OriginatorSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/originator/list`')
  .configure({ ref: 'TransferOriginatorListResponse' })

export type TransferOriginatorListResponse = typeof TransferOriginatorListResponseSchema.infer

export const TransferQuestionnaireCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  originator_client_id: type('string').describe('Client ID of the end customer.'),
  redirect_uri: type('string').describe(
    'URL the end customer will be redirected to after completing questions in Plaid-hosted onboarding flow.',
  ),
  'secret?': APISecretSchema,
  disbursement_limits: 'unknown',
  payment_limits: 'unknown',
  transaction_frequency: 'unknown',
})
  .describe('Defines the request schema for `/transfer/questionnaire/create`')
  .configure({ ref: 'TransferQuestionnaireCreateRequest' })

export type TransferQuestionnaireCreateRequest =
  typeof TransferQuestionnaireCreateRequestSchema.infer

export const TransferQuestionnaireCreateResponseSchema = type({
  onboarding_url: type('string').describe(
    'Plaid-hosted onboarding URL that you will redirect the end customer to.',
  ),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/questionnaire/create`')
  .configure({ ref: 'TransferQuestionnaireCreateResponse' })

export type TransferQuestionnaireCreateResponse =
  typeof TransferQuestionnaireCreateResponseSchema.infer

export const TransferRecurringCancelRequestSchema = type({
  'client_id?': APIClientIDSchema,
  recurring_transfer_id: RecurringTransferIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/recurring/cancel`')
  .configure({ ref: 'TransferRecurringCancelRequest' })

export type TransferRecurringCancelRequest = typeof TransferRecurringCancelRequestSchema.infer

export const TransferRecurringCancelResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/recurring/cancel`')
  .configure({ ref: 'TransferRecurringCancelResponse' })

export type TransferRecurringCancelResponse = typeof TransferRecurringCancelResponseSchema.infer

export const TransferRecurringIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'A random key provided by the client, per unique recurring transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a recurring fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single recurring transfer is created.',
  )
  .configure({ ref: 'TransferRecurringIdempotencyKey' })

export type TransferRecurringIdempotencyKey = typeof TransferRecurringIdempotencyKeySchema.infer

export const TransferRecurringCreateRequestSchema = type({
  access_token: TransferAccessTokenSchema,
  account_id: TransferAccountIDSchema,
  'ach_class?': ACHClassSchema,
  amount: TransferAmountSchema,
  'client_id?': APIClientIDSchema,
  description: type('string').describe('The description of the recurring transfer.'),
  device: TransferDeviceSchema,
  'funding_account_id?': TransferFundingAccountIDRequestSchema,
  idempotency_key: TransferRecurringIdempotencyKeySchema,
  'iso_currency_code?': type('string').describe(
    'The currency of the transfer amount. The default value is "USD".',
  ),
  network: TransferNetworkSchema,
  schedule: TransferRecurringScheduleSchema,
  'secret?': APISecretSchema,
  'test_clock_id?': type('string | null').describe('Plaid’s unique identifier for a test clock.'),
  type: TransferTypeSchema,
  user: TransferUserInRequestSchema,
  user_present: type('boolean | null').describe(
    'If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
  ),
})
  .describe('Defines the request schema for `/transfer/recurring/create`')
  .configure({ ref: 'TransferRecurringCreateRequest' })

export type TransferRecurringCreateRequest = typeof TransferRecurringCreateRequestSchema.infer

export const TransferRecurringCreateResponseSchema = type({
  decision: TransferAuthorizationDecisionSchema,
  'decision_rationale?': TransferAuthorizationDecisionRationaleSchema,
  'recurring_transfer?': RecurringTransferNullableSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/recurring/create`')
  .configure({ ref: 'TransferRecurringCreateResponse' })

export type TransferRecurringCreateResponse = typeof TransferRecurringCreateResponseSchema.infer

export const TransferRecurringGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  recurring_transfer_id: RecurringTransferIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/recurring/get`')
  .configure({ ref: 'TransferRecurringGetRequest' })

export type TransferRecurringGetRequest = typeof TransferRecurringGetRequestSchema.infer

export const TransferRecurringGetResponseSchema = type({
  recurring_transfer: RecurringTransferSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/recurring/get`')
  .configure({ ref: 'TransferRecurringGetResponse' })

export type TransferRecurringGetResponse = typeof TransferRecurringGetResponseSchema.infer

export const TransferRecurringListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25').describe(
    'The maximum number of recurring transfers to return.',
  ),
  'end_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The end datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
  'funding_account_id?': type('string | null').describe(
    'Filter recurring transfers to only those with the specified `funding_account_id`.',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of recurring transfers to skip before returning results.',
  ),
  'secret?': APISecretSchema,
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The start datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
    ),
})
  .describe('Defines the request schema for `/transfer/recurring/list`')
  .configure({ ref: 'TransferRecurringListRequest' })

export type TransferRecurringListRequest = typeof TransferRecurringListRequestSchema.infer

export const TransferRecurringListResponseSchema = type({
  recurring_transfers: type(RecurringTransferSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/recurring/list`')
  .configure({ ref: 'TransferRecurringListResponse' })

export type TransferRecurringListResponse = typeof TransferRecurringListResponseSchema.infer

export const TransferRefundCancelRequestSchema = type({
  'client_id?': APIClientIDSchema,
  refund_id: TransferRefundIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/refund/cancel`')
  .configure({ ref: 'TransferRefundCancelRequest' })

export type TransferRefundCancelRequest = typeof TransferRefundCancelRequestSchema.infer

export const TransferRefundCancelResponseSchema = type({
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/refund/cancel`')
  .configure({ ref: 'TransferRefundCancelResponse' })

export type TransferRefundCancelResponse = typeof TransferRefundCancelResponseSchema.infer

export const TransferRefundIdempotencyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'A random key provided by the client, per unique refund. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a refund fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single refund is created.',
  )
  .configure({ ref: 'TransferRefundIdempotencyKey' })

export type TransferRefundIdempotencyKey = typeof TransferRefundIdempotencyKeySchema.infer

export const TransferRefundCreateRequestSchema = type({
  amount: TransferRefundAmountSchema,
  'client_id?': APIClientIDSchema,
  idempotency_key: TransferRefundIdempotencyKeySchema,
  'secret?': APISecretSchema,
  transfer_id: TransferIDForRefundSchema,
})
  .describe('Defines the request schema for `/transfer/refund/create`')
  .configure({ ref: 'TransferRefundCreateRequest' })

export type TransferRefundCreateRequest = typeof TransferRefundCreateRequestSchema.infer

export const TransferRefundCreateResponseSchema = type({
  refund: TransferRefundSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/refund/create`')
  .configure({ ref: 'TransferRefundCreateResponse' })

export type TransferRefundCreateResponse = typeof TransferRefundCreateResponseSchema.infer

export const TransferRefundGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  refund_id: TransferRefundIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/refund/get`')
  .configure({ ref: 'TransferRefundGetRequest' })

export type TransferRefundGetRequest = typeof TransferRefundGetRequestSchema.infer

export const TransferRefundGetResponseSchema = type({
  refund: TransferRefundSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/refund/get`')
  .configure({ ref: 'TransferRefundGetResponse' })

export type TransferRefundGetResponse = typeof TransferRefundGetResponseSchema.infer

export const TransferRepaymentSchema = type({
  amount: type('string').describe(
    'Decimal amount of the repayment as it appears on your account ledger.',
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The datetime when the repayment occurred, in RFC 3339 format.'),
  iso_currency_code: type('string').describe('The currency of the repayment, e.g. "USD".'),
  repayment_id: type('string').describe('Identifier of the repayment.'),
  '+': 'delete',
})
  .describe(
    'A repayment is created automatically after one or more guaranteed transactions receive a return. If there are multiple eligible returns in a day, they are batched together into a single repayment.\n\nRepayments are sent over ACH, with funds typically available on the next banking day.',
  )
  .configure({ ref: 'TransferRepayment' })

export type TransferRepayment = typeof TransferRepaymentSchema.infer

export const TransferRepaymentListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of repayments to return.',
  ),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end datetime of repayments to return (RFC 3339 format).'),
  'offset?': type('number.integer >= 0').describe(
    'The number of repayments to skip before returning results.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start datetime of repayments to return (RFC 3339 format).'),
})
  .describe('Defines the request schema for `/transfer/repayment/list`')
  .configure({ ref: 'TransferRepaymentListRequest' })

export type TransferRepaymentListRequest = typeof TransferRepaymentListRequestSchema.infer

export const TransferRepaymentListResponseSchema = type({
  repayments: type(TransferRepaymentSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/repayments/list`')
  .configure({ ref: 'TransferRepaymentListResponse' })

export type TransferRepaymentListResponse = typeof TransferRepaymentListResponseSchema.infer

export const TransferRepaymentReturnSchema = type({
  amount: type('string').describe('The value of the returned transfer.'),
  event_id: type('number.integer >= 0').describe(
    'The unique identifier of the corresponding `returned` transfer event.',
  ),
  iso_currency_code: type('string').describe('The currency of the repayment, e.g. "USD".'),
  transfer_id: type('string').describe(
    'The unique identifier of the guaranteed transfer that was returned.',
  ),
  '+': 'delete',
})
  .describe(
    'Represents a return on a Guaranteed ACH transfer that is included in the specified repayment.',
  )
  .configure({ ref: 'TransferRepaymentReturn' })

export type TransferRepaymentReturn = typeof TransferRepaymentReturnSchema.infer

export const TransferRepaymentReturnListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of repayments to return.',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of repayments to skip before returning results.',
  ),
  repayment_id: type('string').describe('Identifier of the repayment to query.'),
  'secret?': APISecretSchema,
})
  .describe('Defines the request schema for `/transfer/repayment/return/list`')
  .configure({ ref: 'TransferRepaymentReturnListRequest' })

export type TransferRepaymentReturnListRequest =
  typeof TransferRepaymentReturnListRequestSchema.infer

export const TransferRepaymentReturnListResponseSchema = type({
  repayment_returns: type(TransferRepaymentReturnSchema).array(),
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/repayments/return/list`')
  .configure({ ref: 'TransferRepaymentReturnListResponse' })

export type TransferRepaymentReturnListResponse =
  typeof TransferRepaymentReturnListResponseSchema.infer

export const TransferSweepGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  sweep_id: type('string').describe('Plaid’s unique identifier for a sweep.'),
})
  .describe('Defines the request schema for `/transfer/sweep/get`')
  .configure({ ref: 'TransferSweepGetRequest' })

export type TransferSweepGetRequest = typeof TransferSweepGetRequestSchema.infer

export const TransferSweepGetResponseSchema = type({
  request_id: RequestIDSchema,
  sweep: TransferSweepSchema,
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/sweep/get`')
  .configure({ ref: 'TransferSweepGetResponse' })

export type TransferSweepGetResponse = typeof TransferSweepGetResponseSchema.infer

export const TransferSweepListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 25 | null').describe(
    'The maximum number of sweeps to return.',
  ),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end datetime of sweeps to return (RFC 3339 format).'),
  'funding_account_id?': type('string | null').describe(
    'Filter sweeps to only those with the specified `funding_account_id`.',
  ),
  'offset?': type('number.integer >= 0').describe(
    'The number of sweeps to skip before returning results.',
  ),
  'originator_client_id?': type('string | null').describe(
    'Filter sweeps to only those with the specified originator client.',
  ),
  'secret?': APISecretSchema,
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The start datetime of sweeps to return (RFC 3339 format).'),
})
  .describe('Defines the request schema for `/transfer/sweep/list`')
  .configure({ ref: 'TransferSweepListRequest' })

export type TransferSweepListRequest = typeof TransferSweepListRequestSchema.infer

export const TransferSweepListResponseSchema = type({
  request_id: RequestIDSchema,
  sweeps: type(TransferSweepSchema).array(),
  '+': 'delete',
})
  .describe('Defines the response schema for `/transfer/sweep/list`')
  .configure({ ref: 'TransferSweepListResponse' })

export type TransferSweepListResponse = typeof TransferSweepListResponseSchema.infer

export const UpdateEntityScreeningRequestSearchTermsSchema = type(
  type({
    client_id: APIClientIDSchema,
    'country?': GenericCountryCodeSchema,
    'document_number?': WatchlistScreeningDocumentValueSchema,
    'email_address?': EmailAddressSchema,
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    'legal_name?': EntityWatchlistScreeningNameSchema,
    'phone_number?': WatchlistScreeningPhoneNumberSchema,
    secret: APISecretSchema,
    'url?': URLSchema,
  }),
)
  .or('null')
  .describe('Search terms for editing an entity watchlist screening')
  .configure({ ref: 'UpdateEntityScreeningRequestSearchTerms' })

export type UpdateEntityScreeningRequestSearchTerms =
  typeof UpdateEntityScreeningRequestSearchTermsSchema.infer

export const WatchlistScreeningIndividualNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('The legal name of the individual being screened.')
  .configure({ ref: 'WatchlistScreeningIndividualName' })

export type WatchlistScreeningIndividualName = typeof WatchlistScreeningIndividualNameSchema.infer

export const UpdateIndividualScreeningRequestSearchTermsSchema = type(
  type({
    'country?': GenericCountryCodeSchema,
    'date_of_birth?': ISO8601DateSchema,
    'document_number?': WatchlistScreeningDocumentValueSchema,
    'legal_name?': WatchlistScreeningIndividualNameSchema,
    'watchlist_program_id?': WatchlistProgramIDSchema,
  }),
)
  .or('null')
  .describe('Search terms for editing an individual watchlist screening')
  .configure({ ref: 'UpdateIndividualScreeningRequestSearchTerms' })

export type UpdateIndividualScreeningRequestSearchTerms =
  typeof UpdateIndividualScreeningRequestSearchTermsSchema.infer

export const UserCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  client_user_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
    ),
  'secret?': APISecretSchema,
})
  .describe('UserCreateRequest defines the request schema for `/user/create`')
  .configure({ ref: 'UserCreateRequest' })

export type UserCreateRequest = typeof UserCreateRequestSchema.infer

export const UserCreateResponseSchema = type({
  request_id: RequestIDSchema,
  user_id: UserIdSchema,
  user_token: UserTokenSchema,
  '+': 'delete',
})
  .describe('UserCreateResponse defines the response schema for `/user/create`')
  .configure({ ref: 'UserCreateResponse' })

export type UserCreateResponse = typeof UserCreateResponseSchema.infer

export const UserCustomPasswordSchema = type({
  force_error: type('string').describe(
    'An error code to force on Item creation. Possible values are:\n\n`"INSTITUTION_NOT_RESPONDING"`\n`"INSTITUTION_NO_LONGER_SUPPORTED"`\n`"INVALID_CREDENTIALS"`\n`"INVALID_MFA"`\n`"ITEM_LOCKED"`\n`"ITEM_LOGIN_REQUIRED"`\n`"ITEM_NOT_SUPPORTED"`\n`"INVALID_LINK_TOKEN"`\n`"MFA_NOT_SUPPORTED"`\n`"NO_ACCOUNTS"`\n`"PLAID_ERROR"`\n`"USER_INPUT_TIMEOUT"`\n`"USER_SETUP_REQUIRED"`',
  ),
  mfa: MFASchema,
  override_accounts: type(OverrideAccountsSchema)
    .array()
    .describe(
      'An array of account overrides to configure the accounts for the Item. By default, if no override is specified, transactions and account data will be randomly generated based on the account type and subtype, and other products will have fixed or empty data.',
    ),
  recaptcha: type('string').describe(
    'You may trigger a reCAPTCHA in Plaid Link in the Sandbox environment by using the recaptcha field. Possible values are `good` or `bad`. A value of `good` will result in successful Item creation and `bad` will result in a `RECAPTCHA_BAD` error to simulate a failed reCAPTCHA. Both values require the reCAPTCHA to be manually solved within Plaid Link.',
  ),
  seed: type('string').describe(
    "A seed, in the form of a string, that will be used to randomly generate account and transaction data, if this data is not specified using the `override_accounts` argument. If no seed is specified, the randomly generated data will be different each time.\n\nNote that transactions data is generated relative to the Item's creation date. Different Items created on different dates with the same seed for transactions data will have different dates for the transactions. The number of days between each transaction and the Item creation will remain constant. For example, an Item created on December 15 might show a transaction on December 14. An Item created on December 20, using the same seed, would show that same transaction occurring on December 19.",
  ),
  'version?': type('string | null').describe(
    'The version of the password schema to use, possible values are 1 or 2. The default value is 2. You should only specify 1 if you know it is necessary for your test suite.',
  ),
  '+': 'delete',
})
  .describe(
    'Custom test accounts are configured with a JSON configuration object formulated according to the schema below. All top level fields are optional. Sending an empty object as a configuration will result in an account configured with random balances and transaction history.',
  )
  .configure({ ref: 'UserCustomPassword' })

export type UserCustomPassword = typeof UserCustomPasswordSchema.infer

export const UserPermissionRevokedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`USER_PERMISSION_REVOKED`'),
  webhook_type: type('string').describe('`ITEM`'),
  '+': 'delete',
})
  .describe(
    'The `USER_PERMISSION_REVOKED` webhook is fired when an end user has used either the [my.plaid.com portal](https://my.plaid.com) or the financial institution’s consent portal to revoke the permission that they previously granted to access an Item. Once access to an Item has been revoked, it cannot be restored. If the user subsequently returns to your application, a new Item must be created for the user.',
  )
  .configure({ ref: 'UserPermissionRevokedWebhook' })

export type UserPermissionRevokedWebhook = typeof UserPermissionRevokedWebhookSchema.infer

export const VerificationExpiredWebhookSchema = type({
  account_id: type('string').describe(
    'The `account_id` of the account associated with the webhook',
  ),
  environment: WebhookEnvironmentValuesSchema,
  item_id: ItemIdSchema,
  webhook_code: type('string').describe('`VERIFICATION_EXPIRED`'),
  webhook_type: type('string').describe('`AUTH`'),
  '+': 'delete',
})
  .describe(
    'Fired when an Item was not verified via automated micro-deposits after seven days since the automated micro-deposit was made.',
  )
  .configure({ ref: 'VerificationExpiredWebhook' })

export type VerificationExpiredWebhook = typeof VerificationExpiredWebhookSchema.infer

export const VerificationRefreshStatusSchema = type(
  "'VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED' | 'VERIFICATION_REFRESH_SUCCESSFUL' | 'VERIFICATION_REFRESH_NOT_FOUND'",
)
  .describe(
    'The verification refresh status. One of the following:\n\n`"VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"VERIFICATION_REFRESH_SUCCESSFUL"` The income verification refresh was successful.\n`"VERIFICATION_REFRESH_NOT_FOUND"` No new data was found after the income verification refresh.',
  )
  .configure({ ref: 'VerificationRefreshStatus' })

export type VerificationRefreshStatus = typeof VerificationRefreshStatusSchema.infer

export const WalletBalanceSchema = type({
  current: type('number').describe('The total amount of funds in the account'),
  iso_currency_code: type('string').describe('The ISO-4217 currency code of the balance'),
  '+': 'delete',
})
  .describe('An object representing the e-wallet balance')
  .configure({ ref: 'WalletBalance' })

export type WalletBalance = typeof WalletBalanceSchema.infer

export const WalletNumbersSchema = type({
  'bacs?': RecipientBACSSchema,
  'international?': NumbersInternationalIBANSchema,
  '+': 'delete',
})
  .describe('An object representing the e-wallet account numbers')
  .configure({ ref: 'WalletNumbers' })

export type WalletNumbers = typeof WalletNumbersSchema.infer

export const WalletStatusSchema = type("'UNKNOWN' | 'ACTIVE' | 'CLOSED'")
  .describe(
    'The status of the wallet.\n\n`UNKNOWN`: The wallet status is unknown.\n\n`ACTIVE`: The wallet is active and ready to send money to and receive money from.\n\n`CLOSED`: The wallet is closed. Any transactions made to or from this wallet will error.',
  )
  .configure({ ref: 'WalletStatus' })

export type WalletStatus = typeof WalletStatusSchema.infer

export const WalletSchema = type({
  balance: WalletBalanceSchema,
  numbers: WalletNumbersSchema,
  'recipient_id?': type('string').describe(
    'The ID of the recipient that corresponds to the e-wallet account numbers',
  ),
  status: WalletStatusSchema,
  wallet_id: type('string').describe('A unique ID identifying the e-wallet'),
  '+': 'delete',
})
  .describe('An object representing the e-wallet')
  .configure({ ref: 'Wallet' })

export type Wallet = typeof WalletSchema.infer

export const WalletISOCurrencyCodeSchema = type("'GBP' | 'EUR'")
  .describe('An ISO-4217 currency code, used with e-wallets and transactions.')
  .configure({ ref: 'WalletISOCurrencyCode' })

export type WalletISOCurrencyCode = typeof WalletISOCurrencyCodeSchema.infer

export const WalletCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  iso_currency_code: WalletISOCurrencyCodeSchema,
  'secret?': APISecretSchema,
})
  .describe('WalletCreateRequest defines the request schema for `/wallet/create`')
  .configure({ ref: 'WalletCreateRequest' })

export type WalletCreateRequest = typeof WalletCreateRequestSchema.infer

export const WalletCreateResponseSchema = type(WalletSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe('WalletCreateResponse defines the response schema for `/wallet/create`')
  .configure({ ref: 'WalletCreateResponse' })

export type WalletCreateResponse = typeof WalletCreateResponseSchema.infer

export const WalletGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  wallet_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the e-wallet'),
})
  .describe('WalletGetRequest defines the request schema for `/wallet/get`')
  .configure({ ref: 'WalletGetRequest' })

export type WalletGetRequest = typeof WalletGetRequestSchema.infer

export const WalletGetResponseSchema = type(WalletSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe('WalletGetResponse defines the response schema for `/wallet/get`')
  .configure({ ref: 'WalletGetResponse' })

export type WalletGetResponse = typeof WalletGetResponseSchema.infer

export const WalletListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 20').describe(
    'The number of e-wallets to fetch',
  ),
  'cursor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets starting from the most recent, and in descending order.',
    ),
  'iso_currency_code?': WalletISOCurrencyCodeSchema,
  'secret?': APISecretSchema,
})
  .describe('WalletListRequest defines the request schema for `/wallet/list`')
  .configure({ ref: 'WalletListRequest' })

export type WalletListRequest = typeof WalletListRequestSchema.infer

export const WalletListResponseSchema = type({
  'next_cursor?': type('string').describe(
    'Cursor used for fetching e-wallets created before the latest e-wallet provided in this response',
  ),
  request_id: RequestIDSchema,
  wallets: type(WalletSchema).array().describe('An array of e-wallets'),
  '+': 'delete',
})
  .describe('WalletListResponse defines the response schema for `/wallet/list`')
  .configure({ ref: 'WalletListResponse' })

export type WalletListResponse = typeof WalletListResponseSchema.infer

export const WalletTransactionAmountSchema = type({
  iso_currency_code: WalletISOCurrencyCodeSchema,
  value: type('number >= 1').describe(
    'The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`.',
  ),
  '+': 'delete',
})
  .describe('The amount and currency of a transaction')
  .configure({ ref: 'WalletTransactionAmount' })

export type WalletTransactionAmount = typeof WalletTransactionAmountSchema.infer

export const WalletTransactionCounterpartyBACSSchema = type(RecipientBACSSchema)
  .and('unknown')
  .describe("The account number and sort code of the counterparty's account")
  .configure({ ref: 'WalletTransactionCounterpartyBACS' })

export type WalletTransactionCounterpartyBACS = typeof WalletTransactionCounterpartyBACSSchema.infer

export const WalletTransactionCounterpartyInternationalSchema = type(
  type({ 'iban?': NumbersIBANSchema, '+': 'delete' }),
)
  .or('null')
  .describe('International Bank Account Number for a Wallet Transaction')
  .configure({ ref: 'WalletTransactionCounterpartyInternational' })

export type WalletTransactionCounterpartyInternational =
  typeof WalletTransactionCounterpartyInternationalSchema.infer

export const WalletTransactionCounterpartyNumbersSchema = type({
  'bacs?': WalletTransactionCounterpartyBACSSchema,
  'international?': WalletTransactionCounterpartyInternationalSchema,
  '+': 'delete',
})
  .describe(
    "The counterparty's bank account numbers. Exactly one of IBAN or BACS data is required.",
  )
  .configure({ ref: 'WalletTransactionCounterpartyNumbers' })

export type WalletTransactionCounterpartyNumbers =
  typeof WalletTransactionCounterpartyNumbersSchema.infer

export const WalletTransactionCounterpartySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the counterparty'),
  numbers: WalletTransactionCounterpartyNumbersSchema,
  '+': 'delete',
})
  .describe("An object representing the e-wallet transaction's counterparty")
  .configure({ ref: 'WalletTransactionCounterparty' })

export type WalletTransactionCounterparty = typeof WalletTransactionCounterpartySchema.infer

export const WalletTransactionSchema = type({
  amount: WalletTransactionAmountSchema,
  counterparty: WalletTransactionCounterpartySchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the transaction was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
  ),
  last_status_update: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of the last time the `status` was updated, in IS0 8601 format'),
  'payment_id?': type('string | null').describe(
    'The payment id that this transaction is associated with, if any. This is present only for transaction types `PIS_PAY_IN` and `REFUND`.',
  ),
  reference: type('string').describe('A reference for the transaction'),
  status: WalletTransactionStatusSchema,
  transaction_id: type('string').describe('A unique ID identifying the transaction'),
  type: type("'BANK_TRANSFER' | 'PAYOUT' | 'PIS_PAY_IN' | 'REFUND' | 'FUNDS_SWEEP'").describe(
    "The type of the transaction. The supported transaction types that are returned are:\n`BANK_TRANSFER:` a transaction which credits an e-wallet through an external bank transfer.\n\n`PAYOUT:` a transaction which debits an e-wallet by disbursing funds to a counterparty.\n\n`PIS_PAY_IN:` a payment which credits an e-wallet through Plaid's Payment Initiation Services (PIS) APIs. For more information see the [Payment Initiation endpoints](https://plaid.com/docs/api/products/payment-initiation/).\n\n`REFUND:` a transaction which debits an e-wallet by refunding a previously initiated payment made through Plaid's [PIS APIs](https://plaid.com/docs/api/products/payment-initiation/).\n\n`FUNDS_SWEEP`: an automated transaction which debits funds from an e-wallet to a designated client-owned account.",
  ),
  wallet_id: type('string').describe(
    'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
  ),
  '+': 'delete',
})
  .describe('The transaction details')
  .configure({ ref: 'WalletTransaction' })

export type WalletTransaction = typeof WalletTransactionSchema.infer

export const WalletTransactionExecuteRequestSchema = type({
  amount: WalletTransactionAmountSchema,
  'client_id?': APIClientIDSchema,
  counterparty: WalletTransactionCounterpartySchema,
  idempotency_key: WalletTransactionIdempotencyKeySchema,
  reference: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe(
      'A reference for the transaction. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.\nEnsure that the `reference` field is unique for each transaction.',
    ),
  'secret?': APISecretSchema,
  wallet_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the e-wallet to debit from'),
})
  .describe(
    'WalletTransactionExecuteRequest defines the request schema for `/wallet/transaction/execute`',
  )
  .configure({ ref: 'WalletTransactionExecuteRequest' })

export type WalletTransactionExecuteRequest = typeof WalletTransactionExecuteRequestSchema.infer

export const WalletTransactionExecuteResponseSchema = type({
  request_id: RequestIDSchema,
  status: WalletTransactionStatusSchema,
  transaction_id: type('string').describe('A unique ID identifying the transaction'),
  '+': 'delete',
})
  .describe(
    'WalletTransactionExecuteResponse defines the response schema for `/wallet/transaction/execute`',
  )
  .configure({ ref: 'WalletTransactionExecuteResponse' })

export type WalletTransactionExecuteResponse = typeof WalletTransactionExecuteResponseSchema.infer

export const WalletTransactionGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  transaction_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the transaction to fetch'),
})
  .describe('WalletTransactionGetRequest defines the request schema for `/wallet/transaction/get`')
  .configure({ ref: 'WalletTransactionGetRequest' })

export type WalletTransactionGetRequest = typeof WalletTransactionGetRequestSchema.infer

export const WalletTransactionGetResponseSchema = type(WalletTransactionSchema)
  .and(type({ 'request_id?': RequestIDSchema }))
  .describe(
    'WalletTransactionGetResponse defines the response schema for `/wallet/transaction/get`',
  )
  .configure({ ref: 'WalletTransactionGetResponse' })

export type WalletTransactionGetResponse = typeof WalletTransactionGetResponseSchema.infer

export const WalletTransactionListRequestOptionsSchema = type(
  type({
    'end_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
    ),
    'start_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
    ),
  }),
)
  .or('null')
  .describe('Additional wallet transaction options')
  .configure({ ref: 'WalletTransactionListRequestOptions' })

export type WalletTransactionListRequestOptions =
  typeof WalletTransactionListRequestOptionsSchema.infer

export const WalletTransactionListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 200').describe(
    'The number of transactions to fetch',
  ),
  'cursor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
    ),
  'options?': WalletTransactionListRequestOptionsSchema,
  'secret?': APISecretSchema,
  wallet_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the e-wallet to fetch transactions from'),
})
  .describe(
    'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  )
  .configure({ ref: 'WalletTransactionListRequest' })

export type WalletTransactionListRequest = typeof WalletTransactionListRequestSchema.infer

export const WalletTransactionListResponseSchema = type({
  'next_cursor?': type('string').describe(
    'Cursor used for fetching transactions created before the latest transaction provided in this response',
  ),
  request_id: RequestIDSchema,
  transactions: type(WalletTransactionSchema)
    .array()
    .describe('An array of transactions of an e-wallet, associated with the given `wallet_id`'),
  '+': 'delete',
})
  .describe(
    'WalletTransactionListResponse defines the response schema for `/wallet/transaction/list`',
  )
  .configure({ ref: 'WalletTransactionListResponse' })

export type WalletTransactionListResponse = typeof WalletTransactionListResponseSchema.infer

export const WalletTransactionStatusUpdateWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  new_status: WalletTransactionStatusSchema,
  old_status: WalletTransactionStatusSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
  ),
  transaction_id: type('string').describe(
    'The `transaction_id` for the wallet transaction being updated',
  ),
  webhook_code: type('string').describe('`WALLET_TRANSACTION_STATUS_UPDATE`'),
  webhook_type: type('string').describe('`WALLET`'),
  '+': 'delete',
})
  .describe('Fired when the status of a wallet transaction has changed.')
  .configure({ ref: 'WalletTransactionStatusUpdateWebhook' })

export type WalletTransactionStatusUpdateWebhook =
  typeof WalletTransactionStatusUpdateWebhookSchema.infer

export const WalletTransactionsListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'count?': type('number.integer >= 1 & number.integer <= 200').describe(
    'The number of transactions to fetch',
  ),
  'cursor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
    ),
  'options?': WalletTransactionListRequestOptionsSchema,
  'secret?': APISecretSchema,
  wallet_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ID of the e-wallet to fetch transactions from'),
})
  .describe(
    'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  )
  .configure({ ref: 'WalletTransactionsListRequest' })

export type WalletTransactionsListRequest = typeof WalletTransactionsListRequestSchema.infer

export const WatchlistScreeningEntityCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  search_terms: EntityWatchlistSearchTermsSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for creating an entity screening review')
  .configure({ ref: 'WatchlistScreeningEntityCreateRequest' })

export type WatchlistScreeningEntityCreateRequest =
  typeof WatchlistScreeningEntityCreateRequestSchema.infer

export const WatchlistScreeningEntityCreateResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: EntityWatchlistScreeningIDSchema,
  request_id: RequestIDSchema,
  search_terms: EntityWatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningEntityCreateResponse' })

export type WatchlistScreeningEntityCreateResponse =
  typeof WatchlistScreeningEntityCreateResponseSchema.infer

export const WatchlistScreeningEntityGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for fetching an entity watchlist screening')
  .configure({ ref: 'WatchlistScreeningEntityGetRequest' })

export type WatchlistScreeningEntityGetRequest =
  typeof WatchlistScreeningEntityGetRequestSchema.infer

export const WatchlistScreeningEntityGetResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: EntityWatchlistScreeningIDSchema,
  request_id: RequestIDSchema,
  search_terms: EntityWatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningEntityGetResponse' })

export type WatchlistScreeningEntityGetResponse =
  typeof WatchlistScreeningEntityGetResponseSchema.infer

export const WatchlistScreeningEntityHistoryListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing changes to entity watchlist screenings')
  .configure({ ref: 'WatchlistScreeningEntityHistoryListRequest' })

export type WatchlistScreeningEntityHistoryListRequest =
  typeof WatchlistScreeningEntityHistoryListRequestSchema.infer

export const WatchlistScreeningEntityHistoryListResponseSchema = type({
  entity_watchlist_screenings: type(EntityWatchlistScreeningSchema)
    .array()
    .describe('List of entity watchlist screening'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of entity watchlist screenings')
  .configure({ ref: 'WatchlistScreeningEntityHistoryListResponse' })

export type WatchlistScreeningEntityHistoryListResponse =
  typeof WatchlistScreeningEntityHistoryListResponseSchema.infer

export const WatchlistScreeningEntityHitListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing hits for an entity watchlist screening')
  .configure({ ref: 'WatchlistScreeningEntityHitListRequest' })

export type WatchlistScreeningEntityHitListRequest =
  typeof WatchlistScreeningEntityHitListRequestSchema.infer

export const WatchlistScreeningEntityHitListResponseSchema = type({
  entity_watchlist_screening_hits: type(EntityWatchlistScreeningHitSchema)
    .array()
    .describe('List of entity watchlist screening hits'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of entity watchlist screening hits')
  .configure({ ref: 'WatchlistScreeningEntityHitListResponse' })

export type WatchlistScreeningEntityHitListResponse =
  typeof WatchlistScreeningEntityHitListResponseSchema.infer

export const WatchlistScreeningEntityListRequestSchema = type({
  'assignee?': DashboardUserIDSchema,
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  'cursor?': CursorSchema,
  entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
  'secret?': APISecretSchema,
  'status?': WatchlistScreeningStatusSchema,
})
  .describe('Request input for listing entity watchlist screenings')
  .configure({ ref: 'WatchlistScreeningEntityListRequest' })

export type WatchlistScreeningEntityListRequest =
  typeof WatchlistScreeningEntityListRequestSchema.infer

export const WatchlistScreeningEntityListResponseSchema = type({
  entity_watchlist_screenings: type(EntityWatchlistScreeningSchema)
    .array()
    .describe('List of entity watchlist screening'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of entity watchlist screenings')
  .configure({ ref: 'WatchlistScreeningEntityListResponse' })

export type WatchlistScreeningEntityListResponse =
  typeof WatchlistScreeningEntityListResponseSchema.infer

export const WatchlistScreeningEntityProgramGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for fetching an entity watchlist program')
  .configure({ ref: 'WatchlistScreeningEntityProgramGetRequest' })

export type WatchlistScreeningEntityProgramGetRequest =
  typeof WatchlistScreeningEntityProgramGetRequestSchema.infer

export const WatchlistScreeningEntityProgramGetResponseSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  created_at: TimestampSchema,
  id: EntityWatchlistProgramIDSchema,
  is_archived: ProgramArchivedSchema,
  is_rescanning_enabled: type('boolean').describe(
    'Indicator specifying whether the program is enabled and will perform daily rescans.',
  ),
  lists_enabled: type(EntityWatchlistCodeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Watchlists enabled for the associated program'),
  name: EntityWatchlistScreeningProgramNameSchema,
  name_sensitivity: ProgramNameSensitivitySchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  )
  .configure({ ref: 'WatchlistScreeningEntityProgramGetResponse' })

export type WatchlistScreeningEntityProgramGetResponse =
  typeof WatchlistScreeningEntityProgramGetResponseSchema.infer

export const WatchlistScreeningEntityProgramListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing entity watchlist screening programs')
  .configure({ ref: 'WatchlistScreeningEntityProgramListRequest' })

export type WatchlistScreeningEntityProgramListRequest =
  typeof WatchlistScreeningEntityProgramListRequestSchema.infer

export const WatchlistScreeningEntityProgramListResponseSchema = type({
  entity_watchlist_programs: type(EntityWatchlistProgramSchema)
    .array()
    .describe('List of entity watchlist screening programs'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of entity watchlist screening programs')
  .configure({ ref: 'WatchlistScreeningEntityProgramListResponse' })

export type WatchlistScreeningEntityProgramListResponse =
  typeof WatchlistScreeningEntityProgramListResponseSchema.infer

export const WatchlistScreeningEntityReviewCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'comment?': ReviewCommentSchema,
  confirmed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for creating a review for an entity screening')
  .configure({ ref: 'WatchlistScreeningEntityReviewCreateRequest' })

export type WatchlistScreeningEntityReviewCreateRequest =
  typeof WatchlistScreeningEntityReviewCreateRequestSchema.infer

export const WatchlistScreeningEntityReviewCreateResponseSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  comment: ReviewCommentSchema,
  confirmed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(EntityWatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  id: EntityWatchlistScreeningReviewIDSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  )
  .configure({ ref: 'WatchlistScreeningEntityReviewCreateResponse' })

export type WatchlistScreeningEntityReviewCreateResponse =
  typeof WatchlistScreeningEntityReviewCreateResponseSchema.infer

export const WatchlistScreeningEntityReviewListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing reviews for an entity watchlist screening')
  .configure({ ref: 'WatchlistScreeningEntityReviewListRequest' })

export type WatchlistScreeningEntityReviewListRequest =
  typeof WatchlistScreeningEntityReviewListRequestSchema.infer

export const WatchlistScreeningEntityReviewListResponseSchema = type({
  entity_watchlist_screening_reviews: type(EntityWatchlistScreeningReviewSchema)
    .array()
    .describe('List of entity watchlist screening reviews'),
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe('Paginated list of entity watchlist screening reviews')
  .configure({ ref: 'WatchlistScreeningEntityReviewListResponse' })

export type WatchlistScreeningEntityReviewListResponse =
  typeof WatchlistScreeningEntityReviewListResponseSchema.infer

export const WatchlistScreeningEntityUpdateRequestResettableFieldSchema = type("'assignee'")
  .describe('The name of a field that can be reset back to null')
  .configure({ ref: 'WatchlistScreeningEntityUpdateRequestResettableField' })

export type WatchlistScreeningEntityUpdateRequestResettableField =
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldSchema.infer

export const WatchlistScreeningEntityUpdateRequestResettableFieldListSchema = type(
  type(WatchlistScreeningEntityUpdateRequestResettableFieldSchema).array(),
)
  .or('null')
  .describe('A list of fields to reset back to null')
  .configure({ ref: 'WatchlistScreeningEntityUpdateRequestResettableFieldList' })

export type WatchlistScreeningEntityUpdateRequestResettableFieldList =
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldListSchema.infer

export const WatchlistScreeningEntityUpdateRequestSchema = type({
  'assignee?': DashboardUserIDSchema,
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
  'reset_fields?': WatchlistScreeningEntityUpdateRequestResettableFieldListSchema,
  'search_terms?': UpdateEntityScreeningRequestSearchTermsSchema,
  'secret?': APISecretSchema,
  'status?': WatchlistScreeningStatusSchema,
})
  .describe('Request input for editing an entity watchlist screening')
  .configure({ ref: 'WatchlistScreeningEntityUpdateRequest' })

export type WatchlistScreeningEntityUpdateRequest =
  typeof WatchlistScreeningEntityUpdateRequestSchema.infer

export const WatchlistScreeningEntityUpdateResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: EntityWatchlistScreeningIDSchema,
  request_id: RequestIDSchema,
  search_terms: EntityWatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningEntityUpdateResponse' })

export type WatchlistScreeningEntityUpdateResponse =
  typeof WatchlistScreeningEntityUpdateResponseSchema.infer

export const WatchlistScreeningHitIDSchema = type('string')
  .describe('ID of the associated screening hit.')
  .configure({ ref: 'WatchlistScreeningHitID' })

export type WatchlistScreeningHitID = typeof WatchlistScreeningHitIDSchema.infer

export const WatchlistScreeningHitSchema = type({
  'analysis?': ScreeningHitAnalysisSchema,
  'data?': ScreeningHitDataSchema,
  first_active: TimestampSchema,
  historical_since: TimestampNullableSchema,
  id: WatchlistScreeningHitIDSchema,
  inactive_since: TimestampNullableSchema,
  list_code: IndividualWatchlistCodeSchema,
  plaid_uid: InternalUIDSchema,
  review_status: WatchlistScreeningHitStatusSchema,
  source_uid: SourceUIDSchema,
})
  .describe('Data from a government watchlist or PEP list that has been attached to the screening.')
  .configure({ ref: 'WatchlistScreeningHit' })

export type WatchlistScreeningHit = typeof WatchlistScreeningHitSchema.infer

export const WatchlistScreeningIndividualIDSchema = type('string')
  .describe('ID of the associated screening.')
  .configure({ ref: 'WatchlistScreeningIndividualID' })

export type WatchlistScreeningIndividualID = typeof WatchlistScreeningIndividualIDSchema.infer

export const WatchlistScreeningSearchTermsSchema = type({
  country: GenericCountryCodeNullableSchema,
  date_of_birth: ISO8601DateNullableSchema,
  document_number: WatchlistScreeningDocumentValueNullableSchema,
  legal_name: WatchlistScreeningIndividualNameSchema,
  version: type('number').describe(
    'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
  ),
  watchlist_program_id: WatchlistProgramIDSchema,
})
  .describe('Search terms for creating an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningSearchTerms' })

export type WatchlistScreeningSearchTerms = typeof WatchlistScreeningSearchTermsSchema.infer

export const WatchlistScreeningIndividualSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: WatchlistScreeningIndividualIDSchema,
  search_terms: WatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
})
  .describe(
    'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningIndividual' })

export type WatchlistScreeningIndividual = typeof WatchlistScreeningIndividualSchema.infer

export const WatchlistScreeningRequestSearchTermsSchema = type({
  'country?': GenericCountryCodeSchema,
  'date_of_birth?': ISO8601DateSchema,
  'document_number?': WatchlistScreeningDocumentValueSchema,
  legal_name: WatchlistScreeningIndividualNameSchema,
  watchlist_program_id: WatchlistProgramIDSchema,
})
  .describe('Search inputs for creating a watchlist screening')
  .configure({ ref: 'WatchlistScreeningRequestSearchTerms' })

export type WatchlistScreeningRequestSearchTerms =
  typeof WatchlistScreeningRequestSearchTermsSchema.infer

export const WatchlistScreeningIndividualCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  search_terms: WatchlistScreeningRequestSearchTermsSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for creating an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningIndividualCreateRequest' })

export type WatchlistScreeningIndividualCreateRequest =
  typeof WatchlistScreeningIndividualCreateRequestSchema.infer

export const WatchlistScreeningIndividualCreateResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: WatchlistScreeningIndividualIDSchema,
  request_id: RequestIDSchema,
  search_terms: WatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningIndividualCreateResponse' })

export type WatchlistScreeningIndividualCreateResponse =
  typeof WatchlistScreeningIndividualCreateResponseSchema.infer

export const WatchlistScreeningIndividualGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for fetching an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningIndividualGetRequest' })

export type WatchlistScreeningIndividualGetRequest =
  typeof WatchlistScreeningIndividualGetRequestSchema.infer

export const WatchlistScreeningIndividualGetResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: WatchlistScreeningIndividualIDSchema,
  request_id: RequestIDSchema,
  search_terms: WatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningIndividualGetResponse' })

export type WatchlistScreeningIndividualGetResponse =
  typeof WatchlistScreeningIndividualGetResponseSchema.infer

export const WatchlistScreeningIndividualHistoryListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for listing changes to watchlist screenings for individuals')
  .configure({ ref: 'WatchlistScreeningIndividualHistoryListRequest' })

export type WatchlistScreeningIndividualHistoryListRequest =
  typeof WatchlistScreeningIndividualHistoryListRequestSchema.infer

export const WatchlistScreeningIndividualHistoryListResponseSchema = type({
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  watchlist_screenings: type(WatchlistScreeningIndividualSchema)
    .array()
    .describe('List of individual watchlist screenings'),
  '+': 'delete',
})
  .describe('Paginated list of individual watchlist screenings.')
  .configure({ ref: 'WatchlistScreeningIndividualHistoryListResponse' })

export type WatchlistScreeningIndividualHistoryListResponse =
  typeof WatchlistScreeningIndividualHistoryListResponseSchema.infer

export const WatchlistScreeningIndividualHitListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for listing hits for an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningIndividualHitListRequest' })

export type WatchlistScreeningIndividualHitListRequest =
  typeof WatchlistScreeningIndividualHitListRequestSchema.infer

export const WatchlistScreeningIndividualHitListResponseSchema = type({
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  watchlist_screening_hits: type(WatchlistScreeningHitSchema)
    .array()
    .describe('List of individual watchlist screening hits'),
  '+': 'delete',
})
  .describe('Paginated list of individual watchlist screening hits')
  .configure({ ref: 'WatchlistScreeningIndividualHitListResponse' })

export type WatchlistScreeningIndividualHitListResponse =
  typeof WatchlistScreeningIndividualHitListResponseSchema.infer

export const WatchlistScreeningIndividualListRequestSchema = type({
  'assignee?': DashboardUserIDSchema,
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
  'status?': WatchlistScreeningStatusSchema,
  watchlist_program_id: WatchlistProgramIDSchema,
})
  .describe('Request input for listinging watchlist screenings for individuals')
  .configure({ ref: 'WatchlistScreeningIndividualListRequest' })

export type WatchlistScreeningIndividualListRequest =
  typeof WatchlistScreeningIndividualListRequestSchema.infer

export const WatchlistScreeningIndividualListResponseSchema = type({
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  watchlist_screenings: type(WatchlistScreeningIndividualSchema)
    .array()
    .describe('List of individual watchlist screenings'),
  '+': 'delete',
})
  .describe('Paginated list of individual watchlist screenings.')
  .configure({ ref: 'WatchlistScreeningIndividualListResponse' })

export type WatchlistScreeningIndividualListResponse =
  typeof WatchlistScreeningIndividualListResponseSchema.infer

export const WatchlistScreeningIndividualProgramGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'secret?': APISecretSchema,
  watchlist_program_id: WatchlistProgramIDSchema,
})
  .describe('Request input for fetching an individual watchlist program')
  .configure({ ref: 'WatchlistScreeningIndividualProgramGetRequest' })

export type WatchlistScreeningIndividualProgramGetRequest =
  typeof WatchlistScreeningIndividualProgramGetRequestSchema.infer

export const WatchlistScreeningIndividualProgramGetResponseSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  created_at: TimestampSchema,
  id: WatchlistProgramIDSchema,
  is_archived: ProgramArchivedSchema,
  is_rescanning_enabled: type('boolean').describe(
    'Indicator specifying whether the program is enabled and will perform daily rescans.',
  ),
  lists_enabled: type(IndividualWatchlistCodeSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Watchlists enabled for the associated program'),
  name: IndividualWatchlistScreeningProgramNameSchema,
  name_sensitivity: ProgramNameSensitivitySchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  )
  .configure({ ref: 'WatchlistScreeningIndividualProgramGetResponse' })

export type WatchlistScreeningIndividualProgramGetResponse =
  typeof WatchlistScreeningIndividualProgramGetResponseSchema.infer

export const WatchlistScreeningIndividualProgramListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
})
  .describe('Request input for listing watchlist screening programs for individuals')
  .configure({ ref: 'WatchlistScreeningIndividualProgramListRequest' })

export type WatchlistScreeningIndividualProgramListRequest =
  typeof WatchlistScreeningIndividualProgramListRequestSchema.infer

export const WatchlistScreeningIndividualProgramListResponseSchema = type({
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  watchlist_programs: type(IndividualWatchlistProgramSchema)
    .array()
    .describe('List of individual watchlist screening programs'),
  '+': 'delete',
})
  .describe('Paginated list of individual watchlist screening programs')
  .configure({ ref: 'WatchlistScreeningIndividualProgramListResponse' })

export type WatchlistScreeningIndividualProgramListResponse =
  typeof WatchlistScreeningIndividualProgramListResponseSchema.infer

export const WatchlistScreeningIndividualReviewCreateRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'comment?': ReviewCommentSchema,
  confirmed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  'secret?': APISecretSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for creating a screening review')
  .configure({ ref: 'WatchlistScreeningIndividualReviewCreateRequest' })

export type WatchlistScreeningIndividualReviewCreateRequest =
  typeof WatchlistScreeningIndividualReviewCreateRequestSchema.infer

export const WatchlistScreeningReviewIDSchema = type('string')
  .describe('ID of the associated review.')
  .configure({ ref: 'WatchlistScreeningReviewID' })

export type WatchlistScreeningReviewID = typeof WatchlistScreeningReviewIDSchema.infer

export const WatchlistScreeningIndividualReviewCreateResponseSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  comment: ReviewCommentSchema,
  confirmed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  id: WatchlistScreeningReviewIDSchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  )
  .configure({ ref: 'WatchlistScreeningIndividualReviewCreateResponse' })

export type WatchlistScreeningIndividualReviewCreateResponse =
  typeof WatchlistScreeningIndividualReviewCreateResponseSchema.infer

export const WatchlistScreeningIndividualReviewListRequestSchema = type({
  'client_id?': APIClientIDSchema,
  'cursor?': CursorSchema,
  'secret?': APISecretSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for listing reviews for an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningIndividualReviewListRequest' })

export type WatchlistScreeningIndividualReviewListRequest =
  typeof WatchlistScreeningIndividualReviewListRequestSchema.infer

export const WatchlistScreeningReviewSchema = type({
  audit_trail: WatchlistScreeningAuditTrailSchema,
  comment: ReviewCommentSchema,
  confirmed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    ),
  dismissed_hits: type(WatchlistScreeningHitIDSchema)
    .array()
    .describe(
      'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    ),
  id: WatchlistScreeningReviewIDSchema,
})
  .describe(
    'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  )
  .configure({ ref: 'WatchlistScreeningReview' })

export type WatchlistScreeningReview = typeof WatchlistScreeningReviewSchema.infer

export const WatchlistScreeningIndividualReviewListResponseSchema = type({
  next_cursor: CursorSchema,
  request_id: RequestIDSchema,
  watchlist_screening_reviews: type(WatchlistScreeningReviewSchema)
    .array()
    .describe('List of screening reviews'),
  '+': 'delete',
})
  .describe('Paginated list of screening reviews')
  .configure({ ref: 'WatchlistScreeningIndividualReviewListResponse' })

export type WatchlistScreeningIndividualReviewListResponse =
  typeof WatchlistScreeningIndividualReviewListResponseSchema.infer

export const WatchlistScreeningIndividualUpdateRequestResettableFieldSchema = type("'assignee'")
  .describe('The name of a field that can be reset back to null')
  .configure({ ref: 'WatchlistScreeningIndividualUpdateRequestResettableField' })

export type WatchlistScreeningIndividualUpdateRequestResettableField =
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldSchema.infer

export const WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema = type(
  type(WatchlistScreeningIndividualUpdateRequestResettableFieldSchema).array(),
)
  .or('null')
  .describe('A list of fields to reset back to null')
  .configure({ ref: 'WatchlistScreeningIndividualUpdateRequestResettableFieldList' })

export type WatchlistScreeningIndividualUpdateRequestResettableFieldList =
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema.infer

export const WatchlistScreeningIndividualUpdateRequestSchema = type({
  'assignee?': DashboardUserIDSchema,
  'client_id?': APIClientIDSchema,
  'client_user_id?': ClientUserIDSchema,
  'reset_fields?': WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema,
  'search_terms?': UpdateIndividualScreeningRequestSearchTermsSchema,
  'secret?': APISecretSchema,
  'status?': WatchlistScreeningStatusSchema,
  watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
})
  .describe('Request input for editing an individual watchlist screening')
  .configure({ ref: 'WatchlistScreeningIndividualUpdateRequest' })

export type WatchlistScreeningIndividualUpdateRequest =
  typeof WatchlistScreeningIndividualUpdateRequestSchema.infer

export const WatchlistScreeningIndividualUpdateResponseSchema = type({
  assignee: DashboardUserIDNullableSchema,
  audit_trail: WatchlistScreeningAuditTrailSchema,
  client_user_id: ClientUserIDNullableSchema,
  id: WatchlistScreeningIndividualIDSchema,
  request_id: RequestIDSchema,
  search_terms: WatchlistScreeningSearchTermsSchema,
  status: WatchlistScreeningStatusSchema,
  '+': 'delete',
})
  .describe(
    'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  )
  .configure({ ref: 'WatchlistScreeningIndividualUpdateResponse' })

export type WatchlistScreeningIndividualUpdateResponse =
  typeof WatchlistScreeningIndividualUpdateResponseSchema.infer

export const WebhookUpdateAcknowledgedWebhookSchema = type({
  environment: WebhookEnvironmentValuesSchema,
  'error?': PlaidErrorSchema,
  item_id: ItemIdSchema,
  new_webhook_url: type('string').describe('The new webhook URL'),
  webhook_code: type('string').describe('`WEBHOOK_UPDATE_ACKNOWLEDGED`'),
  webhook_type: type('string').describe('`ITEM`'),
  '+': 'delete',
})
  .describe(
    "Fired when an Item's webhook is updated. This will be sent to the newly specified webhook.",
  )
  .configure({ ref: 'WebhookUpdateAcknowledgedWebhook' })

export type WebhookUpdateAcknowledgedWebhook = typeof WebhookUpdateAcknowledgedWebhookSchema.infer

export const WebhookVerificationKeyGetRequestSchema = type({
  'client_id?': APIClientIDSchema,
  key_id: type('string').describe('The key ID ( `kid` ) from the JWT header.'),
  'secret?': APISecretSchema,
})
  .describe(
    'WebhookVerificationKeyGetRequest defines the request schema for `/webhook_verification_key/get`',
  )
  .configure({ ref: 'WebhookVerificationKeyGetRequest' })

export type WebhookVerificationKeyGetRequest = typeof WebhookVerificationKeyGetRequestSchema.infer

export const WebhookVerificationKeyGetResponseSchema = type({
  key: JWKPublicKeySchema,
  request_id: RequestIDSchema,
  '+': 'delete',
})
  .describe(
    'WebhookVerificationKeyGetResponse defines the response schema for `/webhook_verification_key/get`',
  )
  .configure({ ref: 'WebhookVerificationKeyGetResponse' })

export type WebhookVerificationKeyGetResponse = typeof WebhookVerificationKeyGetResponseSchema.infer

export const ClientIdSecurityScheme = { in: 'header', name: 'PLAID-CLIENT-ID', type: 'apiKey' }
export const PlaidVersionSecurityScheme = { in: 'header', name: 'Plaid-Version', type: 'apiKey' }
export const SecretSecurityScheme = { in: 'header', name: 'PLAID-SECRET', type: 'apiKey' }
