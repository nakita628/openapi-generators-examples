import { Type, type Static } from 'typebox'

export const ACHClassSchema = Type.Union(
  [Type.Literal('ccd'), Type.Literal('ppd'), Type.Literal('tel'), Type.Literal('web')],
  {
    description:
      'Specifies the use case of the transfer. Required for transfers on an ACH network.\n\n`"ccd"` - Corporate Credit or Debit - fund transfer between two corporate bank accounts\n\n`"ppd"` - Prearranged Payment or Deposit - the transfer is part of a pre-existing relationship with a consumer, eg. bill payment\n\n`"tel"` - Telephone-Initiated Entry\n\n`"web"` - Internet-Initiated Entry - debits from a consumer’s account where their authorization is obtained over the Internet',
  },
)

export type ACHClass = Static<typeof ACHClassSchema>

export const APIClientIDSchema = Type.String({
  description:
    'Your Plaid API `client_id`. The `client_id` is required and may be provided either in the `PLAID-CLIENT-ID` header or as part of a request body.',
})

export type APIClientID = Static<typeof APIClientIDSchema>

export const APISecretSchema = Type.String({
  description:
    'Your Plaid API `secret`. The `secret` is required and may be provided either in the `PLAID-SECRET` header or as part of a request body.',
})

export type APISecret = Static<typeof APISecretSchema>

export const APRSchema = Type.Object(
  {
    apr_percentage: Type.Number({ description: 'Annual Percentage Rate applied.\n' }),
    apr_type: Type.Union(
      [
        Type.Literal('balance_transfer_apr'),
        Type.Literal('cash_apr'),
        Type.Literal('purchase_apr'),
        Type.Literal('special'),
      ],
      { description: 'The type of balance to which the APR applies.' },
    ),
    balance_subject_to_apr: Type.Union([
      Type.Number({
        description:
          'Amount of money that is subjected to the APR if a balance was carried beyond payment due date. How it is calculated can vary by card issuer. It is often calculated as an average daily balance.',
      }),
      Type.Null(),
    ]),
    interest_charge_amount: Type.Union([
      Type.Number({ description: 'Amount of money charged due to interest from last statement.' }),
      Type.Null(),
    ]),
  },
  { description: 'Information about the APR on the account.' },
)

export type APR = Static<typeof APRSchema>

export const AccessTokenSchema = Type.String({
  description: 'The access token associated with the Item data is being requested for.',
})

export type AccessToken = Static<typeof AccessTokenSchema>

export const AccessTokenNullableSchema = Type.Union([
  Type.String({
    description: 'The access token associated with the Item data is being requested for.',
  }),
  Type.Null(),
])

export type AccessTokenNullable = Static<typeof AccessTokenNullableSchema>

export const AccountProductAccessSchema = Type.Object(
  {
    account_data: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow the application to access account data. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    statements: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow the application to access bank statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    tax_documents: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow the application to access tax documents. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Allow the application to access specific products on this account' },
)

export type AccountProductAccess = Static<typeof AccountProductAccessSchema>

export const AccountProductAccessNullableSchema = Type.Union([
  Type.Intersect([AccountProductAccessSchema, Type.Any()], {
    description: 'Allow the application to access specific products on this account',
  }),
  Type.Null(),
])

export type AccountProductAccessNullable = Static<typeof AccountProductAccessNullableSchema>

export const AccountAccessSchema = Type.Object(
  {
    account_product_access: Type.Optional(AccountProductAccessNullableSchema),
    authorized: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow the application to see this account (and associated details, including balance) in the list of accounts  If unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    unique_id: Type.String({
      description:
        'The unique account identifier for this account. This value must match that returned by the data access API for this account.',
    }),
  },
  {
    description:
      'Allow or disallow product access by account. Unlisted (e.g. missing) accounts will be considered `new_accounts`.',
  },
)

export type AccountAccess = Static<typeof AccountAccessSchema>

export const AccountBalanceSchema = Type.Object(
  {
    available: Type.Union([
      Type.Number({
        description:
          'The amount of funds available to be withdrawn from the account, as determined by the financial institution.\n\nFor `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows.\n\nFor `depository`-type accounts, the `available` balance typically equals the `current` balance less any pending outflows plus any pending inflows. For `depository`-type accounts, the `available` balance does not include the overdraft limit.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the `available` balance is the total cash available to withdraw as presented by the institution.\n\nNote that not all institutions calculate the `available`  balance. In the event that `available` balance is unavailable, Plaid will return an `available` balance value of `null`.\n\nAvailable balance may be cached and is not guaranteed to be up-to-date in realtime unless the value was returned by `/accounts/balance/get`.\n\nIf `current` is `null` this field is guaranteed not to be `null`.',
      }),
      Type.Null(),
    ]),
    current: Type.Union([
      Type.Number({
        description:
          "The total amount of funds in or owed by the account.\n\nFor `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder.\n\nFor `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case of student loan accounts at Sallie Mae (`ins_116944`). For Sallie Mae student loans, the account's balance includes both principal and any outstanding interest.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the current balance is the total value of assets as presented by the institution.\n\nNote that balance information may be cached unless the value was returned by `/accounts/balance/get`; if the Item is enabled for Transactions, the balance will be at least as recent as the most recent Transaction update. If you require realtime balance information, use the `available` balance as provided by `/accounts/balance/get`.\n\nWhen returned by `/accounts/balance/get`, this field may be `null`. When this happens, `available` is guaranteed not to be `null`.",
      }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    last_updated_datetime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time that the balance for the given account has been updated\n\nThis is currently only provided when the `min_last_updated_datetime` is passed when calling `/accounts/balance/get` for `ins_128026` (Capital One).',
        }),
        Type.Null(),
      ]),
    ),
    limit: Type.Union([
      Type.Number({
        description:
          'For `credit`-type accounts, this represents the credit limit.\n\nFor `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe.\n\nIn North America, this field is typically only available for `credit`-type accounts.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'A set of fields describing the balance for an account. Balance information may be cached unless the balance object was returned by `/accounts/balance/get`.',
  },
)

export type AccountBalance = Static<typeof AccountBalanceSchema>

export const AccountSubtypeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('401a'),
      Type.Literal('401k'),
      Type.Literal('403B'),
      Type.Literal('457b'),
      Type.Literal('529'),
      Type.Literal('brokerage'),
      Type.Literal('cash isa'),
      Type.Literal('crypto exchange'),
      Type.Literal('education savings account'),
      Type.Literal('ebt'),
      Type.Literal('fixed annuity'),
      Type.Literal('gic'),
      Type.Literal('health reimbursement arrangement'),
      Type.Literal('hsa'),
      Type.Literal('isa'),
      Type.Literal('ira'),
      Type.Literal('lif'),
      Type.Literal('life insurance'),
      Type.Literal('lira'),
      Type.Literal('lrif'),
      Type.Literal('lrsp'),
      Type.Literal('non-custodial wallet'),
      Type.Literal('non-taxable brokerage account'),
      Type.Literal('other'),
      Type.Literal('other insurance'),
      Type.Literal('other annuity'),
      Type.Literal('prif'),
      Type.Literal('rdsp'),
      Type.Literal('resp'),
      Type.Literal('rlif'),
      Type.Literal('rrif'),
      Type.Literal('pension'),
      Type.Literal('profit sharing plan'),
      Type.Literal('retirement'),
      Type.Literal('roth'),
      Type.Literal('roth 401k'),
      Type.Literal('rrsp'),
      Type.Literal('sep ira'),
      Type.Literal('simple ira'),
      Type.Literal('sipp'),
      Type.Literal('stock plan'),
      Type.Literal('thrift savings plan'),
      Type.Literal('tfsa'),
      Type.Literal('trust'),
      Type.Literal('ugma'),
      Type.Literal('utma'),
      Type.Literal('variable annuity'),
      Type.Literal('credit card'),
      Type.Literal('paypal'),
      Type.Literal('cd'),
      Type.Literal('checking'),
      Type.Literal('savings'),
      Type.Literal('money market'),
      Type.Literal('prepaid'),
      Type.Literal('auto'),
      Type.Literal('business'),
      Type.Literal('commercial'),
      Type.Literal('construction'),
      Type.Literal('consumer'),
      Type.Literal('home equity'),
      Type.Literal('loan'),
      Type.Literal('mortgage'),
      Type.Literal('overdraft'),
      Type.Literal('line of credit'),
      Type.Literal('student'),
      Type.Literal('cash management'),
      Type.Literal('keogh'),
      Type.Literal('mutual fund'),
      Type.Literal('recurring'),
      Type.Literal('rewards'),
      Type.Literal('safe deposit'),
      Type.Literal('sarsep'),
      Type.Literal('payroll'),
    ],
    {
      description:
        'See the [Account type schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full listing of account types and corresponding subtypes.',
    },
  ),
  Type.Null(),
])

export type AccountSubtype = Static<typeof AccountSubtypeSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('investment'),
    Type.Literal('credit'),
    Type.Literal('depository'),
    Type.Literal('loan'),
    Type.Literal('brokerage'),
    Type.Literal('other'),
  ],
  {
    description:
      '`investment:` Investment account. In API versions 2018-05-22 and earlier, this type is called `brokerage` instead.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountBaseSchema = Type.Object(
  {
    account_id: Type.String({
      description:
        "Plaid’s unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the account.\n\nThe `account_id` can also change if the `access_token` is deleted and the same credentials that were used to generate that `access_token` are used to generate a new `access_token` on a later date. In that case, the new `account_id` will be different from the old `account_id`.\n\nIf an account with a specific `account_id` disappears instead of changing, the account is likely closed. Closed accounts are not returned by the Plaid API.\n\nLike all Plaid identifiers, the `account_id` is case sensitive.",
    }),
    balances: AccountBalanceSchema,
    mask: Type.Union([
      Type.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
      Type.Null(),
    ]),
    name: Type.String({
      description:
        'The name of the account, either assigned by the user or by the financial institution itself',
    }),
    official_name: Type.Union([
      Type.String({
        description: 'The official name of the account as given by the financial institution',
      }),
      Type.Null(),
    ]),
    persistent_account_id: Type.Optional(
      Type.String({
        description:
          'A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This is currently an opt-in field and only supported for Chase Items.',
      }),
    ),
    subtype: AccountSubtypeSchema,
    type: AccountTypeSchema,
    verification_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('automatically_verified'),
          Type.Literal('pending_automatic_verification'),
          Type.Literal('pending_manual_verification'),
          Type.Literal('manually_verified'),
          Type.Literal('verification_expired'),
          Type.Literal('verification_failed'),
        ],
        {
          description:
            'The current verification status of an Auth Item initiated through Automated or Manual micro-deposits.  Returned for Auth Items only.\n\n`pending_automatic_verification`: The Item is pending automatic verification\n\n`pending_manual_verification`: The Item is pending manual micro-deposit verification. Items remain in this state until the user successfully verifies the two amounts.\n\n`automatically_verified`: The Item has successfully been automatically verified\t\n\n`manually_verified`: The Item has successfully been manually verified\n\n`verification_expired`: Plaid was unable to automatically verify the deposit within 7 calendar days and will no longer attempt to validate the Item. Users may retry by submitting their information again through Link.\n\n`verification_failed`: The Item failed manual micro-deposit verification because the user exhausted all 3 verification attempts. Users may retry by submitting their information again through Link.\t\n\t',
        },
      ),
    ),
  },
  { description: 'A single account at a financial institution.' },
)

export type AccountBase = Static<typeof AccountBaseSchema>

export const HistoricalBalanceSchema = Type.Object(
  {
    current: Type.Number({
      description:
        'The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction.\n\nIf the account has any pending transactions, historical balance amounts on or after the date of the earliest pending transaction may differ if retrieved in subsequent Asset Reports as a result of those pending transactions posting.',
    }),
    date: Type.String({
      format: 'date',
      description:
        'The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD)',
    }),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing a balance held by an account in the past' },
)

export type HistoricalBalance = Static<typeof HistoricalBalanceSchema>

export const AddressDataSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'The full city name' }), Type.Null()]),
    country: Type.Union([
      Type.String({ description: 'The ISO 3166-1 alpha-2 country code' }),
      Type.Null(),
    ]),
    postal_code: Type.Union([
      Type.String({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      }),
      Type.Null(),
    ]),
    street: Type.String({
      description: 'The full street address\nExample: `"564 Main Street, APT 15"`',
    }),
  },
  { description: 'Data about the components comprising an address.' },
)

export type AddressData = Static<typeof AddressDataSchema>

export const AddressSchema = Type.Object(
  {
    data: AddressDataSchema,
    primary: Type.Optional(
      Type.Boolean({
        description: 'When `true`, identifies the address as the primary address on an account.',
      }),
    ),
  },
  { description: 'A physical mailing address.' },
)

export type Address = Static<typeof AddressSchema>

export const EmailSchema = Type.Object(
  {
    data: Type.String({ description: 'The email address.' }),
    primary: Type.Boolean({
      description: 'When `true`, identifies the email address as the primary email on an account.',
    }),
    type: Type.Union([Type.Literal('primary'), Type.Literal('secondary'), Type.Literal('other')], {
      description: 'The type of email account as described by the financial institution.',
    }),
  },
  { description: 'An object representing an email address' },
)

export type Email = Static<typeof EmailSchema>

export const PhoneNumberSchema = Type.Object(
  {
    data: Type.String({ description: 'The phone number.' }),
    primary: Type.Boolean({
      description: 'When `true`, identifies the phone number as the primary number on an account.',
    }),
    type: Type.Union(
      [
        Type.Literal('home'),
        Type.Literal('work'),
        Type.Literal('office'),
        Type.Literal('mobile'),
        Type.Literal('mobile1'),
        Type.Literal('other'),
      ],
      { description: 'The type of phone number.' },
    ),
  },
  { description: 'A phone number' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const OwnerSchema = Type.Object(
  {
    addresses: Type.Array(AddressSchema, {
      description:
        'Data about the various addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
    emails: Type.Array(EmailSchema, {
      description:
        'A list of email addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
    names: Type.Array(Type.String(), {
      description:
        "A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders.\n\nIf an Item contains multiple accounts with different owner names, some institutions will report all names associated with the Item in each account's `names` array.",
    }),
    phone_numbers: Type.Array(PhoneNumberSchema, {
      description:
        'A list of phone numbers associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
  },
  {
    description:
      'Data returned from the financial institution about the owner or owners of an account. Only the `names` array must be non-empty.',
  },
)

export type Owner = Static<typeof OwnerSchema>

export const OwnershipTypeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('individual'),
      Type.Literal('joint'),
      Type.Literal('association'),
      Type.Literal('trust'),
    ],
    {
      description:
        'How an asset is owned.\n\n`association`: Ownership by a corporation, partnership, or unincorporated association, including for-profit and not-for-profit organizations.\n`individual`: Ownership by an individual.\n`joint`: Joint ownership by multiple parties.\n`trust`: Ownership by a revocable or irrevocable trust.',
    },
  ),
  Type.Null(),
])

export type OwnershipType = Static<typeof OwnershipTypeSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Union([
      Type.String({ description: 'The street address where the transaction occurred.' }),
      Type.Null(),
    ]),
    city: Type.Union([
      Type.String({ description: 'The city where the transaction occurred.' }),
      Type.Null(),
    ]),
    country: Type.Union([
      Type.String({
        description: 'The ISO 3166-1 alpha-2 country code where the transaction occurred.',
      }),
      Type.Null(),
    ]),
    lat: Type.Union([
      Type.Number({ description: 'The latitude where the transaction occurred.' }),
      Type.Null(),
    ]),
    lon: Type.Union([
      Type.Number({ description: 'The longitude where the transaction occurred.' }),
      Type.Null(),
    ]),
    postal_code: Type.Union([
      Type.String({
        description:
          'The postal code where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({
        description:
          'The region or state where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `state`.',
      }),
      Type.Null(),
    ]),
    store_number: Type.Union([
      Type.String({
        description: 'The merchant defined store number where the transaction occurred.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'A representation of where a transaction took place' },
)

export type Location = Static<typeof LocationSchema>

export const PaymentMetaSchema = Type.Object(
  {
    by_order_of: Type.Union([
      Type.String({
        description:
          'The party initiating a wire transfer. Will be `null` if the transaction is not a wire transfer.',
      }),
      Type.Null(),
    ]),
    payee: Type.Union([
      Type.String({ description: 'For transfers, the party that is receiving the transaction.' }),
      Type.Null(),
    ]),
    payer: Type.Union([
      Type.String({ description: 'For transfers, the party that is paying the transaction.' }),
      Type.Null(),
    ]),
    payment_method: Type.Union([
      Type.String({ description: "The type of transfer, e.g. 'ACH'" }),
      Type.Null(),
    ]),
    payment_processor: Type.Union([
      Type.String({ description: 'The name of the payment processor' }),
      Type.Null(),
    ]),
    ppd_id: Type.Union([
      Type.String({ description: 'The ACH PPD ID for the payer.' }),
      Type.Null(),
    ]),
    reason: Type.Union([
      Type.String({ description: 'The payer-supplied description of the transfer.' }),
      Type.Null(),
    ]),
    reference_number: Type.Union([
      Type.String({
        description: 'The transaction reference number supplied by the financial institution.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Transaction information specific to inter-bank transfers. If the transaction was not an inter-bank transfer, all fields will be `null`.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, the `payment_meta` key will always appear, but no data elements are guaranteed. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  },
)

export type PaymentMeta = Static<typeof PaymentMetaSchema>

export const TransactionBaseSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The ID of the account in which this transaction occurred.',
    }),
    account_owner: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts.',
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Number({
      description:
        "The settled value of the transaction, denominated in the transactions's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
    }),
    category: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
        }),
        Type.Null(),
      ]),
    ),
    category_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
        }),
        Type.Null(),
      ]),
    ),
    check_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        Type.Null(),
      ]),
    ),
    date: Type.String({
      format: 'date',
      description:
        'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
    }),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    location: Type.Optional(LocationSchema),
    logo_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The logo associated with the merchant, if available. Formatted as a 100x100 pixels PNG file path.',
        }),
        Type.Null(),
      ]),
    ),
    merchant_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The merchant name or transaction description.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, this field will always appear. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
      }),
    ),
    original_description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The string returned by the financial institution to describe the transaction. For transactions returned by `/transactions/get`, this field is in beta and will be omitted unless the client is both enrolled in the closed beta program and has set `options.include_original_description` to `true`.',
        }),
        Type.Null(),
      ]),
    ),
    payment_meta: Type.Optional(PaymentMetaSchema),
    pending: Type.Boolean({
      description:
        'When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled.',
    }),
    pending_transaction_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The ID of a posted transaction's associated pending transaction, where applicable.",
        }),
        Type.Null(),
      ]),
    ),
    transaction_id: Type.String({
      description:
        'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
    }),
    transaction_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('digital'),
          Type.Literal('place'),
          Type.Literal('special'),
          Type.Literal('unresolved'),
        ],
        {
          description:
            'Please use the `payment_channel` field, `transaction_type` will be deprecated in the future.\n\n`digital:` transactions that took place online.\n\n`place:` transactions that were made at a physical location.\n\n`special:` transactions that relate to banks, e.g. fees or deposits.\n\n`unresolved:` transactions that do not fit into the other three types.\n',
          deprecated: true,
        },
      ),
    ),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    website: Type.Optional(
      Type.Union([
        Type.String({ description: 'The website associated with the merchant, if available.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'A representation of a transaction' },
)

export type TransactionBase = Static<typeof TransactionBaseSchema>

export const CreditCategorySchema = Type.Union([
  Type.Object(
    {
      detailed: Type.String({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
      primary: Type.String({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
    },
    {
      description:
        'Information describing the intent of the transaction. Most relevant for credit use cases, but not limited to such use cases.',
    },
  ),
  Type.Null(),
])

export type CreditCategory = Static<typeof CreditCategorySchema>

export const AssetReportTransactionSchema = Type.Intersect(
  [
    TransactionBaseSchema,
    Type.Object({
      credit_category: Type.Optional(CreditCategorySchema),
      date_transacted: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The date on which the transaction took place, in IS0 8601 format.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { description: 'A transaction on the asset report' },
)

export type AssetReportTransaction = Static<typeof AssetReportTransactionSchema>

export const AccountAssetsSchema = Type.Intersect(
  [
    AccountBaseSchema,
    Type.Object({
      days_available: Type.Optional(
        Type.Number({
          description:
            'The duration of transaction history available for this Item, typically defined as the time since the date of the earliest transaction in that account. Only returned by Assets endpoints.',
        }),
      ),
      historical_balances: Type.Optional(
        Type.Array(HistoricalBalanceSchema, {
          description:
            'Calculated data about the historical balances on the account. Only returned by Assets endpoints and currently not supported by `brokerage` or `investment` accounts.',
        }),
      ),
      owners: Type.Optional(
        Type.Array(OwnerSchema, {
          description:
            'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        }),
      ),
      ownership_type: Type.Optional(OwnershipTypeSchema),
      transactions: Type.Optional(
        Type.Array(AssetReportTransactionSchema, {
          description:
            'Transaction history associated with the account. Only returned by Assets endpoints. Transaction history returned by endpoints such as `/transactions/get` or `/investments/transactions/get` will be returned in the top-level `transactions` field instead.',
        }),
      ),
    }),
  ],
  { description: 'Asset information about an account' },
)

export type AccountAssets = Static<typeof AccountAssetsSchema>

export const AccountFilterSubtypesSchema = Type.Array(
  Type.String({ description: 'List of account subtypes.' }),
  { description: 'A list of account subtypes to be filtered.' },
)

export type AccountFilterSubtypes = Static<typeof AccountFilterSubtypesSchema>

export const AccountFilterSchema = Type.Object(
  {
    credit: Type.Optional(AccountFilterSubtypesSchema),
    depository: Type.Optional(AccountFilterSubtypesSchema),
    investment: Type.Optional(AccountFilterSubtypesSchema),
    loan: Type.Optional(AccountFilterSubtypesSchema),
  },
  {
    description:
      'Enumerates the account subtypes that the application wishes for the user to be able to select from. For more details refer to Plaid documentation on account filters.',
  },
)

export type AccountFilter = Static<typeof AccountFilterSchema>

export const CreditAccountSubtypeSchema = Type.Union(
  [Type.Literal('credit card'), Type.Literal('paypal'), Type.Literal('all')],
  {
    description:
      'Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit).',
  },
)

export type CreditAccountSubtype = Static<typeof CreditAccountSubtypeSchema>

export const CreditAccountSubtypesSchema = Type.Array(CreditAccountSubtypeSchema, {
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export type CreditAccountSubtypes = Static<typeof CreditAccountSubtypesSchema>

export const CreditFilterSchema = Type.Object(
  { account_subtypes: CreditAccountSubtypesSchema },
  { description: 'A filter to apply to `credit`-type accounts' },
)

export type CreditFilter = Static<typeof CreditFilterSchema>

export const DepositoryAccountSubtypeSchema = Type.Union(
  [
    Type.Literal('checking'),
    Type.Literal('savings'),
    Type.Literal('hsa'),
    Type.Literal('cd'),
    Type.Literal('money market'),
    Type.Literal('paypal'),
    Type.Literal('prepaid'),
    Type.Literal('cash management'),
    Type.Literal('ebt'),
    Type.Literal('all'),
  ],
  {
    description:
      'Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository).',
  },
)

export type DepositoryAccountSubtype = Static<typeof DepositoryAccountSubtypeSchema>

export const DepositoryAccountSubtypesSchema = Type.Array(DepositoryAccountSubtypeSchema, {
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export type DepositoryAccountSubtypes = Static<typeof DepositoryAccountSubtypesSchema>

export const DepositoryFilterSchema = Type.Object(
  { account_subtypes: DepositoryAccountSubtypesSchema },
  { description: 'A filter to apply to `depository`-type accounts' },
)

export type DepositoryFilter = Static<typeof DepositoryFilterSchema>

export const InvestmentAccountSubtypeSchema = Type.Union(
  [
    Type.Literal('529'),
    Type.Literal('401a'),
    Type.Literal('401k'),
    Type.Literal('403B'),
    Type.Literal('457b'),
    Type.Literal('brokerage'),
    Type.Literal('cash isa'),
    Type.Literal('crypto exchange'),
    Type.Literal('education savings account'),
    Type.Literal('fixed annuity'),
    Type.Literal('gic'),
    Type.Literal('health reimbursement arrangement'),
    Type.Literal('hsa'),
    Type.Literal('ira'),
    Type.Literal('isa'),
    Type.Literal('keogh'),
    Type.Literal('lif'),
    Type.Literal('life insurance'),
    Type.Literal('lira'),
    Type.Literal('lrif'),
    Type.Literal('lrsp'),
    Type.Literal('mutual fund'),
    Type.Literal('non-custodial wallet'),
    Type.Literal('non-taxable brokerage account'),
    Type.Literal('other'),
    Type.Literal('other annuity'),
    Type.Literal('other insurance'),
    Type.Literal('pension'),
    Type.Literal('prif'),
    Type.Literal('profit sharing plan'),
    Type.Literal('qshr'),
    Type.Literal('rdsp'),
    Type.Literal('resp'),
    Type.Literal('retirement'),
    Type.Literal('rlif'),
    Type.Literal('roth'),
    Type.Literal('roth 401k'),
    Type.Literal('rrif'),
    Type.Literal('rrsp'),
    Type.Literal('sarsep'),
    Type.Literal('sep ira'),
    Type.Literal('simple ira'),
    Type.Literal('sipp'),
    Type.Literal('stock plan'),
    Type.Literal('tfsa'),
    Type.Literal('trust'),
    Type.Literal('ugma'),
    Type.Literal('utma'),
    Type.Literal('variable annuity'),
    Type.Literal('all'),
  ],
  {
    description:
      'Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment).',
  },
)

export type InvestmentAccountSubtype = Static<typeof InvestmentAccountSubtypeSchema>

export const InvestmentAccountSubtypesSchema = Type.Array(InvestmentAccountSubtypeSchema, {
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export type InvestmentAccountSubtypes = Static<typeof InvestmentAccountSubtypesSchema>

export const InvestmentFilterSchema = Type.Object(
  { account_subtypes: InvestmentAccountSubtypesSchema },
  {
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  },
)

export type InvestmentFilter = Static<typeof InvestmentFilterSchema>

export const LoanAccountSubtypeSchema = Type.Union(
  [
    Type.Literal('auto'),
    Type.Literal('business'),
    Type.Literal('commercial'),
    Type.Literal('construction'),
    Type.Literal('consumer'),
    Type.Literal('home equity'),
    Type.Literal('loan'),
    Type.Literal('mortgage'),
    Type.Literal('line of credit'),
    Type.Literal('student'),
    Type.Literal('other'),
    Type.Literal('all'),
  ],
  {
    description:
      'Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan).',
  },
)

export type LoanAccountSubtype = Static<typeof LoanAccountSubtypeSchema>

export const LoanAccountSubtypesSchema = Type.Array(LoanAccountSubtypeSchema, {
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export type LoanAccountSubtypes = Static<typeof LoanAccountSubtypesSchema>

export const LoanFilterSchema = Type.Object(
  { account_subtypes: LoanAccountSubtypesSchema },
  { description: 'A filter to apply to `loan`-type accounts' },
)

export type LoanFilter = Static<typeof LoanFilterSchema>

export const AccountFiltersResponseSchema = Type.Object(
  {
    credit: Type.Optional(CreditFilterSchema),
    depository: Type.Optional(DepositoryFilterSchema),
    investment: Type.Optional(InvestmentFilterSchema),
    loan: Type.Optional(LoanFilterSchema),
  },
  {
    description: 'The `account_filters` specified in the original call to `/link/token/create`.\n',
  },
)

export type AccountFiltersResponse = Static<typeof AccountFiltersResponseSchema>

export const AccountIdentitySchema = Type.Intersect(
  [
    AccountBaseSchema,
    Type.Object({
      owners: Type.Array(OwnerSchema, {
        description:
          'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
      }),
    }),
  ],
  { description: 'Identity information about an account' },
)

export type AccountIdentity = Static<typeof AccountIdentitySchema>

export const AddressMatchScoreSchema = Type.Union([
  Type.Object(
    {
      is_postal_code_match: Type.Optional(
        Type.Union([
          Type.Boolean({ description: 'postal code was provided for both and was a match' }),
          Type.Null(),
        ]),
      ),
      score: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Match score for address. 100 is a perfect match and 0 is a no match. If the address is missing from either the API or financial institution, this is empty.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Score found by matching address provided by the API with the address on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  Type.Null(),
])

export type AddressMatchScore = Static<typeof AddressMatchScoreSchema>

export const EmailAddressMatchScoreSchema = Type.Union([
  Type.Object(
    {
      score: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Match score for normalized email. 100 is a perfect match and 0 is a no match. If the email is missing from either the API or financial institution, this is empty.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Score found by matching email provided by the API with the email on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  Type.Null(),
])

export type EmailAddressMatchScore = Static<typeof EmailAddressMatchScoreSchema>

export const NameMatchScoreSchema = Type.Union([
  Type.Object(
    {
      is_business_name_detected: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'If the name on either of the names that was matched for the score was a business name, with corp, llc, ltd etc in the name. While this being true confirms business name, false means it was either not a business name or Plaid could not detect it as such, since a lot of business names match owner names and are hard to detect.',
          }),
          Type.Null(),
        ]),
      ),
      is_first_name_or_last_name_match: Type.Optional(
        Type.Union([
          Type.Boolean({ description: 'first or last name completely matched' }),
          Type.Null(),
        ]),
      ),
      is_nickname_match: Type.Optional(
        Type.Union([
          Type.Boolean({ description: 'nickname matched, example Jennifer and Jenn.' }),
          Type.Null(),
        ]),
      ),
      score: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Represents the match score for name. 100 is a perfect score, 85-99 means a strong match, 50-84 is a partial match, less than 50 is a weak match and 0 is a complete mismatch. If the name is missing from either the API or financial institution, this is empty.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Score found by matching name provided by the API with the name on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  Type.Null(),
])

export type NameMatchScore = Static<typeof NameMatchScoreSchema>

export const PhoneNumberMatchScoreSchema = Type.Union([
  Type.Object(
    {
      score: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Match score for normalized phone number. 100 is a perfect match and 0 is a no match. If the phone number is missing from either the API or financial institution, this is empty.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Score found by matching phone number provided by the API with the phone number on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  Type.Null(),
])

export type PhoneNumberMatchScore = Static<typeof PhoneNumberMatchScoreSchema>

export const AccountIdentityMatchScoreSchema = Type.Intersect(
  [
    AccountBaseSchema,
    Type.Object({
      address: Type.Optional(AddressMatchScoreSchema),
      email_address: Type.Optional(EmailAddressMatchScoreSchema),
      legal_name: Type.Optional(NameMatchScoreSchema),
      phone_number: Type.Optional(PhoneNumberMatchScoreSchema),
    }),
  ],
  { description: 'Identity match scores for an account' },
)

export type AccountIdentityMatchScore = Static<typeof AccountIdentityMatchScoreSchema>

export const IdentityUpdateTypesSchema = Type.Union(
  [
    Type.Literal('PHONES'),
    Type.Literal('ADDRESSES'),
    Type.Literal('EMAILS'),
    Type.Literal('NAMES'),
  ],
  { description: 'The possible types of identity data that may have changed.' },
)

export type IdentityUpdateTypes = Static<typeof IdentityUpdateTypesSchema>

export const AccountIdsWithUpdatedIdentitySchema = Type.Record(
  Type.String(),
  Type.Array(IdentityUpdateTypesSchema),
  {
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective identity attributes that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["PHONES"] }`\n',
  },
)

export type AccountIdsWithUpdatedIdentity = Static<typeof AccountIdsWithUpdatedIdentitySchema>

export const AccountSelectionCardinalitySchema = Type.Union(
  [Type.Literal('SINGLE_SELECT'), Type.Literal('MULTI_SELECT'), Type.Literal('ALL')],
  {
    description:
      'The application requires that accounts be limited to a specific cardinality.\n`MULTI_SELECT`: indicates that the user should be allowed to pick multiple accounts.\n`SINGLE_SELECT`: indicates that the user should be allowed to pick only a single account.\n`ALL`: indicates that the user must share all of their accounts and should not be given the opportunity to de-select',
  },
)

export type AccountSelectionCardinality = Static<typeof AccountSelectionCardinalitySchema>

export const AccountSubtypesSchema = Type.Array(AccountSubtypeSchema, {
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export type AccountSubtypes = Static<typeof AccountSubtypesSchema>

export const MinLastUpdatedDatetimeSchema = Type.String({
  format: 'date-time',
  description:
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`.\n\nIf the balance that is pulled for `ins_128026` (Capital One) is older than the given timestamp, an `INVALID_REQUEST` error with the code of `LAST_UPDATED_DATETIME_OUT_OF_RANGE` will be returned with the most recent timestamp for the requested account contained in the response.\n\nThis field is only used when the institution is `ins_128026` (Capital One), in which case a value must be provided or an `INVALID_REQUEST` error with the code of `INVALID_FIELD` will be returned. For all other institutions, this field is ignored.',
})

export type MinLastUpdatedDatetime = Static<typeof MinLastUpdatedDatetimeSchema>

export const AccountsBalanceGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item. The default value is `null`.\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
    min_last_updated_datetime: Type.Optional(MinLastUpdatedDatetimeSchema),
  },
  { description: 'An optional object to filter `/accounts/balance/get` results.' },
)

export type AccountsBalanceGetRequestOptions = Static<typeof AccountsBalanceGetRequestOptionsSchema>

export const AccountsBalanceGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(AccountsBalanceGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'AccountsBalanceGetRequest defines the request schema for `/accounts/balance/get`',
  },
)

export type AccountsBalanceGetRequest = Static<typeof AccountsBalanceGetRequestSchema>

export const AccountsGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of `account_ids` to retrieve for the Account.',
      }),
    ),
  },
  { description: 'An optional object to filter `/accounts/get` results.' },
)

export type AccountsGetRequestOptions = Static<typeof AccountsGetRequestOptionsSchema>

export const AccountsGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(AccountsGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AccountsGetRequest defines the request schema for `/accounts/get`' },
)

export type AccountsGetRequest = Static<typeof AccountsGetRequestSchema>

export const ProductsSchema = Type.Union(
  [
    Type.Literal('assets'),
    Type.Literal('auth'),
    Type.Literal('balance'),
    Type.Literal('identity'),
    Type.Literal('investments'),
    Type.Literal('liabilities'),
    Type.Literal('payment_initiation'),
    Type.Literal('identity_verification'),
    Type.Literal('transactions'),
    Type.Literal('credit_details'),
    Type.Literal('income'),
    Type.Literal('income_verification'),
    Type.Literal('deposit_switch'),
    Type.Literal('standing_orders'),
    Type.Literal('transfer'),
    Type.Literal('employment'),
    Type.Literal('recurring_transactions'),
  ],
  {
    description:
      'A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization.',
  },
)

export type Products = Static<typeof ProductsSchema>

export const PlaidErrorTypeSchema = Type.Union(
  [
    Type.Literal('INVALID_REQUEST'),
    Type.Literal('INVALID_RESULT'),
    Type.Literal('INVALID_INPUT'),
    Type.Literal('INSTITUTION_ERROR'),
    Type.Literal('RATE_LIMIT_EXCEEDED'),
    Type.Literal('API_ERROR'),
    Type.Literal('ITEM_ERROR'),
    Type.Literal('ASSET_REPORT_ERROR'),
    Type.Literal('RECAPTCHA_ERROR'),
    Type.Literal('OAUTH_ERROR'),
    Type.Literal('PAYMENT_ERROR'),
    Type.Literal('BANK_TRANSFER_ERROR'),
    Type.Literal('INCOME_VERIFICATION_ERROR'),
    Type.Literal('MICRODEPOSITS_ERROR'),
  ],
  { description: 'A broad categorization of the error. Safe for programmatic use.' },
)

export type PlaidErrorType = Static<typeof PlaidErrorTypeSchema>

export const PlaidErrorSchema = Type.Union([
  Type.Object(
    {
      causes: Type.Optional(
        Type.Array(Type.Any(), {
          description:
            'In the Assets product, a request can pertain to more than one Item. If an error is returned for such a request, `causes` will return an array of errors containing a breakdown of these errors on the individual Item level, if any can be identified.\n\n`causes` will only be provided for the `error_type` `ASSET_REPORT_ERROR`. `causes` will also not be populated inside an error nested within a `warning` object.',
        }),
      ),
      display_message: Type.Union([
        Type.String({
          description:
            'A user-friendly representation of the error code. `null` if the error is not related to user action.\n\nThis may change over time and is not safe for programmatic use.',
        }),
        Type.Null(),
      ]),
      documentation_url: Type.Optional(
        Type.String({
          description:
            'The URL of a Plaid documentation page with more information about the error',
        }),
      ),
      error_code: Type.String({
        description: 'The particular error code. Safe for programmatic use.',
      }),
      error_message: Type.String({
        description:
          'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
      }),
      error_type: PlaidErrorTypeSchema,
      request_id: Type.Optional(
        Type.String({
          description:
            'A unique ID identifying the request, to be used for troubleshooting purposes. This field will be omitted in errors provided by webhooks.',
        }),
      ),
      status: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The HTTP status code associated with the error. This will only be returned in the response body when the error information is provided via a webhook.',
          }),
          Type.Null(),
        ]),
      ),
      suggested_action: Type.Optional(
        Type.Union([
          Type.String({ description: 'Suggested steps for resolving the error' }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. An Item with a non-`null` error object will only be part of an API response when calling `/item/get` to view Item status. Otherwise, error fields will be `null` if no error has occurred; if an error has occurred, an error code will be returned instead.',
    },
  ),
  Type.Null(),
])

export type PlaidError = Static<typeof PlaidErrorSchema>

export const ItemSchema = Type.Object(
  {
    available_products: Type.Array(ProductsSchema, {
      description:
        'A list of products available for the Item that have not yet been accessed. The contents of this array will be mutually exclusive with `billed_products`.',
    }),
    billed_products: Type.Array(ProductsSchema, {
      description:
        'A list of products that have been billed for the Item. The contents of this array will be mutually exclusive with `available_products`. Note - `billed_products` is populated in all environments but only requests in Production are billed. Also note that products that are billed on a pay-per-call basis rather than a pay-per-Item basis, such as `balance`, will not appear here.\n',
    }),
    consent_expiration_time: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The RFC 3339 timestamp after which the consent provided by the end user will expire. Upon consent expiration, the item will enter the `ITEM_LOGIN_REQUIRED` error state. To circumvent the `ITEM_LOGIN_REQUIRED` error and maintain continuous consent, the end user can reauthenticate via Link’s update mode in advance of the consent expiration time.\n\nNote - This is only relevant for certain OAuth-based institutions. For all other institutions, this field will be null.\n',
      }),
      Type.Null(),
    ]),
    consented_products: Type.Optional(
      Type.Array(ProductsSchema, {
        description:
          'Beta: A list of products that have gone through consent collection for the Item. Only present for those enabled in the beta.\n',
      }),
    ),
    error: PlaidErrorSchema,
    institution_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Plaid Institution ID associated with the Item. Field is `null` for Items created via Same Day Micro-deposits.',
        }),
        Type.Null(),
      ]),
    ),
    item_id: Type.String({
      description:
        'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
    }),
    products: Type.Optional(
      Type.Array(ProductsSchema, { description: 'A list of authorized products for the Item.\n' }),
    ),
    update_type: Type.Union([Type.Literal('background'), Type.Literal('user_present_required')], {
      description:
        'Indicates whether an Item requires user interaction to be updated, which can be the case for Items with some forms of two-factor authentication.\n\n`background` - Item can be updated in the background\n\n`user_present_required` - Item requires user interaction to be updated',
    }),
    webhook: Type.Union([
      Type.String({ description: 'The URL registered to receive webhooks for the Item.' }),
      Type.Null(),
    ]),
  },
  { description: 'Metadata about the Item.' },
)

export type Item = Static<typeof ItemSchema>

export const RequestIDSchema = Type.String({
  description:
    'A unique identifier for the request, which can be used for troubleshooting. This identifier, like all Plaid identifiers, is case sensitive.',
})

export type RequestID = Static<typeof RequestIDSchema>

export const AccountsGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description:
        'An array of financial institution accounts associated with the Item.\nIf `/accounts/balance/get` was called, each account will include real-time balance information.',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'AccountsGetResponse defines the response schema for `/accounts/get` and `/accounts/balance/get`.',
  },
)

export type AccountsGetResponse = Static<typeof AccountsGetResponseSchema>

export const ActionStateSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('ATTEMPT'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILURE'),
    Type.Literal('SKIPPED'),
  ],
  { description: 'Enum representing the state of the action/activity.' },
)

export type ActionState = Static<typeof ActionStateSchema>

export const ActivityTypeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('ITEM_CREATE'),
    Type.Literal('ITEM_IMPORT'),
    Type.Literal('ITEM_UPDATE'),
    Type.Literal('ITEM_UNLINK'),
    Type.Literal('PORTAL_UNLINK'),
    Type.Literal('PORTAL_ITEMS_DELETE'),
    Type.Literal('ITEM_REMOVE'),
    Type.Literal('INVARIANT_CHECKER_DELETION'),
    Type.Literal('SCOPES_UPDATE'),
  ],
  { description: 'Types of consent activities' },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const ProductAccessSchema = Type.Object(
  {
    accounts_details_transactions: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to "accounts_details_transactions". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    accounts_routing_number: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to "accounts_routing_number". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    accounts_statements: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to "accounts_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    accounts_tax_statements: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to "accounts_tax_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    auth: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to account number details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    customers_profiles: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to "customers_profiles". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    identity: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to the Identity product (name, email, phone, address). Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    statements: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    transactions: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to transaction details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'The product access being requested. Used to or disallow product access across all accounts. If unset, defaults to all products allowed.',
  },
)

export type ProductAccess = Static<typeof ProductAccessSchema>

export const ScopesSchema = Type.Object(
  {
    accounts: Type.Optional(Type.Array(AccountAccessSchema)),
    new_accounts: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Allow access to newly opened accounts as they are opened. If unset, defaults to `true`.',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
    product_access: Type.Optional(ProductAccessSchema),
  },
  { description: 'The scopes object' },
)

export type Scopes = Static<typeof ScopesSchema>

export const ScopesNullableSchema = Type.Union([
  Type.Intersect([ScopesSchema, Type.Any()], { description: 'The scopes object' }),
  Type.Null(),
])

export type ScopesNullable = Static<typeof ScopesNullableSchema>

export const ApplicationIDSchema = Type.String({
  description:
    'This field will map to the application ID that is returned from /item/applications/list, or provided to the institution in an oauth redirect.',
})

export type ApplicationID = Static<typeof ApplicationIDSchema>

export const ActivitySchema = Type.Object(
  {
    activity: ActivityTypeSchema,
    id: Type.String({ description: 'A unique identifier for the activity' }),
    initiated_date: Type.String({
      description:
        'The date and time this activity was initiated [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
      examples: ['2020-01-01'],
    }),
    initiator: Type.String({
      description: 'Application ID of the client who initiated the activity.',
    }),
    scopes: Type.Optional(ScopesNullableSchema),
    state: ActionStateSchema,
    target_application_id: Type.Optional(ApplicationIDSchema),
  },
  { description: 'Describes a consent activity.' },
)

export type Activity = Static<typeof ActivitySchema>

export const AddressDataNullableSchema = Type.Union([
  Type.Intersect([AddressDataSchema, Type.Any()], {
    description: 'Data about the components comprising an address.',
  }),
  Type.Null(),
])

export type AddressDataNullable = Static<typeof AddressDataNullableSchema>

export const AddressNullableSchema = Type.Union([
  Type.Intersect([AddressSchema, Type.Any()], { description: 'A physical mailing address.' }),
  Type.Null(),
])

export type AddressNullable = Static<typeof AddressNullableSchema>

export const AddressPurposeLabelSchema = Type.Union(
  [Type.Literal('residential'), Type.Literal('commercial'), Type.Literal('no_data')],
  {
    description:
      "Field describing whether the associated address is being used for commercial or residential purposes.\n\nNote: This value will be `no_data` when Plaid does not have sufficient data to determine the address's use.",
    examples: ['residential'],
  },
)

export type AddressPurposeLabel = Static<typeof AddressPurposeLabelSchema>

export const ApplicationSchema = Type.Object(
  {
    application_id: ApplicationIDSchema,
    application_url: Type.Union([
      Type.String({ description: "The URL for the application's website" }),
      Type.Null(),
    ]),
    city: Type.Union([
      Type.String({ description: 'A string representing the city of the client’s headquarters.' }),
      Type.Null(),
    ]),
    company_legal_name: Type.Union([
      Type.String({ description: 'A string representing the name of client’s legal entity.' }),
      Type.Null(),
    ]),
    country_code: Type.Union([
      Type.String({
        description: 'A string representing the country code of the client’s headquarters.',
      }),
      Type.Null(),
    ]),
    display_name: Type.Union([
      Type.String({ description: 'A human-readable name of the application for display purposes' }),
      Type.Null(),
    ]),
    join_date: Type.String({
      format: 'date',
      description:
        'The date this application was granted production access at Plaid in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
    }),
    logo_url: Type.Union([
      Type.String({ description: 'A URL that links to the application logo image.' }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'The name of the application' }),
    postal_code: Type.Union([
      Type.String({
        description: 'A string representing the postal code of the client’s headquarters.',
      }),
      Type.Null(),
    ]),
    reason_for_access: Type.Union([
      Type.String({
        description:
          'A string provided by the connected app stating why they use their respective enabled products.',
      }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({
        description: 'A string representing the region of the client’s headquarters.',
      }),
      Type.Null(),
    ]),
    use_case: Type.Union([
      Type.String({
        description: 'A string representing client’s broad use case as assessed by Plaid.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Metadata about the application' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationGetRequestSchema = Type.Object(
  { application_id: ApplicationIDSchema, client_id: APIClientIDSchema, secret: APISecretSchema },
  { description: 'ApplicationGetRequest defines the schema for `/application/get`' },
)

export type ApplicationGetRequest = Static<typeof ApplicationGetRequestSchema>

export const ApplicationGetResponseSchema = Type.Object(
  { application: ApplicationSchema, request_id: RequestIDSchema },
  { description: 'ApplicationGetResponse defines the response schema for `/application/get`' },
)

export type ApplicationGetResponse = Static<typeof ApplicationGetResponseSchema>

export const AssetTypeSchema = Type.Union(
  [
    Type.Literal('CheckingAccount'),
    Type.Literal('SavingsAccount'),
    Type.Literal('Investment'),
    Type.Literal('MoneyMarketFund'),
    Type.Literal('Other'),
  ],
  {
    description:
      'A value from a MISMO prescribed list that specifies financial assets in a mortgage loan transaction. Assets may be either liquid or fixed and are associated with a corresponding asset amount.',
  },
)

export type AssetType = Static<typeof AssetTypeSchema>

export const AssetDetailSchema = Type.Object(
  {
    AssetAccountIdentifier: Type.String({
      description: 'A unique alphanumeric string identifying an asset.',
    }),
    AssetAsOfDate: Type.String({
      description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD',
    }),
    AssetAvailableBalanceAmount: Type.Number({ description: 'Asset Account Available Balance.' }),
    AssetCurrentBalanceAmount: Type.Number({ description: 'A vendor created unique Identifier' }),
    AssetDaysRequestedCount: Type.Integer({
      description:
        'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
    }),
    AssetDescription: Type.Union([
      Type.String({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
      Type.Null(),
    ]),
    AssetOwnershipType: Type.Union([
      Type.String({ description: 'Ownership type of the asset account.' }),
      Type.Null(),
    ]),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: Type.Union([
      Type.String({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
      Type.Null(),
    ]),
    AssetUniqueIdentifier: Type.String({ description: 'A vendor created unique Identifier.' }),
  },
  { description: 'Details about an asset.' },
)

export type AssetDetail = Static<typeof AssetDetailSchema>

export const AssetHolderNameSchema = Type.Object(
  {
    FullName: Type.String({
      description: 'The unparsed name of either an individual or a legal entity.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetHolderName = Static<typeof AssetHolderNameSchema>

export const AssetHolderSchema = Type.Object(
  { NAME: AssetHolderNameSchema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetHolder = Static<typeof AssetHolderSchema>

export const AssetOwnerSchema = Type.Object(
  {
    AssetOwnerText: Type.Union([
      Type.String({ description: 'Account Owner Full Name.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetOwner = Static<typeof AssetOwnerSchema>

export const AssetOwnersSchema = Type.Object(
  {
    ASSET_OWNER: Type.Array(AssetOwnerSchema, {
      description: 'Multiple Occurances of Account Owners Full Name up to 4.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetOwners = Static<typeof AssetOwnersSchema>

export const AssetTransactionDescriptionSchema = Type.Object(
  {
    AssetTransactionDescription: Type.String({
      description: 'Asset Transaction Description String up to 3 occurances 1 required.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetTransactionDescription = Static<typeof AssetTransactionDescriptionSchema>

export const AssetTransactionCategoryTypeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('ATMFee'),
      Type.Literal('Advertising'),
      Type.Literal('AirTravel'),
      Type.Literal('AlcoholBars'),
      Type.Literal('Allowance'),
      Type.Literal('Amusement'),
      Type.Literal('Arts'),
      Type.Literal('AutoTransport'),
      Type.Literal('AutoInsurance'),
      Type.Literal('AutoPayment'),
      Type.Literal('BabySupplies'),
      Type.Literal('BabysitterDaycare'),
      Type.Literal('BankFee'),
      Type.Literal('BillsUtilities'),
      Type.Literal('Bonus'),
      Type.Literal('BooksSupplies'),
      Type.Literal('Business Services'),
      Type.Literal('Buy'),
      Type.Literal('CashATM'),
      Type.Literal('Charity'),
      Type.Literal('Check'),
      Type.Literal('ChildSupport'),
      Type.Literal('Clothing'),
      Type.Literal('CoffeeShops'),
      Type.Literal('CreditCardPayment'),
      Type.Literal('Dentist'),
      Type.Literal('Doctor'),
      Type.Literal('Education'),
      Type.Literal('ElectronicsSoftware'),
      Type.Literal('Entertainment'),
      Type.Literal('Eyecare'),
      Type.Literal('FastFood'),
      Type.Literal('FederalTax'),
      Type.Literal('FeesCharges'),
      Type.Literal('FinanceCharge'),
      Type.Literal('Financial'),
      Type.Literal('FinancialAdvisor'),
      Type.Literal('FoodDining'),
      Type.Literal('Furnishings'),
      Type.Literal('GasFuel'),
      Type.Literal('GiftsDonations'),
      Type.Literal('Groceries'),
      Type.Literal('Gym'),
      Type.Literal('Hair'),
      Type.Literal('HealthFitness'),
      Type.Literal('HealthInsurance'),
      Type.Literal('Hobbies'),
      Type.Literal('Home'),
      Type.Literal('HomeImprovement'),
      Type.Literal('HomeInsurance'),
      Type.Literal('HomePhone'),
      Type.Literal('HomeServices'),
      Type.Literal('HomeSupplies'),
      Type.Literal('Hotel'),
      Type.Literal('Income'),
      Type.Literal('InterestIncome'),
      Type.Literal('Internet'),
      Type.Literal('Investments'),
      Type.Literal('Kids'),
      Type.Literal('KidsActivities'),
      Type.Literal('LateFee'),
      Type.Literal('Laundry'),
      Type.Literal('LawnGarden'),
      Type.Literal('Legal'),
      Type.Literal('LifeInsurance'),
      Type.Literal('LoanInsurance'),
      Type.Literal('LoanPayment'),
      Type.Literal('Loans'),
      Type.Literal('MobilePhone'),
      Type.Literal('MortgageRent'),
      Type.Literal('MoviesDVDs'),
      Type.Literal('Music'),
      Type.Literal('NewspapersMagazines'),
      Type.Literal('OfficeSupplies'),
      Type.Literal('Parking'),
      Type.Literal('Paycheck'),
      Type.Literal('PersonalCare'),
      Type.Literal('PetFoodSupplies'),
      Type.Literal('PetGrooming'),
      Type.Literal('Pets'),
      Type.Literal('Pharmacy'),
      Type.Literal('Printing'),
      Type.Literal('Property Tax'),
      Type.Literal('Public Transportation'),
      Type.Literal('Reimbursement'),
      Type.Literal('RentalCarTaxi'),
      Type.Literal('Restaurants'),
      Type.Literal('SalesTax'),
      Type.Literal('ServiceParts'),
      Type.Literal('ServiceFee'),
      Type.Literal('Shipping'),
      Type.Literal('Shopping'),
      Type.Literal('SpaMassage'),
      Type.Literal('SportingGoods'),
      Type.Literal('Sports'),
      Type.Literal('StateTax'),
      Type.Literal('Student Loan'),
      Type.Literal('Taxes'),
      Type.Literal('Television'),
      Type.Literal('Toys'),
      Type.Literal('Transfer'),
      Type.Literal('Travel'),
      Type.Literal('Tuition'),
      Type.Literal('Uncategorized'),
      Type.Literal('Utilities'),
      Type.Literal('Vacation'),
      Type.Literal('Veterinary'),
    ],
    { description: 'Asset Transaction Category Type Enumerated derived by Vendor.' },
  ),
  Type.Null(),
])

export type AssetTransactionCategoryType = Static<typeof AssetTransactionCategoryTypeSchema>

export const AssetTransactionTypeSchema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  { description: 'Asset Transaction Type.' },
)

export type AssetTransactionType = Static<typeof AssetTransactionTypeSchema>

export const AssetTransactionDetailSchema = Type.Object(
  {
    AssetTransactionAmount: Type.Number({ description: 'Asset Transaction Amount.' }),
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: Type.String({ format: 'date', description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: Type.Union([
      Type.String({ description: 'Populate with who did the transaction.' }),
      Type.Null(),
    ]),
    AssetTransactionPostDate: Type.String({
      format: 'date',
      description: 'Asset Transaction Post Date.',
    }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: Type.Union([
      Type.String({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
      Type.Null(),
    ]),
    AssetTransactionUniqueIdentifier: Type.String({
      description: 'A vendor created unique Identifier.',
    }),
    FinancialInstitutionTransactionIdentifier: Type.Union([
      Type.String({ description: 'FI provided Transaction Identifier.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetTransactionDetail = Static<typeof AssetTransactionDetailSchema>

export const AssetTransactionSchema = Type.Object(
  {
    ASSET_TRANSACTION_DESCRIPTON: Type.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  },
  { description: 'An object representing...' },
)

export type AssetTransaction = Static<typeof AssetTransactionSchema>

export const AssetTransactionsSchema = Type.Object(
  { ASSET_TRANSACTION: Type.Array(AssetTransactionSchema) },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type AssetTransactions = Static<typeof AssetTransactionsSchema>

export const ValidationSourceSchema = Type.Object(
  {
    ValidationSourceName: Type.Union([
      Type.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
      Type.Null(),
    ]),
    ValidationSourceReferenceIdentifier: Type.Union([
      Type.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type ValidationSource = Static<typeof ValidationSourceSchema>

export const ValidationSourcesSchema = Type.Object(
  {
    VALIDATION_SOURCE: Type.Array(ValidationSourceSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type ValidationSources = Static<typeof ValidationSourcesSchema>

export const AssetSchema = Type.Object(
  {
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: AssetTransactionsSchema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type Asset = Static<typeof AssetSchema>

export const AssetReportIdSchema = Type.String({
  description:
    'A unique ID identifying an Asset Report. Like all Plaid identifiers, this ID is case sensitive.',
})

export type AssetReportId = Static<typeof AssetReportIdSchema>

export const ItemIdSchema = Type.String({
  description: 'The `item_id` of the Item associated with this webhook, warning, or error',
})

export type ItemId = Static<typeof ItemIdSchema>

export const AssetReportItemSchema = Type.Object(
  {
    accounts: Type.Array(AccountAssetsSchema, {
      description: 'Data about each of the accounts open on the Item.',
    }),
    date_last_updated: Type.String({
      format: 'date-time',
      description:
        'The date and time when this Item’s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    institution_id: Type.String({
      description: 'The id of the financial institution associated with the Item.',
    }),
    institution_name: Type.String({
      description: 'The full financial institution name associated with the Item.',
    }),
    item_id: ItemIdSchema,
  },
  { description: 'A representation of an Item within an Asset Report.' },
)

export type AssetReportItem = Static<typeof AssetReportItemSchema>

export const AssetReportUserSchema = Type.Object(
  {
    client_user_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An identifier you determine and submit for the user.' }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: "The user's email address." }), Type.Null()]),
    ),
    first_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The user's first name. Required for the Fannie Mae Day 1 Certainty™ program.",
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The user's last name.  Required for the Fannie Mae Day 1 Certainty™ program.",
        }),
        Type.Null(),
      ]),
    ),
    middle_name: Type.Optional(
      Type.Union([Type.String({ description: "The user's middle name" }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
        }),
        Type.Null(),
      ]),
    ),
    ssn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user\'s Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program.\n\nFormat: "ddd-dd-dddd"',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae’s Day 1 Certainty™ program.',
  },
)

export type AssetReportUser = Static<typeof AssetReportUserSchema>

export const AssetReportSchema = Type.Object(
  {
    asset_report_id: AssetReportIdSchema,
    client_report_id: Type.Union([
      Type.String({ description: 'An identifier you determine and submit for the Asset Report.' }),
      Type.Null(),
    ]),
    date_generated: Type.String({
      format: 'date-time',
      description:
        'The date and time when the Asset Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
    days_requested: Type.Number({
      description: 'The duration of transaction history you requested',
    }),
    items: Type.Array(AssetReportItemSchema, {
      description: 'Data returned by Plaid about each of the Items included in the Asset Report.',
    }),
    user: AssetReportUserSchema,
  },
  { description: 'An object representing an Asset Report' },
)

export type AssetReport = Static<typeof AssetReportSchema>

export const AssetReportAddOnsSchema = Type.Union(
  [Type.Literal('investments'), Type.Literal('fast_assets')],
  { description: 'A list of add-ons that should be included in the Asset Report' },
)

export type AssetReportAddOns = Static<typeof AssetReportAddOnsSchema>

export const AssetReportTokenSchema = Type.String({
  description:
    'A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report.',
})

export type AssetReportToken = Static<typeof AssetReportTokenSchema>

export const AssetReportAuditCopyCreateRequestSchema = Type.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    auditor_id: Type.Optional(
      Type.String({
        description:
          'The `auditor_id` of the third party with whom you would like to share the Asset Report.',
      }),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportAuditCopyCreateRequest defines the request schema for `/asset_report/audit_copy/get`',
  },
)

export type AssetReportAuditCopyCreateRequest = Static<
  typeof AssetReportAuditCopyCreateRequestSchema
>

export const AssetReportAuditCopyCreateResponseSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'AssetReportAuditCopyCreateResponse defines the response schema for `/asset_report/audit_copy/get`',
  },
)

export type AssetReportAuditCopyCreateResponse = Static<
  typeof AssetReportAuditCopyCreateResponseSchema
>

export const AssetReportAuditCopyGetRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to get.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportAuditCopyGetRequest defines the request schema for `/asset_report/audit_copy/get`',
  },
)

export type AssetReportAuditCopyGetRequest = Static<typeof AssetReportAuditCopyGetRequestSchema>

export const AssetReportAuditCopyRemoveRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportAuditCopyRemoveRequest defines the request schema for `/asset_report/audit_copy/remove`',
  },
)

export type AssetReportAuditCopyRemoveRequest = Static<
  typeof AssetReportAuditCopyRemoveRequestSchema
>

export const AssetReportAuditCopyRemoveResponseSchema = Type.Object(
  {
    removed: Type.Boolean({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'AssetReportAuditCopyRemoveResponse defines the response schema for `/asset_report/audit_copy/remove`',
  },
)

export type AssetReportAuditCopyRemoveResponse = Static<
  typeof AssetReportAuditCopyRemoveResponseSchema
>

export const AssetReportCreateRequestOptionsSchema = Type.Object(
  {
    add_ons: Type.Optional(
      Type.Array(AssetReportAddOnsSchema, {
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`, `"fast_assets"`',
      }),
    ),
    client_report_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Client-generated identifier, which can be used by lenders to track loan applications.',
        }),
        Type.Null(),
      ]),
    ),
    include_fast_report: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'true to return balance and identity earlier as a fast report. Defaults to false if omitted.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    products: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`',
        deprecated: true,
      }),
    ),
    user: Type.Optional(AssetReportUserSchema),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      "An optional object to filter `/asset_report/create` results. If provided, must be non-`null`. The optional `user` object is required for the report to be eligible for Fannie Mae's Day 1 Certainty program.",
  },
)

export type AssetReportCreateRequestOptions = Static<typeof AssetReportCreateRequestOptionsSchema>

export const FreddieReportTypeSchema = Type.Literal('VERIFICATION_OF_EMPLOYMENT', {
  description:
    'When set to `VERIFICATION_OF_EMPLOYMENT` and the Asset Report is added to an Audit Copy Token, the Asset Report will be retrieved by Freddie Mac in the Verification Of Employment (VOE) version instead of the default Verification Of Assets (VOA) version.',
})

export type FreddieReportType = Static<typeof FreddieReportTypeSchema>

export const AssetReportCreateRequestSchema = Type.Object(
  {
    access_tokens: Type.Array(AccessTokenSchema, {
      minItems: 1,
      maxItems: 99,
      description:
        'An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during link; the Assets product cannot be added after initialization.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    days_requested: Type.Integer({
      minimum: 0,
      maximum: 731,
      description:
        'The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings.\n\nAn Asset Report requested with "Additional History" (that is, with more than 61 days of transaction history) will incur an Additional History fee.',
    }),
    options: Type.Optional(AssetReportCreateRequestOptionsSchema),
    report_type: Type.Optional(FreddieReportTypeSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AssetReportCreateRequest defines the request schema for `/asset_report/create`' },
)

export type AssetReportCreateRequest = Static<typeof AssetReportCreateRequestSchema>

export const AssetReportCreateResponseSchema = Type.Object(
  {
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportCreateResponse defines the response schema for `/asset_report/create`',
  },
)

export type AssetReportCreateResponse = Static<typeof AssetReportCreateResponseSchema>

export const AssetReportFilterRequestSchema = Type.Object(
  {
    account_ids_to_exclude: Type.Array(Type.String(), {
      description: 'The accounts to exclude from the Asset Report, identified by `account_id`.',
    }),
    asset_report_token: AssetReportTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AssetReportFilterRequest defines the request schema for `/asset_report/filter`' },
)

export type AssetReportFilterRequest = Static<typeof AssetReportFilterRequestSchema>

export const AssetReportFilterResponseSchema = Type.Object(
  {
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportFilterResponse defines the response schema for `/asset_report/filter`',
  },
)

export type AssetReportFilterResponse = Static<typeof AssetReportFilterResponseSchema>

export const LoanIdentifierTypeSchema = Type.Union([
  Type.Union([Type.Literal('LenderLoan'), Type.Literal('UniversalLoan')], {
    description: 'A value from a MISMO prescribed list that specifies the type of loan identifier.',
  }),
  Type.Null(),
])

export type LoanIdentifierType = Static<typeof LoanIdentifierTypeSchema>

export const LoanIdentifierSchema = Type.Object(
  {
    LoanIdentifier: Type.Union([
      Type.String({ description: 'The value of the identifier for the specified type.' }),
      Type.Null(),
    ]),
    LoanIdentifierType: LoanIdentifierTypeSchema,
  },
  {
    description:
      'The information used to identify this loan by various parties to the transaction or other organizations.',
  },
)

export type LoanIdentifier = Static<typeof LoanIdentifierSchema>

export const LoanIdentifiersSchema = Type.Object(
  { LOAN_IDENTIFIER: LoanIdentifierSchema },
  { description: 'Collection of current and previous identifiers for this loan.' },
)

export type LoanIdentifiers = Static<typeof LoanIdentifiersSchema>

export const LoanSchema = Type.Object(
  { LOAN_IDENTIFIERS: LoanIdentifiersSchema },
  {
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  },
)

export type Loan = Static<typeof LoanSchema>

export const LoansSchema = Type.Object(
  { LOAN: LoanSchema },
  { description: 'A collection of loans that are part of a single deal.' },
)

export type Loans = Static<typeof LoansSchema>

export const IndividualNameSchema = Type.Object(
  {
    FirstName: Type.String({
      description: 'The first name of the individual represented by the parent object.',
    }),
    LastName: Type.String({
      description: 'The last name of the individual represented by the parent object.',
    }),
  },
  {
    description:
      'Parent container for name that allows for choice group between parsed and unparsed containers.Parent container for name that allows for choice group between parsed and unparsed containers.',
  },
)

export type IndividualName = Static<typeof IndividualNameSchema>

export const PartyIndividualSchema = Type.Object(
  { NAME: IndividualNameSchema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type PartyIndividual = Static<typeof PartyIndividualSchema>

export const PartyRoleTypeSchema = Type.Literal('Borrower', {
  description:
    'A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.',
})

export type PartyRoleType = Static<typeof PartyRoleTypeSchema>

export const RoleDetailSchema = Type.Object(
  { PartyRoleType: PartyRoleTypeSchema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type RoleDetail = Static<typeof RoleDetailSchema>

export const RoleSchema = Type.Object(
  { ROLE_DETAIL: RoleDetailSchema },
  {
    description:
      'ADocumentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type Role = Static<typeof RoleSchema>

export const RolesSchema = Type.Object(
  { ROLE: RoleSchema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type Roles = Static<typeof RolesSchema>

export const TaxpayerIdentifierTypeSchema = Type.Union([
  Type.Union(
    [Type.Literal('IndividualTaxpayerIdentificationNumber'), Type.Literal('SocialSecurityNumber')],
    {
      description:
        'A value from a MISMO prescribed list that classifies identification numbers used by the Internal Revenue Service (IRS) in the administration of tax laws. A Social Security number (SSN) is issued by the SSA; all other taxpayer identification numbers are issued by the IRS.',
    },
  ),
  Type.Null(),
])

export type TaxpayerIdentifierType = Static<typeof TaxpayerIdentifierTypeSchema>

export const TaxpayerIdentifierSchema = Type.Object(
  {
    TaxpayerIdentifierType: TaxpayerIdentifierTypeSchema,
    TaxpayerIdentifierValue: Type.Union([
      Type.String({
        description:
          'The value of the taxpayer identifier as assigned by the IRS to the individual or legal entity.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Information about the Taxpayer identification values assigned to the individual or legal entity.Information about the Taxpayer identification values assigned to the individual or legal entity.',
  },
)

export type TaxpayerIdentifier = Static<typeof TaxpayerIdentifierSchema>

export const TaxpayerIdentifiersSchema = Type.Object(
  { TAXPAYER_IDENTIFIER: TaxpayerIdentifierSchema },
  { description: 'The collection of TAXPAYER_IDENTIFICATION elements' },
)

export type TaxpayerIdentifiers = Static<typeof TaxpayerIdentifiersSchema>

export const PartySchema = Type.Object(
  {
    INDIVIDUAL: PartyIndividualSchema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  },
  {
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  },
)

export type Party = Static<typeof PartySchema>

export const PartiesSchema = Type.Object(
  { PARTY: Type.Array(PartySchema) },
  {
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  },
)

export type Parties = Static<typeof PartiesSchema>

export const StatusSchema = Type.Object(
  {
    StatusCode: Type.Union([Type.String({ description: 'Satus Code.' }), Type.Null()]),
    StatusDescription: Type.Union([
      Type.String({ description: 'Status Description.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type Status = Static<typeof StatusSchema>

export const StatusesSchema = Type.Object(
  { STATUS: StatusSchema },
  { description: 'A collection of STATUS containers.' },
)

export type Statuses = Static<typeof StatusesSchema>

export const ReportingInformationSchema = Type.Object(
  {
    ReportingInformationIdentifier: Type.String({
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  { description: 'Information about an report identifier and a report name.' },
)

export type ReportingInformation = Static<typeof ReportingInformationSchema>

export const ServiceProductFulfillmentIdentifierSchema = Type.Union(
  [Type.Literal('VOA'), Type.Literal('VOETRANSACTIONS')],
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type ServiceProductFulfillmentIdentifier = Static<
  typeof ServiceProductFulfillmentIdentifierSchema
>

export const ServiceProductFulfillmentDetailSchema = Type.Object(
  {
    ServiceProductFulfillmentIdentifier: ServiceProductFulfillmentIdentifierSchema,
    VendorOrderIdentifier: Type.Union([
      Type.String({
        description: 'A string that uniquely identifies a type of order Verification of Asset.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type ServiceProductFulfillmentDetail = Static<typeof ServiceProductFulfillmentDetailSchema>

export const ServiceProductFulfillmentSchema = Type.Object(
  { SERVICE_PRODUCT_FULFILLMENT_DETAIL: ServiceProductFulfillmentDetailSchema },
  {
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export type ServiceProductFulfillment = Static<typeof ServiceProductFulfillmentSchema>

export const AssetsSchema = Type.Object(
  {
    ASSET: Type.Array(AssetSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type Assets = Static<typeof AssetsSchema>

export const VerificationOfAssetResponseSchema = Type.Object(
  { ASSETS: AssetsSchema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type VerificationOfAssetResponse = Static<typeof VerificationOfAssetResponseSchema>

export const VerificationOfAssetSchema = Type.Object(
  {
    REPORTING_INFORMATION: ReportingInformationSchema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: VerificationOfAssetResponseSchema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type VerificationOfAsset = Static<typeof VerificationOfAssetSchema>

export const ServiceSchema = Type.Object(
  { STATUSES: StatusesSchema, VERIFICATION_OF_ASSET: VerificationOfAssetSchema },
  {
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServicesSchema = Type.Object(
  { SERVICE: ServiceSchema },
  { description: 'A collection of objects that describe requests and responses for services.' },
)

export type Services = Static<typeof ServicesSchema>

export const AssetReportFreddieSchema = Type.Object(
  { LOANS: LoansSchema, PARTIES: PartiesSchema, SERVICES: ServicesSchema },
  { description: 'An object representing an Asset Report with Freddie Mac schema.' },
)

export type AssetReportFreddie = Static<typeof AssetReportFreddieSchema>

export const AssetReportFreddieGetRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportFreddieGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  },
)

export type AssetReportFreddieGetRequest = Static<typeof AssetReportFreddieGetRequestSchema>

export const AssetReportFreddieGetResponseSchema = Type.Object(
  {
    DEAL: AssetReportFreddieSchema,
    SchemaVersion: Type.Number({
      description: 'The Verification Of Assets (aka VOA or Freddie Mac Schema) schema version.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'AssetReportFreddieGetResponse defines the response schema for `/asset_report/get`',
  },
)

export type AssetReportFreddieGetResponse = Static<typeof AssetReportFreddieGetResponseSchema>

export const AssetReportGetRequestOptionsSchema = Type.Object(
  {
    days_to_include: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum integer number of days of history to include in the Asset Report.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  },
)

export type AssetReportGetRequestOptions = Static<typeof AssetReportGetRequestOptionsSchema>

export const AssetReportGetRequestSchema = Type.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    fast_report: Type.Optional(
      Type.Boolean({
        description:
          '`true` to fetch "fast" version of asset report. Defaults to false if omitted.',
        default: false,
      }),
    ),
    include_insights: Type.Optional(
      Type.Boolean({
        description:
          '`true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted.',
        default: false,
      }),
    ),
    options: Type.Optional(AssetReportGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AssetReportGetRequest defines the request schema for `/asset_report/get`' },
)

export type AssetReportGetRequest = Static<typeof AssetReportGetRequestSchema>

export const CauseSchema = Type.Intersect(
  [PlaidErrorSchema, Type.Object({ item_id: Type.Optional(ItemIdSchema) })],
  {
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  },
)

export type Cause = Static<typeof CauseSchema>

export const WarningSchema = Type.Object(
  {
    cause: CauseSchema,
    warning_code: Type.Literal('OWNERS_UNAVAILABLE', {
      description:
        'The warning code identifies a specific kind of warning. Currently, the only possible warning code is `OWNERS_UNAVAILABLE`, which indicates that account-owner information is not available.',
    }),
    warning_type: Type.String({
      description: 'The warning type, which will always be `ASSET_REPORT_WARNING`',
    }),
  },
  {
    description:
      'It is possible for an Asset Report to be returned with missing account owner information. In such cases, the Asset Report will contain warning data in the response, indicating why obtaining the owner information failed.',
  },
)

export type Warning = Static<typeof WarningSchema>

export const AssetReportGetResponseSchema = Type.Object(
  {
    report: AssetReportSchema,
    request_id: RequestIDSchema,
    warnings: Type.Array(WarningSchema, {
      description:
        'If the Asset Report generation was successful but identity information cannot be returned, this array will contain information about the errors causing identity information to be missing',
    }),
  },
  { description: 'AssetReportGetResponse defines the response schema for `/asset_report/get`' },
)

export type AssetReportGetResponse = Static<typeof AssetReportGetResponseSchema>

export const AssetReportPDFGetRequestOptionsSchema = Type.Object(
  {
    days_to_include: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum integer number of days of history to include in the Asset Report.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  },
)

export type AssetReportPDFGetRequestOptions = Static<typeof AssetReportPDFGetRequestOptionsSchema>

export const AssetReportPDFGetRequestSchema = Type.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(AssetReportPDFGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'AssetReportPDFGetRequest defines the request schema for `/asset_report/pdf/get`',
  },
)

export type AssetReportPDFGetRequest = Static<typeof AssetReportPDFGetRequestSchema>

export const AssetReportPDFGetResponseSchema = Type.String({
  description: 'AssetReportPDFGetResponse defines the response schema for `/asset_report/pdf/get`',
})

export type AssetReportPDFGetResponse = Static<typeof AssetReportPDFGetResponseSchema>

export const AssetReportRefreshAssetReportTokenSchema = Type.String({
  description: 'The `asset_report_token` returned by the original call to `/asset_report/create`',
})

export type AssetReportRefreshAssetReportToken = Static<
  typeof AssetReportRefreshAssetReportTokenSchema
>

export const AssetReportRefreshRequestOptionsSchema = Type.Object(
  {
    client_report_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Client-generated identifier, which can be used by lenders to track loan applications.',
        }),
        Type.Null(),
      ]),
    ),
    user: Type.Optional(AssetReportUserSchema),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter `/asset_report/refresh` results. If provided, cannot be `null`. If not specified, the `options` from the original call to `/asset_report/create` will be used.',
  },
)

export type AssetReportRefreshRequestOptions = Static<typeof AssetReportRefreshRequestOptionsSchema>

export const AssetReportRefreshRequestSchema = Type.Object(
  {
    asset_report_token: AssetReportRefreshAssetReportTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    days_requested: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used.',
        }),
        Type.Null(),
      ]),
    ),
    options: Type.Optional(AssetReportRefreshRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'AssetReportRefreshRequest defines the request schema for `/asset_report/refresh`',
  },
)

export type AssetReportRefreshRequest = Static<typeof AssetReportRefreshRequestSchema>

export const AssetReportRefreshResponseSchema = Type.Object(
  {
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'AssetReportRefreshResponse defines the response schema for `/asset_report/refresh`',
  },
)

export type AssetReportRefreshResponse = Static<typeof AssetReportRefreshResponseSchema>

export const AssetReportRemoveRequestSchema = Type.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AssetReportRemoveRequest defines the request schema for `/asset_report/remove`' },
)

export type AssetReportRemoveRequest = Static<typeof AssetReportRemoveRequestSchema>

export const AssetReportRemoveResponseSchema = Type.Object(
  {
    removed: Type.Boolean({ description: '`true` if the Asset Report was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportRemoveResponse defines the response schema for `/asset_report/remove`',
  },
)

export type AssetReportRemoveResponse = Static<typeof AssetReportRemoveResponseSchema>

export const AssetsErrorWebhookSchema = Type.Object(
  {
    asset_report_id: Type.String({ description: 'The ID associated with the Asset Report.' }),
    error: PlaidErrorSchema,
    webhook_code: Type.String({ description: '`ERROR`' }),
    webhook_type: Type.String({ description: '`ASSETS`' }),
  },
  {
    description:
      'Fired when Asset Report generation has failed. The resulting `error` will have an `error_type` of `ASSET_REPORT_ERROR`.',
  },
)

export type AssetsErrorWebhook = Static<typeof AssetsErrorWebhookSchema>

export const AssetsProductReadyWebhookSchema = Type.Object(
  {
    asset_report_id: Type.String({
      description:
        'The `asset_report_id` corresponding to the Asset Report the webhook has fired for.',
    }),
    webhook_code: Type.String({ description: '`PRODUCT_READY`' }),
    webhook_type: Type.String({ description: '`ASSETS`' }),
  },
  {
    description:
      'Fired when the Asset Report has been generated and `/asset_report/get` is ready to be called.  If you attempt to retrieve an Asset Report before this webhook has fired, you’ll receive a response with the HTTP status code 400 and a Plaid error code of `PRODUCT_NOT_READY`.',
  },
)

export type AssetsProductReadyWebhook = Static<typeof AssetsProductReadyWebhookSchema>

export const NumbersACHSchema = Type.Object(
  {
    account: Type.String({
      description:
        'The ACH account number for the account.\n\nNote that when using OAuth with Chase Bank (`ins_56`), Chase will issue "tokenized" routing and account numbers, which are not the user\'s actual account and routing numbers. These tokenized numbers should work identically to normal account and routing numbers. The digits returned in the `mask` field will continue to reflect the actual account number, rather than the tokenized account number; for this reason, when displaying account numbers to the user to help them identify their account in your UI, always use the `mask` rather than truncating the `account` number. If a user revokes their permissions to your app, the tokenized numbers will continue to work for ACH deposits, but not withdrawals.',
    }),
    account_id: Type.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    can_transfer_in: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the account supports ACH transfers into the account',
        }),
        Type.Null(),
      ]),
    ),
    can_transfer_out: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the account supports ACH transfers out of the account',
        }),
        Type.Null(),
      ]),
    ),
    routing: Type.String({
      description:
        'The ACH routing number for the account. If the institution is `ins_56`, this may be a tokenized routing number. For more information, see the description of the `account` field.',
    }),
    wire_routing: Type.Union([
      Type.String({
        description: 'The wire transfer routing number for the account, if available',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  },
)

export type NumbersACH = Static<typeof NumbersACHSchema>

export const NumbersBACSSchema = Type.Object(
  {
    account: Type.String({ description: 'The BACS account number for the account' }),
    account_id: Type.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    sort_code: Type.String({ description: 'The BACS sort code for the account' }),
  },
  {
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  },
)

export type NumbersBACS = Static<typeof NumbersBACSSchema>

export const NumbersEFTSchema = Type.Object(
  {
    account: Type.String({ description: 'The EFT account number for the account' }),
    account_id: Type.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    branch: Type.String({ description: 'The EFT branch number for the account' }),
    institution: Type.String({ description: 'The EFT institution number for the account' }),
  },
  {
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  },
)

export type NumbersEFT = Static<typeof NumbersEFTSchema>

export const NumbersInternationalSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    bic: Type.String({ description: 'The Bank Identifier Code (BIC) for the account' }),
    iban: Type.String({
      description: 'The International Bank Account Number (IBAN) for the account',
    }),
  },
  {
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  },
)

export type NumbersInternational = Static<typeof NumbersInternationalSchema>

export const AuthGetNumbersSchema = Type.Object(
  {
    ach: Type.Array(NumbersACHSchema, {
      description: 'An array of ACH numbers identifying accounts.',
    }),
    bacs: Type.Array(NumbersBACSSchema, {
      description: 'An array of BACS numbers identifying accounts.',
    }),
    eft: Type.Array(NumbersEFTSchema, {
      description: 'An array of EFT numbers identifying accounts.',
    }),
    international: Type.Array(NumbersInternationalSchema, {
      description: 'An array of IBAN numbers identifying accounts.',
    }),
  },
  {
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `accounts`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by any `accounts` for which data has been requested, the array for that type will be empty.',
  },
)

export type AuthGetNumbers = Static<typeof AuthGetNumbersSchema>

export const AuthGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
  },
  { description: 'An optional object to filter `/auth/get` results.' },
)

export type AuthGetRequestOptions = Static<typeof AuthGetRequestOptionsSchema>

export const AuthGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(AuthGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'AuthGetRequest defines the request schema for `/auth/get`' },
)

export type AuthGetRequest = Static<typeof AuthGetRequestSchema>

export const AuthGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description: 'The `accounts` for which numbers are being retrieved.',
    }),
    item: ItemSchema,
    numbers: AuthGetNumbersSchema,
    request_id: RequestIDSchema,
  },
  { description: 'AuthGetResponse defines the response schema for `/auth/get`' },
)

export type AuthGetResponse = Static<typeof AuthGetResponseSchema>

export const AuthSupportedMethodsSchema = Type.Union([
  Type.Object(
    {
      automated_micro_deposits: Type.Boolean({
        description: 'Indicates if automated microdeposits are supported.',
      }),
      instant_auth: Type.Boolean({ description: 'Indicates if instant auth is supported.' }),
      instant_match: Type.Boolean({ description: 'Indicates if instant match is supported.' }),
    },
    { description: 'Metadata specifically related to which auth methods an institution supports.' },
  ),
  Type.Null(),
])

export type AuthSupportedMethods = Static<typeof AuthSupportedMethodsSchema>

export const AuthMetadataSchema = Type.Union([
  Type.Object(
    { supported_methods: AuthSupportedMethodsSchema },
    {
      description: 'Metadata that captures information about the Auth features of an institution.',
    },
  ),
  Type.Null(),
])

export type AuthMetadata = Static<typeof AuthMetadataSchema>

export const WebhookEnvironmentValuesSchema = Type.Union(
  [Type.Literal('development'), Type.Literal('sandbox'), Type.Literal('production')],
  { description: 'The Plaid environment the webhook was sent from' },
)

export type WebhookEnvironmentValues = Static<typeof WebhookEnvironmentValuesSchema>

export const AutomaticallyVerifiedWebhookSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The `account_id` of the account associated with the webhook',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: Type.String({ description: '`AUTH`' }),
  },
  {
    description:
      'Fired when an Item is verified via automated micro-deposits. We recommend communicating to your users when this event is received to notify them that their account is verified and ready for use.',
  },
)

export type AutomaticallyVerifiedWebhook = Static<typeof AutomaticallyVerifiedWebhookSchema>

export const BankInitiatedRiskTierSchema = Type.Integer({
  minimum: 1,
  maximum: 8,
  description:
    'In the `bank_initiated_return_risk` object, there are eight risk tiers corresponding to the scores:\n  1: Predicted bank-initiated return incidence rate between 0.0% - 0.5%\n  2: Predicted bank-initiated return incidence rate between 0.5% - 1.5%\n  3: Predicted bank-initiated return incidence rate between 1.5% - 3%\n  4: Predicted bank-initiated return incidence rate between 3% - 5%\n  5: Predicted bank-initiated return incidence rate between 5% - 10%\n  6: Predicted bank-initiated return incidence rate between 10% - 15%\n  7: Predicted bank-initiated return incidence rate between 15% and 50%\n  8: Predicted bank-initiated return incidence rate greater than 50%\n',
})

export type BankInitiatedRiskTier = Static<typeof BankInitiatedRiskTierSchema>

export const SignalScoreSchema = Type.Integer({
  minimum: 1,
  maximum: 99,
  description:
    'A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood.',
})

export type SignalScore = Static<typeof SignalScoreSchema>

export const BankInitiatedReturnRiskSchema = Type.Object(
  { risk_tier: BankInitiatedRiskTierSchema, score: SignalScoreSchema },
  {
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk because an account is overdrawn or because an ineligible account is used. Common return codes in this category include: "R01", "R02", "R03", "R04", "R06", "R08",  "R09", "R13", "R16", "R17", "R20", "R23". These returns have a turnaround time of 2 banking days.',
  },
)

export type BankInitiatedReturnRisk = Static<typeof BankInitiatedReturnRiskSchema>

export const BankTransferAmountSchema = Type.String({
  description:
    'The amount of the bank transfer (decimal string with two digits of precision e.g. "10.00").',
})

export type BankTransferAmount = Static<typeof BankTransferAmountSchema>

export const BankTransferDirectionSchema = Type.Union([
  Type.Union([Type.Literal('outbound'), Type.Literal('inbound')], {
    description:
      'Indicates the direction of the transfer: `outbound` for API-initiated transfers, or `inbound` for payments received by the FBO account.',
  }),
  Type.Null(),
])

export type BankTransferDirection = Static<typeof BankTransferDirectionSchema>

export const BankTransferFailureSchema = Type.Union([
  Type.Object(
    {
      ach_return_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `reversed`. For a full listing of ACH return codes, see [Bank Transfers errors](https://plaid.com/docs/errors/bank-transfers/#ach-return-codes).',
          }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description: 'A human-readable description of the reason for the failure or reversal.',
        }),
      ),
    },
    {
      description:
        'The failure reason if the type of this transfer is `"failed"` or `"reversed"`. Null value otherwise.',
    },
  ),
  Type.Null(),
])

export type BankTransferFailure = Static<typeof BankTransferFailureSchema>

export const BankTransferIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a bank transfer.',
})

export type BankTransferID = Static<typeof BankTransferIDSchema>

export const BankTransferMetadataSchema = Type.Union([
  Type.Record(Type.String(), Type.String(), {
    maxProperties: 50,
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  }),
  Type.Null(),
])

export type BankTransferMetadata = Static<typeof BankTransferMetadataSchema>

export const BankTransferNetworkSchema = Type.Union(
  [Type.Literal('ach'), Type.Literal('same-day-ach'), Type.Literal('wire')],
  {
    description:
      'The network or rails used for the transfer. Valid options are `ach`, `same-day-ach`, or `wire`.',
  },
)

export type BankTransferNetwork = Static<typeof BankTransferNetworkSchema>

export const BankTransferStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('posted'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
    Type.Literal('reversed'),
  ],
  { description: 'The status of the transfer.' },
)

export type BankTransferStatus = Static<typeof BankTransferStatusSchema>

export const BankTransferTypeSchema = Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
  description:
    'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
})

export type BankTransferType = Static<typeof BankTransferTypeSchema>

export const BankTransferUserSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Union([Type.String({ description: 'The account holder’s email.' }), Type.Null()]),
    ),
    legal_name: Type.String({
      description:
        'The account holder’s full legal name. If the transfer `ach_class` is `ccd`, this should be the business name of the account holder.',
    }),
    routing_number: Type.Optional(
      Type.String({
        description:
          "The account holder's routing number. This field is only used in response data. Do not provide this field when making requests.",
        readOnly: true,
      }),
    ),
  },
  { description: 'The legal name and other information for the account holder.' },
)

export type BankTransferUser = Static<typeof BankTransferUserSchema>

export const BankTransferSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The account ID that should be credited/debited for this bank transfer.',
    }),
    ach_class: ACHClassSchema,
    amount: BankTransferAmountSchema,
    cancellable: Type.Boolean({
      description: 'When `true`, you can still cancel this bank transfer.',
    }),
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime when this bank transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    custom_tag: Type.Union([
      Type.String({
        description:
          'A string containing the custom tag provided by the client in the create request. Will be null if not provided.',
      }),
      Type.Null(),
    ]),
    description: Type.String({ description: 'The description of the transfer.' }),
    direction: BankTransferDirectionSchema,
    failure_reason: BankTransferFailureSchema,
    id: BankTransferIDSchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount, e.g. "USD"',
    }),
    metadata: BankTransferMetadataSchema,
    network: BankTransferNetworkSchema,
    origination_account_id: Type.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
    }),
    status: BankTransferStatusSchema,
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  { description: 'Represents a bank transfer within the Bank Transfers API.' },
)

export type BankTransfer = Static<typeof BankTransferSchema>

export const BankTransferAccessTokenSchema = Type.String({
  description: 'The Plaid `access_token` for the account that will be debited or credited.',
})

export type BankTransferAccessToken = Static<typeof BankTransferAccessTokenSchema>

export const BankTransferBalanceSchema = Type.Object(
  {
    available: Type.String({
      description:
        'The total available balance - the sum of all successful debit transfer amounts minus all credit transfer amounts.',
    }),
    transactable: Type.String({
      description:
        'The transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.',
    }),
  },
  { description: 'Information about the balance of a bank transfer' },
)

export type BankTransferBalance = Static<typeof BankTransferBalanceSchema>

export const BankTransferBalanceGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If multiple origination accounts are available, `origination_account_id` must be used to specify the account for which balance will be returned.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/bank_transfer/balance/get`' },
)

export type BankTransferBalanceGetRequest = Static<typeof BankTransferBalanceGetRequestSchema>

export const BankTransferBalanceGetResponseSchema = Type.Object(
  {
    balance: BankTransferBalanceSchema,
    origination_account_id: Type.Union([
      Type.String({
        description: 'The ID of the origination account that this balance belongs to.',
      }),
      Type.Null(),
    ]),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/bank_transfer/balance/get`' },
)

export type BankTransferBalanceGetResponse = Static<typeof BankTransferBalanceGetResponseSchema>

export const BankTransferCancelRequestSchema = Type.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/bank_transfer/cancel`' },
)

export type BankTransferCancelRequest = Static<typeof BankTransferCancelRequestSchema>

export const BankTransferCancelResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/cancel`' },
)

export type BankTransferCancelResponse = Static<typeof BankTransferCancelResponseSchema>

export const BankTransferIdempotencyKeySchema = Type.String({
  maxLength: 50,
  description:
    'A random key provided by the client, per unique bank transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a bank transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single bank transfer is created.',
})

export type BankTransferIdempotencyKey = Static<typeof BankTransferIdempotencyKeySchema>

export const BankTransferCreateRequestSchema = Type.Object(
  {
    access_token: BankTransferAccessTokenSchema,
    account_id: Type.String({
      description: 'The Plaid `account_id` for the account that will be debited or credited.',
    }),
    ach_class: Type.Optional(ACHClassSchema),
    amount: BankTransferAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    custom_tag: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount – should be set to "USD".',
    }),
    metadata: Type.Optional(BankTransferMetadataSchema),
    network: BankTransferNetworkSchema,
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  { description: 'Defines the request schema for `/bank_transfer/create`' },
)

export type BankTransferCreateRequest = Static<typeof BankTransferCreateRequestSchema>

export const BankTransferCreateResponseSchema = Type.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/create`' },
)

export type BankTransferCreateResponse = Static<typeof BankTransferCreateResponseSchema>

export const BankTransferEventTypeSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
    Type.Literal('posted'),
    Type.Literal('reversed'),
  ],
  {
    description:
      'The type of event that this bank transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`reversed`: A posted transfer was reversed.',
  },
)

export type BankTransferEventType = Static<typeof BankTransferEventTypeSchema>

export const BankTransferEventSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The account ID associated with the bank transfer.' }),
    bank_transfer_amount: Type.String({ description: 'The bank transfer amount.' }),
    bank_transfer_id: BankTransferIDSchema,
    bank_transfer_iso_currency_code: Type.String({
      description: 'The currency of the bank transfer amount.',
    }),
    bank_transfer_type: BankTransferTypeSchema,
    direction: BankTransferDirectionSchema,
    event_id: Type.Integer({
      minimum: 0,
      description:
        'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
    }),
    event_type: BankTransferEventTypeSchema,
    failure_reason: BankTransferFailureSchema,
    origination_account_id: Type.Union([
      Type.String({
        description: 'The ID of the origination account that this balance belongs to.',
      }),
      Type.Null(),
    ]),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
  },
  { description: 'Represents an event in the Bank Transfers API.' },
)

export type BankTransferEvent = Static<typeof BankTransferEventSchema>

export const BankTransferEventListBankTransferTypeSchema = Type.Union([
  Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
    description:
      'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  }),
  Type.Null(),
])

export type BankTransferEventListBankTransferType = Static<
  typeof BankTransferEventListBankTransferTypeSchema
>

export const BankTransferEventListDirectionSchema = Type.Union([
  Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
    description:
      'Indicates the direction of the transfer: `outbound`: for API-initiated transfers\n`inbound`: for payments received by the FBO account.',
  }),
  Type.Null(),
])

export type BankTransferEventListDirection = Static<typeof BankTransferEventListDirectionSchema>

export const BankTransferEventListRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The account ID to get events for all transactions to/from an account.',
        }),
        Type.Null(),
      ]),
    ),
    bank_transfer_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Plaid’s unique identifier for a bank transfer.' }),
        Type.Null(),
      ]),
    ),
    bank_transfer_type: Type.Optional(BankTransferEventListBankTransferTypeSchema),
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description:
            'The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(BankTransferEventListDirectionSchema),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    event_types: Type.Optional(
      Type.Array(BankTransferEventTypeSchema, { description: 'Filter events by event type.' }),
    ),
    offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned.',
          default: 0,
        }),
        Type.Null(),
      ]),
    ),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The origination account ID to get events for transfers from a specific origination account.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/bank_transfer/event/list`' },
)

export type BankTransferEventListRequest = Static<typeof BankTransferEventListRequestSchema>

export const BankTransferEventListResponseSchema = Type.Object(
  { bank_transfer_events: Type.Array(BankTransferEventSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/event/list`' },
)

export type BankTransferEventListResponse = Static<typeof BankTransferEventListResponseSchema>

export const BankTransferEventSyncRequestSchema = Type.Object(
  {
    after_id: Type.Integer({
      minimum: 0,
      description: 'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of bank transfer events to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/bank_transfer/event/sync`' },
)

export type BankTransferEventSyncRequest = Static<typeof BankTransferEventSyncRequestSchema>

export const BankTransferEventSyncResponseSchema = Type.Object(
  { bank_transfer_events: Type.Array(BankTransferEventSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/event/sync`' },
)

export type BankTransferEventSyncResponse = Static<typeof BankTransferEventSyncResponseSchema>

export const BankTransferGetRequestSchema = Type.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/bank_transfer/get`' },
)

export type BankTransferGetRequest = Static<typeof BankTransferGetRequestSchema>

export const BankTransferGetResponseSchema = Type.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/get`' },
)

export type BankTransferGetResponse = Static<typeof BankTransferGetResponseSchema>

export const BankTransferListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of bank transfers to return.',
        default: 25,
      }),
    ),
    direction: Type.Optional(BankTransferDirectionSchema),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of bank transfers to skip before returning results.',
        default: 0,
      }),
    ),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filter bank transfers to only those originated through the specified origination account.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/bank_transfer/list`' },
)

export type BankTransferListRequest = Static<typeof BankTransferListRequestSchema>

export const BankTransferListResponseSchema = Type.Object(
  { bank_transfers: Type.Array(BankTransferSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/bank_transfer/list`' },
)

export type BankTransferListResponse = Static<typeof BankTransferListResponseSchema>

export const BankTransferMigrateAccountRequestSchema = Type.Object(
  {
    account_number: Type.String({ description: "The user's account number." }),
    account_type: Type.String({
      description: 'The type of the bank account (`checking` or `savings`).',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    routing_number: Type.String({ description: "The user's routing number." }),
    secret: Type.Optional(APISecretSchema),
    wire_routing_number: Type.Optional(
      Type.String({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      }),
    ),
  },
  { description: 'Defines the request schema for `/bank_transfer/migrate_account`' },
)

export type BankTransferMigrateAccountRequest = Static<
  typeof BankTransferMigrateAccountRequestSchema
>

export const BankTransferMigrateAccountResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The Plaid `access_token` for the newly created Item.',
    }),
    account_id: Type.String({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/bank_transfer/migrate_account`' },
)

export type BankTransferMigrateAccountResponse = Static<
  typeof BankTransferMigrateAccountResponseSchema
>

export const BankTransferSweepSchema = Type.Object(
  {
    amount: Type.String({ description: 'The amount of the sweep.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The datetime when the sweep occurred, in RFC 3339 format.',
    }),
    id: Type.String({ description: 'Identifier of the sweep.' }),
    iso_currency_code: Type.String({ description: 'The currency of the sweep, e.g. "USD".' }),
  },
  { description: 'BankTransferSweep describes a sweep transfer.' },
)

export type BankTransferSweep = Static<typeof BankTransferSweepSchema>

export const BankTransferSweepGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    sweep_id: Type.String({ description: 'Identifier of the sweep.' }),
  },
  { description: 'Defines the request schema for `/bank_transfer/sweep/get`' },
)

export type BankTransferSweepGetRequest = Static<typeof BankTransferSweepGetRequestSchema>

export const BankTransferSweepGetResponseSchema = Type.Object(
  { request_id: RequestIDSchema, sweep: BankTransferSweepSchema },
  {
    description:
      'BankTransferSweepGetResponse defines the response schema for `/bank_transfer/sweep/get`',
  },
)

export type BankTransferSweepGetResponse = Static<typeof BankTransferSweepGetResponseSchema>

export const BankTransferSweepListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of sweeps to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    end_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The end datetime of sweeps to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If multiple origination accounts are available, `origination_account_id` must be used to specify the account that the sweeps belong to.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The start datetime of sweeps to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'BankTransferSweepListRequest defines the request schema for `/bank_transfer/sweep/list`',
  },
)

export type BankTransferSweepListRequest = Static<typeof BankTransferSweepListRequestSchema>

export const BankTransferSweepListResponseSchema = Type.Object(
  { request_id: RequestIDSchema, sweeps: Type.Array(BankTransferSweepSchema) },
  {
    description:
      'BankTransferSweepListResponse defines the response schema for `/bank_transfer/sweep/list`',
  },
)

export type BankTransferSweepListResponse = Static<typeof BankTransferSweepListResponseSchema>

export const BankTransfersEventsUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: Type.String({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: Type.String({ description: '`BANK_TRANSFERS`' }),
  },
  {
    description:
      'Fired when new bank transfer events are available. Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`.',
  },
)

export type BankTransfersEventsUpdateWebhook = Static<typeof BankTransfersEventsUpdateWebhookSchema>

export const BankTransfersEventsUpdateWebhookForAuthSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: Type.String({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: Type.String({ description: '`BANK_TRANSFERS`' }),
  },
  {
    description:
      'Fired when new ACH events are available. To begin receiving this webhook, you must first register your webhook listener endpoint via the [webhooks page in the Dashboard](https://dashboard.plaid.com/team/webhooks). The `BANK_TRANSFERS_EVENTS_UPDATE` webhook can be used to track the progress of ACH transfers used in [micro-deposit verification](/docs/auth/coverage/microdeposit-events/). Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`. Note that [Transfer](https://plaid.com/docs/transfer) customers should use Transfer webhooks instead of using `BANK_TRANSFERS_EVENTS_UPDATE`; see [micro-deposit events documentation](https://plaid.com/docs/auth/coverage/microdeposit-events/) for more details.',
  },
)

export type BankTransfersEventsUpdateWebhookForAuth = Static<
  typeof BankTransfersEventsUpdateWebhookForAuthSchema
>

export const CategoriesGetRequestSchema = Type.Object(
  {},
  { description: 'CategoriesGetRequest defines the request schema for `/categories/get`' },
)

export type CategoriesGetRequest = Static<typeof CategoriesGetRequestSchema>

export const CategorySchema = Type.Object(
  {
    category_id: Type.String({
      description:
        'An identifying number for the category. `category_id` is a Plaid-specific identifier and does not necessarily correspond to merchant category codes.',
    }),
    group: Type.String({
      description:
        '`place` for physical transactions or `special` for other transactions such as bank charges.',
    }),
    hierarchy: Type.Array(Type.String(), {
      description: 'A hierarchical array of the categories to which this `category_id` belongs.',
    }),
  },
  { description: 'Information describing a transaction category' },
)

export type Category = Static<typeof CategorySchema>

export const CategoriesGetResponseSchema = Type.Object(
  {
    categories: Type.Array(CategorySchema, {
      description: 'An array of all of the transaction categories used by Plaid.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'CategoriesGetResponse defines the response schema for `/categories/get`' },
)

export type CategoriesGetResponse = Static<typeof CategoriesGetResponseSchema>

export const CitySchema = Type.String({
  description: "City from the end user's address",
  examples: ['Pawnee'],
})

export type City = Static<typeof CitySchema>

export const CityNullableSchema = Type.Union([
  Type.String({ description: "City from the end user's address", examples: ['Pawnee'] }),
  Type.Null(),
])

export type CityNullable = Static<typeof CityNullableSchema>

export const CounterpartyTypeSchema = Type.Union(
  [
    Type.Literal('merchant'),
    Type.Literal('financial_institution'),
    Type.Literal('payment_app'),
    Type.Literal('marketplace'),
    Type.Literal('payment_terminal'),
  ],
  {
    description:
      'The counterparty type.\n\n`merchant`: a provider of goods or services for purchase\n`financial_institution`: a financial entity (bank, credit union, BNPL, fintech)\n`payment_app`: a transfer or P2P app (e.g. Zelle)\n`marketplace`: a marketplace (e.g DoorDash, Google Play Store)\n`payment_terminal`: a point-of-sale payment terminal (e.g Square, Toast)',
  },
)

export type CounterpartyType = Static<typeof CounterpartyTypeSchema>

export const CounterpartySchema = Type.Object(
  {
    entity_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A unique, stable, Plaid-generated id that maps to the counterparty.',
        }),
        Type.Null(),
      ]),
    ),
    logo_url: Type.Union([
      Type.String({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
      Type.Null(),
    ]),
    name: Type.String({
      description:
        'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
    }),
    type: CounterpartyTypeSchema,
    website: Type.Union([
      Type.String({ description: 'The website associated with the counterparty.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  },
)

export type Counterparty = Static<typeof CounterpartySchema>

export const PaymentChannelSchema = Type.Union(
  [Type.Literal('online'), Type.Literal('in store'), Type.Literal('other')],
  {
    description:
      'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.',
  },
)

export type PaymentChannel = Static<typeof PaymentChannelSchema>

export const PersonalFinanceCategorySchema = Type.Union([
  Type.Object(
    {
      detailed: Type.String({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
      primary: Type.String({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
    },
    {
      description:
        'Information describing the intent of the transaction. Most relevant for personal finance use cases, but not limited to such use cases.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
    },
  ),
  Type.Null(),
])

export type PersonalFinanceCategory = Static<typeof PersonalFinanceCategorySchema>

export const EnhancementsSchema = Type.Object(
  {
    category: Type.Array(Type.String(), {
      description:
        'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    category_id: Type.Union([
      Type.String({
        description:
          'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
      Type.Null(),
    ]),
    check_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        Type.Null(),
      ]),
    ),
    counterparties: Type.Optional(
      Type.Array(CounterpartySchema, {
        description:
          'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
      }),
    ),
    location: LocationSchema,
    logo_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
        }),
        Type.Null(),
      ]),
    ),
    merchant_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
        }),
        Type.Null(),
      ]),
    ),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: Type.Optional(PersonalFinanceCategorySchema),
    personal_finance_category_icon_url: Type.Optional(
      Type.String({
        description:
          'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
      }),
    ),
    website: Type.Optional(
      Type.Union([
        Type.String({ description: 'The website associated with this transaction, if available.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'A grouping of the Plaid produced transaction enhancement fields.' },
)

export type Enhancements = Static<typeof EnhancementsSchema>

export const ClientProvidedEnhancedTransactionSchema = Type.Object(
  {
    amount: Type.Number({
      description:
        "The value of the transaction, denominated in the account's currency, as stated in `iso_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
    }),
    description: Type.String({ description: 'The raw description of the transaction.' }),
    enhancements: EnhancementsSchema,
    id: Type.String({
      description: "Unique transaction identifier to tie transactions back to clients' systems.",
    }),
    iso_currency_code: Type.String({
      description: 'The ISO-4217 currency code of the transaction.',
    }),
  },
  { description: 'A client-provided transaction that Plaid has enhanced.' },
)

export type ClientProvidedEnhancedTransaction = Static<
  typeof ClientProvidedEnhancedTransactionSchema
>

export const EnrichTransactionDirectionSchema = Type.Union(
  [Type.Literal('INFLOW'), Type.Literal('OUTFLOW')],
  {
    description:
      'The direction of the transaction from the perspective of the account holder:\n\n`OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.)\n\n`INFLOW` - Includes incoming transfers, refunds, and income. (Typically represented as a positive value on checking accounts and debit cards and a negative value on credit cards.)',
  },
)

export type EnrichTransactionDirection = Static<typeof EnrichTransactionDirectionSchema>

export const EnrichmentsSchema = Type.Object(
  {
    check_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        Type.Null(),
      ]),
    ),
    counterparties: Type.Array(CounterpartySchema, {
      description:
        'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
    }),
    entity_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique, stable, Plaid-generated id that maps to the primary counterparty.',
        }),
        Type.Null(),
      ]),
    ),
    legacy_category: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A hierarchical array of the legacy categories to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
        deprecated: true,
      }),
    ),
    legacy_category_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the legacy category to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    location: LocationSchema,
    logo_url: Type.Union([
      Type.String({
        description:
          'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
      Type.Null(),
    ]),
    merchant_name: Type.Union([
      Type.String({
        description:
          'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      }),
      Type.Null(),
    ]),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: PersonalFinanceCategorySchema,
    personal_finance_category_icon_url: Type.String({
      description:
        'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
    }),
    website: Type.Union([
      Type.String({ description: 'The website associated with this transaction.' }),
      Type.Null(),
    ]),
  },
  { description: 'A grouping of the Plaid produced transaction enrichment fields.' },
)

export type Enrichments = Static<typeof EnrichmentsSchema>

export const ClientProvidedEnrichedTransactionSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The absolute value of the transaction (>= 0)' }),
    description: Type.String({ description: 'The raw description of the transaction.' }),
    direction: Type.Optional(EnrichTransactionDirectionSchema),
    enrichments: EnrichmentsSchema,
    id: Type.String({
      description: 'The unique ID for the transaction as provided by you in the request.',
    }),
    iso_currency_code: Type.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
  },
  { description: 'A client-provided transaction that Plaid has enriched.' },
)

export type ClientProvidedEnrichedTransaction = Static<
  typeof ClientProvidedEnrichedTransactionSchema
>

export const ClientProvidedRawTransactionSchema = Type.Object(
  {
    amount: Type.Number({
      description:
        'The value of the transaction with direction. (NOTE: this will affect enrichment results, so directions are important):.\n  Negative (-) for credits (e.g., incoming transfers, refunds)\n  Positive (+) for debits (e.g., purchases, fees, outgoing transfers)',
    }),
    description: Type.String({ description: 'The raw description of the transaction.' }),
    id: Type.String({
      description:
        'A unique ID for the transaction used to help you tie data back to your systems.',
    }),
    iso_currency_code: Type.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
  },
  { description: 'A client-provided transaction for Plaid to enhance.' },
)

export type ClientProvidedRawTransaction = Static<typeof ClientProvidedRawTransactionSchema>

export const ClientProvidedTransactionLocationSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'The street address where the transaction occurred.' }),
    ),
    city: Type.Optional(Type.String({ description: 'The city where the transaction occurred.' })),
    country: Type.Optional(
      Type.String({ description: 'The country where the transaction occurred.' }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: 'The postal code where the transaction occurred.' }),
    ),
    region: Type.Optional(
      Type.String({ description: 'The region or state where the transaction occurred.' }),
    ),
  },
  {
    description:
      'A representation of where a transaction took place. \n\nUse this field to pass in structured location information you may have about your transactions. Providing location data is optional but can increase result quality. If you have unstructured location information, it may be appended to the `description` field.',
  },
)

export type ClientProvidedTransactionLocation = Static<
  typeof ClientProvidedTransactionLocationSchema
>

export const ClientProvidedTransactionSchema = Type.Object(
  {
    amount: Type.Number({
      description:
        'The absolute value of the transaction (>= 0). When testing Enrich, note that `amount` data should be realistic. Unrealistic or inaccurate `amount` data may result in reduced quality output.',
    }),
    date_posted: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format.',
      }),
    ),
    description: Type.String({
      description:
        'The raw description of the transaction. If you have location data in available an unstructured format, it may be appended to the `description` field.',
    }),
    direction: EnrichTransactionDirectionSchema,
    id: Type.String({
      description:
        'A unique ID for the transaction used to help you tie data back to your systems.',
    }),
    iso_currency_code: Type.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
    location: Type.Optional(ClientProvidedTransactionLocationSchema),
    mcc: Type.Optional(
      Type.String({
        description:
          "Merchant category codes (MCCs) are four-digit numbers that describe a merchant's primary business activities.",
      }),
    ),
  },
  { description: 'A client-provided transaction for Plaid to enrich.' },
)

export type ClientProvidedTransaction = Static<typeof ClientProvidedTransactionSchema>

export const ClientUserIDSchema = Type.String({
  minLength: 1,
  description:
    'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
  examples: ['your-db-id-3b24110'],
})

export type ClientUserID = Static<typeof ClientUserIDSchema>

export const ClientUserIDNullableSchema = Type.Union([
  Type.String({
    minLength: 1,
    description:
      'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
    examples: ['your-db-id-3b24110'],
  }),
  Type.Null(),
])

export type ClientUserIDNullable = Static<typeof ClientUserIDNullableSchema>

export const ConnectedApplicationSchema = Type.Object(
  {
    application_id: ApplicationIDSchema,
    application_url: Type.Optional(
      Type.Union([
        Type.String({ description: "The URL for the application's website" }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date',
      description:
        'The date this application was linked in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
      examples: ['2020-01-01'],
    }),
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A human-readable name of the application for display purposes',
        }),
        Type.Null(),
      ]),
    ),
    logo_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'A URL that links to the application logo image.' }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the application' }),
    reason_for_access: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A string provided by the connected app stating why they use their respective enabled products.',
        }),
        Type.Null(),
      ]),
    ),
    scopes: Type.Optional(ScopesNullableSchema),
  },
  { description: 'Describes the connected application for a particular end user.' },
)

export type ConnectedApplication = Static<typeof ConnectedApplicationSchema>

export const ConsentPaymentIdempotencyKeySchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description:
    'A random key provided by the client, per unique consent payment. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a consent payment fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single payment is created. If the request was successfully processed, it will prevent any payment that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
})

export type ConsentPaymentIdempotencyKey = Static<typeof ConsentPaymentIdempotencyKeySchema>

export const CountryCodeSchema = Type.Union(
  [
    Type.Literal('US'),
    Type.Literal('GB'),
    Type.Literal('ES'),
    Type.Literal('NL'),
    Type.Literal('FR'),
    Type.Literal('IE'),
    Type.Literal('CA'),
    Type.Literal('DE'),
    Type.Literal('IT'),
    Type.Literal('PL'),
    Type.Literal('DK'),
    Type.Literal('NO'),
    Type.Literal('SE'),
    Type.Literal('EE'),
    Type.Literal('LT'),
    Type.Literal('LV'),
  ],
  { description: 'ISO-3166-1 alpha-2 country code standard.' },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const CreditDocumentTypeSchema = Type.Union([
  Type.String({
    description:
      'The type of document.\n\n`PAYSTUB`: A paystub.\n\n`BANK_STATEMENT`: A bank statement.\n\n`US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`US_MILITARY_CLES`: A Civilian Leave and Earnings Statment (CLES) issued by the US military.\n\n`GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`NONE`: Used to indicate that there is no underlying document for the data.\n\n`UNKNOWN`: Document type could not be determined.',
  }),
  Type.Null(),
])

export type CreditDocumentType = Static<typeof CreditDocumentTypeSchema>

export const CreditDocumentMetadataSchema = Type.Object(
  {
    document_type: CreditDocumentTypeSchema,
    download_url: Type.Union([
      Type.String({ description: 'Signed URL to retrieve the underlying file.' }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'The name of the document.' }),
    status: Type.Union([
      Type.String({ description: 'The processing status of the document.' }),
      Type.Null(),
    ]),
  },
  { description: 'Object representing metadata pertaining to the document.' },
)

export type CreditDocumentMetadata = Static<typeof CreditDocumentMetadataSchema>

export const CreditPayStubAddressSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'The full city name.' }), Type.Null()]),
    country: Type.Union([
      Type.String({ description: 'The ISO 3166-1 alpha-2 country code.' }),
      Type.Null(),
    ]),
    postal_code: Type.Union([
      Type.String({ description: 'The postal code of the address.' }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({ description: 'The region or state.\nExample: `"NC"`' }),
      Type.Null(),
    ]),
    street: Type.Union([Type.String({ description: 'The full street address.' }), Type.Null()]),
  },
  { description: 'Address on the pay stub.' },
)

export type CreditPayStubAddress = Static<typeof CreditPayStubAddressSchema>

export const Credit1099FilerSchema = Type.Object(
  {
    address: Type.Optional(CreditPayStubAddressSchema),
    name: Type.Optional(Type.Union([Type.String({ description: 'Name of filer.' }), Type.Null()])),
    tin: Type.Optional(
      Type.Union([
        Type.String({ description: 'Tax identification number of filer.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'One of the following values will be provided: Payment Settlement Entity (PSE), Electronic Payment Facilitator (EPF), Other Third Party',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing a filer used by 1099-K tax documents.' },
)

export type Credit1099Filer = Static<typeof Credit1099FilerSchema>

export const Form1099TypeSchema = Type.Union(
  [
    Type.Literal('FORM_1099_TYPE_UNKNOWN'),
    Type.Literal('FORM_1099_TYPE_MISC'),
    Type.Literal('FORM_1099_TYPE_K'),
  ],
  { description: 'Form 1099 Type' },
)

export type Form1099Type = Static<typeof Form1099TypeSchema>

export const Credit1099PayerSchema = Type.Object(
  {
    address: Type.Optional(CreditPayStubAddressSchema),
    name: Type.Optional(Type.Union([Type.String({ description: 'Name of payer.' }), Type.Null()])),
    telephone_number: Type.Optional(
      Type.Union([Type.String({ description: 'Telephone number of payer.' }), Type.Null()]),
    ),
    tin: Type.Optional(
      Type.Union([
        Type.String({ description: 'Tax identification number of payer.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing a payer used by 1099-MISC tax documents.' },
)

export type Credit1099Payer = Static<typeof Credit1099PayerSchema>

export const Credit1099RecipientSchema = Type.Object(
  {
    account_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'Account number number of recipient.' }),
        Type.Null(),
      ]),
    ),
    address: Type.Optional(CreditPayStubAddressSchema),
    facta_filing_requirement: Type.Optional(
      Type.Union([
        Type.String({ description: 'Checked if FACTA is a filing requirement.' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of recipient.' }), Type.Null()]),
    ),
    second_tin_exists: Type.Optional(
      Type.Union([Type.String({ description: 'Checked if 2nd TIN exists.' }), Type.Null()]),
    ),
    tin: Type.Optional(
      Type.Union([
        Type.String({ description: 'Tax identification number of recipient.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'An object representing a recipient used in both 1099-K and 1099-MISC tax documents.',
  },
)

export type Credit1099Recipient = Static<typeof Credit1099RecipientSchema>

export const Credit1099Schema = Type.Object(
  {
    april_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for April.' }), Type.Null()]),
    ),
    august_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for August.' }), Type.Null()]),
    ),
    card_not_present_transaction: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount in card not present transactions.' }),
        Type.Null(),
      ]),
    ),
    crop_insurance_proceeds: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount of crop insurance proceeds.' }), Type.Null()]),
    ),
    december_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for December.' }), Type.Null()]),
    ),
    document_id: Type.Union([
      Type.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
      Type.Null(),
    ]),
    document_metadata: Type.Optional(CreditDocumentMetadataSchema),
    excess_golden_parachute_payments: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of golden parachute payments made by payer.' }),
        Type.Null(),
      ]),
    ),
    february_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for February.' }), Type.Null()]),
    ),
    federal_income_tax_withheld: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of federal income tax withheld from payer.' }),
        Type.Null(),
      ]),
    ),
    filer: Type.Optional(Credit1099FilerSchema),
    fishing_boat_proceeds: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of fishing boat proceeds from payer.' }),
        Type.Null(),
      ]),
    ),
    form_1099_type: Type.Optional(Form1099TypeSchema),
    gross_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Gross amount reported.' }), Type.Null()]),
    ),
    gross_proceeds_paid_to_an_attorney: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of gross proceeds paid to an attorney by payer.' }),
        Type.Null(),
      ]),
    ),
    january_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for January.' }), Type.Null()]),
    ),
    july_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for July.' }), Type.Null()]),
    ),
    june_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for June.' }), Type.Null()]),
    ),
    march_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for March.' }), Type.Null()]),
    ),
    may_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for May.' }), Type.Null()]),
    ),
    medical_and_healthcare_payments: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of medical and healthcare payments from payer.' }),
        Type.Null(),
      ]),
    ),
    merchant_category_code: Type.Optional(
      Type.Union([Type.String({ description: 'Merchant category of filer.' }), Type.Null()]),
    ),
    nonemployee_compensation: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of nonemployee compensation from payer.' }),
        Type.Null(),
      ]),
    ),
    november_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for November.' }), Type.Null()]),
    ),
    number_of_payment_transactions: Type.Optional(
      Type.Union([
        Type.String({ description: 'Number of payment transactions made.' }),
        Type.Null(),
      ]),
    ),
    october_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for October.' }), Type.Null()]),
    ),
    other_income: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount in other income by payer.' }), Type.Null()]),
    ),
    payer: Type.Optional(Credit1099PayerSchema),
    payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Whether or not payer made direct sales over $5000 of consumer products.',
        }),
        Type.Null(),
      ]),
    ),
    payer_state_number: Type.Optional(
      Type.Union([Type.String({ description: 'Primary state ID.' }), Type.Null()]),
    ),
    payer_state_number_lower: Type.Optional(
      Type.Union([Type.String({ description: 'Secondary state ID.' }), Type.Null()]),
    ),
    primary_state: Type.Optional(
      Type.Union([Type.String({ description: 'Primary state of business.' }), Type.Null()]),
    ),
    primary_state_id: Type.Optional(
      Type.Union([Type.String({ description: 'Primary state ID.' }), Type.Null()]),
    ),
    primary_state_income_tax: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State income tax reported for primary state.' }),
        Type.Null(),
      ]),
    ),
    pse_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the PSE (Payment Settlement Entity).' }),
        Type.Null(),
      ]),
    ),
    pse_telephone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Formatted (XXX) XXX-XXXX. Phone number of the PSE (Payment Settlement Entity).',
        }),
        Type.Null(),
      ]),
    ),
    recipient: Type.Optional(Credit1099RecipientSchema),
    rents: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount in rent by payer.' }), Type.Null()]),
    ),
    royalties: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount in royalties by payer.' }), Type.Null()]),
    ),
    secondary_state: Type.Optional(
      Type.Union([Type.String({ description: 'Secondary state of business.' }), Type.Null()]),
    ),
    secondary_state_id: Type.Optional(
      Type.Union([Type.String({ description: 'Secondary state ID.' }), Type.Null()]),
    ),
    secondary_state_income_tax: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State income tax reported for secondary state.' }),
        Type.Null(),
      ]),
    ),
    section_409a_deferrals: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of 409A deferrals earned by payer.' }),
        Type.Null(),
      ]),
    ),
    section_409a_income: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of 409A income earned by payer.' }),
        Type.Null(),
      ]),
    ),
    september_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Amount reported for September.' }), Type.Null()]),
    ),
    state_income: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State income reported for primary state.' }),
        Type.Null(),
      ]),
    ),
    state_income_lower: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State income reported for secondary state.' }),
        Type.Null(),
      ]),
    ),
    state_tax_withheld: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of state tax withheld of payer for primary state.' }),
        Type.Null(),
      ]),
    ),
    state_tax_withheld_lower: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of state tax withheld of payer for secondary state.' }),
        Type.Null(),
      ]),
    ),
    substitute_payments_in_lieu_of_dividends_or_interest: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of substitute payments made by payer.' }),
        Type.Null(),
      ]),
    ),
    tax_year: Type.Optional(
      Type.Union([Type.String({ description: 'Tax year of the tax form.' }), Type.Null()]),
    ),
    transactions_reported: Type.Optional(
      Type.Union([
        Type.String({
          description: 'One of the values will be provided Payment card Third party network',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: "An object representing an end user's 1099 tax form" },
)

export type Credit1099 = Static<typeof Credit1099Schema>

export const CreditAccountSchema = Type.Object(
  {
    'credit card': Type.String({ description: 'Bank-issued credit card' }),
    paypal: Type.String({ description: 'PayPal-issued credit card' }),
  },
  {
    description:
      'A credit card type account. Supported products for `credit` accounts are: Balance, Transactions, Identity, and Liabilities.',
  },
)

export type CreditAccount = Static<typeof CreditAccountSchema>

export const CreditIsoCurrencyCodeSchema = Type.Union([
  Type.String({ description: 'The ISO 4217 currency code of the amount or balance.' }),
  Type.Null(),
])

export type CreditIsoCurrencyCode = Static<typeof CreditIsoCurrencyCodeSchema>

export const CreditUnofficialCurrencyCodeSchema = Type.Union([
  Type.String({
    description:
      'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
  }),
  Type.Null(),
])

export type CreditUnofficialCurrencyCode = Static<typeof CreditUnofficialCurrencyCodeSchema>

export const CreditAmountWithCurrencySchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Value of amount with up to 2 decimal places.' }),
    ),
    iso_currency_code: Type.Optional(CreditIsoCurrencyCodeSchema),
    unofficial_currency_code: Type.Optional(CreditUnofficialCurrencyCodeSchema),
  },
  {
    description:
      'This contains an amount, denominated in the currency specified by either `iso_currency_code` or `unofficial_currency_code`',
  },
)

export type CreditAmountWithCurrency = Static<typeof CreditAmountWithCurrencySchema>

export const CreditAuditCopyTokenCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    report_tokens: Type.Array(
      Type.String({
        description: 'The report token. It can be an asset report token or an income report token.',
      }),
      {
        description:
          'List of report tokens; can include both Asset Report tokens and Income Report tokens.',
      },
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenCreateRequest defines the request schema for `/credit/audit_copy_token/create`',
  },
)

export type CreditAuditCopyTokenCreateRequest = Static<
  typeof CreditAuditCopyTokenCreateRequestSchema
>

export const CreditAuditCopyTokenCreateResponseSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset or Income Report. This token should be stored securely.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditAuditCopyTokenCreateResponse defines the response schema for `/credit/audit_copy_token/get`',
  },
)

export type CreditAuditCopyTokenCreateResponse = Static<
  typeof CreditAuditCopyTokenCreateResponseSchema
>

export const CreditAuditCopyTokenRemoveRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenRemoveRequest defines the request schema for `/credit/audit_copy_token/remove`',
  },
)

export type CreditAuditCopyTokenRemoveRequest = Static<
  typeof CreditAuditCopyTokenRemoveRequestSchema
>

export const CreditAuditCopyTokenRemoveResponseSchema = Type.Object(
  {
    removed: Type.Boolean({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditAuditCopyTokenRemoveResponse defines the response schema for `/credit/audit_copy_token/remove`',
  },
)

export type CreditAuditCopyTokenRemoveResponse = Static<
  typeof CreditAuditCopyTokenRemoveResponseSchema
>

export const CreditAuditCopyTokenUpdateRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description: 'The `audit_copy_token` you would like to update.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    report_tokens: Type.Array(AssetReportTokenSchema, {
      description:
        'Array of tokens which the specified Audit Copy Token will be updated with. The types of token supported are asset report token and employment report token. There can be at most 1 of each type can be in the array.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenUpdateRequest defines the request schema for `/credit/audit_copy_token/update`',
  },
)

export type CreditAuditCopyTokenUpdateRequest = Static<
  typeof CreditAuditCopyTokenUpdateRequestSchema
>

export const CreditAuditCopyTokenUpdateResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    updated: Type.Boolean({
      description: '`true` if the Audit Copy Token was successfully updated.',
    }),
  },
  {
    description:
      'CreditAuditCopyTokenUpdateResponse defines the response schema for `/credit/audit_copy_token/update`',
  },
)

export type CreditAuditCopyTokenUpdateResponse = Static<
  typeof CreditAuditCopyTokenUpdateResponseSchema
>

export const CreditBankEmployerSchema = Type.Object(
  { name: Type.String({ description: 'Name of the employer.' }) },
  { description: 'Object containing employer data.' },
)

export type CreditBankEmployer = Static<typeof CreditBankEmployerSchema>

export const CreditBankEmploymentSchema = Type.Object(
  {
    account_id: Type.String({ description: "Plaid's unique identifier for the account." }),
    bank_employment_id: Type.String({
      description: 'A unique identifier for the bank employment.',
    }),
    earliest_deposit_date: Type.String({
      format: 'date',
      description:
        'The date of the earliest deposit from this employer from within the period of the days requested.',
    }),
    employer: CreditBankEmployerSchema,
    latest_deposit_date: Type.String({
      format: 'date',
      description: 'The date of the most recent deposit from this employer.',
    }),
  },
  { description: 'Detailed information for the bank employment.' },
)

export type CreditBankEmployment = Static<typeof CreditBankEmploymentSchema>

export const UserTokenSchema = Type.String({
  description: 'The user token associated with the User data is being requested for.',
})

export type UserToken = Static<typeof UserTokenSchema>

export const CreditBankEmploymentGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    description:
      'CreditBankEmploymentGetRequest defines the request schema for `/beta/credit/v1/bank_employment/get`.',
  },
)

export type CreditBankEmploymentGetRequest = Static<typeof CreditBankEmploymentGetRequestSchema>

export const CreditBankIncomeAccountTypeSchema = Type.Literal('depository', {
  description: 'The account type. This will always be `depository`.',
})

export type CreditBankIncomeAccountType = Static<typeof CreditBankIncomeAccountTypeSchema>

export const CreditBankIncomeAccountSchema = Type.Object(
  {
    account_id: Type.String({ description: "Plaid's unique identifier for the account." }),
    mask: Type.Union([
      Type.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.\nNote that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'The name of the bank account.' }),
    official_name: Type.Union([
      Type.String({ description: 'The official name of the bank account.' }),
      Type.Null(),
    ]),
    owners: Type.Array(OwnerSchema),
    subtype: DepositoryAccountSubtypeSchema,
    type: CreditBankIncomeAccountTypeSchema,
  },
  { description: "The Item's bank accounts that have the selected data." },
)

export type CreditBankIncomeAccount = Static<typeof CreditBankIncomeAccountSchema>

export const CreditBankEmploymentItemSchema = Type.Object(
  {
    bank_employment_accounts: Type.Array(CreditBankIncomeAccountSchema, {
      description: "The Item's accounts that have Bank Employment data.",
    }),
    bank_employments: Type.Array(CreditBankEmploymentSchema, {
      description:
        'The bank employment information for this Item. Each entry in the array is a different employer found.',
    }),
    institution_id: Type.String({
      description: 'The unique identifier of the institution associated with the Item.',
    }),
    institution_name: Type.String({
      description: 'The name of the institution associated with the Item.',
    }),
    item_id: Type.String({ description: 'The unique identifier for the Item.' }),
    last_updated_time: Type.String({
      format: 'date-time',
      description:
        'The time when this Item\'s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
  },
  { description: "The details and metadata for an end user's Item." },
)

export type CreditBankEmploymentItem = Static<typeof CreditBankEmploymentItemSchema>

export const CreditBankIncomeErrorTypeSchema = Type.Union(
  [
    Type.Literal('INTERNAL_SERVER_ERROR'),
    Type.Literal('INSUFFICIENT_CREDENTIALS'),
    Type.Literal('ITEM_LOCKED'),
    Type.Literal('USER_SETUP_REQUIRED'),
    Type.Literal('COUNTRY_NOT_SUPPORTED'),
    Type.Literal('INSTITUTION_DOWN'),
    Type.Literal('INSTITUTION_NO_LONGER_SUPPORTED'),
    Type.Literal('INSTITUTION_NOT_RESPONDING'),
    Type.Literal('INVALID_CREDENTIALS'),
    Type.Literal('INVALID_MFA'),
    Type.Literal('INVALID_SEND_METHOD'),
    Type.Literal('ITEM_LOGIN_REQUIRED'),
    Type.Literal('MFA_NOT_SUPPORTED'),
    Type.Literal('NO_ACCOUNTS'),
    Type.Literal('ITEM_NOT_SUPPORTED'),
    Type.Literal('ACCESS_NOT_GRANTED'),
  ],
  { description: 'A broad categorization of the error. Safe for programmatic use.' },
)

export type CreditBankIncomeErrorType = Static<typeof CreditBankIncomeErrorTypeSchema>

export const CreditBankIncomeCauseSchema = Type.Object(
  {
    display_message: Type.String({
      description:
        'A user-friendly representation of the error code. null if the error is not related to user action.\nThis may change over time and is not safe for programmatic use.',
    }),
    error_code: Type.String({
      description:
        'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will be `null` if no error has occurred.',
    }),
    error_message: Type.String({
      description:
        'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
    }),
    error_type: CreditBankIncomeErrorTypeSchema,
    item_id: Type.String({
      description: 'The `item_id` of the Item associated with this warning.',
    }),
  },
  {
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  },
)

export type CreditBankIncomeCause = Static<typeof CreditBankIncomeCauseSchema>

export const CreditBankIncomeWarningCodeSchema = Type.Union(
  [
    Type.Literal('IDENTITY_UNAVAILABLE'),
    Type.Literal('TRANSACTIONS_UNAVAILABLE'),
    Type.Literal('ITEM_UNAPPROVED'),
    Type.Literal('REPORT_DELETED'),
    Type.Literal('DATA_UNAVAILABLE'),
  ],
  {
    description:
      'The warning code identifies a specific kind of warning.\n`IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item\n`TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item\n`ITEM_UNAPPROVED`: User did not grant permission to share data for the Item\n`REPORT_DELETED`: Report deleted due to customer or consumer request\n`DATA_UNAVAILABLE`: No relevant data was found for the Item',
  },
)

export type CreditBankIncomeWarningCode = Static<typeof CreditBankIncomeWarningCodeSchema>

export const CreditBankEmploymentWarningTypeSchema = Type.Literal('BANK_EMPLOYMENT_WARNING', {
  description: 'The warning type which will always be `BANK_EMPLOYMENT_WARNING`.',
})

export type CreditBankEmploymentWarningType = Static<typeof CreditBankEmploymentWarningTypeSchema>

export const CreditBankEmploymentWarningSchema = Type.Object(
  {
    cause: CreditBankIncomeCauseSchema,
    warning_code: CreditBankIncomeWarningCodeSchema,
    warning_type: CreditBankEmploymentWarningTypeSchema,
  },
  {
    description:
      'The warning associated with the data that was unavailable for the Bank Employment Report.',
  },
)

export type CreditBankEmploymentWarning = Static<typeof CreditBankEmploymentWarningSchema>

export const CreditBankEmploymentReportSchema = Type.Object(
  {
    bank_employment_report_id: Type.String({
      description: 'The unique identifier associated with the Bank Employment Report.',
    }),
    days_requested: Type.Integer({
      description: 'The number of days requested by the customer for the Bank Employment Report.',
    }),
    generated_time: Type.String({
      format: 'date-time',
      description:
        'The time when the Bank Employment Report was generated, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
    items: Type.Array(CreditBankEmploymentItemSchema, {
      description:
        'The list of Items in the report along with the associated metadata about the Item.',
    }),
    warnings: Type.Array(CreditBankEmploymentWarningSchema, {
      description:
        'If data from the Bank Employment report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
    }),
  },
  { description: 'The report of the Bank Employment data for an end user.' },
)

export type CreditBankEmploymentReport = Static<typeof CreditBankEmploymentReportSchema>

export const CreditBankEmploymentGetResponseSchema = Type.Object(
  {
    bank_employment_reports: Type.Array(CreditBankEmploymentReportSchema, {
      description:
        'Bank Employment data. Each entry in the array will be a distinct bank employment report.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditBankEmploymentGetResponse defines the response schema for `/beta/credit/v1/bank_employment/get`.',
  },
)

export type CreditBankEmploymentGetResponse = Static<typeof CreditBankEmploymentGetResponseSchema>

export const CreditBankIncomeTransactionSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description:
          "The settled value of the transaction, denominated in the transactions's currency as stated in `iso_currency_code` or `unofficial_currency_code`.\nPositive values when money moves out of the account; negative values when money moves in.\nFor example, credit card purchases are positive; credit card payment, direct deposits, and refunds are negative.",
      }),
    ),
    check_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        Type.Null(),
      ]),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted.\nBoth dates are returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    iso_currency_code: Type.Optional(CreditIsoCurrencyCodeSchema),
    name: Type.Optional(
      Type.String({ description: 'The merchant name or transaction description.' }),
    ),
    original_description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The string returned by the financial institution to describe the transaction.',
        }),
        Type.Null(),
      ]),
    ),
    pending: Type.Optional(
      Type.Boolean({
        description:
          'When true, identifies the transaction as pending or unsettled.\nPending transaction details (name, type, amount, category ID) may change before they are settled.',
      }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        description:
          'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
      }),
    ),
    unofficial_currency_code: Type.Optional(CreditUnofficialCurrencyCodeSchema),
  },
  { description: "The transactions data for the end user's income source(s)." },
)

export type CreditBankIncomeTransaction = Static<typeof CreditBankIncomeTransactionSchema>

export const CreditBankIncomeHistoricalSummarySchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The end date of the period included in this monthly summary.\nThis date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of the period covered in this monthly summary.\nThis date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    total_amount: Type.Optional(
      Type.Number({
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
        deprecated: true,
      }),
    ),
    total_amounts: Type.Optional(
      Type.Array(CreditAmountWithCurrencySchema, {
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis can contain multiple amounts, with each amount denominated in one unique currency.',
      }),
    ),
    transactions: Type.Optional(Type.Array(CreditBankIncomeTransactionSchema)),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: "The end user's monthly summary for the income source(s)." },
)

export type CreditBankIncomeHistoricalSummary = Static<
  typeof CreditBankIncomeHistoricalSummarySchema
>

export const CreditBankIncomeSummarySchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The latest date in which all income sources identified by Plaid appear in the user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    historical_summary: Type.Optional(Type.Array(CreditBankIncomeHistoricalSummarySchema)),
    income_categories_count: Type.Optional(
      Type.Integer({ description: 'Number of income categories per end user.' }),
    ),
    income_sources_count: Type.Optional(
      Type.Integer({ description: 'Number of income sources per end user.' }),
    ),
    income_transactions_count: Type.Optional(
      Type.Integer({ description: 'Number of income transactions per end user.' }),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    total_amount: Type.Optional(
      Type.Number({
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.",
        deprecated: true,
      }),
    ),
    total_amounts: Type.Optional(
      Type.Array(CreditAmountWithCurrencySchema, {
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis can contain multiple amounts, with each amount denominated in one unique currency.",
      }),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'Summary for bank income across all income sources and items (max history of 730 days).',
  },
)

export type CreditBankIncomeSummary = Static<typeof CreditBankIncomeSummarySchema>

export const CreditBankIncomeCategorySchema = Type.Union(
  [
    Type.Literal('SALARY'),
    Type.Literal('UNEMPLOYMENT'),
    Type.Literal('CASH'),
    Type.Literal('GIG_ECONOMY'),
    Type.Literal('RENTAL'),
    Type.Literal('CHILD_SUPPORT'),
    Type.Literal('MILITARY'),
    Type.Literal('RETIREMENT'),
    Type.Literal('LONG_TERM_DISABILITY'),
    Type.Literal('BANK_INTEREST'),
    Type.Literal('CASH_DEPOSIT'),
    Type.Literal('TRANSFER_FROM_APPLICATION'),
    Type.Literal('TAX_REFUND'),
    Type.Literal('OTHER'),
  ],
  { description: 'The income category.' },
)

export type CreditBankIncomeCategory = Static<typeof CreditBankIncomeCategorySchema>

export const CreditBankIncomePayFrequencySchema = Type.Union(
  [
    Type.Literal('WEEKLY'),
    Type.Literal('BIWEEKLY'),
    Type.Literal('SEMI_MONTHLY'),
    Type.Literal('MONTHLY'),
    Type.Literal('UNKNOWN'),
  ],
  { description: 'The income pay frequency.' },
)

export type CreditBankIncomePayFrequency = Static<typeof CreditBankIncomePayFrequencySchema>

export const CreditBankIncomeSourceSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({ description: "Plaid's unique identifier for the account." }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Maximum of all dates within the specific income sources in the user’s bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    historical_summary: Type.Optional(Type.Array(CreditBankIncomeHistoricalSummarySchema)),
    income_category: Type.Optional(CreditBankIncomeCategorySchema),
    income_description: Type.Optional(
      Type.String({
        description:
          'The most common name or original description for the underlying income transactions.',
      }),
    ),
    income_source_id: Type.Optional(
      Type.String({ description: 'A unique identifier for an income source.' }),
    ),
    pay_frequency: Type.Optional(CreditBankIncomePayFrequencySchema),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Minimum of all dates within the specific income sources in the user's bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    total_amount: Type.Optional(
      Type.Number({
        description:
          'Total amount of earnings in the user’s bank account for the specific income source for days requested by the client.',
      }),
    ),
    transaction_count: Type.Optional(
      Type.Integer({
        description: 'Number of transactions for the income source within the start and end date.',
      }),
    ),
  },
  { description: 'Detailed information for the income source.' },
)

export type CreditBankIncomeSource = Static<typeof CreditBankIncomeSourceSchema>

export const CreditBankIncomeItemSchema = Type.Object(
  {
    bank_income_accounts: Type.Optional(
      Type.Array(CreditBankIncomeAccountSchema, {
        description: "The Item's accounts that have Bank Income data.",
      }),
    ),
    bank_income_sources: Type.Optional(
      Type.Array(CreditBankIncomeSourceSchema, {
        description:
          'The income sources for this Item. Each entry in the array is a single income source.',
      }),
    ),
    institution_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the institution associated with the Item.',
      }),
    ),
    institution_name: Type.Optional(
      Type.String({ description: 'The name of the institution associated with the Item.' }),
    ),
    item_id: Type.Optional(Type.String({ description: 'The unique identifier for the Item.' })),
    last_updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The time when this Item's data was last retrieved from the financial institution.",
      }),
    ),
  },
  { description: "The details and metadata for an end user's Item." },
)

export type CreditBankIncomeItem = Static<typeof CreditBankIncomeItemSchema>

export const CreditBankIncomeWarningTypeSchema = Type.Literal('BANK_INCOME_WARNING', {
  description: 'The warning type which will always be `BANK_INCOME_WARNING`.',
})

export type CreditBankIncomeWarningType = Static<typeof CreditBankIncomeWarningTypeSchema>

export const CreditBankIncomeWarningSchema = Type.Object(
  {
    cause: Type.Optional(CreditBankIncomeCauseSchema),
    warning_code: Type.Optional(CreditBankIncomeWarningCodeSchema),
    warning_type: Type.Optional(CreditBankIncomeWarningTypeSchema),
  },
  {
    description:
      'The warning associated with the data that was unavailable for the Bank Income Report.',
  },
)

export type CreditBankIncomeWarning = Static<typeof CreditBankIncomeWarningSchema>

export const CreditBankIncomeSchema = Type.Object(
  {
    bank_income_id: Type.Optional(
      Type.String({ description: 'The unique identifier associated with the Bank Income Report.' }),
    ),
    bank_income_summary: Type.Optional(CreditBankIncomeSummarySchema),
    days_requested: Type.Optional(
      Type.Integer({
        description: 'The number of days requested by the customer for the Bank Income Report.',
      }),
    ),
    generated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the Bank Income Report was generated.',
      }),
    ),
    items: Type.Optional(
      Type.Array(CreditBankIncomeItemSchema, {
        description:
          'The list of Items in the report along with the associated metadata about the Item.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(CreditBankIncomeWarningSchema, {
        description:
          'If data from the Bank Income report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
      }),
    ),
  },
  { description: 'The report of the Bank Income data for an end user.' },
)

export type CreditBankIncome = Static<typeof CreditBankIncomeSchema>

export const CreditBankIncomeGetRequestOptionsSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'How many Bank Income Reports should be fetched. Multiple reports may be available if the report has been re-created or refreshed. If more than one report is available, the most recent reports will be returned first.',
        default: 1,
      }),
    ),
  },
  { description: 'An optional object for `/credit/bank_income/get` request options.' },
)

export type CreditBankIncomeGetRequestOptions = Static<
  typeof CreditBankIncomeGetRequestOptionsSchema
>

export const CreditBankIncomeGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(CreditBankIncomeGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  {
    description:
      'CreditBankIncomeGetRequest defines the request schema for `/credit/bank_income/get`.',
  },
)

export type CreditBankIncomeGetRequest = Static<typeof CreditBankIncomeGetRequestSchema>

export const CreditBankIncomeGetResponseSchema = Type.Object(
  { bank_income: Type.Optional(Type.Array(CreditBankIncomeSchema)), request_id: RequestIDSchema },
  {
    description:
      'CreditBankIncomeGetResponse defines the response schema for `/credit/bank_income/get`',
  },
)

export type CreditBankIncomeGetResponse = Static<typeof CreditBankIncomeGetResponseSchema>

export const CreditBankIncomePDFGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    description:
      'CreditBankIncomePDFGetRequest defines the request schema for `/credit/bank_income/pdf/get`',
  },
)

export type CreditBankIncomePDFGetRequest = Static<typeof CreditBankIncomePDFGetRequestSchema>

export const CreditBankIncomePDFGetResponseSchema = Type.String({
  description:
    'CreditBankIncomePDFGetResponse defines the response schema for `/credit/bank_income/pdf/get`',
})

export type CreditBankIncomePDFGetResponse = Static<typeof CreditBankIncomePDFGetResponseSchema>

export const CreditBankIncomeRefreshRequestOptionsSchema = Type.Object(
  {
    days_requested: Type.Optional(
      Type.Integer({
        description:
          'How many days of data to include in the refresh. If not specified, this will default to the days requested in the most recently generated bank income report for the user.',
      }),
    ),
    webhook: Type.Optional(
      Type.String({ description: 'The URL where Plaid will send the bank income webhook.' }),
    ),
  },
  { description: 'An optional object for `/credit/bank_income/refresh` request options.' },
)

export type CreditBankIncomeRefreshRequestOptions = Static<
  typeof CreditBankIncomeRefreshRequestOptionsSchema
>

export const CreditBankIncomeRefreshRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(CreditBankIncomeRefreshRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    description:
      'CreditBankIncomeRefreshRequest defines the request schema for `/credit/bank_income/refresh`.',
  },
)

export type CreditBankIncomeRefreshRequest = Static<typeof CreditBankIncomeRefreshRequestSchema>

export const CreditBankIncomeRefreshResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'CreditBankIncomeRefreshResponse defines the response schema for `/credit/bank_income/refresh`.',
  },
)

export type CreditBankIncomeRefreshResponse = Static<typeof CreditBankIncomeRefreshResponseSchema>

export const CreditCardLiabilitySchema = Type.Object(
  {
    account_id: Type.Union([
      Type.String({ description: 'The ID of the account that this liability belongs to.' }),
      Type.Null(),
    ]),
    aprs: Type.Array(APRSchema, {
      description:
        'The various interest rates that apply to the account. APR information is not provided by all card issuers; if APR data is not available, this array will be empty.',
    }),
    is_overdue: Type.Union([
      Type.Boolean({
        description:
          'true if a payment is currently overdue. Availability for this field is limited.',
      }),
      Type.Null(),
    ]),
    last_payment_amount: Type.Union([
      Type.Number({ description: 'The amount of the last payment.' }),
      Type.Null(),
    ]),
    last_payment_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Availability for this field is limited.',
      }),
      Type.Null(),
    ]),
    last_statement_balance: Type.Union([
      Type.Number({ description: 'The total amount owed as of the last statement issued' }),
      Type.Null(),
    ]),
    last_statement_issue_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    minimum_payment_amount: Type.Union([
      Type.Number({ description: 'The minimum payment due for the next billing cycle.' }),
      Type.Null(),
    ]),
    next_payment_due_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing a credit card account.' },
)

export type CreditCardLiability = Static<typeof CreditCardLiabilitySchema>

export const CreditEmployerVerificationSchema = Type.Object(
  { name: Type.Union([Type.String({ description: 'Name of employer.' }), Type.Null()]) },
  { description: 'An object containing employer data.' },
)

export type CreditEmployerVerification = Static<typeof CreditEmployerVerificationSchema>

export const CreditEmploymentEmployeeTypeSchema = Type.Union([
  Type.String({
    description:
      'The type of employment for the individual.\n`"FULL_TIME"`: A full-time employee.\n`"PART_TIME"`: A part-time employee.\n`"CONTRACTOR"`: An employee typically hired externally through a contracting group.\n`"TEMPORARY"`: A temporary employee.\n`"OTHER"`: The employee type is not one of the above defined types.',
  }),
  Type.Null(),
])

export type CreditEmploymentEmployeeType = Static<typeof CreditEmploymentEmployeeTypeSchema>

export const CreditEmploymentGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    description:
      'CreditEmploymentGetRequest defines the request schema for `/credit/employment/get`.',
  },
)

export type CreditEmploymentGetRequest = Static<typeof CreditEmploymentGetRequestSchema>

export const CreditPlatformIdsSchema = Type.Object(
  {
    employee_id: Type.Union([
      Type.String({ description: 'The ID of an employee as given by their employer.' }),
      Type.Null(),
    ]),
    payroll_id: Type.Union([
      Type.String({ description: 'The ID of an employee as given by their payroll.' }),
      Type.Null(),
    ]),
    position_id: Type.Union([
      Type.String({ description: 'The ID of the position of the employee.' }),
      Type.Null(),
    ]),
  },
  { description: 'The object containing a set of ids related to an employee.' },
)

export type CreditPlatformIds = Static<typeof CreditPlatformIdsSchema>

export const CreditEmploymentVerificationStatusSchema = Type.Union([
  Type.String({ description: 'Current employment status.' }),
  Type.Null(),
])

export type CreditEmploymentVerificationStatus = Static<
  typeof CreditEmploymentVerificationStatusSchema
>

export const CreditEmploymentVerificationSchema = Type.Object(
  {
    account_id: Type.Union([
      Type.String({ description: 'ID of the payroll provider account.' }),
      Type.Null(),
    ]),
    employee_type: CreditEmploymentEmployeeTypeSchema,
    employer: CreditEmployerVerificationSchema,
    end_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    last_paystub_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          "The date of the employee's most recent paystub in ISO 8601 format (YYYY-MM-DD).",
      }),
      Type.Null(),
    ]),
    platform_ids: CreditPlatformIdsSchema,
    start_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    status: CreditEmploymentVerificationStatusSchema,
    title: Type.Union([Type.String({ description: 'Current title of employee.' }), Type.Null()]),
  },
  { description: 'The object containing proof of employment data for an individual.' },
)

export type CreditEmploymentVerification = Static<typeof CreditEmploymentVerificationSchema>

export const CreditEmploymentItemSchema = Type.Object(
  {
    employment_report_token: Type.Optional(
      Type.String({ description: 'Token to represent the underlying Employment data' }),
    ),
    employments: Type.Array(CreditEmploymentVerificationSchema),
    item_id: ItemIdSchema,
  },
  { description: 'The object containing employment items.' },
)

export type CreditEmploymentItem = Static<typeof CreditEmploymentItemSchema>

export const CreditEmploymentGetResponseSchema = Type.Object(
  {
    items: Type.Array(CreditEmploymentItemSchema, { description: 'Array of employment items.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditEmploymentGetResponse defines the response schema for `/credit/employment/get`.',
  },
)

export type CreditEmploymentGetResponse = Static<typeof CreditEmploymentGetResponseSchema>

export const CreditFreddieMacAssetDetailVOE25Schema = Type.Object(
  {
    AssetAccountIdentifier: Type.String({
      description: 'A unique alphanumeric string identifying an asset.',
    }),
    AssetAsOfDate: Type.String({
      description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD',
    }),
    AssetDaysRequestedCount: Type.Integer({
      description:
        'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
    }),
    AssetDescription: Type.Union([
      Type.String({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
      Type.Null(),
    ]),
    AssetOwnershipType: Type.Union([
      Type.String({ description: 'Ownership type of the asset account.' }),
      Type.Null(),
    ]),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: Type.Union([
      Type.String({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
      Type.Null(),
    ]),
    AssetUniqueIdentifier: Type.String({ description: 'A vendor created unique Identifier.' }),
  },
  { description: 'Details about an asset.' },
)

export type CreditFreddieMacAssetDetailVOE25 = Static<typeof CreditFreddieMacAssetDetailVOE25Schema>

export const CreditFreddieMacAssetTransactionDetailVOE25Schema = Type.Object(
  {
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: Type.String({ format: 'date', description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: Type.Union([
      Type.String({ description: 'Populate with who did the transaction.' }),
      Type.Null(),
    ]),
    AssetTransactionPaidToName: Type.Union([
      Type.String({ description: 'Populate with for whom the transaction is done.' }),
      Type.Null(),
    ]),
    AssetTransactionPostDate: Type.String({
      format: 'date',
      description: 'Asset Transaction Post Date.',
    }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: Type.Union([
      Type.String({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
      Type.Null(),
    ]),
    AssetTransactionUniqueIdentifier: Type.String({
      description: 'A vendor created unique Identifier.',
    }),
    FinancialInstitutionTransactionIdentifier: Type.Union([
      Type.String({ description: 'FI provided Transaction Identifier.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetTransactionDetailVOE25 = Static<
  typeof CreditFreddieMacAssetTransactionDetailVOE25Schema
>

export const CreditFreddieMacAssetTransactionVOA24Schema = Type.Object(
  {
    ASSET_TRANSACTION_DESCRIPTION: Type.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  },
  { description: 'An object representing...' },
)

export type CreditFreddieMacAssetTransactionVOA24 = Static<
  typeof CreditFreddieMacAssetTransactionVOA24Schema
>

export const CreditFreddieMacAssetTransactionVOE25Schema = Type.Object(
  {
    ASSET_TRANSACTION_DESCRIPTION: Type.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: CreditFreddieMacAssetTransactionDetailVOE25Schema,
  },
  { description: 'An object representing...' },
)

export type CreditFreddieMacAssetTransactionVOE25 = Static<
  typeof CreditFreddieMacAssetTransactionVOE25Schema
>

export const CreditFreddieMacAssetTransactionsVOA24Schema = Type.Object(
  { ASSET_TRANSACTION: Type.Array(CreditFreddieMacAssetTransactionVOA24Schema) },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetTransactionsVOA24 = Static<
  typeof CreditFreddieMacAssetTransactionsVOA24Schema
>

export const CreditFreddieMacAssetTransactionsVOE25Schema = Type.Object(
  { ASSET_TRANSACTION: Type.Array(CreditFreddieMacAssetTransactionVOE25Schema) },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetTransactionsVOE25 = Static<
  typeof CreditFreddieMacAssetTransactionsVOE25Schema
>

export const CreditFreddieMacAssetVOA24Schema = Type.Object(
  {
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOA24Schema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetVOA24 = Static<typeof CreditFreddieMacAssetVOA24Schema>

export const CreditFreddieMacAssetVOE25Schema = Type.Object(
  {
    ASSET_DETAIL: CreditFreddieMacAssetDetailVOE25Schema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOE25Schema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetVOE25 = Static<typeof CreditFreddieMacAssetVOE25Schema>

export const CreditFreddieMacAssetsVOA24Schema = Type.Object(
  {
    ASSET: Type.Array(CreditFreddieMacAssetVOA24Schema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetsVOA24 = Static<typeof CreditFreddieMacAssetsVOA24Schema>

export const CreditFreddieMacAssetsVOE25Schema = Type.Object(
  {
    ASSET: Type.Array(CreditFreddieMacAssetVOE25Schema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacAssetsVOE25 = Static<typeof CreditFreddieMacAssetsVOE25Schema>

export const CreditFreddieMacIndividualNameVOA24Schema = Type.Object(
  {
    FirstName: Type.String({
      description: 'The first name of the individual represented by the parent object.',
    }),
    LastName: Type.String({
      description: 'The last name of the individual represented by the parent object.',
    }),
    MiddleName: Type.String({
      description: 'The middle name of the individual represented by the parent object.',
    }),
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacIndividualNameVOA24 = Static<
  typeof CreditFreddieMacIndividualNameVOA24Schema
>

export const CreditFreddieMacLoanIdentifiersVOA24Schema = Type.Object(
  { LOAN_IDENTIFIER: Type.Array(LoanIdentifierSchema) },
  { description: 'Collection of current and previous identifiers for this loan.' },
)

export type CreditFreddieMacLoanIdentifiersVOA24 = Static<
  typeof CreditFreddieMacLoanIdentifiersVOA24Schema
>

export const CreditFreddieMacLoanVOA24Schema = Type.Object(
  {
    LOAN_IDENTIFIERS: CreditFreddieMacLoanIdentifiersVOA24Schema,
    LoanRoleType: Type.String({ description: 'Type of loan. The value can only be "SubjectLoan"' }),
  },
  {
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  },
)

export type CreditFreddieMacLoanVOA24 = Static<typeof CreditFreddieMacLoanVOA24Schema>

export const CreditFreddieMacLoansVOA24Schema = Type.Object(
  { LOAN: CreditFreddieMacLoanVOA24Schema },
  { description: 'A collection of loans that are part of a single deal.' },
)

export type CreditFreddieMacLoansVOA24 = Static<typeof CreditFreddieMacLoansVOA24Schema>

export const CreditFreddieMacPartyIndividualVOA24Schema = Type.Object(
  { NAME: CreditFreddieMacIndividualNameVOA24Schema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacPartyIndividualVOA24 = Static<
  typeof CreditFreddieMacPartyIndividualVOA24Schema
>

export const CreditFreddieMacPartyVOA24Schema = Type.Object(
  {
    INDIVIDUAL: CreditFreddieMacPartyIndividualVOA24Schema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  },
  {
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  },
)

export type CreditFreddieMacPartyVOA24 = Static<typeof CreditFreddieMacPartyVOA24Schema>

export const CreditFreddieMacPartiesVOA24Schema = Type.Object(
  { PARTY: Type.Array(CreditFreddieMacPartyVOA24Schema) },
  {
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  },
)

export type CreditFreddieMacPartiesVOA24 = Static<typeof CreditFreddieMacPartiesVOA24Schema>

export const CreditFreddieMacReportingInformationVOA24Schema = Type.Object(
  {
    ReportDateTime: Type.Optional(
      Type.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ),
    ReportIdentifierType: Type.Optional(
      Type.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac. The value can only be "ReportID"',
      }),
    ),
    ReportingInformationIdentifier: Type.String({
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  { description: 'Information about an report identifier and a report name.' },
)

export type CreditFreddieMacReportingInformationVOA24 = Static<
  typeof CreditFreddieMacReportingInformationVOA24Schema
>

export const CreditFreddieMacReportsGetRequestSchema = Type.Object(
  {
    audit_copy_token: Type.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'CreditFreddieMacReportsGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  },
)

export type CreditFreddieMacReportsGetRequest = Static<
  typeof CreditFreddieMacReportsGetRequestSchema
>

export const CreditFreddieMacVerificationOfAssetResponseVOA24Schema = Type.Object(
  { ASSETS: CreditFreddieMacAssetsVOA24Schema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacVerificationOfAssetResponseVOA24 = Static<
  typeof CreditFreddieMacVerificationOfAssetResponseVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetVOA24Schema = Type.Object(
  {
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOA24Schema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacVerificationOfAssetVOA24 = Static<
  typeof CreditFreddieMacVerificationOfAssetVOA24Schema
>

export const CreditFreddieMacServiceVOA24Schema = Type.Object(
  {
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: Type.Array(CreditFreddieMacVerificationOfAssetVOA24Schema),
  },
  {
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export type CreditFreddieMacServiceVOA24 = Static<typeof CreditFreddieMacServiceVOA24Schema>

export const CreditFreddieMacServicesVOA24Schema = Type.Object(
  { SERVICE: CreditFreddieMacServiceVOA24Schema },
  { description: 'A collection of objects that describe requests and responses for services.' },
)

export type CreditFreddieMacServicesVOA24 = Static<typeof CreditFreddieMacServicesVOA24Schema>

export const CreditFreddieMacVerificationOfAssetsDealVOA24Schema = Type.Object(
  {
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOA24Schema,
  },
  { description: 'An object representing an Asset Report with Freddie Mac schema.' },
)

export type CreditFreddieMacVerificationOfAssetsDealVOA24 = Static<
  typeof CreditFreddieMacVerificationOfAssetsDealVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetsVOA24Schema = Type.Object(
  {
    DEAL: CreditFreddieMacVerificationOfAssetsDealVOA24Schema,
    SchemaVersion: Type.Number({ description: 'The Verification Of Assets (VOA) schema version.' }),
  },
  { description: 'Verification of Assets Report' },
)

export type CreditFreddieMacVerificationOfAssetsVOA24 = Static<
  typeof CreditFreddieMacVerificationOfAssetsVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetResponseVOE25Schema = Type.Object(
  { ASSETS: CreditFreddieMacAssetsVOE25Schema },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacVerificationOfAssetResponseVOE25 = Static<
  typeof CreditFreddieMacVerificationOfAssetResponseVOE25Schema
>

export const CreditFreddieMacVerificationOfAssetVOE25Schema = Type.Object(
  {
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOE25Schema,
  },
  {
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export type CreditFreddieMacVerificationOfAssetVOE25 = Static<
  typeof CreditFreddieMacVerificationOfAssetVOE25Schema
>

export const CreditFreddieMacServiceVOE25Schema = Type.Object(
  {
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: Type.Array(CreditFreddieMacVerificationOfAssetVOE25Schema),
  },
  {
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export type CreditFreddieMacServiceVOE25 = Static<typeof CreditFreddieMacServiceVOE25Schema>

export const CreditFreddieMacServicesVOE25Schema = Type.Object(
  { SERVICE: CreditFreddieMacServiceVOE25Schema },
  { description: 'A collection of objects that describe requests and responses for services.' },
)

export type CreditFreddieMacServicesVOE25 = Static<typeof CreditFreddieMacServicesVOE25Schema>

export const CreditFreddieVerificationOfEmploymentDealVOE25Schema = Type.Object(
  {
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOE25Schema,
  },
  { description: 'An object representing a Verification of Employment report.' },
)

export type CreditFreddieVerificationOfEmploymentDealVOE25 = Static<
  typeof CreditFreddieVerificationOfEmploymentDealVOE25Schema
>

export const CreditFreddieVerificationOfEmploymentVOE25Schema = Type.Union([
  Type.Object(
    {
      DEAL: CreditFreddieVerificationOfEmploymentDealVOE25Schema,
      SchemaVersion: Type.Number({
        description: 'The Verification Of Employment (VOE) schema version.',
      }),
    },
    { description: 'Verification of Employment Report' },
  ),
  Type.Null(),
])

export type CreditFreddieVerificationOfEmploymentVOE25 = Static<
  typeof CreditFreddieVerificationOfEmploymentVOE25Schema
>

export const CreditFreddieMacReportsGetResponseSchema = Type.Object(
  {
    VOA: CreditFreddieMacVerificationOfAssetsVOA24Schema,
    VOE: Type.Optional(CreditFreddieVerificationOfEmploymentVOE25Schema),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditFreddieMacReportsGetResponse defines the response schema for `/credit/freddie_mac/reports/get`',
  },
)

export type CreditFreddieMacReportsGetResponse = Static<
  typeof CreditFreddieMacReportsGetResponseSchema
>

export const PayStubDeductionsBreakdownSchema = Type.Object(
  {
    current_amount: Type.Union([
      Type.Number({ description: 'Raw amount of the deduction' }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'Description of the deduction line item' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    ytd_amount: Type.Union([
      Type.Number({ description: 'The year-to-date amount of the deduction' }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing the deduction line items for the pay period' },
)

export type PayStubDeductionsBreakdown = Static<typeof PayStubDeductionsBreakdownSchema>

export const PayStubDeductionsTotalSchema = Type.Object(
  {
    current_amount: Type.Union([
      Type.Number({ description: 'Raw amount of the deduction' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    ytd_amount: Type.Union([
      Type.Number({ description: 'The year-to-date total amount of the deductions' }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing the total deductions for the pay period' },
)

export type PayStubDeductionsTotal = Static<typeof PayStubDeductionsTotalSchema>

export const CreditPayStubDeductionsSchema = Type.Object(
  { breakdown: Type.Array(PayStubDeductionsBreakdownSchema), total: PayStubDeductionsTotalSchema },
  { description: 'An object with the deduction information found on a pay stub.' },
)

export type CreditPayStubDeductions = Static<typeof CreditPayStubDeductionsSchema>

export const PayStubEarningsBreakdownCanonicalDescriptionSchema = Type.Union([
  Type.String({ description: 'Commonly used term to describe the earning line item.' }),
  Type.Null(),
])

export type PayStubEarningsBreakdownCanonicalDescription = Static<
  typeof PayStubEarningsBreakdownCanonicalDescriptionSchema
>

export const PayStubEarningsBreakdownSchema = Type.Object(
  {
    canonical_description: PayStubEarningsBreakdownCanonicalDescriptionSchema,
    current_amount: Type.Union([
      Type.Number({ description: 'Raw amount of the earning line item.' }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'Description of the earning line item.' }),
      Type.Null(),
    ]),
    hours: Type.Union([
      Type.Number({ description: 'Number of hours applicable for this earning.' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    rate: Type.Union([
      Type.Number({ description: 'Hourly rate applicable for this earning.' }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    ytd_amount: Type.Union([
      Type.Number({ description: 'The year-to-date amount of the deduction.' }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing the earnings line items for the pay period.' },
)

export type PayStubEarningsBreakdown = Static<typeof PayStubEarningsBreakdownSchema>

export const PayStubEarningsTotalSchema = Type.Object(
  {
    current_amount: Type.Union([
      Type.Number({ description: 'Total amount of the earnings for this pay period.' }),
      Type.Null(),
    ]),
    hours: Type.Union([
      Type.Number({ description: 'Total number of hours worked for this pay period.' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    ytd_amount: Type.Union([
      Type.Number({ description: 'The total year-to-date amount of the earnings.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  },
)

export type PayStubEarningsTotal = Static<typeof PayStubEarningsTotalSchema>

export const CreditPayStubEarningsSchema = Type.Object(
  { breakdown: Type.Array(PayStubEarningsBreakdownSchema), total: PayStubEarningsTotalSchema },
  {
    description:
      'An object representing both a breakdown of earnings on a pay stub and the total earnings.',
  },
)

export type CreditPayStubEarnings = Static<typeof CreditPayStubEarningsSchema>

export const PayStubTaxpayerIDSchema = Type.Object(
  {
    id_mask: Type.Union([
      Type.String({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID.' }),
      Type.Null(),
    ]),
    id_type: Type.Union([Type.String({ description: "Type of ID, e.g. 'SSN'." }), Type.Null()]),
  },
  { description: 'Taxpayer ID of the individual receiving the paystub.' },
)

export type PayStubTaxpayerID = Static<typeof PayStubTaxpayerIDSchema>

export const CreditPayStubEmployeeSchema = Type.Object(
  {
    address: CreditPayStubAddressSchema,
    marital_status: Type.Union([
      Type.String({
        description: 'Marital status of the employee - either `SINGLE` or `MARRIED`.',
      }),
      Type.Null(),
    ]),
    name: Type.Union([Type.String({ description: 'The name of the employee.' }), Type.Null()]),
    taxpayer_id: PayStubTaxpayerIDSchema,
  },
  { description: 'Data about the employee.' },
)

export type CreditPayStubEmployee = Static<typeof CreditPayStubEmployeeSchema>

export const CreditPayStubEmployerSchema = Type.Object(
  {
    address: CreditPayStubAddressSchema,
    name: Type.Union([
      Type.String({ description: 'The name of the employer on the pay stub.' }),
      Type.Null(),
    ]),
  },
  { description: 'Information about the employer on the pay stub.' },
)

export type CreditPayStubEmployer = Static<typeof CreditPayStubEmployerSchema>

export const CreditPayStubNetPaySchema = Type.Object(
  {
    current_amount: Type.Union([
      Type.Number({ description: 'Raw amount of the net pay for the pay period.' }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'Description of the net pay.' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    ytd_amount: Type.Union([
      Type.Number({ description: 'The year-to-date amount of the net pay.' }),
      Type.Null(),
    ]),
  },
  { description: 'An object representing information about the net pay amount on the pay stub.' },
)

export type CreditPayStubNetPay = Static<typeof CreditPayStubNetPaySchema>

export const PayStubDistributionBreakdownSchema = Type.Object(
  {
    account_name: Type.Union([
      Type.String({ description: 'Name of the account for the given distribution.' }),
      Type.Null(),
    ]),
    bank_name: Type.Union([
      Type.String({ description: 'The name of the bank that the payment is being deposited to.' }),
      Type.Null(),
    ]),
    current_amount: Type.Union([
      Type.Number({ description: 'The amount distributed to this account.' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    mask: Type.Union([
      Type.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.",
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.String({
        description: "Type of the account that the paystub was sent to (e.g. 'checking').",
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Information about the accounts that the payment was distributed to.' },
)

export type PayStubDistributionBreakdown = Static<typeof PayStubDistributionBreakdownSchema>

export const CreditPayStubPayBasisTypeSchema = Type.Union(
  [Type.Literal('SALARY'), Type.Literal('HOURLY'), Type.Literal('COMMISSION')],
  { description: 'The explicit pay basis on the paystub (if present).' },
)

export type CreditPayStubPayBasisType = Static<typeof CreditPayStubPayBasisTypeSchema>

export const PayStubPayPeriodDetailsSchema = Type.Object(
  {
    distribution_breakdown: Type.Array(PayStubDistributionBreakdownSchema),
    end_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date on which the pay period ended, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      Type.Null(),
    ]),
    gross_earnings: Type.Union([
      Type.Number({ description: 'Total earnings before tax/deductions.' }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      Type.Null(),
    ]),
    pay_amount: Type.Union([
      Type.Number({ description: 'The amount of the paycheck.' }),
      Type.Null(),
    ]),
    pay_basis: Type.Optional(CreditPayStubPayBasisTypeSchema),
    pay_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date on which the pay stub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      Type.Null(),
    ]),
    pay_frequency: Type.Union([
      Type.String({ description: 'The frequency at which an individual is paid.' }),
      Type.Null(),
    ]),
    start_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date on which the pay period started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Details about the pay period.' },
)

export type PayStubPayPeriodDetails = Static<typeof PayStubPayPeriodDetailsSchema>

export const CreditPayStubSchema = Type.Object(
  {
    deductions: CreditPayStubDeductionsSchema,
    document_id: Type.Union([
      Type.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
      Type.Null(),
    ]),
    document_metadata: CreditDocumentMetadataSchema,
    earnings: CreditPayStubEarningsSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    net_pay: CreditPayStubNetPaySchema,
    pay_period_details: PayStubPayPeriodDetailsSchema,
  },
  { description: "An object representing an end user's pay stub." },
)

export type CreditPayStub = Static<typeof CreditPayStubSchema>

export const CreditPayrollIncomeGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  {
    description:
      'CreditPayrollIncomeGetRequest defines the request schema for `/credit/payroll_income/get`.',
  },
)

export type CreditPayrollIncomeGetRequest = Static<typeof CreditPayrollIncomeGetRequestSchema>

export const PayrollIncomeRateOfPaySchema = Type.Object(
  {
    pay_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The amount at which an employee is paid.' }),
        Type.Null(),
      ]),
    ),
    pay_rate: Type.Optional(
      Type.Union([
        Type.String({ description: 'The rate at which an employee is paid.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing the rate at which an individual is paid.' },
)

export type PayrollIncomeRateOfPay = Static<typeof PayrollIncomeRateOfPaySchema>

export const PayrollIncomeAccountDataSchema = Type.Union([
  Type.Object(
    {
      account_id: Type.Union([
        Type.String({ description: 'ID of the payroll provider account.' }),
        Type.Null(),
      ]),
      pay_frequency: Type.Union([
        Type.String({ description: 'The frequency at which an individual is paid.' }),
        Type.Null(),
      ]),
      rate_of_pay: PayrollIncomeRateOfPaySchema,
    },
    { description: 'An object containing account level data.' },
  ),
  Type.Null(),
])

export type PayrollIncomeAccountData = Static<typeof PayrollIncomeAccountDataSchema>

export const W2Box12Schema = Type.Object(
  {
    amount: Type.Optional(
      Type.Union([Type.String({ description: 'W2 Box 12 amount.' }), Type.Null()]),
    ),
    code: Type.Optional(Type.Union([Type.String({ description: 'W2 Box 12 code.' }), Type.Null()])),
  },
  { description: 'Data on the W2 Box 12' },
)

export type W2Box12 = Static<typeof W2Box12Schema>

export const W2StateAndLocalWagesSchema = Type.Object(
  {
    employer_state_id_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'State identification number of the employer.' }),
        Type.Null(),
      ]),
    ),
    local_income_tax: Type.Optional(
      Type.Union([Type.String({ description: 'Income tax from the locality.' }), Type.Null()]),
    ),
    local_wages_tips: Type.Optional(
      Type.Union([Type.String({ description: 'Wages and tips from the locality.' }), Type.Null()]),
    ),
    locality_name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the locality.' }), Type.Null()]),
    ),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'State associated with the wage.' }), Type.Null()]),
    ),
    state_income_tax: Type.Optional(
      Type.Union([
        Type.String({ description: 'Income tax from the specified state.' }),
        Type.Null(),
      ]),
    ),
    state_wages_tips: Type.Optional(
      Type.Union([
        Type.String({ description: 'Wages and tips from the specified state.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'W2 state and local wages' },
)

export type W2StateAndLocalWages = Static<typeof W2StateAndLocalWagesSchema>

export const CreditW2Schema = Type.Object(
  {
    allocated_tips: Type.Union([Type.String({ description: 'Allocated tips.' }), Type.Null()]),
    box_12: Type.Array(W2Box12Schema),
    box_9: Type.Union([
      Type.String({ description: 'Contents from box 9 on the W2.' }),
      Type.Null(),
    ]),
    dependent_care_benefits: Type.Union([
      Type.String({ description: 'Dependent care benefits.' }),
      Type.Null(),
    ]),
    document_id: Type.String({
      description: 'An identifier of the document referenced by the document metadata.',
    }),
    document_metadata: CreditDocumentMetadataSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    employer_id_number: Type.Union([
      Type.String({ description: 'An employee identification number or EIN.' }),
      Type.Null(),
    ]),
    federal_income_tax_withheld: Type.Union([
      Type.String({ description: 'Federal income tax withheld for the tax year.' }),
      Type.Null(),
    ]),
    medicare_tax_withheld: Type.Union([
      Type.String({ description: 'Medicare tax withheld for the tax year.' }),
      Type.Null(),
    ]),
    medicare_wages_and_tips: Type.Union([
      Type.String({ description: 'Wages and tips from medicare.' }),
      Type.Null(),
    ]),
    nonqualified_plans: Type.Union([
      Type.String({ description: 'Nonqualified plans.' }),
      Type.Null(),
    ]),
    other: Type.Union([Type.String({ description: 'Other.' }), Type.Null()]),
    retirement_plan: Type.Union([Type.String({ description: 'Retirement plan.' }), Type.Null()]),
    social_security_tax_withheld: Type.Union([
      Type.String({ description: 'Social security tax withheld for the tax year.' }),
      Type.Null(),
    ]),
    social_security_tips: Type.Union([
      Type.String({ description: 'Tips from social security.' }),
      Type.Null(),
    ]),
    social_security_wages: Type.Union([
      Type.String({ description: 'Wages from social security.' }),
      Type.Null(),
    ]),
    state_and_local_wages: Type.Array(W2StateAndLocalWagesSchema),
    statutory_employee: Type.Union([
      Type.String({ description: 'Statutory employee.' }),
      Type.Null(),
    ]),
    tax_year: Type.Union([
      Type.String({ description: 'The tax year of the W2 document.' }),
      Type.Null(),
    ]),
    third_party_sick_pay: Type.Union([
      Type.String({ description: 'Third party sick pay.' }),
      Type.Null(),
    ]),
    wages_tips_other_comp: Type.Union([
      Type.String({ description: 'Wages from tips and other compensation.' }),
      Type.Null(),
    ]),
  },
  { description: 'W2 is an object that represents income data taken from a W2 tax document.' },
)

export type CreditW2 = Static<typeof CreditW2Schema>

export const PayrollIncomeObjectSchema = Type.Object(
  {
    account_id: Type.Union([
      Type.String({ description: 'ID of the payroll provider account.' }),
      Type.Null(),
    ]),
    form1099s: Type.Array(Credit1099Schema, { description: 'Array of tax form 1099s.' }),
    pay_stubs: Type.Array(CreditPayStubSchema, { description: 'Array of pay stubs for the user.' }),
    w2s: Type.Array(CreditW2Schema, { description: 'Array of tax form W-2s.' }),
  },
  { description: 'An object representing payroll data.' },
)

export type PayrollIncomeObject = Static<typeof PayrollIncomeObjectSchema>

export const PayrollItemStatusSchema = Type.Union([
  Type.Object(
    {
      processing_status: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Denotes the processing status for the verification.\n\n`UNKNOWN`: The processing status could not be determined.\n\n`PROCESSING_COMPLETE`: The processing has completed and the user has approved for sharing. The data is available to be retrieved.\n\n`PROCESSING`: The verification is still processing. The data is not available yet.\n\n`FAILED`: The processing failed to complete successfully.\n\n`APPROVAL_STATUS_PENDING`: The processing has completed but the user has not yet approved the sharing of the data.',
          }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'Details about the status of the payroll item.' },
  ),
  Type.Null(),
])

export type PayrollItemStatus = Static<typeof PayrollItemStatusSchema>

export const PayrollItemSchema = Type.Object(
  {
    accounts: Type.Array(PayrollIncomeAccountDataSchema),
    institution_id: Type.String({
      description: 'The unique identifier of the institution associated with the Item.',
    }),
    institution_name: Type.String({
      description: 'The name of the institution associated with the Item.',
    }),
    item_id: ItemIdSchema,
    payroll_income: Type.Array(PayrollIncomeObjectSchema),
    status: PayrollItemStatusSchema,
    updated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'An object containing information about the payroll item.' },
)

export type PayrollItem = Static<typeof PayrollItemSchema>

export const CreditPayrollIncomeGetResponseSchema = Type.Object(
  {
    error: Type.Optional(PlaidErrorSchema),
    items: Type.Array(PayrollItemSchema, { description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response body for `/credit/payroll_income/get`.' },
)

export type CreditPayrollIncomeGetResponse = Static<typeof CreditPayrollIncomeGetResponseSchema>

export const IncomeVerificationPrecheckEmployerAddressDataSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The full city name' })),
    country: Type.Optional(Type.String({ description: 'The ISO 3166-1 alpha-2 country code' })),
    postal_code: Type.Optional(
      Type.String({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      }),
    ),
    street: Type.Optional(
      Type.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
    ),
  },
  { description: 'Data about the components comprising an address.' },
)

export type IncomeVerificationPrecheckEmployerAddressData = Static<
  typeof IncomeVerificationPrecheckEmployerAddressDataSchema
>

export const IncomeVerificationPrecheckEmployerAddressSchema = Type.Union([
  Type.Intersect([IncomeVerificationPrecheckEmployerAddressDataSchema, Type.Any()], {
    description: 'The address of the employer',
  }),
  Type.Null(),
])

export type IncomeVerificationPrecheckEmployerAddress = Static<
  typeof IncomeVerificationPrecheckEmployerAddressSchema
>

export const IncomeVerificationPrecheckEmployerSchema = Type.Union([
  Type.Object(
    {
      address: Type.Optional(IncomeVerificationPrecheckEmployerAddressSchema),
      name: Type.Optional(
        Type.Union([Type.String({ description: "The employer's name" }), Type.Null()]),
      ),
      tax_id: Type.Optional(
        Type.Union([Type.String({ description: "The employer's tax id" }), Type.Null()]),
      ),
      url: Type.Optional(
        Type.Union([
          Type.String({ description: "The URL for the employer's public website" }),
          Type.Null(),
        ]),
      ),
    },
    { description: "Information about the end user's employer" },
  ),
  Type.Null(),
])

export type IncomeVerificationPrecheckEmployer = Static<
  typeof IncomeVerificationPrecheckEmployerSchema
>

export const IncomeVerificationPrecheckPayrollInstitutionSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(
        Type.Union([Type.String({ description: 'The name of payroll institution' }), Type.Null()]),
      ),
    },
    { description: "Information about the end user's payroll institution" },
  ),
  Type.Null(),
])

export type IncomeVerificationPrecheckPayrollInstitution = Static<
  typeof IncomeVerificationPrecheckPayrollInstitutionSchema
>

export const IncomeVerificationPrecheckMilitaryInfoSchema = Type.Union([
  Type.Object(
    {
      branch: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "If the user is currently serving in the US military, the branch of the military in which they are serving\nValid values: 'AIR FORCE', 'ARMY', 'COAST GUARD', 'MARINES', 'NAVY', 'UNKNOWN'",
          }),
          Type.Null(),
        ]),
      ),
      is_active_duty: Type.Optional(
        Type.Union([
          Type.Boolean({ description: 'Is the user currently active duty in the US military' }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'Data about military info in the income verification precheck.' },
  ),
  Type.Null(),
])

export type IncomeVerificationPrecheckMilitaryInfo = Static<
  typeof IncomeVerificationPrecheckMilitaryInfoSchema
>

export const CreditPayrollIncomePrecheckRequestSchema = Type.Object(
  {
    access_tokens: Type.Optional(
      Type.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      }),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    employer: Type.Optional(IncomeVerificationPrecheckEmployerSchema),
    payroll_institution: Type.Optional(IncomeVerificationPrecheckPayrollInstitutionSchema),
    secret: Type.Optional(APISecretSchema),
    us_military_info: Type.Optional(IncomeVerificationPrecheckMilitaryInfoSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  { description: 'Defines the request schema for `/credit/payroll_income/precheck`.' },
)

export type CreditPayrollIncomePrecheckRequest = Static<
  typeof CreditPayrollIncomePrecheckRequestSchema
>

export const IncomeVerificationPrecheckConfidenceSchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('UNKNOWN')],
  {
    description:
      'The confidence that Plaid can support the user in the digital income verification flow instead of requiring a manual paystub upload. One of the following:\n\n`"HIGH"`: It is very likely that this user can use the digital income verification flow.\n\n"`LOW`": It is unlikely that this user can use the digital income verification flow.\n\n`"UNKNOWN"`: It was not possible to determine if the user is supportable with the information passed.',
  },
)

export type IncomeVerificationPrecheckConfidence = Static<
  typeof IncomeVerificationPrecheckConfidenceSchema
>

export const CreditPayrollIncomePrecheckResponseSchema = Type.Object(
  { confidence: IncomeVerificationPrecheckConfidenceSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/credit/payroll_income/precheck`.' },
)

export type CreditPayrollIncomePrecheckResponse = Static<
  typeof CreditPayrollIncomePrecheckResponseSchema
>

export const CreditPayrollIncomeRefreshRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  {
    description:
      'CreditPayrollIncomeRefreshRequest defines the request schema for `/credit/payroll_income/refresh`',
  },
)

export type CreditPayrollIncomeRefreshRequest = Static<
  typeof CreditPayrollIncomeRefreshRequestSchema
>

export const CreditPayrollIncomeRefreshStatusSchema = Type.String({
  description:
    'The verification refresh status. One of the following:\n\n`"USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"SUCCESSFUL"` The income verification refresh was successful.\n`"NOT_FOUND"` No new data was found after the income verification refresh.',
})

export type CreditPayrollIncomeRefreshStatus = Static<typeof CreditPayrollIncomeRefreshStatusSchema>

export const CreditPayrollIncomeRefreshResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    verification_refresh_status: CreditPayrollIncomeRefreshStatusSchema,
  },
  {
    description:
      'CreditPayrollIncomeRefreshResponse defines the response schema for `/credit/payroll_income/refresh`',
  },
)

export type CreditPayrollIncomeRefreshResponse = Static<
  typeof CreditPayrollIncomeRefreshResponseSchema
>

export const CreditPayrollIncomeRiskSignalsGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  {
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the request schema for `/beta/credit/payroll_income/risk_signals/get`',
  },
)

export type CreditPayrollIncomeRiskSignalsGetRequest = Static<
  typeof CreditPayrollIncomeRiskSignalsGetRequestSchema
>

export const RiskSignalDocumentReferenceSchema = Type.Object(
  {
    document_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An identifier of the document referenced by the document metadata.',
        }),
        Type.Null(),
      ]),
    ),
    document_name: Type.Optional(Type.String({ description: 'The name of the document' })),
  },
  { description: 'Object containing metadata for the document' },
)

export type RiskSignalDocumentReference = Static<typeof RiskSignalDocumentReferenceSchema>

export const DocumentRiskSignalInstitutionMetadataSchema = Type.Union([
  Type.Object(
    { item_id: ItemIdSchema },
    {
      description:
        'An object which contains additional metadata about the institution used to compute the verification attribute',
    },
  ),
  Type.Null(),
])

export type DocumentRiskSignalInstitutionMetadata = Static<
  typeof DocumentRiskSignalInstitutionMetadataSchema
>

export const DocumentRiskSignalSchema = Type.Union([
  Type.Object(
    {
      actual_value: Type.Union([
        Type.String({
          description:
            'The derived value obtained in the risk signal calculation process for this field',
        }),
        Type.Null(),
      ]),
      expected_value: Type.Union([
        Type.String({ description: 'The expected value of the field, as seen on the document' }),
        Type.Null(),
      ]),
      field: Type.Union([
        Type.String({ description: 'The field which the risk signal was computed for' }),
        Type.Null(),
      ]),
      has_fraud_risk: Type.Union([
        Type.Boolean({
          description:
            'A flag used to quickly identify if the signal indicates that this field is authentic or fraudulent',
        }),
        Type.Null(),
      ]),
      institution_metadata: DocumentRiskSignalInstitutionMetadataSchema,
      page_number: Type.Union([
        Type.Integer({ description: 'The relevant page associated with the risk signal' }),
        Type.Null(),
      ]),
      signal_description: Type.Union([
        Type.String({
          description:
            'A human-readable explanation providing more detail into the particular risk signal',
        }),
        Type.Null(),
      ]),
      type: Type.Union([
        Type.String({ description: 'The result from the risk signal check.' }),
        Type.Null(),
      ]),
    },
    {
      description:
        'Details about a certain reason as to why a document could potentially be fraudulent.',
    },
  ),
  Type.Null(),
])

export type DocumentRiskSignal = Static<typeof DocumentRiskSignalSchema>

export const MultiDocumentRiskSignalSchema = Type.Object(
  {
    document_references: Type.Array(RiskSignalDocumentReferenceSchema, {
      description:
        'Array of objects containing attributes that could indicate if a document is fraudulent',
    }),
    risk_signals: Type.Array(DocumentRiskSignalSchema, {
      description:
        'Array of attributes that indicate whether or not there is fraud risk with a set of documents',
    }),
  },
  {
    description:
      'Object containing risk signals and relevant metadata for a set of uploaded documents',
  },
)

export type MultiDocumentRiskSignal = Static<typeof MultiDocumentRiskSignalSchema>

export const DocumentRiskSummarySchema = Type.Object(
  {
    risk_score: Type.Union([
      Type.Number({
        description:
          'A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent',
      }),
      Type.Null(),
    ]),
  },
  { description: 'A summary across all risk signals associated with a document' },
)

export type DocumentRiskSummary = Static<typeof DocumentRiskSummarySchema>

export const SingleDocumentRiskSignalSchema = Type.Object(
  {
    document_reference: RiskSignalDocumentReferenceSchema,
    risk_signals: Type.Array(DocumentRiskSignalSchema, {
      description:
        'Array of attributes that indicate whether or not there is fraud risk with a document',
    }),
    risk_summary: DocumentRiskSummarySchema,
  },
  { description: 'Object containing all risk signals and relevant metadata for a single document' },
)

export type SingleDocumentRiskSignal = Static<typeof SingleDocumentRiskSignalSchema>

export const DocumentRiskSignalsObjectSchema = Type.Object(
  {
    account_id: Type.Union([
      Type.String({ description: 'ID of the payroll provider account.' }),
      Type.Null(),
    ]),
    multi_document_risk_signals: Type.Array(MultiDocumentRiskSignalSchema, {
      description:
        "Array of risk signals computed from a set of uploaded documents and the associated documents' metadata",
    }),
    single_document_risk_signals: Type.Array(SingleDocumentRiskSignalSchema, {
      description: 'Array of document metadata and associated risk signals per document',
    }),
  },
  { description: 'Object containing fraud risk data for a set of income documents.' },
)

export type DocumentRiskSignalsObject = Static<typeof DocumentRiskSignalsObjectSchema>

export const PayrollRiskSignalsItemSchema = Type.Object(
  {
    item_id: ItemIdSchema,
    verification_risk_signals: Type.Array(DocumentRiskSignalsObjectSchema, {
      description:
        "Array of payroll income document authenticity data retrieved for each of the user's accounts.",
    }),
  },
  {
    description:
      'Object containing fraud risk data pertaining to the Item linked as part of the verification.',
  },
)

export type PayrollRiskSignalsItem = Static<typeof PayrollRiskSignalsItemSchema>

export const CreditPayrollIncomeRiskSignalsGetResponseSchema = Type.Object(
  {
    error: Type.Optional(PlaidErrorSchema),
    items: Type.Array(PayrollRiskSignalsItemSchema, { description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the response schema for `/beta/credit/payroll_income/risk_signals/get`',
  },
)

export type CreditPayrollIncomeRiskSignalsGetResponse = Static<
  typeof CreditPayrollIncomeRiskSignalsGetResponseSchema
>

export const CreditRelayCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    report_tokens: Type.Array(
      Type.String({ description: 'The report token. It can only be an asset report token token.' }),
      {
        description:
          'List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported.',
      },
    ),
    secondary_client_id: Type.String({
      description:
        'The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token.',
    }),
    secret: Type.Optional(APISecretSchema),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'CreditRelayCreateRequest defines the request schema for `/credit/relay/create`' },
)

export type CreditRelayCreateRequest = Static<typeof CreditRelayCreateRequestSchema>

export const CreditRelayCreateResponseSchema = Type.Object(
  {
    relay_token: Type.String({
      description:
        'A token that can be shared with a third party to allow them to access the Asset Report. This token should be stored securely.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description: 'CreditRelayCreateResponse defines the response schema for `/credit/relay/create`',
  },
)

export type CreditRelayCreateResponse = Static<typeof CreditRelayCreateResponseSchema>

export const ReportTypeSchema = Type.Union([Type.Literal('assets'), Type.Literal('income')], {
  description: 'The report type. It can be `assets` or `income`.',
})

export type ReportType = Static<typeof ReportTypeSchema>

export const CreditRelayGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    relay_token: Type.String({
      description: 'The `relay_token` granting access to the report you would like to get.',
    }),
    report_type: ReportTypeSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'CreditRelayGetRequest defines the request schema for `/credit/relay/get`' },
)

export type CreditRelayGetRequest = Static<typeof CreditRelayGetRequestSchema>

export const CreditRelayRefreshRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    relay_token: Type.String({
      description: 'The `relay_token` granting access to the report you would like to refresh.',
    }),
    report_type: ReportTypeSchema,
    secret: Type.Optional(APISecretSchema),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL registered to receive webhooks when the report of a relay token has been refreshed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description: 'CreditRelayRefreshRequest defines the request schema for `/credit/relay/refresh`',
  },
)

export type CreditRelayRefreshRequest = Static<typeof CreditRelayRefreshRequestSchema>

export const CreditRelayRefreshResponseSchema = Type.Object(
  {
    asset_report_id: Type.Optional(AssetReportIdSchema),
    relay_token: Type.String(),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditRelayRefreshResponse defines the response schema for `/credit/relay/refresh`',
  },
)

export type CreditRelayRefreshResponse = Static<typeof CreditRelayRefreshResponseSchema>

export const CreditRelayRemoveRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    relay_token: Type.String({ description: 'The `relay_token` you would like to revoke.' }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'CreditRelayRemoveRequest defines the request schema for `/credit/relay/remove`' },
)

export type CreditRelayRemoveRequest = Static<typeof CreditRelayRemoveRequestSchema>

export const CreditRelayRemoveResponseSchema = Type.Object(
  {
    removed: Type.Boolean({ description: '`true` if the relay token was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description: 'CreditRelayRemoveResponse defines the response schema for `/credit/relay/remove`',
  },
)

export type CreditRelayRemoveResponse = Static<typeof CreditRelayRemoveResponseSchema>

export const CreditSessionErrorSchema = Type.Object(
  {
    display_message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A user-friendly representation of the error code. `null` if the error is not related to user action.',
        }),
        Type.Null(),
      ]),
    ),
    error_code: Type.Optional(Type.String({ description: 'The particular error code.' })),
    error_message: Type.Optional(
      Type.String({ description: 'A developer-friendly representation of the error code.' }),
    ),
    error_type: Type.Optional(Type.String({ description: 'A broad categorization of the error.' })),
  },
  { description: 'The details of a Link error.' },
)

export type CreditSessionError = Static<typeof CreditSessionErrorSchema>

export const CreditSessionBankIncomeStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('NO_DEPOSITS_FOUND'),
    Type.Literal('USER_REPORTED_NO_INCOME'),
  ],
  {
    description:
      "The terminal status of the bank income verification.\n\n`APPROVED`: User has approved and verified their income\n\n`NO_DEPOSITS_FOUND`: We attempted, but were unable to find any income in the connected account.\n\n`USER_REPORTED_NO_INCOME`: The user explicitly indicated that they don't receive income in the connected account.",
  },
)

export type CreditSessionBankIncomeStatus = Static<typeof CreditSessionBankIncomeStatusSchema>

export const CreditSessionBankIncomeResultSchema = Type.Object(
  {
    institution_id: Type.Optional(
      Type.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    item_id: Type.Optional(
      Type.String({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      }),
    ),
    status: Type.Optional(CreditSessionBankIncomeStatusSchema),
  },
  { description: 'The details of a bank income verification in Link' },
)

export type CreditSessionBankIncomeResult = Static<typeof CreditSessionBankIncomeResultSchema>

export const CreditSessionDocumentIncomeResultSchema = Type.Union([
  Type.Object(
    {
      num_paystubs_uploaded: Type.Integer({
        description: 'The number of paystubs uploaded by the user.',
      }),
      num_w2s_uploaded: Type.Integer({ description: 'The number of w2s uploaded by the user.' }),
    },
    { description: 'The details of a document income verification in Link' },
  ),
  Type.Null(),
])

export type CreditSessionDocumentIncomeResult = Static<
  typeof CreditSessionDocumentIncomeResultSchema
>

export const CreditSessionItemAddResultSchema = Type.Object(
  {
    institution_id: Type.Optional(
      Type.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    item_id: Type.Optional(
      Type.String({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      }),
    ),
    public_token: Type.Optional(
      Type.String({ description: 'Returned once a user has successfully linked their Item.' }),
    ),
  },
  { description: 'The details of an Item add in Link.' },
)

export type CreditSessionItemAddResult = Static<typeof CreditSessionItemAddResultSchema>

export const CreditSessionPayrollIncomeResultSchema = Type.Object(
  {
    institution_id: Type.Optional(
      Type.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    institution_name: Type.Optional(
      Type.String({ description: 'The Institution Name associated with the Item.' }),
    ),
    num_paystubs_retrieved: Type.Optional(
      Type.Integer({ description: 'The number of paystubs retrieved from a payroll provider.' }),
    ),
    num_w2s_retrieved: Type.Optional(
      Type.Integer({ description: 'The number of w2s retrieved from a payroll provider.' }),
    ),
  },
  { description: 'The details of a digital payroll income verification in Link' },
)

export type CreditSessionPayrollIncomeResult = Static<typeof CreditSessionPayrollIncomeResultSchema>

export const CreditSessionResultsSchema = Type.Object(
  {
    bank_income_results: Type.Optional(
      Type.Array(CreditSessionBankIncomeResultSchema, {
        description: 'The set of bank income verifications for the Link session.',
      }),
    ),
    document_income_results: Type.Optional(CreditSessionDocumentIncomeResultSchema),
    item_add_results: Type.Optional(
      Type.Array(CreditSessionItemAddResultSchema, {
        description: 'The set of Item adds for the Link session.',
      }),
    ),
    payroll_income_results: Type.Optional(
      Type.Array(CreditSessionPayrollIncomeResultSchema, {
        description: 'The set of payroll income verifications for the Link session.',
      }),
    ),
  },
  { description: 'The set of results for a Link session.' },
)

export type CreditSessionResults = Static<typeof CreditSessionResultsSchema>

export const CreditSessionSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(CreditSessionErrorSchema, {
        description: 'The set of errors that occurred during the Link session.',
      }),
    ),
    link_session_id: Type.Optional(
      Type.String({
        description:
          'The unique identifier associated with the Link session. This identifier matches the `link_session_id` returned in the onSuccess/onExit callbacks.',
      }),
    ),
    results: Type.Optional(CreditSessionResultsSchema),
    session_start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the Link session started' }),
    ),
  },
  { description: 'Metadata and results for a Link session' },
)

export type CreditSession = Static<typeof CreditSessionSchema>

export const CreditSessionsGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  { description: 'CreditSessionsGetRequest defines the request schema for `/credit/sessions/get`' },
)

export type CreditSessionsGetRequest = Static<typeof CreditSessionsGetRequestSchema>

export const CreditSessionsGetResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    sessions: Type.Optional(
      Type.Array(CreditSessionSchema, {
        description:
          'A list of Link sessions for the user. Sessions will be sorted in reverse chronological order.',
      }),
    ),
  },
  {
    description: 'CreditSessionsGetResponse defines the response schema for `/credit/sessions/get`',
  },
)

export type CreditSessionsGetResponse = Static<typeof CreditSessionsGetResponseSchema>

export const CursorSchema = Type.Union([
  Type.String({
    description: 'An identifier that determines which page of results you receive.',
    examples: ['eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM'],
  }),
  Type.Null(),
])

export type Cursor = Static<typeof CursorSchema>

export const CustomerInitiatedRiskTierSchema = Type.Integer({
  minimum: 1,
  maximum: 5,
  description:
    'A tier corresponding to the projected likelihood that the transaction, if initiated, will be subject to a return.\n\nIn the `customer_initiated_return_risk` object, there are five risk tiers corresponding to the scores:\n  1: Predicted customer-initiated return incidence rate between 0.00% - 0.02%\n  2: Predicted customer-initiated return incidence rate between 0.02% - 0.05%\n  3: Predicted customer-initiated return incidence rate between 0.05% - 0.1%\n  4: Predicted customer-initiated return incidence rate between 0.1% - 0.5%\n  5: Predicted customer-initiated return incidence rate greater than 0.5%\n',
})

export type CustomerInitiatedRiskTier = Static<typeof CustomerInitiatedRiskTierSchema>

export const CustomerInitiatedReturnRiskSchema = Type.Object(
  { risk_tier: CustomerInitiatedRiskTierSchema, score: SignalScoreSchema },
  {
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk of an unauthorized debit. Common return codes in this category include: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time frame of up to 60 calendar days. During this period, the customer of financial institutions can dispute a transaction as unauthorized.',
  },
)

export type CustomerInitiatedReturnRisk = Static<typeof CustomerInitiatedReturnRiskSchema>

export const TimestampSchema = Type.String({
  format: 'date-time',
  description: 'An ISO8601 formatted timestamp.',
  examples: ['2020-07-24T03:26:02Z'],
})

export type Timestamp = Static<typeof TimestampSchema>

export const EmailAddressSchema = Type.String({
  format: 'email',
  description: 'A valid email address.',
  examples: ['user@example.com'],
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const DashboardUserIDSchema = Type.String({
  description: 'ID of the associated user.',
  examples: ['54350110fedcbaf01234ffee'],
})

export type DashboardUserID = Static<typeof DashboardUserIDSchema>

export const DashboardUserStatusSchema = Type.Union(
  [Type.Literal('invited'), Type.Literal('active'), Type.Literal('deactivated')],
  { description: 'The current status of the user.', examples: ['active'] },
)

export type DashboardUserStatus = Static<typeof DashboardUserStatusSchema>

export const DashboardUserSchema = Type.Object(
  {
    created_at: TimestampSchema,
    email_address: EmailAddressSchema,
    id: DashboardUserIDSchema,
    status: DashboardUserStatusSchema,
  },
  {
    description:
      'Account information associated with a team member with access to the Plaid dashboard.',
  },
)

export type DashboardUser = Static<typeof DashboardUserSchema>

export const DashboardUserGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    dashboard_user_id: DashboardUserIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching a dashboard user' },
)

export type DashboardUserGetRequest = Static<typeof DashboardUserGetRequestSchema>

export const DashboardUserGetResponseSchema = Type.Object(
  {
    created_at: TimestampSchema,
    email_address: EmailAddressSchema,
    id: DashboardUserIDSchema,
    request_id: RequestIDSchema,
    status: DashboardUserStatusSchema,
  },
  {
    description:
      'Account information associated with a team member with access to the Plaid dashboard.',
  },
)

export type DashboardUserGetResponse = Static<typeof DashboardUserGetResponseSchema>

export const DashboardUserIDNullableSchema = Type.Union([
  Type.String({
    description: 'ID of the associated user.',
    examples: ['54350110fedcbaf01234ffee'],
  }),
  Type.Null(),
])

export type DashboardUserIDNullable = Static<typeof DashboardUserIDNullableSchema>

export const DashboardUserListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing dashboard users' },
)

export type DashboardUserListRequest = Static<typeof DashboardUserListRequestSchema>

export const DashboardUserListResponseSchema = Type.Object(
  {
    dashboard_users: Type.Array(DashboardUserSchema, { description: 'List of dashboard users' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of dashboard users' },
)

export type DashboardUserListResponse = Static<typeof DashboardUserListResponseSchema>

export const ISO8601DateSchema = Type.String({
  format: 'date',
  description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
  examples: ['1990-05-29'],
})

export type ISO8601Date = Static<typeof ISO8601DateSchema>

export const DateRangeSchema = Type.Object(
  { beginning: ISO8601DateSchema, ending: ISO8601DateSchema },
  {
    description: 'A date range with a start and end date',
    examples: [{ beginning: '1966-06-01', ending: '1966-06-30' }],
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const DeductionsBreakdownSchema = Type.Object(
  {
    current_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Raw amount of the deduction' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Description of the deduction line item' }),
        Type.Null(),
      ]),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    ytd_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The year-to-date amount of the deduction' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing the deduction line items for the pay period' },
)

export type DeductionsBreakdown = Static<typeof DeductionsBreakdownSchema>

export const TotalCanonicalDescriptionSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('BONUS'),
      Type.Literal('COMMISSION'),
      Type.Literal('OVERTIME'),
      Type.Literal('PAID TIME OFF'),
      Type.Literal('REGULAR PAY'),
      Type.Literal('VACATION'),
      Type.Literal('EMPLOYEE MEDICARE'),
      Type.Literal('FICA'),
      Type.Literal('SOCIAL SECURITY EMPLOYEE TAX'),
      Type.Literal('MEDICAL'),
      Type.Literal('VISION'),
      Type.Literal('DENTAL'),
      Type.Literal('NET PAY'),
      Type.Literal('TAXES'),
      Type.Literal('NOT_FOUND'),
      Type.Literal('OTHER'),
    ],
    { description: 'Commonly used term to describe the line item.' },
  ),
  Type.Null(),
])

export type TotalCanonicalDescription = Static<typeof TotalCanonicalDescriptionSchema>

export const PaySchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'A numerical amount of a specific currency.' }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(
      Type.Union([Type.String({ description: 'Currency code, e.g. USD' }), Type.Null()]),
    ),
  },
  { description: 'An object representing a monetary amount.', deprecated: true },
)

export type Pay = Static<typeof PaySchema>

export const TotalSchema = Type.Object(
  {
    canonical_description: Type.Optional(TotalCanonicalDescriptionSchema),
    current_pay: Type.Optional(PaySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Text of the line item as printed on the paystub.' }),
        Type.Null(),
      ]),
    ),
    ytd_pay: Type.Optional(PaySchema),
  },
  {
    description:
      'An object representing both the current pay period and year to date amount for a category.',
    deprecated: true,
  },
)

export type Total = Static<typeof TotalSchema>

export const DeductionsTotalSchema = Type.Object(
  {
    current_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Raw amount of the deduction' }), Type.Null()]),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    ytd_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The year-to-date total amount of the deductions' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing the total deductions for the pay period' },
)

export type DeductionsTotal = Static<typeof DeductionsTotalSchema>

export const DeductionsSchema = Type.Object(
  {
    breakdown: Type.Array(DeductionsBreakdownSchema),
    subtotals: Type.Optional(Type.Array(TotalSchema, { deprecated: true })),
    total: DeductionsTotalSchema,
    totals: Type.Optional(Type.Array(TotalSchema, { deprecated: true })),
  },
  { description: 'An object with the deduction information found on a paystub.' },
)

export type Deductions = Static<typeof DeductionsSchema>

export const DefaultUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: Type.String({ description: 'The `item_id` of the Item the webhook relates to.' }),
    new_transactions: Type.Number({
      description:
        'The number of new transactions detected since the last time this webhook was fired.',
    }),
    webhook_code: Type.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      'Fired when new transaction data is available for an Item. Plaid will typically check for new transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.\n',
  },
)

export type DefaultUpdateWebhook = Static<typeof DefaultUpdateWebhookSchema>

export const DepositSwitchAddressDataSchema = Type.Object(
  {
    city: Type.String({ description: 'The full city name' }),
    country: Type.String({ description: 'The ISO 3166-1 alpha-2 country code' }),
    postal_code: Type.String({ description: 'The postal code' }),
    region: Type.String({ description: 'The region or state\nExample: `"NC"`' }),
    street: Type.String({
      description: 'The full street address\nExample: `"564 Main Street, APT 15"`',
    }),
  },
  { description: "The user's address." },
)

export type DepositSwitchAddressData = Static<typeof DepositSwitchAddressDataSchema>

export const DepositSwitchCreateRequestOptionsSchema = Type.Object(
  {
    transaction_item_access_tokens: Type.Optional(
      Type.Array(AccessTokenSchema, {
        minItems: 1,
        maxItems: 99,
        description:
          'An array of access tokens corresponding to transaction items to use when attempting to match the user to their Payroll Provider. These tokens must be created by the same client id as the one creating the switch, and have access to the transactions product.',
      }),
    ),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL registered to receive webhooks when the status of a deposit switch request has changed.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'Options to configure the `/deposit_switch/create` request. If provided, cannot be `null`.',
  },
)

export type DepositSwitchCreateRequestOptions = Static<
  typeof DepositSwitchCreateRequestOptionsSchema
>

export const DepositSwitchTargetAccountSchema = Type.Object(
  {
    account_name: Type.String({
      description:
        'The name of the deposit switch destination account, as it will be displayed to the end user in the Deposit Switch interface. It is not required to match the name used in online banking.',
    }),
    account_number: Type.String({ description: 'Account number for deposit switch destination' }),
    account_subtype: Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
      description: 'The account subtype of the account, either `checking` or `savings`.',
    }),
    routing_number: Type.String({ description: 'Routing number for deposit switch destination' }),
  },
  { description: 'The deposit switch destination account' },
)

export type DepositSwitchTargetAccount = Static<typeof DepositSwitchTargetAccountSchema>

export const DepositSwitchTargetUserSchema = Type.Object(
  {
    address: Type.Optional(DepositSwitchAddressDataSchema),
    email: Type.String({ description: 'The email address of the user.' }),
    family_name: Type.String({ description: 'The family name (last name) of the user.' }),
    given_name: Type.String({ description: 'The given name (first name) of the user.' }),
    phone: Type.String({
      description:
        'The phone number of the user. The endpoint can accept a variety of phone number formats, including E.164.',
    }),
    tax_payer_id: Type.Optional(
      Type.String({
        description: 'The taxpayer ID of the user, generally their SSN, EIN, or TIN.',
      }),
    ),
  },
  { description: 'The deposit switch target user' },
)

export type DepositSwitchTargetUser = Static<typeof DepositSwitchTargetUserSchema>

export const DepositSwitchAltCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    country_code: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('US'), Type.Literal('CA')], {
          description: 'ISO-3166-1 alpha-2 country code standard.',
        }),
        Type.Null(),
      ]),
    ),
    options: Type.Optional(DepositSwitchCreateRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    target_account: DepositSwitchTargetAccountSchema,
    target_user: DepositSwitchTargetUserSchema,
  },
  {
    description:
      'DepositSwitchAltCreateRequest defines the request schema for `/deposit_switch/alt/create`',
  },
)

export type DepositSwitchAltCreateRequest = Static<typeof DepositSwitchAltCreateRequestSchema>

export const DepositSwitchAltCreateResponseSchema = Type.Object(
  {
    deposit_switch_id: Type.String({
      description:
        'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'DepositSwitchAltCreateResponse defines the response schema for `/deposit_switch/alt/create`',
  },
)

export type DepositSwitchAltCreateResponse = Static<typeof DepositSwitchAltCreateResponseSchema>

export const DepositSwitchCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    country_code: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('US'), Type.Literal('CA')], {
          description: 'ISO-3166-1 alpha-2 country code standard.',
        }),
        Type.Null(),
      ]),
    ),
    options: Type.Optional(DepositSwitchCreateRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    target_access_token: Type.String({
      description:
        'Access token for the target Item, typically provided in the Import Item response. ',
    }),
    target_account_id: Type.String({
      description:
        "Plaid Account ID that specifies the target bank account. This account will become the recipient for a user's direct deposit.",
    }),
  },
  {
    description:
      'DepositSwitchCreateRequest defines the request schema for `/deposit_switch/create`',
  },
)

export type DepositSwitchCreateRequest = Static<typeof DepositSwitchCreateRequestSchema>

export const DepositSwitchCreateResponseSchema = Type.Object(
  {
    deposit_switch_id: Type.String({
      description:
        'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'DepositSwitchCreateResponse defines the response schema for `/deposit_switch/create`',
  },
)

export type DepositSwitchCreateResponse = Static<typeof DepositSwitchCreateResponseSchema>

export const DepositSwitchGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    deposit_switch_id: Type.String({ description: 'The ID of the deposit switch' }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'DepositSwitchGetRequest defines the request schema for `/deposit_switch/get`' },
)

export type DepositSwitchGetRequest = Static<typeof DepositSwitchGetRequestSchema>

export const DepositSwitchGetResponseSchema = Type.Object(
  {
    account_has_multiple_allocations: Type.Union([
      Type.Boolean({
        description:
          'When `true`, user’s direct deposit goes to multiple banks. When false, user’s direct deposit only goes to the target account. Always `null` if the deposit switch has not been completed.',
      }),
      Type.Null(),
    ]),
    amount_allocated: Type.Union([
      Type.Number({
        description:
          'The dollar amount of direct deposit allocated to the target account. Always `null` if the target account is not allocated an amount or if the deposit switch has not been completed.',
      }),
      Type.Null(),
    ]),
    date_completed: Type.Union([
      Type.String({
        format: 'date',
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was completed. Always `null` if the deposit switch has not been completed.\n',
      }),
      Type.Null(),
    ]),
    date_created: Type.String({
      format: 'date',
      description:
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was created.\n',
    }),
    deposit_switch_id: Type.String({ description: 'The ID of the deposit switch.' }),
    employer_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
        }),
        Type.Null(),
      ]),
    ),
    employer_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
        }),
        Type.Null(),
      ]),
    ),
    institution_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
        }),
        Type.Null(),
      ]),
    ),
    institution_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
        }),
        Type.Null(),
      ]),
    ),
    is_allocated_remainder: Type.Union([
      Type.Boolean({
        description:
          'When `true`, the target account is allocated the remainder of direct deposit after all other allocations have been deducted. When `false`, user’s direct deposit is allocated as a percent or amount. Always `null` if the deposit switch has not been completed.',
      }),
      Type.Null(),
    ]),
    percent_allocated: Type.Union([
      Type.Number({
        description:
          'The percentage of direct deposit allocated to the target account. Always `null` if the target account is not allocated a percentage or if the deposit switch has not been completed or if `is_allocated_remainder` is true.',
      }),
      Type.Null(),
    ]),
    request_id: RequestIDSchema,
    state: Type.Union(
      [
        Type.Literal('initialized'),
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('error'),
      ],
      {
        description:
          "\nThe state, or status, of the deposit switch.\n\n- `initialized` – The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n- `processing` – The deposit switch request has been submitted and is being processed.\n\n- `completed` – The user's employer has fulfilled the deposit switch request.\n\n- `error` – There was an error processing the deposit switch request.",
      },
    ),
    switch_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('instant'), Type.Literal('mail'), Type.Literal('pdf')], {
          description:
            "The method used to make the deposit switch.\n\n- `instant` – User instantly switched their direct deposit to a new or existing bank account by connecting their payroll or employer account.\n\n- `mail` – User requested that Plaid contact their employer by mail to make the direct deposit switch.\n\n- `pdf` – User generated a PDF or email to be sent to their employer with the information necessary to make the deposit switch.'",
        }),
        Type.Null(),
      ]),
    ),
    target_account_id: Type.Union([
      Type.String({
        description: 'The ID of the bank account the direct deposit was switched to.',
      }),
      Type.Null(),
    ]),
    target_item_id: Type.Union([
      Type.String({ description: 'The ID of the Item the direct deposit was switched to.' }),
      Type.Null(),
    ]),
  },
  { description: 'DepositSwitchGetResponse defines the response schema for `/deposit_switch/get`' },
)

export type DepositSwitchGetResponse = Static<typeof DepositSwitchGetResponseSchema>

export const DepositSwitchStateUpdateWebhookSchema = Type.Object(
  {
    deposit_switch_id: Type.Optional(Type.String({ description: 'The ID of the deposit switch.' })),
    environment: Type.Optional(WebhookEnvironmentValuesSchema),
    state: Type.Optional(
      Type.String({
        description:
          "\nThe state, or status, of the deposit switch.\n\n`initialized`: The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n`processing`: The deposit switch request has been submitted and is being processed.\n\n`completed`: The user's employer has fulfilled and completed the deposit switch request.\n\n`error`: There was an error processing the deposit switch request.\n\nFor more information, see the [Deposit Switch API reference](/docs/deposit-switch/reference#deposit_switchget).",
      }),
    ),
    webhook_code: Type.Optional(Type.String({ description: '`"SWITCH_STATE_UPDATE"`' })),
    webhook_type: Type.Optional(Type.String({ description: '`"DEPOSIT_SWITCH"`' })),
  },
  { description: 'Fired when the status of a deposit switch request has changed.' },
)

export type DepositSwitchStateUpdateWebhook = Static<typeof DepositSwitchStateUpdateWebhookSchema>

export const DepositSwitchTokenCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    deposit_switch_id: Type.String({ description: 'The ID of the deposit switch' }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'DepositSwitchTokenCreateRequest defines the request schema for `/deposit_switch/token/create`',
  },
)

export type DepositSwitchTokenCreateRequest = Static<typeof DepositSwitchTokenCreateRequestSchema>

export const DepositSwitchTokenCreateResponseSchema = Type.Object(
  {
    deposit_switch_token: Type.String({
      description: 'Deposit switch token, used to initialize Link for the Deposit Switch product',
    }),
    deposit_switch_token_expiration_time: Type.String({
      description:
        'Expiration time of the token, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'DepositSwitchTokenCreateResponse defines the response schema for `/deposit_switch/token/create`',
  },
)

export type DepositSwitchTokenCreateResponse = Static<typeof DepositSwitchTokenCreateResponseSchema>

export const DepositoryAccountSchema = Type.Object(
  {
    'cash management': Type.String({
      description: 'A cash management account, typically a cash account at a brokerage',
    }),
    cd: Type.String({ description: 'Certificate of deposit account' }),
    checking: Type.String({ description: 'Checking account' }),
    ebt: Type.String({
      description:
        'An Electronic Benefit Transfer (EBT) account, used by certain public assistance programs to distribute funds (US only)',
    }),
    hsa: Type.String({ description: 'Health Savings Account (US only) that can only hold cash' }),
    'money market': Type.String({ description: 'Money market account' }),
    paypal: Type.String({ description: 'PayPal depository account' }),
    prepaid: Type.String({ description: 'Prepaid debit card' }),
    savings: Type.String({ description: 'Savings account' }),
  },
  {
    description:
      'An account type holding cash, in which funds are deposited. Supported products for `depository` accounts are: Auth (`checking` and `savings` types only), Balance, Transactions, Identity, Payment Initiation, and Assets.',
  },
)

export type DepositoryAccount = Static<typeof DepositoryAccountSchema>

export const TransferDiligenceStatusSchema = Type.Union(
  [Type.Literal('under_review'), Type.Literal('approved'), Type.Literal('denied')],
  { description: 'Originator’s diligence status.' },
)

export type TransferDiligenceStatus = Static<typeof TransferDiligenceStatusSchema>

export const DetailedOriginatorSchema = Type.Object(
  {
    client_id: Type.String({ description: 'Originator’s client ID.' }),
    company_name: Type.String(),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  },
  { description: 'Originator and their status.' },
)

export type DetailedOriginator = Static<typeof DetailedOriginatorSchema>

export const DistributionBreakdownSchema = Type.Object(
  {
    account_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the account for the given distribution.' }),
        Type.Null(),
      ]),
    ),
    bank_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the bank that the payment is being deposited to.',
        }),
        Type.Null(),
      ]),
    ),
    current_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The amount distributed to this account.' }),
        Type.Null(),
      ]),
    ),
    current_pay: Type.Optional(PaySchema),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    mask: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The last 2-4 alphanumeric characters of an account's official account number.",
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({
          description: "Type of the account that the paystub was sent to (e.g. 'checking').",
        }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Information about the accounts that the payment was distributed to.' },
)

export type DistributionBreakdown = Static<typeof DistributionBreakdownSchema>

export const DocTypeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('DOCUMENT_TYPE_PAYSTUB'),
    Type.Literal('DOCUMENT_TYPE_BANK_STATEMENT'),
    Type.Literal('DOCUMENT_TYPE_US_TAX_W2'),
    Type.Literal('DOCUMENT_TYPE_US_MILITARY_ERAS'),
    Type.Literal('DOCUMENT_TYPE_US_MILITARY_LES'),
    Type.Literal('DOCUMENT_TYPE_US_MILITARY_CLES'),
    Type.Literal('DOCUMENT_TYPE_GIG'),
    Type.Literal('DOCUMENT_TYPE_NONE'),
    Type.Literal('DOCUMENT_TYPE_US_TAX_1099_MISC'),
    Type.Literal('DOCUMENT_TYPE_US_TAX_1099_K'),
    Type.Literal('DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF'),
  ],
  {
    description:
      'The type of document.\n\n`DOCUMENT_TYPE_PAYSTUB`: A paystub.\n\n`DOCUMENT_TYPE_BANK_STATEMENT`: A bank statement.\n\n`DOCUMENT_TYPE_US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`DOCUMENT_TYPE_US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_CLES`: A Civilian Leave and Earnings Statement (CLES) issued by the US military.\n\n`DOCUMENT_TYPE_GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`DOCUMENT_TYPE_NONE`: Used to indicate that there is no underlying document for the data.\n\n`DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`UNKNOWN`: Document type could not be determined.',
  },
)

export type DocType = Static<typeof DocTypeSchema>

export const DocumentAuthenticityMatchCodeSchema = Type.Union(
  [
    Type.Literal('match'),
    Type.Literal('partial_match'),
    Type.Literal('no_match'),
    Type.Literal('no_data'),
  ],
  {
    description:
      "High level summary of whether the document in the provided image matches the formatting rules and security checks for the associated jurisdiction.\n\nFor example, most identity documents have formatting rules like the following:\n\n\nThe image of the person's face must have a certain contrast in order to highlight skin tone\n\n\nThe subject in the document's image must remove eye glasses and pose in a certain way\n\n\nThe informational fields (name, date of birth, ID number, etc.) must be colored and aligned according to specific rules\n\n\nSecurity features like watermarks and background patterns must be present\n\nSo a `match` status for this field indicates that the document in the provided image seems to conform to the various formatting and security rules associated with the detected document.",
    examples: ['match'],
  },
)

export type DocumentAuthenticityMatchCode = Static<typeof DocumentAuthenticityMatchCodeSchema>

export const DocumentDateOfBirthMatchCodeSchema = Type.Union(
  [Type.Literal('match'), Type.Literal('partial_match'), Type.Literal('no_match')],
  {
    description:
      "A match summary describing the cross comparison between the subject's date of birth, extracted from the document image, and the date of birth they separately provided to the identity verification attempt.",
    examples: ['match'],
  },
)

export type DocumentDateOfBirthMatchCode = Static<typeof DocumentDateOfBirthMatchCodeSchema>

export const ExpirationDateSchema = Type.Union(
  [Type.Literal('not_expired'), Type.Literal('expired'), Type.Literal('no_data')],
  {
    description:
      'A description of whether the associated document was expired when the verification was performed.\n\nNote: In the case where an expiration date is not present on the document or failed to be extracted, this value will be `no_data`.',
    examples: ['not_expired'],
  },
)

export type ExpirationDate = Static<typeof ExpirationDateSchema>

export const IssuingCountrySchema = Type.Union([Type.Literal('match'), Type.Literal('no_match')], {
  description:
    'A binary match indicator specifying whether the country that issued the provided document matches the country that the user separately provided to Plaid.\n\nNote: You can configure whether a `no_match` on `issuing_country` fails the `documentary_verification` by editing your Plaid Template.',
})

export type IssuingCountry = Static<typeof IssuingCountrySchema>

export const DocumentNameMatchCodeSchema = Type.Union(
  [Type.Literal('match'), Type.Literal('partial_match'), Type.Literal('no_match')],
  {
    description:
      "A match summary describing the cross comparison between the subject's name, extracted from the document image, and the name they separately provided to identity verification attempt.",
    examples: ['match'],
  },
)

export type DocumentNameMatchCode = Static<typeof DocumentNameMatchCodeSchema>

export const PhysicalDocumentExtractedDataAnalysisSchema = Type.Union([
  Type.Object(
    {
      date_of_birth: DocumentDateOfBirthMatchCodeSchema,
      expiration_date: ExpirationDateSchema,
      issuing_country: IssuingCountrySchema,
      name: DocumentNameMatchCodeSchema,
    },
    { description: 'Analysis of the data extracted from the submitted document.' },
  ),
  Type.Null(),
])

export type PhysicalDocumentExtractedDataAnalysis = Static<
  typeof PhysicalDocumentExtractedDataAnalysisSchema
>

export const ImageQualitySchema = Type.Union(
  [Type.Literal('high'), Type.Literal('medium'), Type.Literal('low')],
  {
    description:
      'A high level description of the quality of the image the user submitted.\n\nFor example, an image that is blurry, distorted by glare from a nearby light source, or improperly framed might be marked as low or medium quality. Poor quality images are more likely to fail OCR and/or template conformity checks.\n\nNote: By default, Plaid will let a user recapture document images twice before failing the entire session if we attribute the failure to low image quality.',
    examples: ['high'],
  },
)

export type ImageQuality = Static<typeof ImageQualitySchema>

export const DocumentAnalysisSchema = Type.Object(
  {
    authenticity: DocumentAuthenticityMatchCodeSchema,
    extracted_data: PhysicalDocumentExtractedDataAnalysisSchema,
    image_quality: ImageQualitySchema,
  },
  {
    description:
      'High level descriptions of how the associated document was processed. If a document fails verification, the details in the `analysis` object should help clarify why the document was rejected.',
  },
)

export type DocumentAnalysis = Static<typeof DocumentAnalysisSchema>

export const DocumentImageBackSchema = Type.Union([
  Type.String({
    description:
      'Temporary URL that expires after 60 seconds for downloading the original image of the back of the document. Might be null if the back of the document was not collected.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
    ],
  }),
  Type.Null(),
])

export type DocumentImageBack = Static<typeof DocumentImageBackSchema>

export const DocumentImageCroppedBackSchema = Type.Union([
  Type.String({
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the back of the document. Might be null if the back of the document was not collected.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
    ],
  }),
  Type.Null(),
])

export type DocumentImageCroppedBack = Static<typeof DocumentImageCroppedBackSchema>

export const DocumentImageCroppedFrontSchema = Type.Union([
  Type.String({
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the front of the document.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
    ],
  }),
  Type.Null(),
])

export type DocumentImageCroppedFront = Static<typeof DocumentImageCroppedFrontSchema>

export const DocumentImageFaceSchema = Type.Union([
  Type.String({
    description:
      "Temporary URL that expires after 60 seconds for downloading a crop of just the user's face from the document image. Might be null if the document does not contain a face photo.",
    examples: ['https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg'],
  }),
  Type.Null(),
])

export type DocumentImageFace = Static<typeof DocumentImageFaceSchema>

export const DocumentImageFrontSchema = Type.Union([
  Type.String({
    description:
      'Temporary URL that expires after 60 seconds for downloading the uncropped original image of the front of the document.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
    ],
  }),
  Type.Null(),
])

export type DocumentImageFront = Static<typeof DocumentImageFrontSchema>

export const DocumentMetadataSchema = Type.Object(
  {
    doc_id: Type.Optional(
      Type.String({
        description: 'An identifier of the document that is also present in the paystub response.',
      }),
    ),
    doc_type: Type.Optional(DocTypeSchema),
    name: Type.Optional(Type.String({ description: 'The name of the document.' })),
    status: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The processing status of the document.\n\n`PROCESSING_COMPLETE`: The document was successfully processed.\n\n`DOCUMENT_ERROR`: The document could not be processed. Possible causes include: The document was an unacceptable document type such as an offer letter or bank statement, the document image was cropped or blurry, or the document was corrupted.\n\n`UNKNOWN` or `null`: An internal error occured. If this happens repeatedly, contact support or your Plaid account manager.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: "An object representing metadata from the end user's uploaded document." },
)

export type DocumentMetadata = Static<typeof DocumentMetadataSchema>

export const DocumentStatusSchema = Type.Union(
  [Type.Literal('success'), Type.Literal('failed'), Type.Literal('manually_approved')],
  {
    description:
      'An outcome status for this specific document submission. Distinct from the overall `documentary_verification.status` that summarizes the verification outcome from one or more documents.',
    examples: ['success'],
  },
)

export type DocumentStatus = Static<typeof DocumentStatusSchema>

export const PhysicalDocumentCategorySchema = Type.Union(
  [
    Type.Literal('drivers_license'),
    Type.Literal('id_card'),
    Type.Literal('passport'),
    Type.Literal('residence_permit_card'),
    Type.Literal('resident_card'),
  ],
  {
    description:
      "The type of identity document detected in the images provided. Will always be one of the following values:\n\n  `drivers_license` - A driver's license for the associated country\n\n  `id_card` - A general national identification card, distinct from driver's licenses\n\n  `passport` - A passport for the associated country\n\n  `residence_permit_card` - An identity document permitting a foreign citizen to <em>temporarily</em> reside in the associated country\n\n  `resident_card` - An identity document permitting a foreign citizen to <em>permanently</em> reside in the associated country\n\nNote: This value may be different from the ID type that the user selects within Link. For example, if they select \"Driver's License\" but then submit a picture of a passport, this field will say `passport`",
    examples: ['drivers_license'],
  },
)

export type PhysicalDocumentCategory = Static<typeof PhysicalDocumentCategorySchema>

export const ISO8601DateNullableSchema = Type.Union([
  Type.String({
    format: 'date',
    description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
    examples: ['1990-05-29'],
  }),
  Type.Null(),
])

export type ISO8601DateNullable = Static<typeof ISO8601DateNullableSchema>

export const PhysicalDocumentIDNumberSchema = Type.Union([
  Type.String({
    description: "Alpha-numeric ID number extracted via OCR from the user's document image.",
    examples: ['AB123456'],
  }),
  Type.Null(),
])

export type PhysicalDocumentIDNumber = Static<typeof PhysicalDocumentIDNumberSchema>

export const GenericCountryCodeSchema = Type.String({
  minLength: 2,
  description:
    'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
  examples: ['US'],
})

export type GenericCountryCode = Static<typeof GenericCountryCodeSchema>

export const RegionNullableSchema = Type.Union([
  Type.String({
    description:
      'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
    examples: ['IN'],
  }),
  Type.Null(),
])

export type RegionNullable = Static<typeof RegionNullableSchema>

export const PhysicalDocumentExtractedDataSchema = Type.Union([
  Type.Object(
    {
      category: PhysicalDocumentCategorySchema,
      expiration_date: ISO8601DateNullableSchema,
      id_number: PhysicalDocumentIDNumberSchema,
      issuing_country: GenericCountryCodeSchema,
      issuing_region: RegionNullableSchema,
    },
    { description: 'Data extracted from a user-submitted document.' },
  ),
  Type.Null(),
])

export type PhysicalDocumentExtractedData = Static<typeof PhysicalDocumentExtractedDataSchema>

export const PhysicalDocumentImagesSchema = Type.Object(
  {
    cropped_back: DocumentImageCroppedBackSchema,
    cropped_front: DocumentImageCroppedFrontSchema,
    face: DocumentImageFaceSchema,
    original_back: DocumentImageBackSchema,
    original_front: DocumentImageFrontSchema,
  },
  {
    description:
      'URLs for downloading original and cropped images for this document submission. The URLs are designed to only allow downloading, not hot linking, so the URL will only serve the document image for 60 seconds before expiring. The expiration time is 60 seconds after the `GET` request for the associated Identity Verification attempt. A new expiring URL is generated with each request, so you can always rerequest the Identity Verification attempt if one of your URLs expires.',
  },
)

export type PhysicalDocumentImages = Static<typeof PhysicalDocumentImagesSchema>

export const TimestampNullableSchema = Type.Union([
  Type.String({
    format: 'date-time',
    description: 'An ISO8601 formatted timestamp.',
    examples: ['2020-07-24T03:26:02Z'],
  }),
  Type.Null(),
])

export type TimestampNullable = Static<typeof TimestampNullableSchema>

export const DocumentaryVerificationDocumentSchema = Type.Object(
  {
    analysis: DocumentAnalysisSchema,
    attempt: Type.Number({
      description:
        'The `attempt` field begins with 1 and increments with each subsequent document upload.',
      examples: [1],
    }),
    extracted_data: PhysicalDocumentExtractedDataSchema,
    images: PhysicalDocumentImagesSchema,
    redacted_at: TimestampNullableSchema,
    status: DocumentStatusSchema,
  },
  { description: "Images, extracted data, and analysis from a user's identity document" },
)

export type DocumentaryVerificationDocument = Static<typeof DocumentaryVerificationDocumentSchema>

export const DocumentaryVerificationSchema = Type.Union([
  Type.Object(
    {
      documents: Type.Array(DocumentaryVerificationDocumentSchema, {
        description:
          'An array of documents submitted to the `documentary_verification` step. Each entry represents one user submission, where each submission will contain both a front and back image, or just a front image, depending on the document type.\n\nNote: Plaid will automatically let a user submit a new set of document images up to three times if we detect that a previous attempt might have failed due to user error. For example, if the first set of document images are blurry or obscured by glare, the user will be asked to capture their documents again, resulting in at least two separate entries within `documents`. If the overall `documentary_verification` is `failed`, the user has exhausted their retry attempts.',
      }),
      status: Type.String({
        description:
          "The outcome status for the associated Identity Verification attempt's `documentary_verification` step. This field will always have the same value as `steps.documentary_verification`.",
        examples: ['success'],
      }),
    },
    {
      description:
        'Data, images, analysis, and results from the `documentary_verification` step. This field will be `null` unless `steps.documentary_verification` has reached a terminal state of either `success` or `failed`.',
    },
  ),
  Type.Null(),
])

export type DocumentaryVerification = Static<typeof DocumentaryVerificationSchema>

export const EarningsBreakdownCanonicalDescriptionSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('BONUS'),
      Type.Literal('COMMISSION'),
      Type.Literal('OVERTIME'),
      Type.Literal('PAID TIME OFF'),
      Type.Literal('REGULAR PAY'),
      Type.Literal('VACATION'),
      Type.Literal('BASIC ALLOWANCE HOUSING'),
      Type.Literal('BASIC ALLOWANCE SUBSISTENCE'),
      Type.Literal('OTHER'),
    ],
    { description: 'Commonly used term to describe the earning line item.' },
  ),
  Type.Null(),
])

export type EarningsBreakdownCanonicalDescription = Static<
  typeof EarningsBreakdownCanonicalDescriptionSchema
>

export const EarningsBreakdownSchema = Type.Object(
  {
    canonical_description: Type.Optional(EarningsBreakdownCanonicalDescriptionSchema),
    current_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Raw amount of the earning line item.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Description of the earning line item.' }),
        Type.Null(),
      ]),
    ),
    hours: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Number of hours applicable for this earning.' }),
        Type.Null(),
      ]),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Hourly rate applicable for this earning.' }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    ytd_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The year-to-date amount of the deduction.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing the earnings line items for the pay period.' },
)

export type EarningsBreakdown = Static<typeof EarningsBreakdownSchema>

export const EarningsTotalSchema = Type.Object(
  {
    current_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total amount of the earnings for this pay period' }),
        Type.Null(),
      ]),
    ),
    current_pay: Type.Optional(PaySchema),
    hours: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total number of hours worked for this pay period' }),
        Type.Null(),
      ]),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    ytd_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The total year-to-date amount of the earnings' }),
        Type.Null(),
      ]),
    ),
    ytd_pay: Type.Optional(PaySchema),
  },
  {
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  },
)

export type EarningsTotal = Static<typeof EarningsTotalSchema>

export const EarningsSchema = Type.Object(
  {
    breakdown: Type.Optional(Type.Array(EarningsBreakdownSchema)),
    subtotals: Type.Optional(Type.Array(EarningsTotalSchema, { deprecated: true })),
    total: Type.Optional(EarningsTotalSchema),
    totals: Type.Optional(Type.Array(EarningsTotalSchema, { deprecated: true })),
  },
  {
    description:
      'An object representing both a breakdown of earnings on a paystub and the total earnings.',
  },
)

export type Earnings = Static<typeof EarningsSchema>

export const EmailAddressNullableSchema = Type.Union([
  Type.String({
    format: 'email',
    description: 'A valid email address.',
    examples: ['user@example.com'],
  }),
  Type.Null(),
])

export type EmailAddressNullable = Static<typeof EmailAddressNullableSchema>

export const PaystubAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([Type.String({ description: 'The full city name.' }), Type.Null()]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ISO 3166-1 alpha-2 country code.' }),
        Type.Null(),
      ]),
    ),
    line1: Type.Optional(
      Type.Union([
        Type.String({ description: 'Street address line 1.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    line2: Type.Optional(
      Type.Union([
        Type.String({ description: 'Street address line 2.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    postal_code: Type.Optional(
      Type.Union([Type.String({ description: 'The postal code of the address.' }), Type.Null()]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region or state\nExample: `"NC"`' }),
        Type.Null(),
      ]),
    ),
    state_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region or state\nExample: `"NC"`', deprecated: true }),
        Type.Null(),
      ]),
    ),
    street: Type.Optional(
      Type.Union([Type.String({ description: 'The full street address.' }), Type.Null()]),
    ),
  },
  { description: 'Address on the paystub' },
)

export type PaystubAddress = Static<typeof PaystubAddressSchema>

export const TaxpayerIDSchema = Type.Object(
  {
    id_mask: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID' }),
        Type.Null(),
      ]),
    ),
    id_type: Type.Optional(
      Type.Union([Type.String({ description: "Type of ID, e.g. 'SSN'" }), Type.Null()]),
    ),
    last_4_digits: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 4,
          maxLength: 4,
          description: 'Last 4 digits of unique number of ID.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Taxpayer ID of the individual receiving the paystub.' },
)

export type TaxpayerID = Static<typeof TaxpayerIDSchema>

export const EmployeeSchema = Type.Object(
  {
    address: PaystubAddressSchema,
    marital_status: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Marital status of the employee - either `single` or `married`.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Union([Type.String({ description: 'The name of the employee.' }), Type.Null()]),
    taxpayer_id: Type.Optional(TaxpayerIDSchema),
  },
  { description: 'Data about the employee.' },
)

export type Employee = Static<typeof EmployeeSchema>

export const VerificationStatusSchema = Type.Union(
  [
    Type.Literal('VERIFIED'),
    Type.Literal('UNVERIFIED'),
    Type.Literal('NEEDS_INFO'),
    Type.Literal('UNABLE_TO_VERIFY'),
    Type.Literal('UNKNOWN'),
  ],
  {
    description:
      'The verification status. One of the following:\n\n`"VERIFIED"`: The information was successfully verified.\n\n`"UNVERIFIED"`: The verification has not yet been performed.\n\n`"NEEDS_INFO"`: The verification was attempted but could not be completed due to missing information.\n\n"`UNABLE_TO_VERIFY`": The verification was performed and the information could not be verified.\n\n`"UNKNOWN"`: The verification status is unknown.',
  },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const IncomeSummaryFieldStringSchema = Type.Union([
  Type.Object(
    {
      value: Type.String({ description: 'The value of the field.' }),
      verification_status: VerificationStatusSchema,
    },
    { description: 'Data about the income summary' },
  ),
  Type.Null(),
])

export type IncomeSummaryFieldString = Static<typeof IncomeSummaryFieldStringSchema>

export const EmployeeIncomeSummaryFieldStringSchema = Type.Intersect(
  [IncomeSummaryFieldStringSchema, Type.Any()],
  { description: 'The name of the employee, as reported on the paystub.' },
)

export type EmployeeIncomeSummaryFieldString = Static<typeof EmployeeIncomeSummaryFieldStringSchema>

export const EmployerSchema = Type.Object(
  {
    address: AddressDataNullableSchema,
    confidence_score: Type.Number({
      description:
        "A number from 0 to 1 indicating Plaid's level of confidence in the pairing between the employer and the institution (not yet implemented).",
    }),
    employer_id: Type.String({ description: "Plaid's unique identifier for the employer." }),
    name: Type.String({ description: 'The name of the employer' }),
  },
  { description: 'Data about the employer.' },
)

export type Employer = Static<typeof EmployerSchema>

export const EmployerIncomeSummaryFieldStringSchema = Type.Intersect(
  [IncomeSummaryFieldStringSchema, Type.Any()],
  { description: 'The name of the employer, as reported on the paystub.' },
)

export type EmployerIncomeSummaryFieldString = Static<typeof EmployerIncomeSummaryFieldStringSchema>

export const EmployerVerificationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of employer.' }), Type.Null()]),
    ),
  },
  { description: 'An object containing employer data.' },
)

export type EmployerVerification = Static<typeof EmployerVerificationSchema>

export const EmployersSearchRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    products: Type.Array(Type.String(), {
      description:
        'The Plaid products the returned employers should support. Currently, this field must be set to `"deposit_switch"`.',
    }),
    query: Type.String({ description: 'The employer name to be searched for.' }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'EmployersSearchRequest defines the request schema for `/employers/search`.' },
)

export type EmployersSearchRequest = Static<typeof EmployersSearchRequestSchema>

export const EmployersSearchResponseSchema = Type.Object(
  {
    employers: Type.Array(EmployerSchema, {
      description: 'A list of employers matching the search criteria.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'EmployersSearchResponse defines the response schema for `/employers/search`.' },
)

export type EmployersSearchResponse = Static<typeof EmployersSearchResponseSchema>

export const EmploymentDetailsSchema = Type.Object(
  {
    annual_salary: Type.Optional(PaySchema),
    hire_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date on which the employee was hired, in the YYYY-MM-DD format.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description: 'An object representing employment details found on a paystub.',
    deprecated: true,
  },
)

export type EmploymentDetails = Static<typeof EmploymentDetailsSchema>

export const EmploymentSourceTypeSchema = Type.Union(
  [Type.Literal('bank'), Type.Literal('payroll')],
  { description: 'The types of source employment data that users should be able to share' },
)

export type EmploymentSourceType = Static<typeof EmploymentSourceTypeSchema>

export const PlatformIdsSchema = Type.Object(
  {
    employee_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of an employee as given by their employer' }),
        Type.Null(),
      ]),
    ),
    payroll_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of an employee as given by their payroll' }),
        Type.Null(),
      ]),
    ),
    position_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the position of the employee' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object containing a set of ids related to an employee' },
)

export type PlatformIds = Static<typeof PlatformIdsSchema>

export const EmploymentVerificationStatusSchema = Type.Union([
  Type.Union(
    [Type.Literal('EMPLOYMENT_STATUS_ACTIVE'), Type.Literal('EMPLOYMENT_STATUS_INACTIVE')],
    { description: 'Current employment status.' },
  ),
  Type.Null(),
])

export type EmploymentVerificationStatus = Static<typeof EmploymentVerificationStatusSchema>

export const EmploymentVerificationSchema = Type.Object(
  {
    employer: Type.Optional(EmployerVerificationSchema),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
        }),
        Type.Null(),
      ]),
    ),
    platform_ids: Type.Optional(PlatformIdsSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(EmploymentVerificationStatusSchema),
    title: Type.Optional(
      Type.Union([Type.String({ description: 'Current title of employee.' }), Type.Null()]),
    ),
  },
  { description: 'An object containing proof of employment data for an individual' },
)

export type EmploymentVerification = Static<typeof EmploymentVerificationSchema>

export const EmploymentVerificationGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'EmploymentVerificationGetRequest defines the request schema for `/employment/verification/get`.',
  },
)

export type EmploymentVerificationGetRequest = Static<typeof EmploymentVerificationGetRequestSchema>

export const EmploymentVerificationGetResponseSchema = Type.Object(
  {
    employments: Type.Array(EmploymentVerificationSchema, {
      description: 'A list of employment verification summaries.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'EmploymentVerificationGetResponse defines the response schema for `/employment/verification/get`.',
  },
)

export type EmploymentVerificationGetResponse = Static<
  typeof EmploymentVerificationGetResponseSchema
>

export const WatchlistScreeningDocumentValueSchema = Type.String({
  minLength: 4,
  description: 'The numeric or alphanumeric identifier associated with this document.',
  examples: ['C31195855'],
})

export type WatchlistScreeningDocumentValue = Static<typeof WatchlistScreeningDocumentValueSchema>

export const EntityDocumentTypeSchema = Type.Union(
  [
    Type.Literal('bik'),
    Type.Literal('business_number'),
    Type.Literal('imo'),
    Type.Literal('other'),
    Type.Literal('swift'),
    Type.Literal('tax_id'),
  ],
  {
    description:
      'The kind of official document represented by this object.\n\n`bik` - Russian bank code\n\n`business_number` - A number that uniquely identifies the business within a category of businesses\n\n`imo` - Number assigned to the entity by the International Maritime Organization\n\n`other` - Any document not covered by other categories\n\n`swift` - Number identifying a bank and branch.\n\n`tax_id` - Identification issued for the purpose of collecting taxes',
    examples: ['swift'],
  },
)

export type EntityDocumentType = Static<typeof EntityDocumentTypeSchema>

export const EntityDocumentSchema = Type.Object(
  { number: WatchlistScreeningDocumentValueSchema, type: EntityDocumentTypeSchema },
  {
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  },
)

export type EntityDocument = Static<typeof EntityDocumentSchema>

export const MatchSummaryCodeSchema = Type.Union(
  [
    Type.Literal('match'),
    Type.Literal('partial_match'),
    Type.Literal('no_match'),
    Type.Literal('no_data'),
    Type.Literal('no_input'),
  ],
  {
    description:
      'An enum indicating the match type between data provided by user and data checked against an external data source.\n\n\n`match` indicates that the provided input data was a strong match against external data.\n\n`partial_match` indicates the data approximately matched against external data. For example, "Knope" vs. "Knope-Wyatt" for last name.\n\n`no_match` indicates that Plaid was able to perform a check against an external data source and it did not match the provided input data.\n\n`no_data` indicates that Plaid was unable to find external data to compare against the provided input data.\n\n`no_input` indicates that Plaid was unable to perform a check because no information was provided for this field by the end user.',
    examples: ['match'],
  },
)

export type MatchSummaryCode = Static<typeof MatchSummaryCodeSchema>

export const EntityScreeningHitAnalysisSchema = Type.Object(
  {
    documents: Type.Optional(MatchSummaryCodeSchema),
    email_addresses: Type.Optional(MatchSummaryCodeSchema),
    locations: Type.Optional(MatchSummaryCodeSchema),
    names: Type.Optional(MatchSummaryCodeSchema),
    phone_numbers: Type.Optional(MatchSummaryCodeSchema),
    search_terms_version: Type.Number({
      description:
        "The version of the entity screening's `search_terms` that were compared when the entity screening hit was added. entity screening hits are immutable once they have been reviewed. If changes are detected due to updates to the entity screening's `search_terms`, the associated entity program, or the list's source data prior to review, the entity screening hit will be updated to reflect those changes.",
      examples: [1],
    }),
    urls: Type.Optional(MatchSummaryCodeSchema),
  },
  {
    description:
      'Analysis information describing why a screening hit matched the provided entity information',
  },
)

export type EntityScreeningHitAnalysis = Static<typeof EntityScreeningHitAnalysisSchema>

export const MatchSummarySchema = Type.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Summary object reflecting the match result of the associated data' },
)

export type MatchSummary = Static<typeof MatchSummarySchema>

export const EntityScreeningHitDocumentsItemsSchema = Type.Object(
  { analysis: Type.Optional(MatchSummarySchema), data: Type.Optional(EntityDocumentSchema) },
  { description: 'Analyzed documents for the associated hit' },
)

export type EntityScreeningHitDocumentsItems = Static<typeof EntityScreeningHitDocumentsItemsSchema>

export const EntityScreeningHitEmailsSchema = Type.Object(
  { email_address: EmailAddressSchema },
  { description: 'Email address information for the associated entity watchlist hit' },
)

export type EntityScreeningHitEmails = Static<typeof EntityScreeningHitEmailsSchema>

export const EntityScreeningHitEmailsItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(EntityScreeningHitEmailsSchema),
  },
  { description: 'Analyzed emails for the associated hit' },
)

export type EntityScreeningHitEmailsItems = Static<typeof EntityScreeningHitEmailsItemsSchema>

export const WatchlistScreeningHitLocationsSchema = Type.Object(
  {
    country: GenericCountryCodeSchema,
    full: Type.String({
      description:
        'The full location string, potentially including elements like street, city, postal codes and country codes. Note that this is not necessarily a complete or well-formatted address.',
      examples: ['Florida, US'],
    }),
  },
  { description: 'Location information for the associated individual watchlist hit' },
)

export type WatchlistScreeningHitLocations = Static<typeof WatchlistScreeningHitLocationsSchema>

export const GenericScreeningHitLocationItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(WatchlistScreeningHitLocationsSchema),
  },
  { description: 'Analyzed location information for the associated hit' },
)

export type GenericScreeningHitLocationItems = Static<typeof GenericScreeningHitLocationItemsSchema>

export const WeakAliasDeterminationSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('source'), Type.Literal('plaid')],
  {
    description:
      'Names that are explicitly marked as low quality either by their `source` list, or by `plaid` by a series of additional checks done by Plaid. Plaid does not ever surface a hit as a result of a weak name alone. If a name has no quality issues, this value will be `none`.',
    examples: ['none'],
  },
)

export type WeakAliasDetermination = Static<typeof WeakAliasDeterminationSchema>

export const EntityScreeningHitNamesSchema = Type.Object(
  {
    full: Type.String({ description: 'The full name of the entity.', examples: ['Al Qaida'] }),
    is_primary: Type.Boolean({
      description:
        'Primary names are those most commonly used to refer to this entity. Only one name will ever be marked as primary.',
      examples: [false],
    }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  },
  { description: 'Name information for the associated entity watchlist hit' },
)

export type EntityScreeningHitNames = Static<typeof EntityScreeningHitNamesSchema>

export const EntityScreeningHitNamesItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(EntityScreeningHitNamesSchema),
  },
  { description: 'Analyzed names for the associated hit' },
)

export type EntityScreeningHitNamesItems = Static<typeof EntityScreeningHitNamesItemsSchema>

export const WatchlistScreeningPhoneNumberSchema = Type.String({
  description: 'A phone number in E.164 format.',
  examples: ['+14025671234'],
})

export type WatchlistScreeningPhoneNumber = Static<typeof WatchlistScreeningPhoneNumberSchema>

export const PhoneTypeSchema = Type.Union([Type.Literal('phone'), Type.Literal('fax')], {
  description: 'An enum indicating whether a phone number is a phone line or a fax line.',
})

export type PhoneType = Static<typeof PhoneTypeSchema>

export const EntityScreeningHitPhoneNumbersSchema = Type.Object(
  { phone_number: WatchlistScreeningPhoneNumberSchema, type: PhoneTypeSchema },
  { description: 'Phone number information associated with the entity screening hit' },
)

export type EntityScreeningHitPhoneNumbers = Static<typeof EntityScreeningHitPhoneNumbersSchema>

export const EntityScreeningHitsPhoneNumberItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(EntityScreeningHitPhoneNumbersSchema),
  },
  { description: 'Analyzed phone numbers for the associated hit' },
)

export type EntityScreeningHitsPhoneNumberItems = Static<
  typeof EntityScreeningHitsPhoneNumberItemsSchema
>

export const URLSchema = Type.String({
  format: 'uri',
  description: "An 'http' or 'https' URL (must begin with either of those).",
  examples: ['https://example.com'],
})

export type URL = Static<typeof URLSchema>

export const EntityScreeningHitUrlsSchema = Type.Object(
  { url: URLSchema },
  { description: 'URLs associated with the entity screening hit' },
)

export type EntityScreeningHitUrls = Static<typeof EntityScreeningHitUrlsSchema>

export const EntityScreeningHitUrlsItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(EntityScreeningHitUrlsSchema),
  },
  { description: 'Analyzed URLs for the associated hit' },
)

export type EntityScreeningHitUrlsItems = Static<typeof EntityScreeningHitUrlsItemsSchema>

export const EntityScreeningHitDataSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(EntityScreeningHitDocumentsItemsSchema, {
        description: 'Documents associated with the watchlist hit',
      }),
    ),
    email_addresses: Type.Optional(
      Type.Array(EntityScreeningHitEmailsItemsSchema, {
        description: 'Email addresses associated with the watchlist hit',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GenericScreeningHitLocationItemsSchema, {
        description: 'Locations associated with the watchlist hit',
      }),
    ),
    names: Type.Optional(
      Type.Array(EntityScreeningHitNamesItemsSchema, {
        description: 'Names associated with the watchlist hit',
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(EntityScreeningHitsPhoneNumberItemsSchema, {
        description: 'Phone numbers associated with the watchlist hit',
      }),
    ),
    urls: Type.Optional(
      Type.Array(EntityScreeningHitUrlsItemsSchema, {
        description: 'URLs associated with the watchlist hit',
      }),
    ),
  },
  { description: 'Information associated with the entity watchlist hit' },
)

export type EntityScreeningHitData = Static<typeof EntityScreeningHitDataSchema>

export const EntityScreeningStatusUpdatedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    screening_id: Type.String({ description: 'The ID of the associated screening.' }),
    webhook_code: Type.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: Type.String({ description: '`ENTITY_SCREENING`' }),
  },
  {
    description:
      'Fired when an entity screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  },
)

export type EntityScreeningStatusUpdatedWebhook = Static<
  typeof EntityScreeningStatusUpdatedWebhookSchema
>

export const EntityWatchlistCodeSchema = Type.Union(
  [
    Type.Literal('CA_CON'),
    Type.Literal('EU_CON'),
    Type.Literal('IZ_SOE'),
    Type.Literal('IZ_UNC'),
    Type.Literal('IZ_WBK'),
    Type.Literal('US_CAP'),
    Type.Literal('US_FSE'),
    Type.Literal('US_MBS'),
    Type.Literal('US_SDN'),
    Type.Literal('US_SSI'),
    Type.Literal('US_CMC'),
    Type.Literal('US_UVL'),
    Type.Literal('AU_CON'),
    Type.Literal('UK_HMC'),
  ],
  {
    description: 'Shorthand identifier for a specific screening list for entities.',
    examples: ['EU_CON'],
  },
)

export type EntityWatchlistCode = Static<typeof EntityWatchlistCodeSchema>

export const SourceSchema = Type.Union(
  [Type.Literal('dashboard'), Type.Literal('link'), Type.Literal('api'), Type.Literal('system')],
  {
    description:
      'A type indicating whether a dashboard user, an API-based user, or Plaid last touched this object.',
  },
)

export type Source = Static<typeof SourceSchema>

export const WatchlistScreeningAuditTrailSchema = Type.Object(
  {
    dashboard_user_id: DashboardUserIDNullableSchema,
    source: SourceSchema,
    timestamp: TimestampSchema,
  },
  {
    description:
      'Information about the last change made to the parent object specifying what caused the change as well as when it occurred.',
  },
)

export type WatchlistScreeningAuditTrail = Static<typeof WatchlistScreeningAuditTrailSchema>

export const EntityWatchlistProgramIDSchema = Type.String({
  description: 'ID of the associated entity program.',
  examples: ['entprg_2eRPsDnL66rZ7H'],
})

export type EntityWatchlistProgramID = Static<typeof EntityWatchlistProgramIDSchema>

export const ProgramArchivedSchema = Type.Boolean({
  description:
    'Archived programs are read-only and cannot screen new customers nor participate in ongoing monitoring.',
  examples: [false],
})

export type ProgramArchived = Static<typeof ProgramArchivedSchema>

export const EntityWatchlistScreeningProgramNameSchema = Type.String({
  minLength: 1,
  description:
    'A name for the entity program to define its purpose. For example, "High Risk Organizations" or "Applicants".',
  examples: ['Sample Program'],
})

export type EntityWatchlistScreeningProgramName = Static<
  typeof EntityWatchlistScreeningProgramNameSchema
>

export const ProgramNameSensitivitySchema = Type.Union(
  [Type.Literal('coarse'), Type.Literal('balanced'), Type.Literal('strict'), Type.Literal('exact')],
  {
    description:
      'The valid name matching sensitivity configurations for a screening program. Note that while certain matching techniques may be more prevalent on less strict settings, all matching algorithms are enabled for every sensitivity.\n\n`coarse` - See more potential matches. This sensitivity will see more broad phonetic matches across alphabets that make missing a potential hit very unlikely. This setting is noisier and will require more manual review.\n\n`balanced` - A good default for most companies. This sensitivity is balanced to show high quality hits with reduced noise.\n\n`strict` - Aggressive false positive reduction. This sensitivity will require names to be more similar than `coarse` and `balanced` settings, relying less on phonetics, while still accounting for character transpositions, missing tokens, and other common permutations.\n\n`exact` - Matches must be nearly exact. This sensitivity will only show hits with exact or nearly exact name matches with only basic correction such as extraneous symbols and capitalization. This setting is generally not recommended unless you have a very specific use case.',
    examples: ['balanced'],
  },
)

export type ProgramNameSensitivity = Static<typeof ProgramNameSensitivitySchema>

export const EntityWatchlistProgramSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: Type.Boolean({
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
      examples: [true],
    }),
    lists_enabled: Type.Array(EntityWatchlistCodeSchema, {
      uniqueItems: true,
      description: 'Watchlists enabled for the associated program',
      examples: [['EU_CON']],
    }),
    name: EntityWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  },
  {
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  },
)

export type EntityWatchlistProgram = Static<typeof EntityWatchlistProgramSchema>

export const EntityWatchlistScreeningIDSchema = Type.String({
  description: 'ID of the associated entity screening.',
  examples: ['entscr_52xR9LKo77r1Np'],
})

export type EntityWatchlistScreeningID = Static<typeof EntityWatchlistScreeningIDSchema>

export const GenericCountryCodeNullableSchema = Type.Union([
  Type.String({
    minLength: 2,
    description:
      'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
    examples: ['US'],
  }),
  Type.Null(),
])

export type GenericCountryCodeNullable = Static<typeof GenericCountryCodeNullableSchema>

export const WatchlistScreeningDocumentValueNullableSchema = Type.Union([
  Type.String({
    minLength: 4,
    description: 'The numeric or alphanumeric identifier associated with this document.',
    examples: ['C31195855'],
  }),
  Type.Null(),
])

export type WatchlistScreeningDocumentValueNullable = Static<
  typeof WatchlistScreeningDocumentValueNullableSchema
>

export const EntityWatchlistScreeningNameSchema = Type.String({
  minLength: 1,
  description: 'The name of the organization being screened.',
  examples: ['Al-Qaida'],
})

export type EntityWatchlistScreeningName = Static<typeof EntityWatchlistScreeningNameSchema>

export const WatchlistScreeningPhoneNumberNullableSchema = Type.Union([
  Type.String({ description: 'A phone number in E.164 format.', examples: ['+14025671234'] }),
  Type.Null(),
])

export type WatchlistScreeningPhoneNumberNullable = Static<
  typeof WatchlistScreeningPhoneNumberNullableSchema
>

export const URLNullableSchema = Type.Union([
  Type.String({
    format: 'uri',
    description: "An 'http' or 'https' URL (must begin with either of those).",
    examples: ['https://example.com'],
  }),
  Type.Null(),
])

export type URLNullable = Static<typeof URLNullableSchema>

export const EntityWatchlistScreeningSearchTermsSchema = Type.Object(
  {
    country: GenericCountryCodeNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    email_address: EmailAddressNullableSchema,
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: WatchlistScreeningPhoneNumberNullableSchema,
    url: URLNullableSchema,
    version: Type.Number({
      description:
        'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
      examples: [1],
    }),
  },
  { description: 'Search terms associated with an entity used for searching against watchlists' },
)

export type EntityWatchlistScreeningSearchTerms = Static<
  typeof EntityWatchlistScreeningSearchTermsSchema
>

export const WatchlistScreeningStatusSchema = Type.Union(
  [Type.Literal('rejected'), Type.Literal('pending_review'), Type.Literal('cleared')],
  {
    description:
      'A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared.',
    examples: ['cleared'],
  },
)

export type WatchlistScreeningStatus = Static<typeof WatchlistScreeningStatusSchema>

export const EntityWatchlistScreeningSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  },
)

export type EntityWatchlistScreening = Static<typeof EntityWatchlistScreeningSchema>

export const EntityWatchlistScreeningHitIDSchema = Type.String({
  description: 'ID of the associated entity screening hit.',
  examples: ['enthit_52xR9LKo77r1Np'],
})

export type EntityWatchlistScreeningHitID = Static<typeof EntityWatchlistScreeningHitIDSchema>

export const InternalUIDSchema = Type.String({
  description:
    'A universal identifier for a watchlist individual that is stable across searches and updates.',
  examples: ['uid_3NggckTimGSJHS'],
})

export type InternalUID = Static<typeof InternalUIDSchema>

export const WatchlistScreeningHitStatusSchema = Type.Union(
  [Type.Literal('confirmed'), Type.Literal('pending_review'), Type.Literal('dismissed')],
  {
    description:
      'The current state of review. All watchlist screening hits begin in a `pending_review` state but can be changed by creating a review. When a hit is in the `pending_review` state, it will always show the latest version of the watchlist data Plaid has available and be compared against the latest customer information saved in the watchlist screening. Once a hit has been marked as `confirmed` or `dismissed` it will no longer be updated so that the state is as it was when the review was first conducted.',
    examples: ['pending_review'],
  },
)

export type WatchlistScreeningHitStatus = Static<typeof WatchlistScreeningHitStatusSchema>

export const SourceUIDSchema = Type.Union([
  Type.String({
    minLength: 1,
    description:
      'The identifier provided by the source sanction or watchlist. When one is not provided by the source, this is `null`.',
    examples: ['26192ABC'],
  }),
  Type.Null(),
])

export type SourceUID = Static<typeof SourceUIDSchema>

export const EntityWatchlistScreeningHitSchema = Type.Object(
  {
    analysis: Type.Optional(EntityScreeningHitAnalysisSchema),
    data: Type.Optional(EntityScreeningHitDataSchema),
    first_active: TimestampSchema,
    historical_since: TimestampNullableSchema,
    id: EntityWatchlistScreeningHitIDSchema,
    inactive_since: TimestampNullableSchema,
    list_code: EntityWatchlistCodeSchema,
    plaid_uid: InternalUIDSchema,
    review_status: WatchlistScreeningHitStatusSchema,
    source_uid: SourceUIDSchema,
  },
  { description: 'Data from a government watchlist that has been attached to the screening.' },
)

export type EntityWatchlistScreeningHit = Static<typeof EntityWatchlistScreeningHitSchema>

export const ReviewCommentSchema = Type.Union([
  Type.String({
    minLength: 1,
    description: 'A comment submitted by a team member as part of reviewing a watchlist screening.',
    examples: ['These look like legitimate matches, rejecting the customer.'],
  }),
  Type.Null(),
])

export type ReviewComment = Static<typeof ReviewCommentSchema>

export const EntityWatchlistScreeningReviewIDSchema = Type.String({
  description: 'ID of the associated entity review.',
  examples: ['entrev_aCLNRxK3UVzn2r'],
})

export type EntityWatchlistScreeningReviewID = Static<typeof EntityWatchlistScreeningReviewIDSchema>

export const EntityWatchlistScreeningReviewSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: EntityWatchlistScreeningReviewIDSchema,
  },
  {
    description:
      'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export type EntityWatchlistScreeningReview = Static<typeof EntityWatchlistScreeningReviewSchema>

export const EntityWatchlistSearchTermsSchema = Type.Object(
  {
    country: Type.Optional(GenericCountryCodeNullableSchema),
    document_number: Type.Optional(WatchlistScreeningDocumentValueNullableSchema),
    email_address: Type.Optional(EmailAddressNullableSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: Type.Optional(WatchlistScreeningPhoneNumberNullableSchema),
    url: Type.Optional(URLNullableSchema),
  },
  { description: 'Search inputs for creating an entity watchlist screening' },
)

export type EntityWatchlistSearchTerms = Static<typeof EntityWatchlistSearchTermsSchema>

export const RecipientBACSSchema = Type.Union([
  Type.Object(
    {
      account: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description: 'The account number of the account. Maximum of 10 characters.',
        }),
      ),
      sort_code: Type.Optional(
        Type.String({
          minLength: 6,
          maxLength: 6,
          description: 'The 6-character sort code of the account.',
        }),
      ),
    },
    {
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if you need to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  Type.Null(),
])

export type RecipientBACS = Static<typeof RecipientBACSSchema>

export const PaymentInitiationOptionalRestrictionBacsSchema = Type.Union([
  Type.Intersect([RecipientBACSSchema, Type.Any()], {
    description:
      'An optional object used to restrict the accounts used for payments. If provided, the end user will be able to send payments only from the specified bank account.',
  }),
  Type.Null(),
])

export type PaymentInitiationOptionalRestrictionBacs = Static<
  typeof PaymentInitiationOptionalRestrictionBacsSchema
>

export const ExternalPaymentInitiationConsentOptionsSchema = Type.Union([
  Type.Object(
    {
      bacs: Type.Optional(PaymentInitiationOptionalRestrictionBacsSchema),
      iban: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 15,
            maxLength: 34,
            description:
              "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to set up payment consent using only the specified bank account.",
          }),
          Type.Null(),
        ]),
      ),
      request_refund_details: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
          }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'Additional payment consent options' },
  ),
  Type.Null(),
])

export type ExternalPaymentInitiationConsentOptions = Static<
  typeof ExternalPaymentInitiationConsentOptionsSchema
>

export const PaymentSchemeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('LOCAL_DEFAULT'),
      Type.Literal('LOCAL_INSTANT'),
      Type.Literal('SEPA_CREDIT_TRANSFER'),
      Type.Literal('SEPA_CREDIT_TRANSFER_INSTANT'),
    ],
    {
      description:
        'Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). Using unsupported values will result in a failed payment.\n\n`LOCAL_DEFAULT`: The default payment scheme for the selected market and currency will be used.\n\n`LOCAL_INSTANT`: The instant payment scheme for the selected market and currency will be used (if applicable). Fees may be applied by the institution. If the market does not support an Instant Scheme (e.g. Denmark), the default in the region will be used.\n\n`SEPA_CREDIT_TRANSFER`: The standard payment to a beneficiary within the SEPA area.\n\n`SEPA_CREDIT_TRANSFER_INSTANT`: Instant payment within the SEPA area. May involve additional fees and may not be available at some banks.',
    },
  ),
  Type.Null(),
])

export type PaymentScheme = Static<typeof PaymentSchemeSchema>

export const ExternalPaymentOptionsSchema = Type.Union([
  Type.Object(
    {
      bacs: Type.Optional(PaymentInitiationOptionalRestrictionBacsSchema),
      iban: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 15,
            maxLength: 34,
            description:
              "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to send payments only from the specified bank account.",
          }),
          Type.Null(),
        ]),
      ),
      request_refund_details: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
          }),
          Type.Null(),
        ]),
      ),
      scheme: Type.Optional(PaymentSchemeSchema),
    },
    { description: 'Additional payment options' },
  ),
  Type.Null(),
])

export type ExternalPaymentOptions = Static<typeof ExternalPaymentOptionsSchema>

export const RecipientBACSNullableSchema = Type.Union([
  Type.Intersect(
    [
      RecipientBACSSchema,
      Type.Any({ description: "The account number and sort code of the recipient's account." }),
    ],
    {
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  Type.Null(),
])

export type RecipientBACSNullable = Static<typeof RecipientBACSNullableSchema>

export const ExternalPaymentRefundDetailsSchema = Type.Union([
  Type.Object(
    {
      bacs: RecipientBACSNullableSchema,
      iban: Type.Union([
        Type.String({
          description: 'The International Bank Account Number (IBAN) for the account.',
        }),
        Type.Null(),
      ]),
      name: Type.String({ description: 'The name of the account holder.' }),
    },
    { description: 'Details about external payment refund' },
  ),
  Type.Null(),
])

export type ExternalPaymentRefundDetails = Static<typeof ExternalPaymentRefundDetailsSchema>

export const PaymentScheduleIntervalSchema = Type.Union(
  [Type.Literal('WEEKLY'), Type.Literal('MONTHLY')],
  { description: 'The frequency interval of the payment.' },
)

export type PaymentScheduleInterval = Static<typeof PaymentScheduleIntervalSchema>

export const ExternalPaymentScheduleBaseSchema = Type.Union([
  Type.Object(
    {
      adjusted_start_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`.',
          }),
          Type.Null(),
        ]),
      ),
      end_date: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`.\nIf the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
          }),
          Type.Null(),
        ]),
      ),
      interval: Type.Optional(PaymentScheduleIntervalSchema),
      interval_execution_day: Type.Optional(
        Type.Integer({
          description:
            'The day of the interval on which to schedule the payment.\n\nIf the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday).\n\nIf the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make the payment on. Integers from 1 to 28 can be used to make a payment on that day of the month. Negative integers from -1 to -5 can be used to make a payment relative to the end of the month. To make a payment on the last day of the month, use -1; to make the payment on the second-to-last day, use -2, and so on.',
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          format: 'date',
          description:
            'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
        }),
      ),
    },
    {
      description:
        'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
    },
  ),
  Type.Null(),
])

export type ExternalPaymentScheduleBase = Static<typeof ExternalPaymentScheduleBaseSchema>

export const ExternalPaymentScheduleGetSchema = Type.Union([
  Type.Intersect([ExternalPaymentScheduleBaseSchema, Type.Object({})], {
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  }),
  Type.Null(),
])

export type ExternalPaymentScheduleGet = Static<typeof ExternalPaymentScheduleGetSchema>

export const ExternalPaymentScheduleRequestSchema = Type.Intersect(
  [ExternalPaymentScheduleBaseSchema, Type.Object({})],
  {
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  },
)

export type ExternalPaymentScheduleRequest = Static<typeof ExternalPaymentScheduleRequestSchema>

export const FDXContentTypesSchema = Type.Union(
  [
    Type.Literal('application/pdf'),
    Type.Literal('image/gif'),
    Type.Literal('image/jpeg'),
    Type.Literal('image/tiff'),
    Type.Literal('image/png'),
    Type.Literal('application/json'),
  ],
  { description: 'Types of document formats. (Suggested values)' },
)

export type FDXContentTypes = Static<typeof FDXContentTypesSchema>

export const FDXFiAttributeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of attribute' })),
    value: Type.Optional(Type.String({ description: 'Value of attribute' })),
  },
  { description: 'Financial Institution provider-specific attribute' },
)

export type FDXFiAttribute = Static<typeof FDXFiAttributeSchema>

export const FDXHateoasLinkActionSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('POST'),
    Type.Literal('PATCH'),
    Type.Literal('DELETE'),
    Type.Literal('PUT'),
  ],
  { description: 'HTTP Method to use for the request' },
)

export type FDXHateoasLinkAction = Static<typeof FDXHateoasLinkActionSchema>

export const FDXHateoasLinkSchema = Type.Object(
  {
    action: Type.Optional(FDXHateoasLinkActionSchema),
    href: Type.String({
      description: 'URL to invoke the action on the resource',
      examples: ['https://api.fi.com/fdx/v4/accounts/12345'],
    }),
    rel: Type.Optional(
      Type.String({
        description:
          'Relation of this link to its containing entity, as defined by and with many example relation values at [IETF RFC5988](https://datatracker.ietf.org/doc/html/rfc5988)',
      }),
    ),
    types: Type.Optional(
      Type.Array(FDXContentTypesSchema, {
        description: 'Content-types that can be used in the Accept header',
      }),
    ),
  },
  { description: 'REST application constraint (Hypermedia As The Engine Of Application State)' },
)

export type FDXHateoasLink = Static<typeof FDXHateoasLinkSchema>

export const FDXNotificationCategorySchema = Type.Union(
  [
    Type.Literal('SECURITY'),
    Type.Literal('MAINTENANCE'),
    Type.Literal('FRAUD'),
    Type.Literal('CONSENT'),
    Type.Literal('NEW_DATA'),
  ],
  { description: 'Category of Notification' },
)

export type FDXNotificationCategory = Static<typeof FDXNotificationCategorySchema>

export const FDXNotificationPayloadIdTypeSchema = Type.Union(
  [
    Type.Literal('ACCOUNT'),
    Type.Literal('CUSTOMER'),
    Type.Literal('PARTY'),
    Type.Literal('MAINTENANCE'),
    Type.Literal('CONSENT'),
  ],
  { description: 'Type of entity causing origination of a notification' },
)

export type FDXNotificationPayloadIdType = Static<typeof FDXNotificationPayloadIdTypeSchema>

export const FDXNotificationPayloadSchema = Type.Object(
  {
    customFields: Type.Optional(FDXFiAttributeSchema),
    id: Type.Optional(
      Type.String({ description: 'ID for the origination entity related to the notification' }),
    ),
    idType: Type.Optional(FDXNotificationPayloadIdTypeSchema),
  },
  { description: 'Custom key-value pairs payload for a notification' },
)

export type FDXNotificationPayload = Static<typeof FDXNotificationPayloadSchema>

export const FDXNotificationPrioritySchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('MEDIUM'), Type.Literal('LOW')],
  { description: 'Priority of notification' },
)

export type FDXNotificationPriority = Static<typeof FDXNotificationPrioritySchema>

export const FDXPartyRegistrySchema = Type.Union(
  [Type.Literal('FDX'), Type.Literal('GLEIF'), Type.Literal('ICANN'), Type.Literal('PRIVATE')],
  { description: 'The registry containing the party’s registration with name and id' },
)

export type FDXPartyRegistry = Static<typeof FDXPartyRegistrySchema>

export const FDXPartyTypeSchema = Type.Union(
  [
    Type.Literal('DATA_ACCESS_PLATFORM'),
    Type.Literal('DATA_PROVIDER'),
    Type.Literal('DATA_RECIPIENT'),
    Type.Literal('INDIVIDUAL'),
    Type.Literal('MERCHANT'),
    Type.Literal('VENDOR'),
  ],
  { description: 'Identifies the type of a party' },
)

export type FDXPartyType = Static<typeof FDXPartyTypeSchema>

export const FDXPartySchema = Type.Object(
  {
    homeUri: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URI for party, where an end user could learn more about the company or application involved in the data sharing chain',
      }),
    ),
    logoUri: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URI for a logo asset to be displayed to the end user',
      }),
    ),
    name: Type.String({ description: 'Human recognizable common name' }),
    registeredEntityId: Type.Optional(Type.String({ description: 'Registered id of party' })),
    registeredEntityName: Type.Optional(Type.String({ description: 'Registered name of party' })),
    registry: Type.Optional(FDXPartyRegistrySchema),
    type: FDXPartyTypeSchema,
  },
  { description: 'FDX Participant - an entity or person that is a part of a FDX API transaction' },
)

export type FDXParty = Static<typeof FDXPartySchema>

export const FDXTimestampSchema = Type.String({
  format: 'date-time',
  description:
    "ISO 8601 date-time in format 'YYYY-MM-DDThh:mm:ss.nnn[Z|[+|-]hh:mm]' according to [IETF RFC3339](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#anchor14)",
  examples: ['2021-07-15T14:46:41.375Z'],
})

export type FDXTimestamp = Static<typeof FDXTimestampSchema>

export const FDXNotificationSeveritySchema = Type.Union(
  [
    Type.Literal('EMERGENCY'),
    Type.Literal('ALERT'),
    Type.Literal('WARNING'),
    Type.Literal('NOTICE'),
    Type.Literal('INFO'),
  ],
  { description: 'Severity level of notification' },
)

export type FDXNotificationSeverity = Static<typeof FDXNotificationSeveritySchema>

export const FDXNotificationTypeSchema = Type.Union(
  [
    Type.Literal('CONSENT_REVOKED'),
    Type.Literal('CONSENT_UPDATED'),
    Type.Literal('CUSTOM'),
    Type.Literal('SERVICE'),
    Type.Literal('BALANCE'),
    Type.Literal('PLANNED_OUTAGE'),
  ],
  { description: 'Type of Notification' },
)

export type FDXNotificationType = Static<typeof FDXNotificationTypeSchema>

export const FDXNotificationSchema = Type.Object(
  {
    category: FDXNotificationCategorySchema,
    notificationId: Type.String({ description: 'Id of notification' }),
    notificationPayload: FDXNotificationPayloadSchema,
    priority: Type.Optional(FDXNotificationPrioritySchema),
    publisher: FDXPartySchema,
    sentOn: FDXTimestampSchema,
    severity: Type.Optional(FDXNotificationSeveritySchema),
    subscriber: Type.Optional(FDXPartySchema),
    type: FDXNotificationTypeSchema,
    url: Type.Optional(FDXHateoasLinkSchema),
  },
  {
    description:
      'Provides the base fields of a notification. Clients will read the `type` property to determine the expected notification payload',
  },
)

export type FDXNotification = Static<typeof FDXNotificationSchema>

export const FallbackAuthMicrodepositAutoVerifiedWebhookSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The external account ID associated with the micro-deposit',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'The error code associated with the webhook.' }),
        Type.Null(),
      ]),
    ),
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: Type.String({ description: '`AUTH`' }),
  },
  { description: 'Fires when an account is automatically verified using micro-deposits' },
)

export type FallbackAuthMicrodepositAutoVerifiedWebhook = Static<
  typeof FallbackAuthMicrodepositAutoVerifiedWebhookSchema
>

export const FallbackAuthMicrodepositVerificationExpiredWebhookSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The external account ID associated with the micro-deposit',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'The error code associated with the webhook.' }),
        Type.Null(),
      ]),
    ),
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: Type.String({ description: '`AUTH`' }),
  },
  { description: 'Fires when an account has an expired verification when using micro-deposits' },
)

export type FallbackAuthMicrodepositVerificationExpiredWebhook = Static<
  typeof FallbackAuthMicrodepositVerificationExpiredWebhookSchema
>

export const FamilyNameFieldSchema = Type.String({
  description:
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
  examples: ['Knope'],
})

export type FamilyNameField = Static<typeof FamilyNameFieldSchema>

export const GivenNameFieldSchema = Type.String({
  description:
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
  examples: ['Leslie'],
})

export type GivenNameField = Static<typeof GivenNameFieldSchema>

export const IncidentUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The content of the update.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVESTIGATING'),
          Type.Literal('IDENTIFIED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('RESOLVED'),
          Type.Literal('UNKNOWN'),
        ],
        { description: 'The status of the incident.' },
      ),
    ),
    updated_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the update was published, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
      }),
    ),
  },
  { description: 'An update on the health incident' },
)

export type IncidentUpdate = Static<typeof IncidentUpdateSchema>

export const HealthIncidentSchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
        }),
        Type.Null(),
      ]),
    ),
    incident_updates: Type.Array(IncidentUpdateSchema, {
      description: 'Updates on the health incident.',
    }),
    start_date: Type.String({
      format: 'date-time',
      description:
        'The start date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
    }),
    title: Type.String({ description: 'The title of the incident' }),
  },
  { description: 'A status health incident' },
)

export type HealthIncident = Static<typeof HealthIncidentSchema>

export const HistoricalUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_transactions: Type.Number({
      description: 'The number of new, unfetched transactions available',
    }),
    webhook_code: Type.String({ description: '`HISTORICAL_UPDATE`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      "Fired when an Item's historical transaction pull is completed and Plaid has prepared as much historical transaction data as possible for the Item. Once this webhook has been fired, transaction data beyond the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  },
)

export type HistoricalUpdateWebhook = Static<typeof HistoricalUpdateWebhookSchema>

export const HoldingSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The Plaid `account_id` associated with the holding.' }),
    cost_basis: Type.Union([
      Type.Number({
        description:
          'The original total value of the holding. This field is calculated by Plaid as the sum of the purchase price of all of the shares in the holding.',
      }),
      Type.Null(),
    ]),
    institution_price: Type.Number({
      description: 'The last price given by the institution for this security.',
    }),
    institution_price_as_of: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date at which `institution_price` was current.',
        }),
        Type.Null(),
      ]),
    ),
    institution_price_datetime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time at which `institution_price` was current, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00).\n',
        }),
        Type.Null(),
      ]),
    ),
    institution_value: Type.Number({
      description: 'The value of the holding, as reported by the institution.',
    }),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      Type.Null(),
    ]),
    quantity: Type.Number({
      description:
        'The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts.',
    }),
    security_id: Type.String({
      description:
        "The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same across different institutions, but this is not guaranteed. The `security_id` does not typically change, but may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.",
    }),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.\n',
      }),
      Type.Null(),
    ]),
  },
  { description: 'A securities holding at an institution.' },
)

export type Holding = Static<typeof HoldingSchema>

export const HoldingsDefaultUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_holdings: Type.Number({
      description:
        'The number of new holdings reported since the last time this webhook was fired.',
    }),
    updated_holdings: Type.Number({
      description:
        'The number of updated holdings reported since the last time this webhook was fired.',
    }),
    webhook_code: Type.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: Type.String({ description: '`HOLDINGS`' }),
  },
  {
    description:
      'Fired when new or updated holdings have been detected on an investment account. The webhook typically fires in response to any newly added holdings or price changes to existing holdings, most commonly after market close.',
  },
)

export type HoldingsDefaultUpdateWebhook = Static<typeof HoldingsDefaultUpdateWebhookSchema>

export const SecurityOverrideSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`',
      }),
    ),
    cusip: Type.Optional(
      Type.String({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A descriptive name for the security, suitable for display.' }),
    ),
    sedol: Type.Optional(
      Type.String({
        description: '7-character SEDOL, an identifier assigned to securities in the UK.',
      }),
    ),
    ticker_symbol: Type.Optional(
      Type.String({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      }),
    ),
  },
  {
    description:
      'Specify the security associated with the holding or investment transaction. When inputting custom security data to the Sandbox, Plaid will perform post-data-retrieval normalization and enrichment. These processes may cause the data returned by the Sandbox to be slightly different from the data you input. An ISO-4217 currency code and a security identifier (`ticker_symbol`, `cusip`, `isin`, or `sedol`) are required.',
  },
)

export type SecurityOverride = Static<typeof SecurityOverrideSchema>

export const HoldingsOverrideSchema = Type.Object(
  {
    cost_basis: Type.Optional(
      Type.Number({
        description:
          'The average original value of the holding. Multiple cost basis values for the same security purchased at different prices are not supported.',
      }),
    ),
    currency: Type.String({
      description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`',
    }),
    institution_price: Type.Number({
      description: 'The last price given by the institution for this security',
    }),
    institution_price_as_of: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date at which `institution_price` was current. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
      }),
    ),
    quantity: Type.Number({
      description:
        'The total quantity of the asset held, as reported by the financial institution.',
    }),
    security: SecurityOverrideSchema,
  },
  { description: 'Specify the holdings on the account.' },
)

export type HoldingsOverride = Static<typeof HoldingsOverrideSchema>

export const IDNumberTypeSchema = Type.Union(
  [
    Type.Literal('ar_dni'),
    Type.Literal('au_drivers_license'),
    Type.Literal('au_passport'),
    Type.Literal('br_cpf'),
    Type.Literal('ca_sin'),
    Type.Literal('cl_run'),
    Type.Literal('cn_resident_card'),
    Type.Literal('co_nit'),
    Type.Literal('dk_cpr'),
    Type.Literal('eg_national_id'),
    Type.Literal('es_dni'),
    Type.Literal('es_nie'),
    Type.Literal('hk_hkid'),
    Type.Literal('in_pan'),
    Type.Literal('it_cf'),
    Type.Literal('jo_civil_id'),
    Type.Literal('jp_my_number'),
    Type.Literal('ke_huduma_namba'),
    Type.Literal('kw_civil_id'),
    Type.Literal('mx_curp'),
    Type.Literal('mx_rfc'),
    Type.Literal('my_nric'),
    Type.Literal('ng_nin'),
    Type.Literal('nz_drivers_license'),
    Type.Literal('om_civil_id'),
    Type.Literal('ph_psn'),
    Type.Literal('pl_pesel'),
    Type.Literal('ro_cnp'),
    Type.Literal('sa_national_id'),
    Type.Literal('se_pin'),
    Type.Literal('sg_nric'),
    Type.Literal('tr_tc_kimlik'),
    Type.Literal('us_ssn'),
    Type.Literal('us_ssn_last_4'),
    Type.Literal('za_smart_id'),
  ],
  {
    description:
      'A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Hybrid Input Validation](https://plaid.com/docs/identity-verification/hybrid-input-validation).',
    examples: ['us_ssn'],
  },
)

export type IDNumberType = Static<typeof IDNumberTypeSchema>

export const IDNumberValueSchema = Type.String({
  description:
    'Value of identity document value typed in by user. Alpha-numeric, with all formatting characters stripped.',
  examples: ['123456789'],
})

export type IDNumberValue = Static<typeof IDNumberValueSchema>

export const IPAddressSchema = Type.Union([
  Type.String({ description: 'An IPv4 or IPV6 address.', examples: ['192.0.2.42'] }),
  Type.Null(),
])

export type IPAddress = Static<typeof IPAddressSchema>

export const IdempotencyFlagSchema = Type.Union([
  Type.Boolean({
    description:
      'An optional flag specifying how you would like Plaid to handle attempts to create an Identity Verification when an Identity Verification already exists for the provided `client_user_id` and `template_id`.\nIf idempotency is enabled, Plaid will return the existing Identity Verification. If idempotency is disabled, Plaid will reject the request with a `400 Bad Request` status code if an Identity Verification already exists for the supplied `client_user_id` and `template_id`.',
    examples: [true],
  }),
  Type.Null(),
])

export type IdempotencyFlag = Static<typeof IdempotencyFlagSchema>

export const IdentityDefaultUpdateWebhookSchema = Type.Object(
  {
    account_ids_with_updated_identity: AccountIdsWithUpdatedIdentitySchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: Type.String({ description: '`IDENTITY`' }),
  },
  { description: 'Fired when a change to identity data has been detected on an Item.' },
)

export type IdentityDefaultUpdateWebhook = Static<typeof IdentityDefaultUpdateWebhookSchema>

export const IdentityGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
  },
  { description: 'An optional object to filter `/identity/get` results.' },
)

export type IdentityGetRequestOptions = Static<typeof IdentityGetRequestOptionsSchema>

export const IdentityGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(IdentityGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'IdentityGetRequest defines the request schema for `/identity/get`' },
)

export type IdentityGetRequest = Static<typeof IdentityGetRequestSchema>

export const IdentityGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountIdentitySchema, {
      description: 'The accounts for which Identity data has been requested',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  },
  { description: 'IdentityGetResponse defines the response schema for `/identity/get`' },
)

export type IdentityGetResponse = Static<typeof IdentityGetResponseSchema>

export const IdentityMatchRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of `account_ids` to perform fuzzy match',
      }),
    ),
  },
  { description: 'An optional object to filter /identity/match results' },
)

export type IdentityMatchRequestOptions = Static<typeof IdentityMatchRequestOptionsSchema>

export const IdentityMatchUserSchema = Type.Object(
  {
    address: Type.Optional(AddressDataNullableSchema),
    email_address: Type.Optional(
      Type.Union([Type.String({ description: "The user's email address." }), Type.Null()]),
    ),
    legal_name: Type.Optional(
      Type.Union([Type.String({ description: "The user's full legal name." }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      "The user's legal name, phone number, email address and address used to perform fuzzy match.",
  },
)

export type IdentityMatchUser = Static<typeof IdentityMatchUserSchema>

export const IdentityMatchRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(IdentityMatchRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    user: Type.Optional(IdentityMatchUserSchema),
  },
  { description: 'IdentityMatchRequest defines the request schema for `/identity/match`' },
)

export type IdentityMatchRequest = Static<typeof IdentityMatchRequestSchema>

export const IdentityMatchResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountIdentityMatchScoreSchema, {
      description: 'The accounts for which Identity match has been requested',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  },
  { description: 'IdentityMatchResponse defines the response schema for `/identity/match`' },
)

export type IdentityMatchResponse = Static<typeof IdentityMatchResponseSchema>

export const IdentityVerificationIDSchema = Type.String({
  description: 'ID of the associated Identity Verification attempt.',
  examples: ['idv_52xR9LKo77r1Np'],
})

export type IdentityVerificationID = Static<typeof IdentityVerificationIDSchema>

export const POBoxStatusSchema = Type.Union(
  [Type.Literal('yes'), Type.Literal('no'), Type.Literal('no_data')],
  {
    description:
      'Field describing whether the associated address is a post office box. Will be `yes` when a P.O. box is detected, `no` when Plaid confirmed the address is not a P.O. box, and `no_data` when Plaid was not able to determine if the address is a P.O. box.',
    examples: ['yes'],
  },
)

export type POBoxStatus = Static<typeof POBoxStatusSchema>

export const KYCCheckAddressSummarySchema = Type.Object(
  { po_box: POBoxStatusSchema, summary: MatchSummaryCodeSchema, type: AddressPurposeLabelSchema },
  { description: 'Result summary object specifying how the `address` field matched.' },
)

export type KYCCheckAddressSummary = Static<typeof KYCCheckAddressSummarySchema>

export const KYCCheckDateOfBirthSummarySchema = Type.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `date_of_birth` field matched.' },
)

export type KYCCheckDateOfBirthSummary = Static<typeof KYCCheckDateOfBirthSummarySchema>

export const KYCCheckIDNumberSummarySchema = Type.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `id_number` field matched.' },
)

export type KYCCheckIDNumberSummary = Static<typeof KYCCheckIDNumberSummarySchema>

export const KYCCheckNameSummarySchema = Type.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `name` field matched.' },
)

export type KYCCheckNameSummary = Static<typeof KYCCheckNameSummarySchema>

export const KYCCheckPhoneSummarySchema = Type.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `phone` field matched.' },
)

export type KYCCheckPhoneSummary = Static<typeof KYCCheckPhoneSummarySchema>

export const KYCCheckDetailsSchema = Type.Union([
  Type.Object(
    {
      address: KYCCheckAddressSummarySchema,
      date_of_birth: KYCCheckDateOfBirthSummarySchema,
      id_number: KYCCheckIDNumberSummarySchema,
      name: KYCCheckNameSummarySchema,
      phone_number: KYCCheckPhoneSummarySchema,
      status: Type.String({
        description:
          "The outcome status for the associated Identity Verification attempt's `kyc_check` step. This field will always have the same value as `steps.kyc_check`.",
        examples: ['success'],
      }),
    },
    {
      description:
        'Additional information for the `kyc_check` step. This field will be `null` unless `steps.kyc_check` has reached a terminal state of either `success` or `failed`.',
    },
  ),
  Type.Null(),
])

export type KYCCheckDetails = Static<typeof KYCCheckDetailsSchema>

export const PreviousIdentityVerificationAttemptIDSchema = Type.Union([
  Type.String({
    description:
      'The ID for the Identity Verification preceding this session. This field will only be filled if the current Identity Verification is a retry of a previous attempt.',
    examples: ['idv_42cF1MNo42r9Xj'],
  }),
  Type.Null(),
])

export type PreviousIdentityVerificationAttemptID = Static<
  typeof PreviousIdentityVerificationAttemptIDSchema
>

export const ShareableURLSchema = Type.Union([
  Type.String({
    description: 'A shareable URL that can be sent directly to the user to complete verification',
    examples: [
      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
    ],
  }),
  Type.Null(),
])

export type ShareableURL = Static<typeof ShareableURLSchema>

export const IdentityVerificationStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('success'),
    Type.Literal('failed'),
    Type.Literal('expired'),
    Type.Literal('canceled'),
    Type.Literal('pending_review'),
  ],
  {
    description:
      'The status of this Identity Verification attempt.\n\n\n`active` - The Identity Verification attempt is incomplete. The user may have completed part of the session, but has neither failed or passed.\n\n`success` - The Identity Verification attempt has completed, passing all steps defined to the associated Identity Verification template\n\n`failed` - The user failed one or more steps in the session and was told to contact support.\n\n`expired` - The Identity Verification attempt was active for a long period of time without being completed and was automatically marked as expired. Note that sessions currently do not expire. Automatic expiration is expected to be enabled in the future.\n\n`canceled` - The Identity Verification attempt was canceled, either via the dashboard by a user, or via API. The user may have completed part of the session, but has neither failed or passed.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.',
    examples: ['success'],
  },
)

export type IdentityVerificationStatus = Static<typeof IdentityVerificationStatusSchema>

export const IdentityVerificationStepStatusSchema = Type.Union(
  [
    Type.Literal('success'),
    Type.Literal('active'),
    Type.Literal('failed'),
    Type.Literal('waiting_for_prerequisite'),
    Type.Literal('not_applicable'),
    Type.Literal('skipped'),
    Type.Literal('expired'),
    Type.Literal('canceled'),
    Type.Literal('pending_review'),
    Type.Literal('manually_approved'),
    Type.Literal('manually_rejected'),
  ],
  {
    description: 'The status of a step in the identity verification process.',
    examples: ['success'],
  },
)

export type IdentityVerificationStepStatus = Static<typeof IdentityVerificationStepStatusSchema>

export const IdentityVerificationStepSummarySchema = Type.Object(
  {
    accept_tos: IdentityVerificationStepStatusSchema,
    documentary_verification: IdentityVerificationStepStatusSchema,
    kyc_check: IdentityVerificationStepStatusSchema,
    risk_check: IdentityVerificationStepStatusSchema,
    selfie_check: IdentityVerificationStepStatusSchema,
    verify_sms: IdentityVerificationStepStatusSchema,
    watchlist_screening: IdentityVerificationStepStatusSchema,
  },
  {
    description:
      "Each step will be one of the following values:\n\n\n`active` - This step is the user's current step. They are either in the process of completing this step, or they recently closed their Identity Verification attempt while in the middle of this step. Only one step will be marked as `active` at any given point.\n\n`success` - The Identity Verification attempt has completed this step.\n\n`failed` - The user failed this step. This can either call the user to fail the session as a whole, or cause them to fallback to another step depending on how the Identity Verification template is configured. A failed step does not imply a failed session.\n\n`waiting_for_prerequisite` - The user needs to complete another step first, before they progress to this step. This step may never run, depending on if the user fails an earlier step or if the step is only run as a fallback.\n\n`not_applicable` - This step will not be run for this session.\n\n`skipped` - The retry instructions that created this Identity Verification attempt specified that this step should be skipped.\n\n`expired` - This step had not yet been completed when the Identity Verification attempt as a whole expired.\n\n`canceled` - The Identity Verification attempt was canceled before the user completed this step.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.\n\n`manually_approved` - The step was manually overridden to pass by a team member in the dashboard.\n\n`manually_rejected` - The step was manually overridden to fail by a team member in the dashboard.",
  },
)

export type IdentityVerificationStepSummary = Static<typeof IdentityVerificationStepSummarySchema>

export const IdentityVerificationTemplateIDSchema = Type.String({
  description: 'ID of the associated Identity Verification template.',
  examples: ['idvtmp_4FrXJvfQU3zGUR'],
})

export type IdentityVerificationTemplateID = Static<typeof IdentityVerificationTemplateIDSchema>

export const IdentityVerificationTemplateVersionSchema = Type.Number({
  description: 'Version of the associated Identity Verification template.',
  examples: [2],
})

export type IdentityVerificationTemplateVersion = Static<
  typeof IdentityVerificationTemplateVersionSchema
>

export const IdentityVerificationTemplateReferenceSchema = Type.Object(
  { id: IdentityVerificationTemplateIDSchema, version: IdentityVerificationTemplateVersionSchema },
  {
    description:
      'The resource ID and version number of the template configuring the behavior of a given identity verification.',
  },
)

export type IdentityVerificationTemplateReference = Static<
  typeof IdentityVerificationTemplateReferenceSchema
>

export const PostalCodeNullableSchema = Type.Union([
  Type.String({
    description:
      'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
    examples: ['46001'],
  }),
  Type.Null(),
])

export type PostalCodeNullable = Static<typeof PostalCodeNullableSchema>

export const StreetNullableSchema = Type.Union([
  Type.String({
    description:
      'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
    examples: ['123 Main St.'],
  }),
  Type.Null(),
])

export type StreetNullable = Static<typeof StreetNullableSchema>

export const Street2Schema = Type.Union([
  Type.String({
    description: 'Extra street information, like an apartment or suite number.',
    examples: ['Unit 42'],
  }),
  Type.Null(),
])

export type Street2 = Static<typeof Street2Schema>

export const IdentityVerificationUserAddressSchema = Type.Union([
  Type.Object(
    {
      city: CityNullableSchema,
      country: GenericCountryCodeSchema,
      postal_code: PostalCodeNullableSchema,
      region: RegionNullableSchema,
      street: StreetNullableSchema,
      street2: Street2Schema,
    },
    {
      description:
        "Even if an address has been collected, some fields may be null depending on the region's addressing system. For example:\n\nAddresses from the United Kingdom will not include a region\n\nAddresses from Hong Kong will not include postal code",
    },
  ),
  Type.Null(),
])

export type IdentityVerificationUserAddress = Static<typeof IdentityVerificationUserAddressSchema>

export const UserIDNumberSchema = Type.Union([
  Type.Object(
    { type: IDNumberTypeSchema, value: IDNumberValueSchema },
    {
      description:
        'ID number submitted by the user, currently used only for the Identity Verification product. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled.',
    },
  ),
  Type.Null(),
])

export type UserIDNumber = Static<typeof UserIDNumberSchema>

export const UserNameSchema = Type.Union([
  Type.Object(
    { family_name: FamilyNameFieldSchema, given_name: GivenNameFieldSchema },
    {
      description:
        'The full name provided by the user. If the user has not submitted their name, this field will be null. Otherwise, both fields are guaranteed to be filled.',
    },
  ),
  Type.Null(),
])

export type UserName = Static<typeof UserNameSchema>

export const IdentityVerificationUserPhoneNumberSchema = Type.Union([
  Type.String({ description: 'A phone number in E.164 format.', examples: ['+19876543212'] }),
  Type.Null(),
])

export type IdentityVerificationUserPhoneNumber = Static<
  typeof IdentityVerificationUserPhoneNumberSchema
>

export const IdentityVerificationUserDataSchema = Type.Object(
  {
    address: IdentityVerificationUserAddressSchema,
    date_of_birth: ISO8601DateNullableSchema,
    email_address: EmailAddressNullableSchema,
    id_number: UserIDNumberSchema,
    ip_address: IPAddressSchema,
    name: UserNameSchema,
    phone_number: Type.Optional(IdentityVerificationUserPhoneNumberSchema),
  },
  {
    description:
      'The identity data that was either collected from the user or provided via API in order to perform an identity verification.',
  },
)

export type IdentityVerificationUserData = Static<typeof IdentityVerificationUserDataSchema>

export const WatchlistScreeningIndividualIDNullableSchema = Type.Union([
  Type.String({ description: 'ID of the associated screening.', examples: ['scr_52xR9LKo77r1Np'] }),
  Type.Null(),
])

export type WatchlistScreeningIndividualIDNullable = Static<
  typeof WatchlistScreeningIndividualIDNullableSchema
>

export const IdentityVerificationSchema = Type.Object(
  {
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
  },
  {
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  },
)

export type IdentityVerification = Static<typeof IdentityVerificationSchema>

export const IdentityVerificationConsentSchema = Type.Optional(
  Type.Boolean({
    description:
      "A flag specifying whether the end user has already agreed to a privacy policy specifying that their data will be shared with Plaid for verification purposes.\n\nIf `gave_consent` is set to `true`, the `accept_tos` step will be marked as `skipped` and the end user's session will start at the next step requirement.",
    examples: [true],
    default: false,
  }),
)

export type IdentityVerificationConsent = Static<typeof IdentityVerificationConsentSchema>

export const PostalCodeSchema = Type.String({
  description:
    'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
  examples: ['46001'],
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const RegionSchema = Type.String({
  description:
    'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
  examples: ['IN'],
})

export type Region = Static<typeof RegionSchema>

export const StreetSchema = Type.String({
  description:
    'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
  examples: ['123 Main St.'],
})

export type Street = Static<typeof StreetSchema>

export const UserAddressSchema = Type.Union([
  Type.Object(
    {
      city: CitySchema,
      country: GenericCountryCodeSchema,
      postal_code: PostalCodeSchema,
      region: RegionSchema,
      street: StreetSchema,
      street2: Type.Optional(Street2Schema),
    },
    { description: 'Home address for the user.' },
  ),
  Type.Null(),
])

export type UserAddress = Static<typeof UserAddressSchema>

export const IdentityVerificationRequestUserSchema = Type.Object(
  {
    address: Type.Optional(UserAddressSchema),
    client_user_id: ClientUserIDSchema,
    date_of_birth: Type.Optional(ISO8601DateSchema),
    email_address: Type.Optional(EmailAddressSchema),
    id_number: Type.Optional(UserIDNumberSchema),
    name: Type.Optional(UserNameSchema),
    phone_number: Type.Optional(IdentityVerificationUserPhoneNumberSchema),
  },
  {
    description:
      'User information collected outside of Link, most likely via your own onboarding process.\n\nEach of the following identity fields are optional:\n\n`email_address`\n\n`phone_number`\n\n`date_of_birth`\n\n`name`\n\n`address`\n\n`id_number`\n\nSpecifically, these fields are optional in that they can either be fully provided (satisfying every required field in their subschema) or omitted from the request entirely by not providing the key or value.\nProviding these fields via the API will result in Link skipping the data collection process for the associated user. All verification steps enabled in the associated Identity Verification Template will still be run. Verification steps will either be run immediately, or once the user completes the `accept_tos` step, depending on the value provided to the `gave_consent` field.',
  },
)

export type IdentityVerificationRequestUser = Static<typeof IdentityVerificationRequestUserSchema>

export const IdentityVerificationCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    gave_consent: IdentityVerificationConsentSchema,
    is_idempotent: Type.Optional(IdempotencyFlagSchema),
    is_shareable: Type.Boolean({
      description:
        'A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created.',
      examples: [true],
    }),
    secret: Type.Optional(APISecretSchema),
    template_id: IdentityVerificationTemplateIDSchema,
    user: IdentityVerificationRequestUserSchema,
  },
  { description: "Request schema for '/identity_verification/create'" },
)

export type IdentityVerificationCreateRequest = Static<
  typeof IdentityVerificationCreateRequestSchema
>

export const IdentityVerificationCreateResponseSchema = Type.Object(
  {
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
  },
  {
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  },
)

export type IdentityVerificationCreateResponse = Static<
  typeof IdentityVerificationCreateResponseSchema
>

export const IdentityVerificationGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    identity_verification_id: IdentityVerificationIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an identity verification' },
)

export type IdentityVerificationGetRequest = Static<typeof IdentityVerificationGetRequestSchema>

export const IdentityVerificationGetResponseSchema = Type.Object(
  {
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
  },
  {
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  },
)

export type IdentityVerificationGetResponse = Static<typeof IdentityVerificationGetResponseSchema>

export const IdentityVerificationListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: ClientUserIDSchema,
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
    template_id: IdentityVerificationTemplateIDSchema,
  },
  { description: 'Request input for listing identity verifications' },
)

export type IdentityVerificationListRequest = Static<typeof IdentityVerificationListRequestSchema>

export const IdentityVerificationListResponseSchema = Type.Object(
  {
    identity_verifications: Type.Array(IdentityVerificationSchema, {
      description: 'List of Plaid sessions',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of Plaid sessions.' },
)

export type IdentityVerificationListResponse = Static<typeof IdentityVerificationListResponseSchema>

export const IdentityVerificationRetriedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: Type.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: Type.String({ description: '`RETRIED`' }),
    webhook_type: Type.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    description:
      'Fired when identity verification has been retried, which can be triggered via the dashboard or the API.',
  },
)

export type IdentityVerificationRetriedWebhook = Static<
  typeof IdentityVerificationRetriedWebhookSchema
>

export const IdentityVerificationRetryRequestStepsObjectSchema = Type.Union([
  Type.Object(
    {
      documentary_verification: Type.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `documentary_verification` step.',
      }),
      kyc_check: Type.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `kyc_check` step.',
      }),
      selfie_check: Type.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `selfie_check` step.',
      }),
      verify_sms: Type.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `verify_sms` step.',
      }),
    },
    {
      description:
        'Instructions for the `custom` retry strategy specifying which steps should be required or skipped.\n\n\nNote:\n\n\nThis field must be provided when the retry strategy is `custom` and must be omitted otherwise.\n\nCustom retries override settings in your Plaid Template. For example, if your Plaid Template has `verify_sms` disabled, a custom retry with `verify_sms` enabled will still require the step.\n\nThe `selfie_check` step is currently not supported on the sandbox server. Sandbox requests will silently disable the `selfie_check` step when provided.',
    },
  ),
  Type.Null(),
])

export type IdentityVerificationRetryRequestStepsObject = Static<
  typeof IdentityVerificationRetryRequestStepsObjectSchema
>

export const StrategySchema = Type.Union(
  [
    Type.Literal('reset'),
    Type.Literal('incomplete'),
    Type.Literal('infer'),
    Type.Literal('custom'),
  ],
  {
    description:
      "An instruction specifying what steps the new Identity Verification attempt should require the user to complete:\n\n\n`reset` - Restart the user at the beginning of the session, regardless of whether they successfully completed part of their previous session.\n\n`incomplete` - Start the new session at the step that the user failed in the previous session, skipping steps that have already been successfully completed.\n\n`infer` - If the most recent Identity Verification attempt associated with the given `client_user_id` has a status of `failed` or `expired`, retry using the `incomplete` strategy. Otherwise, use the `reset` strategy.\n\n`custom` - Start the new session with a custom configuration, specified by the value of the `steps` field\n\nNote:\n\nThe `incomplete` strategy cannot be applied if the session's failing step is `screening` or `risk_check`.\n\nThe `infer` strategy cannot be applied if the session's status is still `active`",
  },
)

export type Strategy = Static<typeof StrategySchema>

export const IdentityVerificationRetryRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: ClientUserIDSchema,
    secret: Type.Optional(APISecretSchema),
    steps: Type.Optional(IdentityVerificationRetryRequestStepsObjectSchema),
    strategy: StrategySchema,
    template_id: IdentityVerificationTemplateIDSchema,
  },
  { description: 'Request input for retrying an identity verification attempt' },
)

export type IdentityVerificationRetryRequest = Static<typeof IdentityVerificationRetryRequestSchema>

export const IdentityVerificationRetryResponseSchema = Type.Object(
  {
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
  },
  {
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  },
)

export type IdentityVerificationRetryResponse = Static<
  typeof IdentityVerificationRetryResponseSchema
>

export const IdentityVerificationStatusUpdatedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: Type.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: Type.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: Type.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    description:
      'Fired when the status of an identity verification has been updated, which can be triggered via the dashboard or the API.',
  },
)

export type IdentityVerificationStatusUpdatedWebhook = Static<
  typeof IdentityVerificationStatusUpdatedWebhookSchema
>

export const IdentityVerificationStepUpdatedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: Type.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: Type.String({ description: '`STEP_UPDATED`' }),
    webhook_type: Type.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    description:
      'Fired when an end user has completed a step of the Identity Verification process.',
  },
)

export type IdentityVerificationStepUpdatedWebhook = Static<
  typeof IdentityVerificationStepUpdatedWebhookSchema
>

export const IncomeBreakdownTypeSchema = Type.Union([
  Type.Union([Type.Literal('bonus'), Type.Literal('overtime'), Type.Literal('regular')], {
    description:
      'The type of income. Possible values include:\n  `"regular"`: regular income\n  `"overtime"`: overtime income\n  `"bonus"`: bonus income',
  }),
  Type.Null(),
])

export type IncomeBreakdownType = Static<typeof IncomeBreakdownTypeSchema>

export const IncomeBreakdownSchema = Type.Object(
  {
    hours: Type.Union([
      Type.Number({
        description: 'The number of hours logged for this income for this pay period.',
      }),
      Type.Null(),
    ]),
    rate: Type.Union([
      Type.Number({ description: 'The hourly rate at which the income is paid.' }),
      Type.Null(),
    ]),
    total: Type.Union([
      Type.Number({ description: 'The total pay for this pay period.' }),
      Type.Null(),
    ]),
    type: IncomeBreakdownTypeSchema,
  },
  {
    description: 'An object representing a breakdown of the different income types on the paystub.',
    deprecated: true,
  },
)

export type IncomeBreakdown = Static<typeof IncomeBreakdownSchema>

export const PaystubOverrideEmployeeAddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The full city name.' })),
    country: Type.Optional(Type.String({ description: 'The country of the address.' })),
    postal_code: Type.Optional(Type.String({ description: '5 digit postal code.' })),
    region: Type.Optional(Type.String({ description: 'The region or state\nExample: `"NC"`' })),
    street: Type.Optional(
      Type.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
    ),
  },
  { description: 'The address of the employee.' },
)

export type PaystubOverrideEmployeeAddress = Static<typeof PaystubOverrideEmployeeAddressSchema>

export const PaystubOverrideEmployeeSchema = Type.Object(
  {
    address: Type.Optional(PaystubOverrideEmployeeAddressSchema),
    name: Type.Optional(Type.String({ description: 'The name of the employee.' })),
  },
  { description: 'The employee on the paystub.' },
)

export type PaystubOverrideEmployee = Static<typeof PaystubOverrideEmployeeSchema>

export const PaystubOverrideEmployerSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the employer.' })) },
  { description: 'The employer on the paystub.' },
)

export type PaystubOverrideEmployer = Static<typeof PaystubOverrideEmployerSchema>

export const PayPeriodDetailsSchema = Type.Object(
  {
    check_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'The amount of the paycheck.' }), Type.Null()]),
    ),
    distribution_breakdown: Type.Optional(Type.Array(DistributionBreakdownSchema)),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The pay period end date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
        }),
        Type.Null(),
      ]),
    ),
    gross_earnings: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total earnings before tax/deductions.' }),
        Type.Null(),
      ]),
    ),
    pay_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
        }),
        Type.Null(),
      ]),
    ),
    pay_day: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    pay_frequency: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('PAY_FREQUENCY_UNKNOWN'),
            Type.Literal('PAY_FREQUENCY_WEEKLY'),
            Type.Literal('PAY_FREQUENCY_BIWEEKLY'),
            Type.Literal('PAY_FREQUENCY_SEMIMONTHLY'),
            Type.Literal('PAY_FREQUENCY_MONTHLY'),
          ],
          { description: 'The frequency at which an individual is paid.' },
        ),
        Type.Null(),
      ]),
    ),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The pay period start date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Details about the pay period.' },
)

export type PayPeriodDetails = Static<typeof PayPeriodDetailsSchema>

export const PaystubOverrideSchema = Type.Object(
  {
    employee: Type.Optional(PaystubOverrideEmployeeSchema),
    employer: Type.Optional(PaystubOverrideEmployerSchema),
    income_breakdown: Type.Optional(Type.Array(IncomeBreakdownSchema)),
    pay_period_details: Type.Optional(PayPeriodDetailsSchema),
  },
  { description: 'An object representing data from a paystub.' },
)

export type PaystubOverride = Static<typeof PaystubOverrideSchema>

export const IncomeOverrideSchema = Type.Object(
  {
    paystubs: Type.Optional(
      Type.Array(PaystubOverrideSchema, {
        description: 'A list of paystubs associated with the account.',
      }),
    ),
  },
  { description: 'Specify payroll data on the account.' },
)

export type IncomeOverride = Static<typeof IncomeOverrideSchema>

export const PayFrequencyValueSchema = Type.Union(
  [
    Type.Literal('monthly'),
    Type.Literal('semimonthly'),
    Type.Literal('weekly'),
    Type.Literal('biweekly'),
    Type.Literal('unknown'),
    Type.Null(),
  ],
  { description: 'The frequency of the pay period.' },
)

export type PayFrequencyValue = Static<typeof PayFrequencyValueSchema>

export const PayFrequencySchema = Type.Union([
  Type.Object(
    { value: PayFrequencyValueSchema, verification_status: VerificationStatusSchema },
    { description: 'The frequency of the pay period.' },
  ),
  Type.Null(),
])

export type PayFrequency = Static<typeof PayFrequencySchema>

export const IncomeSummaryFieldNumberSchema = Type.Union([
  Type.Object(
    {
      value: Type.Number({ description: 'The value of the field.' }),
      verification_status: VerificationStatusSchema,
    },
    { description: 'Field number for income summary' },
  ),
  Type.Null(),
])

export type IncomeSummaryFieldNumber = Static<typeof IncomeSummaryFieldNumberSchema>

export const ProjectedIncomeSummaryFieldNumberSchema = Type.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    Type.Any({
      description:
        "The employee's estimated annual salary, as derived from information reported on the paystub.",
    }),
  ],
  {
    description:
      "The employee's estimated annual salary, as derived from information reported on the paystub.",
  },
)

export type ProjectedIncomeSummaryFieldNumber = Static<
  typeof ProjectedIncomeSummaryFieldNumberSchema
>

export const TransactionDataSchema = Type.Union([
  Type.Object(
    {
      account_id: Type.String({ description: "A unique identifier for the end user's account." }),
      amount: Type.Number({ description: 'The amount of the transaction.' }),
      date: Type.String({
        format: 'date',
        description:
          'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      description: Type.String({ description: 'The description of the transaction.' }),
      transaction_id: Type.String({ description: 'A unique identifier for the transaction.' }),
    },
    {
      description:
        "Information about the matched direct deposit transaction used to verify a user's payroll information.",
    },
  ),
  Type.Null(),
])

export type TransactionData = Static<typeof TransactionDataSchema>

export const YTDGrossIncomeSummaryFieldNumberSchema = Type.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    Type.Any({ description: 'Year-to-date pre-tax earnings, as reported on the paystub.' }),
  ],
  { description: 'Year-to-date pre-tax earnings, as reported on the paystub.' },
)

export type YTDGrossIncomeSummaryFieldNumber = Static<typeof YTDGrossIncomeSummaryFieldNumberSchema>

export const YTDNetIncomeSummaryFieldNumberSchema = Type.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    Type.Any({
      description:
        'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
    }),
  ],
  {
    description:
      'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
  },
)

export type YTDNetIncomeSummaryFieldNumber = Static<typeof YTDNetIncomeSummaryFieldNumberSchema>

export const IncomeSummarySchema = Type.Object(
  {
    employee_name: EmployeeIncomeSummaryFieldStringSchema,
    employer_name: EmployerIncomeSummaryFieldStringSchema,
    pay_frequency: PayFrequencySchema,
    projected_wage: ProjectedIncomeSummaryFieldNumberSchema,
    verified_transaction: TransactionDataSchema,
    ytd_gross_income: YTDGrossIncomeSummaryFieldNumberSchema,
    ytd_net_income: YTDNetIncomeSummaryFieldNumberSchema,
  },
  {
    description:
      'The verified fields from a paystub verification. All fields are provided as reported on the paystub.',
  },
)

export type IncomeSummary = Static<typeof IncomeSummarySchema>

export const IncomeVerificationCreateRequestOptionsSchema = Type.Object(
  {
    access_tokens: Type.Optional(
      Type.Array(AccessTokenSchema, {
        description:
          "An array of access tokens corresponding to the Items that will be cross-referenced with the product data. Plaid will attempt to correlate transaction history from these Items with data from the user's paystub, such as date and amount. The `verification` status of the paystub as returned by `/income/verification/paystubs/get` will indicate if the verification status was successful, or, if not, why it failed. If the `transactions` product was not initialized for the Items during Link, it will be initialized after this Link session.",
      }),
    ),
  },
  { description: 'Optional arguments for `/income/verification/create`' },
)

export type IncomeVerificationCreateRequestOptions = Static<
  typeof IncomeVerificationCreateRequestOptionsSchema
>

export const IncomeVerificationCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(IncomeVerificationCreateRequestOptionsSchema),
    precheck_id: Type.Optional(
      Type.String({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow.',
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    webhook: Type.String({
      description:
        'The URL endpoint to which Plaid should send webhooks related to the progress of the income verification process.',
    }),
  },
  {
    description:
      'IncomeVerificationCreateRequest defines the request schema for `/income/verification/create`',
  },
)

export type IncomeVerificationCreateRequest = Static<typeof IncomeVerificationCreateRequestSchema>

export const IncomeVerificationCreateResponseSchema = Type.Object(
  {
    income_verification_id: Type.String({
      description:
        'ID of the verification. This ID is persisted throughout the lifetime of the verification.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'IncomeVerificationCreateResponse defines the response schema for `/income/verification/create`.',
  },
)

export type IncomeVerificationCreateResponse = Static<typeof IncomeVerificationCreateResponseSchema>

export const IncomeVerificationDocumentsDownloadRequestSchema = Type.Object(
  {
    access_token: Type.Optional(AccessTokenNullableSchema),
    client_id: Type.Optional(APIClientIDSchema),
    document_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The document ID to download. If passed, a single document will be returned in the resulting zip file, rather than all document',
        }),
        Type.Null(),
      ]),
    ),
    income_verification_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the verification.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'IncomeVerificationDocumentsDownloadRequest defines the request schema for `/income/verification/documents/download`.',
  },
)

export type IncomeVerificationDocumentsDownloadRequest = Static<
  typeof IncomeVerificationDocumentsDownloadRequestSchema
>

export const IncomeVerificationPayrollFlowTypeSchema = Type.Union(
  [Type.Literal('payroll_digital_income'), Type.Literal('payroll_document_income')],
  { description: 'Flow types to retrieve payroll income data' },
)

export type IncomeVerificationPayrollFlowType = Static<
  typeof IncomeVerificationPayrollFlowTypeSchema
>

export const IncomeVerificationPaystubsGetRequestSchema = Type.Object(
  {
    access_token: Type.Optional(AccessTokenNullableSchema),
    client_id: Type.Optional(APIClientIDSchema),
    income_verification_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the verification for which to get paystub information.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'IncomeVerificationPaystubsGetRequest defines the request schema for `/income/verification/paystubs/get`.',
  },
)

export type IncomeVerificationPaystubsGetRequest = Static<
  typeof IncomeVerificationPaystubsGetRequestSchema
>

export const PaystubEmployerSchema = Type.Object(
  {
    address: Type.Optional(PaystubAddressSchema),
    name: Type.Union([
      Type.String({ description: 'The name of the employer on the paystub.' }),
      Type.Null(),
    ]),
  },
  { description: 'Information about the employer on the paystub' },
)

export type PaystubEmployer = Static<typeof PaystubEmployerSchema>

export const NetPaySchema = Type.Object(
  {
    current_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Raw amount of the net pay for the pay period' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the net pay' }), Type.Null()]),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        Type.Null(),
      ]),
    ),
    total: Type.Optional(TotalSchema),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    ytd_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The year-to-date amount of the net pay' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An object representing information about the net pay amount on the paystub.' },
)

export type NetPay = Static<typeof NetPaySchema>

export const PaystubPayFrequencySchema = Type.Union([
  Type.Union(
    [
      Type.Literal('MONTHLY'),
      Type.Literal('BI-WEEKLY'),
      Type.Literal('WEEKLY'),
      Type.Literal('SEMI-MONTHLY'),
    ],
    {
      description:
        'The frequency at which the employee is paid. Possible values: `MONTHLY`, `BI-WEEKLY`, `WEEKLY`, `SEMI-MONTHLY`.',
    },
  ),
  Type.Null(),
])

export type PaystubPayFrequency = Static<typeof PaystubPayFrequencySchema>

export const PaystubDetailsSchema = Type.Object(
  {
    pay_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "Pay date on the paystub in the 'YYYY-MM-DD' format.",
        }),
        Type.Null(),
      ]),
    ),
    pay_frequency: Type.Optional(PaystubPayFrequencySchema),
    pay_period_end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: "Ending date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
        }),
        Type.Null(),
      ]),
    ),
    pay_period_start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            "Beginning date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
        }),
        Type.Null(),
      ]),
    ),
    paystub_provider: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the payroll provider that generated the paystub, e.g. ADP',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description: 'An object representing details that can be found on the paystub.',
    deprecated: true,
  },
)

export type PaystubDetails = Static<typeof PaystubDetailsSchema>

export const PaystubYTDDetailsSchema = Type.Object(
  {
    gross_earnings: Type.Optional(
      Type.Union([Type.Number({ description: 'Year-to-date gross earnings.' }), Type.Null()]),
    ),
    net_earnings: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Year-to-date net (take home) earnings.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    description: 'The amount of income earned year to date, as based on paystub data.',
    deprecated: true,
  },
)

export type PaystubYTDDetails = Static<typeof PaystubYTDDetailsSchema>

export const PaystubSchema = Type.Object(
  {
    deductions: DeductionsSchema,
    doc_id: Type.String({
      description: 'An identifier of the document referenced by the document metadata.',
    }),
    earnings: EarningsSchema,
    employee: EmployeeSchema,
    employer: PaystubEmployerSchema,
    employment_details: Type.Optional(EmploymentDetailsSchema),
    income_breakdown: Type.Optional(Type.Array(IncomeBreakdownSchema, { deprecated: true })),
    net_pay: NetPaySchema,
    pay_period_details: PayPeriodDetailsSchema,
    paystub_details: Type.Optional(PaystubDetailsSchema),
    ytd_earnings: Type.Optional(PaystubYTDDetailsSchema),
  },
  { description: "An object representing data extracted from the end user's paystub." },
)

export type Paystub = Static<typeof PaystubSchema>

export const IncomeVerificationPaystubsGetResponseSchema = Type.Object(
  {
    document_metadata: Type.Optional(
      Type.Array(DocumentMetadataSchema, { description: 'Metadata for an income document.' }),
    ),
    error: Type.Optional(PlaidErrorSchema),
    paystubs: Type.Array(PaystubSchema),
    request_id: RequestIDSchema,
  },
  {
    description:
      'IncomeVerificationPaystubsGetResponse defines the response schema for `/income/verification/paystubs/get`.',
  },
)

export type IncomeVerificationPaystubsGetResponse = Static<
  typeof IncomeVerificationPaystubsGetResponseSchema
>

export const SignalAddressDataSchema = Type.Union([
  Type.Object(
    {
      city: Type.Optional(Type.String({ description: 'The full city name' })),
      country: Type.Optional(
        Type.Union([
          Type.String({ description: 'The ISO 3166-1 alpha-2 country code' }),
          Type.Null(),
        ]),
      ),
      postal_code: Type.Optional(
        Type.Union([Type.String({ description: 'The postal code' }), Type.Null()]),
      ),
      region: Type.Optional(
        Type.Union([
          Type.String({ description: 'The region or state\nExample: `"NC"`' }),
          Type.Null(),
        ]),
      ),
      street: Type.Optional(
        Type.String({
          description: 'The full street address\nExample: `"564 Main Street, APT 15"`',
        }),
      ),
    },
    { description: 'Data about the components comprising an address.' },
  ),
  Type.Null(),
])

export type SignalAddressData = Static<typeof SignalAddressDataSchema>

export const IncomeVerificationPrecheckUserSchema = Type.Union([
  Type.Object(
    {
      email_address: Type.Optional(
        Type.Union([Type.String({ description: "The user's email address" }), Type.Null()]),
      ),
      first_name: Type.Optional(
        Type.Union([Type.String({ description: "The user's first name" }), Type.Null()]),
      ),
      home_address: Type.Optional(SignalAddressDataSchema),
      last_name: Type.Optional(
        Type.Union([Type.String({ description: "The user's last name" }), Type.Null()]),
      ),
    },
    { description: 'Information about the user whose eligibility is being evaluated.' },
  ),
  Type.Null(),
])

export type IncomeVerificationPrecheckUser = Static<typeof IncomeVerificationPrecheckUserSchema>

export const IncomeVerificationPrecheckRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    employer: Type.Optional(IncomeVerificationPrecheckEmployerSchema),
    payroll_institution: Type.Optional(IncomeVerificationPrecheckPayrollInstitutionSchema),
    secret: Type.Optional(APISecretSchema),
    transactions_access_token: Type.Optional(AccessTokenNullableSchema),
    transactions_access_tokens: Type.Optional(
      Type.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      }),
    ),
    us_military_info: Type.Optional(IncomeVerificationPrecheckMilitaryInfoSchema),
    user: Type.Optional(IncomeVerificationPrecheckUserSchema),
  },
  {
    description:
      'IncomeVerificationPrecheckRequest defines the request schema for `/income/verification/precheck`',
  },
)

export type IncomeVerificationPrecheckRequest = Static<
  typeof IncomeVerificationPrecheckRequestSchema
>

export const IncomeVerificationPrecheckResponseSchema = Type.Object(
  {
    confidence: IncomeVerificationPrecheckConfidenceSchema,
    precheck_id: Type.String({
      description:
        'ID of the precheck. Provide this value when calling `/link/token/create` in order to optimize Link conversion.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'IncomeVerificationPrecheckResponse defines the response schema for `/income/verification/precheck`.',
  },
)

export type IncomeVerificationPrecheckResponse = Static<
  typeof IncomeVerificationPrecheckResponseSchema
>

export const IncomeVerificationSourceTypeSchema = Type.Union(
  [Type.Literal('bank'), Type.Literal('payroll')],
  { description: 'The types of source income data that users should be able to share' },
)

export type IncomeVerificationSourceType = Static<typeof IncomeVerificationSourceTypeSchema>

export const UserIdSchema = Type.String({
  description: 'The Plaid `user_id` of the User associated with this webhook, warning, or error.',
})

export type UserId = Static<typeof UserIdSchema>

export const IncomeVerificationStatusWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    item_id: Type.String({ description: 'The Item ID associated with the verification.' }),
    user_id: Type.Optional(UserIdSchema),
    verification_status: Type.String({
      description:
        '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
    }),
    webhook_code: Type.String({ description: '`INCOME_VERIFICATION`' }),
    webhook_type: Type.String({ description: '`"INCOME"`' }),
  },
  {
    description:
      'Fired when the status of an income verification instance has changed. It will typically take several minutes for this webhook to fire after the end user has uploaded their documents in the Document Income flow.',
  },
)

export type IncomeVerificationStatusWebhook = Static<typeof IncomeVerificationStatusWebhookSchema>

export const IncomeVerificationTaxformsGetRequestSchema = Type.Object(
  {
    access_token: Type.Optional(AccessTokenNullableSchema),
    client_id: Type.Optional(APIClientIDSchema),
    income_verification_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the verification.', deprecated: true }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'IncomeVerificationTaxformsGetRequest defines the request schema for `/income/verification/taxforms/get`',
  },
)

export type IncomeVerificationTaxformsGetRequest = Static<
  typeof IncomeVerificationTaxformsGetRequestSchema
>

export const W2Schema = Type.Object(
  {
    allocated_tips: Type.Optional(
      Type.Union([Type.String({ description: 'Allocated tips.' }), Type.Null()]),
    ),
    box_12: Type.Optional(Type.Array(W2Box12Schema)),
    box_9: Type.Optional(
      Type.Union([Type.String({ description: 'Contents from box 9 on the W2.' }), Type.Null()]),
    ),
    dependent_care_benefits: Type.Optional(
      Type.Union([Type.String({ description: 'Dependent care benefits.' }), Type.Null()]),
    ),
    employee: Type.Optional(EmployeeSchema),
    employer: Type.Optional(PaystubEmployerSchema),
    employer_id_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'An employee identification number or EIN.' }),
        Type.Null(),
      ]),
    ),
    federal_income_tax_withheld: Type.Optional(
      Type.Union([
        Type.String({ description: 'Federal income tax withheld for the tax year.' }),
        Type.Null(),
      ]),
    ),
    medicare_tax_withheld: Type.Optional(
      Type.Union([
        Type.String({ description: 'Medicare tax withheld for the tax year.' }),
        Type.Null(),
      ]),
    ),
    medicare_wages_and_tips: Type.Optional(
      Type.Union([Type.String({ description: 'Wages and tips from medicare.' }), Type.Null()]),
    ),
    nonqualified_plans: Type.Optional(
      Type.Union([Type.String({ description: 'Nonqualified plans.' }), Type.Null()]),
    ),
    other: Type.Optional(Type.Union([Type.String({ description: 'Other.' }), Type.Null()])),
    retirement_plan: Type.Optional(
      Type.Union([Type.String({ description: 'Retirement plan.' }), Type.Null()]),
    ),
    social_security_tax_withheld: Type.Optional(
      Type.Union([
        Type.String({ description: 'Social security tax withheld for the tax year.' }),
        Type.Null(),
      ]),
    ),
    social_security_tips: Type.Optional(
      Type.Union([Type.String({ description: 'Tips from social security.' }), Type.Null()]),
    ),
    social_security_wages: Type.Optional(
      Type.Union([Type.String({ description: 'Wages from social security.' }), Type.Null()]),
    ),
    state_and_local_wages: Type.Optional(Type.Array(W2StateAndLocalWagesSchema)),
    statutory_employee: Type.Optional(
      Type.Union([Type.String({ description: 'Statutory employee.' }), Type.Null()]),
    ),
    tax_year: Type.Optional(
      Type.Union([Type.String({ description: 'The tax year of the W2 document.' }), Type.Null()]),
    ),
    third_party_sick_pay: Type.Optional(
      Type.Union([Type.String({ description: 'Third party sick pay.' }), Type.Null()]),
    ),
    wages_tips_other_comp: Type.Optional(
      Type.Union([
        Type.String({ description: 'Wages from tips and other compensation.' }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'W2 is an object that represents income data taken from a W2 tax document.' },
)

export type W2 = Static<typeof W2Schema>

export const TaxformSchema = Type.Object(
  {
    doc_id: Type.Optional(
      Type.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
    ),
    document_type: Type.String({
      description: 'The type of tax document. Currently, the only supported value is `w2`.',
    }),
    w2: Type.Optional(W2Schema),
  },
  { description: "Data about an official document used to report the user's income to the IRS." },
)

export type Taxform = Static<typeof TaxformSchema>

export const IncomeVerificationTaxformsGetResponseSchema = Type.Object(
  {
    document_metadata: Type.Array(DocumentMetadataSchema),
    error: Type.Optional(PlaidErrorSchema),
    request_id: Type.Optional(RequestIDSchema),
    taxforms: Type.Array(TaxformSchema, { description: 'A list of forms.' }),
  },
  {
    description:
      'IncomeVerificationTaxformsGetResponse defines the response schema for `/income/verification/taxforms/get`',
  },
)

export type IncomeVerificationTaxformsGetResponse = Static<
  typeof IncomeVerificationTaxformsGetResponseSchema
>

export const IncomeVerificationWebhookStatusSchema = Type.Object(
  { id: Type.String() },
  { description: 'Status of the income verification webhook' },
)

export type IncomeVerificationWebhookStatus = Static<typeof IncomeVerificationWebhookStatusSchema>

export const IndividualScreeningHitNamesSchema = Type.Object(
  {
    full: Type.String({
      description: 'The full name of the individual, including all parts.',
      examples: ['Aleksey Potemkin'],
    }),
    is_primary: Type.Boolean({
      description:
        'Primary names are those most commonly used to refer to this person. Only one name will ever be marked as primary.',
      examples: [false],
    }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  },
  { description: 'Name information for the associated individual watchlist hit' },
)

export type IndividualScreeningHitNames = Static<typeof IndividualScreeningHitNamesSchema>

export const IndividualWatchlistCodeSchema = Type.Union(
  [
    Type.Literal('AU_CON'),
    Type.Literal('CA_CON'),
    Type.Literal('EU_CON'),
    Type.Literal('IZ_CIA'),
    Type.Literal('IZ_IPL'),
    Type.Literal('IZ_PEP'),
    Type.Literal('IZ_UNC'),
    Type.Literal('IZ_WBK'),
    Type.Literal('UK_HMC'),
    Type.Literal('US_DPL'),
    Type.Literal('US_DTC'),
    Type.Literal('US_FBI'),
    Type.Literal('US_FSE'),
    Type.Literal('US_ISN'),
    Type.Literal('US_MBS'),
    Type.Literal('US_PLC'),
    Type.Literal('US_SDN'),
    Type.Literal('US_SSI'),
    Type.Literal('SG_SOF'),
    Type.Literal('TR_TWL'),
    Type.Literal('TR_DFD'),
    Type.Literal('TR_FOR'),
    Type.Literal('TR_WMD'),
    Type.Literal('TR_CMB'),
  ],
  {
    description: 'Shorthand identifier for a specific screening list for individuals.',
    examples: ['US_SDN'],
  },
)

export type IndividualWatchlistCode = Static<typeof IndividualWatchlistCodeSchema>

export const WatchlistProgramIDSchema = Type.String({
  description: 'ID of the associated program.',
  examples: ['prg_2eRPsDnL66rZ7H'],
})

export type WatchlistProgramID = Static<typeof WatchlistProgramIDSchema>

export const IndividualWatchlistScreeningProgramNameSchema = Type.String({
  minLength: 1,
  description:
    'A name for the program to define its purpose. For example, "High Risk Individuals", "US Cardholders", or "Applicants".',
  examples: ['Sample Program'],
})

export type IndividualWatchlistScreeningProgramName = Static<
  typeof IndividualWatchlistScreeningProgramNameSchema
>

export const IndividualWatchlistProgramSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: Type.Boolean({
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
      examples: [true],
    }),
    lists_enabled: Type.Array(IndividualWatchlistCodeSchema, {
      uniqueItems: true,
      description: 'Watchlists enabled for the associated program',
      examples: [['US_SDN']],
    }),
    name: IndividualWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  },
  {
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  },
)

export type IndividualWatchlistProgram = Static<typeof IndividualWatchlistProgramSchema>

export const InflowModelSchema = Type.Object(
  {
    income_amount: Type.Number({
      description:
        'Amount of income per month. This value is required if `type` is `monthly-income`.',
    }),
    payment_day_of_month: Type.Number({
      description:
        'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the income transaction will appear. The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    statement_day_of_month: Type.String({
      description:
        'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the balance is calculated for the next payment. The name of the income transaction. This field is required if `type` is `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    transaction_name: Type.String({
      description:
        'The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    type: Type.String({
      description:
        'Inflow model. One of the following:\n\n`none`: No income\n\n`monthly-income`: Income occurs once per month `monthly-balance-payment`: Pays off the balance on a liability account at the given statement day of month.\n\n`monthly-interest-only-payment`: Makes an interest-only payment on a liability account at the given statement day of month.\n\nNote that account types supported by Liabilities will accrue interest in the Sandbox. The types impacted are account type `credit` with subtype `credit` or `paypal`, and account type `loan` with subtype `student` or `mortgage`.',
    }),
  },
  {
    description:
      'The `inflow_model` allows you to model a test account that receives regular income or make regular payments on a loan. Any transactions generated by the `inflow_model` will appear in addition to randomly generated test data or transactions specified by `override_accounts`.',
  },
)

export type InflowModel = Static<typeof InflowModelSchema>

export const InitialUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'The error code associated with the webhook.' }),
        Type.Null(),
      ]),
    ),
    item_id: ItemIdSchema,
    new_transactions: Type.Number({
      description: 'The number of new, unfetched transactions available.',
    }),
    webhook_code: Type.String({ description: '`INITIAL_UPDATE`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      "Fired when an Item's initial transaction pull is completed. Once this webhook has been fired, transaction data for the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  },
)

export type InitialUpdateWebhook = Static<typeof InitialUpdateWebhookSchema>

export const PaymentInitiationMaximumPaymentAmountSchema = Type.Record(
  Type.String(),
  Type.String(),
  {
    description:
      'A mapping of currency to maximum payment amount (denominated in the smallest unit of currency) supported by the institution.\n\nExample: `{"GBP": "10000"}`\n',
  },
)

export type PaymentInitiationMaximumPaymentAmount = Static<
  typeof PaymentInitiationMaximumPaymentAmountSchema
>

export const PaymentInitiationStandingOrderMetadataSchema = Type.Union([
  Type.Object(
    {
      supports_standing_order_end_date: Type.Boolean({
        description:
          'Indicates whether the institution supports closed-ended standing orders by providing an end date.',
      }),
      supports_standing_order_negative_execution_days: Type.Boolean({
        description:
          'This is only applicable to `MONTHLY` standing orders. Indicates whether the institution supports negative integers (-1 to -5) for setting up a `MONTHLY` standing order relative to the end of the month.',
      }),
      valid_standing_order_intervals: Type.Array(PaymentScheduleIntervalSchema, {
        description: 'A list of the valid standing order intervals supported by the institution.',
      }),
    },
    {
      description:
        'Metadata specifically related to valid Payment Initiation standing order configurations for the institution.',
    },
  ),
  Type.Null(),
])

export type PaymentInitiationStandingOrderMetadata = Static<
  typeof PaymentInitiationStandingOrderMetadataSchema
>

export const PaymentInitiationMetadataSchema = Type.Union([
  Type.Object(
    {
      maximum_payment_amount: PaymentInitiationMaximumPaymentAmountSchema,
      standing_order_metadata: PaymentInitiationStandingOrderMetadataSchema,
      supports_international_payments: Type.Boolean({
        description:
          'Indicates whether the institution supports payments from a different country.',
      }),
      supports_refund_details: Type.Boolean({
        description:
          'Indicates whether the institution supports returning refund details when initiating a payment.',
      }),
      supports_sepa_instant: Type.Boolean({
        description: 'Indicates whether the institution supports SEPA Instant payments.',
      }),
    },
    {
      description:
        'Metadata that captures what specific payment configurations an institution supports when making Payment Initiation requests.',
    },
  ),
  Type.Null(),
])

export type PaymentInitiationMetadata = Static<typeof PaymentInitiationMetadataSchema>

export const ProductStatusBreakdownSchema = Type.Object(
  {
    error_institution: Type.Number({
      description:
        "The percentage of logins that are failing due to an issue in the institution's system, expressed as a decimal.",
    }),
    error_plaid: Type.Number({
      description:
        'The percentage of logins that are failing due to an internal Plaid issue, expressed as a decimal.\n',
    }),
    refresh_interval: Type.Optional(
      Type.Union([Type.Literal('NORMAL'), Type.Literal('DELAYED'), Type.Literal('STOPPED')], {
        description:
          'The `refresh_interval` may be `DELAYED` or `STOPPED` even when the success rate is high. This value is only returned for Transactions status breakdowns.',
      }),
    ),
    success: Type.Number({
      description: 'The percentage of login attempts that are successful, expressed as a decimal.',
    }),
  },
  {
    description:
      "A detailed breakdown of the institution's performance for a request type. The values for `success`, `error_plaid`, and `error_institution` sum to 1. The time range used for calculating the breakdown may range from the most recent few minutes to the past six hours. In general, smaller institutions will show status that was calculated over a longer period of time. For Investment updates, which are refreshed less frequently, the period assessed may be 24 hours or more. For more details, see [Institution status details](https://plaid.com/docs/account/activity/#institution-status-details).",
  },
)

export type ProductStatusBreakdown = Static<typeof ProductStatusBreakdownSchema>

export const ProductStatusSchema = Type.Union([
  Type.Object(
    {
      breakdown: ProductStatusBreakdownSchema,
      last_status_change: Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) formatted timestamp of the last status change for the institution.\n',
      }),
      status: Type.Union(
        [Type.Literal('HEALTHY'), Type.Literal('DEGRADED'), Type.Literal('DOWN')],
        {
          description:
            'This field is deprecated in favor of the `breakdown` object, which provides more granular institution health data.\n\n`HEALTHY`: the majority of requests are successful\n`DEGRADED`: only some requests are successful\n`DOWN`: all requests are failing',
          deprecated: true,
        },
      ),
    },
    {
      description:
        'A representation of the status health of a request type. Auth requests, Balance requests, Identity requests, Investments requests, Liabilities requests, Transactions updates, Investments updates, Liabilities updates, and Item logins each have their own status object.',
    },
  ),
  Type.Null(),
])

export type ProductStatus = Static<typeof ProductStatusSchema>

export const InstitutionStatusSchema = Type.Union([
  Type.Object(
    {
      auth: Type.Optional(ProductStatusSchema),
      health_incidents: Type.Optional(
        Type.Union([
          Type.Array(HealthIncidentSchema, {
            description: 'Details of recent health incidents associated with the institution.',
          }),
          Type.Null(),
        ]),
      ),
      identity: Type.Optional(ProductStatusSchema),
      investments: Type.Optional(ProductStatusSchema),
      investments_updates: Type.Optional(ProductStatusSchema),
      item_logins: Type.Optional(ProductStatusSchema),
      liabilities: Type.Optional(ProductStatusSchema),
      liabilities_updates: Type.Optional(ProductStatusSchema),
      transactions_updates: Type.Optional(ProductStatusSchema),
    },
    {
      description:
        "The status of an institution is determined by the health of its Item logins, Transactions updates, Investments updates, Liabilities updates, Auth requests, Balance requests, Identity requests, Investments requests, and Liabilities requests. A login attempt is conducted during the initial Item add in Link. If there is not enough traffic to accurately calculate an institution's status, Plaid will return null rather than potentially inaccurate data.\n\nInstitution status is accessible in the Dashboard and via the API using the `/institutions/get_by_id` endpoint with the `include_status` option set to true. Note that institution status is not available in the Sandbox environment.\n",
    },
  ),
  Type.Null(),
])

export type InstitutionStatus = Static<typeof InstitutionStatusSchema>

export const InstitutionSchema = Type.Object(
  {
    auth_metadata: Type.Optional(AuthMetadataSchema),
    country_codes: Type.Array(CountryCodeSchema, {
      description: 'A list of the country codes supported by the institution.',
    }),
    institution_id: Type.String({ description: 'Unique identifier for the institution' }),
    logo: Type.Optional(
      Type.Union([
        Type.String({ description: "Base64 encoded representation of the institution's logo" }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The official name of the institution' }),
    oauth: Type.Boolean({
      description:
        'Indicates that the institution has a mandatory OAuth login flow. Note that `oauth` may be `false` even for institutions that support OAuth, if the institution is in the process of migrating to OAuth and some active Items still exist that do not use OAuth.',
    }),
    payment_initiation_metadata: Type.Optional(PaymentInitiationMetadataSchema),
    primary_color: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Hexadecimal representation of the primary color used by the institution',
        }),
        Type.Null(),
      ]),
    ),
    products: Type.Array(ProductsSchema, {
      description:
        'A list of the Plaid products supported by the institution. Note that only institutions that support Instant Auth will return `auth` in the product array; institutions that do not list `auth` may still support other Auth methods such as Instant Match or Automated Micro-deposit Verification. To identify institutions that support those methods, use the `auth_metadata` object. For more details, see [Full Auth coverage](https://plaid.com/docs/auth/coverage/).',
    }),
    routing_numbers: Type.Array(Type.String(), {
      description:
        'A partial list of routing numbers associated with the institution. This list is provided for the purpose of looking up institutions by routing number. It is not comprehensive and should never be used as a complete list of routing numbers for an institution.',
    }),
    status: Type.Optional(InstitutionStatusSchema),
    url: Type.Optional(
      Type.Union([
        Type.String({ description: "The URL for the institution's website" }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Details relating to a specific financial institution' },
)

export type Institution = Static<typeof InstitutionSchema>

export const TransferCapabilitiesGetRTPSchema = Type.Object(
  {
    credit: Type.Optional(
      Type.Boolean({
        description: "When `true`, the linked Item's institution supports RTP credit transfer.",
        default: false,
      }),
    ),
  },
  { description: 'Contains the supported service types in RTP' },
)

export type TransferCapabilitiesGetRTP = Static<typeof TransferCapabilitiesGetRTPSchema>

export const InstitutionSupportedNetworksSchema = Type.Object(
  { rtp: TransferCapabilitiesGetRTPSchema },
  { description: "Contains the RTP network and types supported by the linked Item's institution." },
)

export type InstitutionSupportedNetworks = Static<typeof InstitutionSupportedNetworksSchema>

export const InstitutionsGetByIdRequestOptionsSchema = Type.Object(
  {
    include_auth_metadata: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
        default: false,
      }),
    ),
    include_optional_metadata: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, return an institution's logo, brand color, and URL. When available, the bank's logo is returned as a base64 encoded 152x152 PNG, the brand color is in hexadecimal format. The default value is `false`.\n\nNote that Plaid does not own any of the logos shared by the API and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
        default: false,
      }),
    ),
    include_payment_initiation_metadata: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
        default: false,
      }),
    ),
    include_status: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the response will include status information about the institution. Default value is `false`.',
        default: false,
      }),
    ),
  },
  {
    description:
      'Specifies optional parameters for `/institutions/get_by_id`. If provided, must not be `null`.',
  },
)

export type InstitutionsGetByIdRequestOptions = Static<
  typeof InstitutionsGetByIdRequestOptionsSchema
>

export const InstitutionsGetByIdRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    country_codes: Type.Array(CountryCodeSchema, {
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    institution_id: Type.String({
      minLength: 1,
      description: 'The ID of the institution to get details about',
    }),
    options: Type.Optional(InstitutionsGetByIdRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'InstitutionsGetByIdRequest defines the request schema for `/institutions/get_by_id`',
  },
)

export type InstitutionsGetByIdRequest = Static<typeof InstitutionsGetByIdRequestSchema>

export const InstitutionsGetByIdResponseSchema = Type.Object(
  { institution: InstitutionSchema, request_id: RequestIDSchema },
  {
    description:
      'InstitutionsGetByIdResponse defines the response schema for `/institutions/get_by_id`',
  },
)

export type InstitutionsGetByIdResponse = Static<typeof InstitutionsGetByIdResponseSchema>

export const InstitutionsGetRequestOptionsSchema = Type.Object(
  {
    include_auth_metadata: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
        default: false,
      }),
    ),
    include_optional_metadata: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, return the institution's homepage URL, logo and primary brand color.\n\nNote that Plaid does not own any of the logos shared by the API, and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
      }),
    ),
    include_payment_initiation_metadata: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
        default: false,
      }),
    ),
    oauth: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
        }),
        Type.Null(),
      ]),
    ),
    products: Type.Optional(
      Type.Union([
        Type.Array(ProductsSchema, {
          minItems: 1,
          description: 'Filter the Institutions based on which products they support. ',
        }),
        Type.Null(),
      ]),
    ),
    routing_numbers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Specify an array of routing numbers to filter institutions. The response will only return institutions that match all of the routing numbers in the array. Routing number records used for this matching are not comprehensive; failure to match a given routing number to an institution does not mean that the institution is unsupported by Plaid.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'An optional object to filter `/institutions/get` results.' },
)

export type InstitutionsGetRequestOptions = Static<typeof InstitutionsGetRequestOptionsSchema>

export const InstitutionsGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Integer({
      minimum: 1,
      maximum: 500,
      description: 'The total number of Institutions to return.',
    }),
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard.\n\nIn API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    offset: Type.Integer({ minimum: 0, description: 'The number of Institutions to skip.' }),
    options: Type.Optional(InstitutionsGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'InstitutionsGetRequest defines the request schema for `/institutions/get`' },
)

export type InstitutionsGetRequest = Static<typeof InstitutionsGetRequestSchema>

export const InstitutionsGetResponseSchema = Type.Object(
  {
    institutions: Type.Array(InstitutionSchema, { description: 'A list of Plaid institutions' }),
    request_id: RequestIDSchema,
    total: Type.Integer({
      description: 'The total number of institutions available via this endpoint',
    }),
  },
  { description: 'InstitutionsGetResponse defines the response schema for `/institutions/get`' },
)

export type InstitutionsGetResponse = Static<typeof InstitutionsGetResponseSchema>

export const InstitutionsSearchAccountFilterSchema = Type.Object(
  {
    credit: Type.Optional(Type.Array(AccountSubtypeSchema)),
    depository: Type.Optional(Type.Array(AccountSubtypeSchema)),
    investment: Type.Optional(Type.Array(AccountSubtypeSchema)),
    loan: Type.Optional(Type.Array(AccountSubtypeSchema)),
  },
  { description: 'An account filter to apply to institutions search requests' },
)

export type InstitutionsSearchAccountFilter = Static<typeof InstitutionsSearchAccountFilterSchema>

export const InstitutionsSearchPaymentInitiationOptionsSchema = Type.Union([
  Type.Object(
    {
      consent_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'A unique ID identifying the payment consent' }),
          Type.Null(),
        ]),
      ),
      payment_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'A unique ID identifying the payment' }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Additional options that will be used to filter institutions by various Payment Initiation configurations.',
    },
  ),
  Type.Null(),
])

export type InstitutionsSearchPaymentInitiationOptions = Static<
  typeof InstitutionsSearchPaymentInitiationOptionsSchema
>

export const InstitutionsSearchRequestOptionsSchema = Type.Object(
  {
    include_auth_metadata: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    include_optional_metadata: Type.Optional(
      Type.Boolean({
        description:
          "When true, return the institution's homepage URL, logo and primary brand color.",
      }),
    ),
    include_payment_initiation_metadata: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    oauth: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
        }),
        Type.Null(),
      ]),
    ),
    payment_initiation: Type.Optional(InstitutionsSearchPaymentInitiationOptionsSchema),
  },
  { description: 'An optional object to filter `/institutions/search` results.' },
)

export type InstitutionsSearchRequestOptions = Static<typeof InstitutionsSearchRequestOptionsSchema>

export const InstitutionsSearchRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    country_codes: Type.Array(CountryCodeSchema, {
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    options: Type.Optional(InstitutionsSearchRequestOptionsSchema),
    products: Type.Union([
      Type.Array(ProductsSchema, {
        minItems: 1,
        description:
          'Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that support those products will be returned even if `auth` is not present in their product array.',
      }),
      Type.Null(),
    ]),
    query: Type.String({
      minLength: 1,
      description: 'The search query. Institutions with names matching the query are returned',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'InstitutionsSearchRequest defines the request schema for `/institutions/search`',
  },
)

export type InstitutionsSearchRequest = Static<typeof InstitutionsSearchRequestSchema>

export const InstitutionsSearchResponseSchema = Type.Object(
  {
    institutions: Type.Array(InstitutionSchema, {
      description: 'An array of institutions matching the search criteria',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'InstitutionsSearchResponse defines the response schema for `/institutions/search`',
  },
)

export type InstitutionsSearchResponse = Static<typeof InstitutionsSearchResponseSchema>

export const InvestmentAccountSubtypeStandaloneSchema = Type.Object(
  {
    '529': Type.String({
      description: 'Tax-advantaged college savings and prepaid tuition 529 plans (US)\n',
    }),
    '401a': Type.String({
      description: 'Employer-sponsored money-purchase 401(a) retirement plan (US)',
    }),
    '401k': Type.String({ description: 'Standard 401(k) retirement account (US)' }),
    '403B': Type.String({
      description: '403(b) retirement savings account for non-profits and schools (US)',
    }),
    '457b': Type.String({
      description:
        'Tax-advantaged deferred-compensation 457(b) retirement plan for governments and non-profits (US)',
    }),
    brokerage: Type.String({ description: 'Standard brokerage account' }),
    'cash isa': Type.String({
      description: 'Individual Savings Account (ISA) that pays interest tax-free (UK)',
    }),
    'crypto exchange': Type.String({ description: 'Standard cryptocurrency exchange account' }),
    'education savings account': Type.String({
      description: 'Tax-advantaged Coverdell Education Savings Account (ESA) (US)',
    }),
    'fixed annuity': Type.String({ description: 'Fixed annuity' }),
    gic: Type.String({ description: 'Guaranteed Investment Certificate (Canada)' }),
    'health reimbursement arrangement': Type.String({
      description: 'Tax-advantaged Health Reimbursement Arrangement (HRA) benefit plan (US)',
    }),
    hsa: Type.String({
      description: 'Non-cash tax-advantaged medical Health Savings Account (HSA) (US)\n',
    }),
    ira: Type.String({ description: 'Traditional Individual Retirement Account (IRA) (US)' }),
    isa: Type.String({ description: 'Non-cash Individual Savings Account (ISA) (UK)' }),
    keogh: Type.String({ description: 'Keogh self-employed retirement plan (US)' }),
    lif: Type.String({ description: 'Life Income Fund (LIF) retirement account (Canada)\n' }),
    'life insurance': Type.String({ description: 'Life insurance account' }),
    lira: Type.String({ description: 'Locked-in Retirement Account (LIRA) (Canada)' }),
    lrif: Type.String({ description: 'Locked-in Retirement Income Fund (LRIF) (Canada)' }),
    lrsp: Type.String({ description: 'Locked-in Retirement Savings Plan (Canada)' }),
    'mutual fund': Type.String({ description: 'Mutual fund account' }),
    'non-custodial wallet': Type.String({
      description: 'A cryptocurrency wallet where the user controls the private key',
    }),
    'non-taxable brokerage account': Type.String({
      description: 'A non-taxable brokerage account that is not covered by a more specific subtype',
    }),
    other: Type.String({ description: 'An account whose type could not be determined' }),
    'other annuity': Type.String({
      description: 'An annuity account not covered by other subtypes',
    }),
    'other insurance': Type.String({
      description: 'An insurance account not covered by other subtypes',
    }),
    pension: Type.String({ description: 'Standard pension account' }),
    prif: Type.String({ description: 'Prescribed Registered Retirement Income Fund (Canada)' }),
    'profit sharing plan': Type.String({
      description: 'Plan that gives employees share of company profits',
    }),
    qshr: Type.String({ description: 'Qualifying share account' }),
    rdsp: Type.String({ description: 'Registered Disability Savings Plan (RSDP) (Canada)' }),
    resp: Type.String({ description: 'Registered Education Savings Plan (Canada)' }),
    retirement: Type.String({ description: 'Retirement account not covered by other subtypes' }),
    rlif: Type.String({ description: 'Restricted Life Income Fund (RLIF) (Canada)' }),
    roth: Type.String({ description: 'Roth IRA (US)' }),
    'roth 401k': Type.String({ description: 'Employer-sponsored Roth 401(k) plan (US)' }),
    rrif: Type.String({ description: 'Registered Retirement Income Fund (RRIF) (Canada)' }),
    rrsp: Type.String({
      description: 'Registered Retirement Savings Plan (Canadian, similar to US 401(k))',
    }),
    sarsep: Type.String({
      description:
        'Salary Reduction Simplified Employee Pension Plan (SARSEP), discontinued retirement plan (US)',
    }),
    'sep ira': Type.String({
      description:
        'Simplified Employee Pension IRA (SEP IRA), retirement plan for small businesses and self-employed (US)',
    }),
    'simple ira': Type.String({
      description:
        'Savings Incentive Match Plan for Employees IRA, retirement plan for small businesses (US)',
    }),
    sipp: Type.String({ description: 'Self-Invested Personal Pension (SIPP) (UK)' }),
    'stock plan': Type.String({ description: 'Standard stock plan account' }),
    tfsa: Type.String({
      description:
        'Tax-Free Savings Account (TFSA), a retirement plan similar to a Roth IRA (Canada)',
    }),
    trust: Type.String({
      description:
        'Account representing funds or assets held by a trustee for the benefit of a beneficiary. Includes both revocable and irrevocable trusts.',
    }),
    ugma: Type.String({
      description: "'Uniform Gift to Minors Act' (brokerage account for minors, US)",
    }),
    utma: Type.String({
      description: "'Uniform Transfers to Minors Act' (brokerage account for minors, US)\n",
    }),
    'variable annuity': Type.String({
      description: 'Tax-deferred capital accumulation annuity contract',
    }),
  },
  {
    description:
      'An investment account. Supported products for `investment` accounts are: Balance and Investments. In API versions 2018-05-22 and earlier, this type is called `brokerage`.',
  },
)

export type InvestmentAccountSubtypeStandalone = Static<
  typeof InvestmentAccountSubtypeStandaloneSchema
>

export const InvestmentHoldingsGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of `account_id`s to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
  },
  {
    description:
      'An optional object to filter `/investments/holdings/get` results. If provided, must not be `null`.',
  },
)

export type InvestmentHoldingsGetRequestOptions = Static<
  typeof InvestmentHoldingsGetRequestOptionsSchema
>

export const InvestmentTransactionSubtypeSchema = Type.Union(
  [
    Type.Literal('account fee'),
    Type.Literal('adjustment'),
    Type.Literal('assignment'),
    Type.Literal('buy'),
    Type.Literal('buy to cover'),
    Type.Literal('contribution'),
    Type.Literal('deposit'),
    Type.Literal('distribution'),
    Type.Literal('dividend'),
    Type.Literal('dividend reinvestment'),
    Type.Literal('exercise'),
    Type.Literal('expire'),
    Type.Literal('fund fee'),
    Type.Literal('interest'),
    Type.Literal('interest receivable'),
    Type.Literal('interest reinvestment'),
    Type.Literal('legal fee'),
    Type.Literal('loan payment'),
    Type.Literal('long-term capital gain'),
    Type.Literal('long-term capital gain reinvestment'),
    Type.Literal('management fee'),
    Type.Literal('margin expense'),
    Type.Literal('merger'),
    Type.Literal('miscellaneous fee'),
    Type.Literal('non-qualified dividend'),
    Type.Literal('non-resident tax'),
    Type.Literal('pending credit'),
    Type.Literal('pending debit'),
    Type.Literal('qualified dividend'),
    Type.Literal('rebalance'),
    Type.Literal('return of principal'),
    Type.Literal('request'),
    Type.Literal('sell'),
    Type.Literal('sell short'),
    Type.Literal('send'),
    Type.Literal('short-term capital gain'),
    Type.Literal('short-term capital gain reinvestment'),
    Type.Literal('spin off'),
    Type.Literal('split'),
    Type.Literal('stock distribution'),
    Type.Literal('tax'),
    Type.Literal('tax withheld'),
    Type.Literal('trade'),
    Type.Literal('transfer'),
    Type.Literal('transfer fee'),
    Type.Literal('trust fee'),
    Type.Literal('unqualified gain'),
    Type.Literal('withdrawal'),
  ],
  {
    description:
      'For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  },
)

export type InvestmentTransactionSubtype = Static<typeof InvestmentTransactionSubtypeSchema>

export const InvestmentTransactionTypeSchema = Type.Union(
  [
    Type.Literal('buy'),
    Type.Literal('sell'),
    Type.Literal('cancel'),
    Type.Literal('cash'),
    Type.Literal('fee'),
    Type.Literal('transfer'),
  ],
  {
    description:
      'Value is one of the following:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cancel`: A cancellation of a pending transaction\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity which modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer\n\nFor descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  },
)

export type InvestmentTransactionType = Static<typeof InvestmentTransactionTypeSchema>

export const InvestmentTransactionSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The `account_id` of the account against which this transaction posted.',
    }),
    amount: Type.Number({
      description:
        'The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities.',
    }),
    cancel_transaction_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A legacy field formerly used internally by Plaid to identify certain canceled transactions.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    date: Type.String({
      format: 'date',
      description:
        'The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction.',
    }),
    fees: Type.Union([
      Type.Number({ description: 'The combined value of all fees applied to this transaction' }),
      Type.Null(),
    ]),
    investment_transaction_id: Type.String({
      description:
        'The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive.',
    }),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'The institution’s description of the transaction.' }),
    price: Type.Number({
      description: 'The price of the security at which this transaction occurred.',
    }),
    quantity: Type.Number({
      description:
        'The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions.',
    }),
    security_id: Type.Union([
      Type.String({ description: 'The `security_id` to which this transaction is related.' }),
      Type.Null(),
    ]),
    subtype: InvestmentTransactionSubtypeSchema,
    type: InvestmentTransactionTypeSchema,
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'A transaction within an investment account.' },
)

export type InvestmentTransaction = Static<typeof InvestmentTransactionSchema>

export const InvestmentsDefaultUpdateWebhookSchema = Type.Object(
  {
    canceled_investments_transactions: Type.Number({
      description:
        'The number of canceled transactions reported since the last time this webhook was fired.',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_investments_transactions: Type.Number({
      description:
        'The number of new transactions reported since the last time this webhook was fired.',
    }),
    webhook_code: Type.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: Type.String({ description: '`INVESTMENTS_TRANSACTIONS`' }),
  },
  { description: 'Fired when new transactions have been detected on an investment account.' },
)

export type InvestmentsDefaultUpdateWebhook = Static<typeof InvestmentsDefaultUpdateWebhookSchema>

export const InvestmentsHoldingsGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(InvestmentHoldingsGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'InvestmentsHoldingsGetRequest defines the request schema for `/investments/holdings/get`',
  },
)

export type InvestmentsHoldingsGetRequest = Static<typeof InvestmentsHoldingsGetRequestSchema>

export const SecuritySchema = Type.Object(
  {
    close_price: Type.Union([
      Type.Number({
        description:
          'Price of the security at the close of the previous trading session. Null for non-public securities.\n\nIf the security is a foreign currency this field will be updated daily and will be priced in USD.\n\nIf the security is a cryptocurrency, this field will be updated multiple times a day. As crypto prices can fluctuate quickly and data may become stale sooner than other asset classes, refer to `update_datetime` with the time when the price was last updated.\n',
      }),
      Type.Null(),
    ]),
    close_price_as_of: Type.Union([
      Type.String({
        format: 'date',
        description:
          'Date for which `close_price` is accurate. Always `null` if `close_price` is `null`.',
      }),
      Type.Null(),
    ]),
    cusip: Type.Union([
      Type.String({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
      Type.Null(),
    ]),
    institution_id: Type.Union([
      Type.String({
        description:
          'If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs.',
      }),
      Type.Null(),
    ]),
    institution_security_id: Type.Union([
      Type.String({ description: 'An identifier given to the security by the institution' }),
      Type.Null(),
    ]),
    is_cash_equivalent: Type.Union([
      Type.Boolean({
        description:
          'Indicates that a security is a highly liquid asset and can be treated like cash.',
      }),
      Type.Null(),
    ]),
    isin: Type.Union([
      Type.String({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
      Type.Null(),
    ]),
    iso_currency_code: Type.Union([
      Type.String({
        description:
          'The ISO-4217 currency code of the price given. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      Type.Null(),
    ]),
    name: Type.Union([
      Type.String({ description: 'A descriptive name for the security, suitable for display.' }),
      Type.Null(),
    ]),
    proxy_security_id: Type.Union([
      Type.String({
        description:
          'In certain cases, Plaid will provide the ID of another security whose performance resembles this security, typically when the original security has low volume, or when a private security can be modeled with a publicly traded security.',
      }),
      Type.Null(),
    ]),
    security_id: Type.String({
      description:
        'A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.',
    }),
    sedol: Type.Union([
      Type.String({
        description: '7-character SEDOL, an identifier assigned to securities in the UK.',
      }),
      Type.Null(),
    ]),
    ticker_symbol: Type.Union([
      Type.String({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.String({
        description:
          'The security type of the holding. Valid security types are:\n\n`cash`: Cash, currency, and money market funds\n\n`cryptocurrency`: Digital or virtual currencies\n\n`derivative`: Options, warrants, and other derivative instruments\n\n`equity`: Domestic and foreign equities\n\n`etf`: Multi-asset exchange-traded investment funds\n\n`fixed income`: Bonds and certificates of deposit (CDs)\n\n`loan`: Loans and loan receivables\n\n`mutual fund`: Open- and closed-end vehicles pooling funds of multiple investors\n\n`other`: Unknown or other investment types',
      }),
      Type.Null(),
    ]),
    unofficial_currency_code: Type.Union([
      Type.String({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      Type.Null(),
    ]),
    update_datetime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time at which `close_price` is accurate, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). Always `null` if `close_price` is `null`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Contains details about a security' },
)

export type Security = Static<typeof SecuritySchema>

export const InvestmentsHoldingsGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description: 'The accounts associated with the Item',
    }),
    holdings: Type.Array(HoldingSchema, {
      description:
        'The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. ',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: Type.Array(SecuritySchema, {
      description:
        'Objects describing the securities held in the accounts associated with the Item. ',
    }),
  },
  {
    description:
      'InvestmentsHoldingsGetResponse defines the response schema for `/investments/holdings/get`',
  },
)

export type InvestmentsHoldingsGetResponse = Static<typeof InvestmentsHoldingsGetResponseSchema>

export const InvestmentsTransactionsGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of `account_ids` to retrieve for the Item.',
      }),
    ),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transactions to fetch.\n',
        default: 100,
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of transactions to skip when fetching transaction history',
        default: 0,
      }),
    ),
  },
  {
    description:
      'An optional object to filter `/investments/transactions/get` results. If provided, must be non-`null`.',
  },
)

export type InvestmentsTransactionsGetRequestOptions = Static<
  typeof InvestmentsTransactionsGetRequestOptionsSchema
>

export const InvestmentsTransactionsGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    end_date: Type.String({
      format: 'date',
      description:
        'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
    }),
    options: Type.Optional(InvestmentsTransactionsGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.String({
      format: 'date',
      description:
        'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
    }),
  },
  {
    description:
      'InvestmentsTransactionsGetRequest defines the request schema for `/investments/transactions/get`',
  },
)

export type InvestmentsTransactionsGetRequest = Static<
  typeof InvestmentsTransactionsGetRequestSchema
>

export const InvestmentsTransactionsGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description: 'The accounts for which transaction history is being fetched.',
    }),
    investment_transactions: Type.Array(InvestmentTransactionSchema, {
      description: 'The transactions being fetched',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: Type.Array(SecuritySchema, {
      description: 'All securities for which there is a corresponding transaction being fetched.',
    }),
    total_investment_transactions: Type.Integer({
      description:
        'The total number of transactions available within the date range specified. If `total_investment_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
    }),
  },
  {
    description:
      'InvestmentsTransactionsGetResponse defines the response schema for `/investments/transactions/get`',
  },
)

export type InvestmentsTransactionsGetResponse = Static<
  typeof InvestmentsTransactionsGetResponseSchema
>

export const InvestmentsTransactionsOverrideSchema = Type.Object(
  {
    currency: Type.String({
      description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`',
    }),
    date: Type.String({
      format: 'date',
      description:
        'Posting date for the transaction. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
    }),
    fees: Type.Optional(
      Type.Number({ description: 'The combined value of all fees applied to this transaction.' }),
    ),
    name: Type.String({ description: "The institution's description of the transaction." }),
    price: Type.Number({
      description: 'The price of the security at which this transaction occurred.',
    }),
    quantity: Type.Number({
      description:
        'The number of units of the security involved in this transaction. Must be positive if the type is a buy and negative if the type is a sell.',
    }),
    security: Type.Optional(SecurityOverrideSchema),
    type: Type.String({
      description:
        'The type of the investment transaction. Possible values are:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
    }),
  },
  { description: 'Specify the list of investments transactions on the account.' },
)

export type InvestmentsTransactionsOverride = Static<typeof InvestmentsTransactionsOverrideSchema>

export const ItemAccessTokenInvalidateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ItemAccessTokenInvalidateRequest defines the request schema for `/item/access_token/invalidate`',
  },
)

export type ItemAccessTokenInvalidateRequest = Static<typeof ItemAccessTokenInvalidateRequestSchema>

export const ItemAccessTokenInvalidateResponseSchema = Type.Object(
  { new_access_token: AccessTokenSchema, request_id: RequestIDSchema },
  {
    description:
      'ItemAccessTokenInvalidateResponse defines the response schema for `/item/access_token/invalidate`',
  },
)

export type ItemAccessTokenInvalidateResponse = Static<
  typeof ItemAccessTokenInvalidateResponseSchema
>

export const ItemActivityListRequestSchema = Type.Object(
  {
    access_token: Type.Optional(AccessTokenSchema),
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(Type.Integer({ minimum: 1, maximum: 50, default: 50 })),
    cursor: Type.Optional(Type.String({ description: 'Cursor used for pagination.' })),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request to list a historical log of user consent events.' },
)

export type ItemActivityListRequest = Static<typeof ItemActivityListRequestSchema>

export const ItemActivityListResponseSchema = Type.Object(
  {
    activities: Type.Array(ActivitySchema, { description: 'A list of activities.' }),
    cursor: Type.Optional(Type.String({ description: 'Cursor used for pagination.' })),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Describes a historical log of user consent events.' },
)

export type ItemActivityListResponse = Static<typeof ItemActivityListResponseSchema>

export const ItemApplicationListRequestSchema = Type.Object(
  {
    access_token: Type.Optional(AccessTokenNullableSchema),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request to list connected applications for a user.' },
)

export type ItemApplicationListRequest = Static<typeof ItemApplicationListRequestSchema>

export const ItemApplicationListResponseSchema = Type.Object(
  {
    applications: Type.Array(ConnectedApplicationSchema, {
      description: 'A list of connected applications.',
    }),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Describes the connected application for a particular end user.' },
)

export type ItemApplicationListResponse = Static<typeof ItemApplicationListResponseSchema>

export const ItemApplicationListUserAuthSchema = Type.Union([
  Type.Object(
    {
      fi_username_hash: Type.Optional(
        Type.Union([Type.String({ description: 'Account username hashed by FI.' }), Type.Null()]),
      ),
      user_id: Type.Optional(
        Type.Union([Type.String({ description: 'Account username.' }), Type.Null()]),
      ),
    },
    {
      description:
        'User authentication parameters, for clients making a request without an `access_token`. This is only allowed for select clients and will not be supported in the future. Most clients should call /item/import to obtain an access token before making a request.',
    },
  ),
  Type.Null(),
])

export type ItemApplicationListUserAuth = Static<typeof ItemApplicationListUserAuthSchema>

export const ScopesContextSchema = Type.Union(
  [Type.Literal('ENROLLMENT'), Type.Literal('PORTAL')],
  {
    description:
      'An indicator for when scopes are being updated. When scopes are updated via enrollment (i.e. OAuth), the partner must send `ENROLLMENT`. When scopes are updated in a post-enrollment view, the partner must send `PORTAL`.',
  },
)

export type ScopesContext = Static<typeof ScopesContextSchema>

export const ScopesStateSchema = Type.String({
  description:
    'When scopes are updated during enrollment, this field must be populated with the state sent to the partner in the OAuth Login URI. This field is required when the context is `ENROLLMENT`.',
})

export type ScopesState = Static<typeof ScopesStateSchema>

export const ItemApplicationScopesUpdateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    application_id: ApplicationIDSchema,
    client_id: Type.Optional(APIClientIDSchema),
    context: ScopesContextSchema,
    scopes: ScopesSchema,
    secret: Type.Optional(APISecretSchema),
    state: Type.Optional(ScopesStateSchema),
  },
  {
    description:
      'ItemApplicationScopesUpdateRequest defines the request schema for `/item/application/scopes/update`',
  },
)

export type ItemApplicationScopesUpdateRequest = Static<
  typeof ItemApplicationScopesUpdateRequestSchema
>

export const ItemApplicationScopesUpdateResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'ItemApplicationScopesUpdateResponse defines the response schema for `/item/application/scopes/update`',
  },
)

export type ItemApplicationScopesUpdateResponse = Static<
  typeof ItemApplicationScopesUpdateResponseSchema
>

export const ItemErrorWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`ERROR`' }),
    webhook_type: Type.String({ description: '`ITEM`' }),
  },
  {
    description:
      'Fired when an error is encountered with an Item. The error can be resolved by having the user go through Link’s update mode.',
  },
)

export type ItemErrorWebhook = Static<typeof ItemErrorWebhookSchema>

export const ItemGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'ItemGetRequest defines the request schema for `/item/get`' },
)

export type ItemGetRequest = Static<typeof ItemGetRequestSchema>

export const ItemStatusInvestmentsSchema = Type.Union([
  Type.Object(
    {
      last_failed_update: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed investments update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
          }),
          Type.Null(),
        ]),
      ),
      last_successful_update: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful investments update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Information about the last successful and failed investments update for the Item.',
    },
  ),
  Type.Null(),
])

export type ItemStatusInvestments = Static<typeof ItemStatusInvestmentsSchema>

export const ItemStatusLastWebhookSchema = Type.Union([
  Type.Object(
    {
      code_sent: Type.Optional(
        Type.Union([Type.String({ description: 'The last webhook code sent.' }), Type.Null()]),
      ),
      sent_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of when the webhook was fired.\n',
          }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'Information about the last webhook fired for the Item.' },
  ),
  Type.Null(),
])

export type ItemStatusLastWebhook = Static<typeof ItemStatusLastWebhookSchema>

export const ItemStatusTransactionsSchema = Type.Union([
  Type.Object(
    {
      last_failed_update: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed transactions update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
          }),
          Type.Null(),
        ]),
      ),
      last_successful_update: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful transactions update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Information about the last successful and failed transactions update for the Item.',
    },
  ),
  Type.Null(),
])

export type ItemStatusTransactions = Static<typeof ItemStatusTransactionsSchema>

export const ItemStatusSchema = Type.Union([
  Type.Object(
    {
      investments: Type.Optional(ItemStatusInvestmentsSchema),
      last_webhook: Type.Optional(ItemStatusLastWebhookSchema),
      transactions: Type.Optional(ItemStatusTransactionsSchema),
    },
    { description: 'An object with information about the status of the Item.' },
  ),
  Type.Null(),
])

export type ItemStatus = Static<typeof ItemStatusSchema>

export const ItemStatusNullableSchema = Type.Union([
  Type.Intersect([ItemStatusSchema, Type.Any()], {
    description:
      'Information about the last successful and failed transactions update for the Item.',
  }),
  Type.Null(),
])

export type ItemStatusNullable = Static<typeof ItemStatusNullableSchema>

export const ItemGetResponseSchema = Type.Object(
  {
    item: ItemSchema,
    request_id: RequestIDSchema,
    status: Type.Optional(ItemStatusNullableSchema),
  },
  {
    description:
      'ItemGetResponse defines the response schema for `/item/get` and `/item/webhook/update`',
  },
)

export type ItemGetResponse = Static<typeof ItemGetResponseSchema>

export const ItemImportRequestOptionsSchema = Type.Object(
  {
    webhook: Type.Optional(
      Type.String({
        description:
          'Specifies a webhook URL to associate with an Item. Plaid fires a webhook if credentials fail.\n',
      }),
    ),
  },
  { description: 'An optional object to configure `/item/import` request.' },
)

export type ItemImportRequestOptions = Static<typeof ItemImportRequestOptionsSchema>

export const ItemImportRequestUserAuthSchema = Type.Object(
  {
    auth_token: Type.String({
      description: 'Authorization token Plaid will use to aggregate this user’s accounts',
    }),
    user_id: Type.String({ description: 'Opaque user identifier' }),
  },
  {
    description:
      'Object of user ID and auth token pair, permitting Plaid to aggregate a user’s accounts',
  },
)

export type ItemImportRequestUserAuth = Static<typeof ItemImportRequestUserAuthSchema>

export const ItemImportRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(ItemImportRequestOptionsSchema),
    products: Type.Array(ProductsSchema, { minItems: 1, description: 'Array of product strings' }),
    secret: Type.Optional(APISecretSchema),
    user_auth: ItemImportRequestUserAuthSchema,
  },
  { description: 'ItemImportRequest defines the request schema for `/item/import`' },
)

export type ItemImportRequest = Static<typeof ItemImportRequestSchema>

export const ItemImportResponseSchema = Type.Object(
  { access_token: AccessTokenSchema, request_id: RequestIDSchema },
  { description: 'ItemImportResponse defines the response schema for `/item/import`' },
)

export type ItemImportResponse = Static<typeof ItemImportResponseSchema>

export const ItemProductReadyWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`PRODUCT_READY`' }),
    webhook_type: Type.String({ description: '`INCOME`' }),
  },
  { description: 'Fired once Plaid calculates income from an Item.' },
)

export type ItemProductReadyWebhook = Static<typeof ItemProductReadyWebhookSchema>

export const ItemPublicTokenCreateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ItemPublicTokenCreateRequest defines the request schema for `/item/public_token/create`',
  },
)

export type ItemPublicTokenCreateRequest = Static<typeof ItemPublicTokenCreateRequestSchema>

export const ItemPublicTokenCreateResponseSchema = Type.Object(
  {
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    public_token: Type.String({
      description:
        'A `public_token` for the particular Item corresponding to the specified `access_token`',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'ItemPublicTokenCreateResponse defines the response schema for `/item/public_token/create`',
  },
)

export type ItemPublicTokenCreateResponse = Static<typeof ItemPublicTokenCreateResponseSchema>

export const ItemPublicTokenExchangeRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    public_token: Type.String({
      description:
        'Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/item/public_token/create`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ItemPublicTokenExchangeRequest defines the request schema for `/item/public_token/exchange`',
  },
)

export type ItemPublicTokenExchangeRequest = Static<typeof ItemPublicTokenExchangeRequestSchema>

export const ItemPublicTokenExchangeResponseSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    item_id: Type.String({
      description: 'The `item_id` value of the Item associated with the returned `access_token`',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'ItemPublicTokenExchangeResponse defines the response schema for `/item/public_token/exchange`',
  },
)

export type ItemPublicTokenExchangeResponse = Static<typeof ItemPublicTokenExchangeResponseSchema>

export const ItemRemoveRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'ItemRemoveRequest defines the request schema for `/item/remove`' },
)

export type ItemRemoveRequest = Static<typeof ItemRemoveRequestSchema>

export const ItemRemoveResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'ItemRemoveResponse defines the response schema for `/item/remove`' },
)

export type ItemRemoveResponse = Static<typeof ItemRemoveResponseSchema>

export const ItemWebhookUpdateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    webhook: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'ItemWebhookUpdateRequest defines the request schema for `/item/webhook/update`' },
)

export type ItemWebhookUpdateRequest = Static<typeof ItemWebhookUpdateRequestSchema>

export const ItemWebhookUpdateResponseSchema = Type.Object(
  { item: ItemSchema, request_id: RequestIDSchema },
  {
    description: 'ItemWebhookUpdateResponse defines the response schema for `/item/webhook/update`',
  },
)

export type ItemWebhookUpdateResponse = Static<typeof ItemWebhookUpdateResponseSchema>

export const JWKPublicKeySchema = Type.Object(
  {
    alg: Type.String({
      description:
        'The alg member identifies the cryptographic algorithm family used with the key.',
    }),
    created_at: Type.Integer({
      description: 'The timestamp when the key was created, in Unix time.',
    }),
    crv: Type.String({
      description: 'The crv member identifies the cryptographic curve used with the key.',
    }),
    expired_at: Type.Union([
      Type.Integer({ description: 'The timestamp when the key expired, in Unix time.' }),
      Type.Null(),
    ]),
    kid: Type.String({
      description:
        'The kid (Key ID) member can be used to match a specific key. This can be used, for instance, to choose among a set of keys within the JWK during key rollover.',
    }),
    kty: Type.String({
      description:
        'The kty (key type) parameter identifies the cryptographic algorithm family used with the key, such as RSA or EC.',
    }),
    use: Type.String({
      description:
        'The use (public key use) parameter identifies the intended use of the public key.',
    }),
    x: Type.String({
      description:
        "The x member contains the x coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
    }),
    y: Type.String({
      description:
        "The y member contains the y coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
    }),
  },
  {
    description:
      'A JSON Web Key (JWK) that can be used in conjunction with [JWT libraries](https://jwt.io/#libraries-io) to verify Plaid webhooks',
  },
)

export type JWKPublicKey = Static<typeof JWKPublicKeySchema>

export const JWTHeaderSchema = Type.Object(
  { id: Type.String() },
  { description: 'A JWT Header, used for webhook validation' },
)

export type JWTHeader = Static<typeof JWTHeaderSchema>

export const LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  {
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective liabilities fields that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["past_amount_due"] }`\n',
  },
)

export type LiabilitiesAccountIdsWithUpdatedLiabilities = Static<
  typeof LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema
>

export const LiabilitiesDefaultUpdateWebhookSchema = Type.Object(
  {
    account_ids_with_new_liabilities: Type.Array(Type.String(), {
      description: "An array of `account_id`'s for accounts that contain new liabilities.'",
    }),
    account_ids_with_updated_liabilities: LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: Type.String({ description: '`LIABILITIES`' }),
  },
  {
    description:
      'The webhook of type `LIABILITIES` and code `DEFAULT_UPDATE` will be fired when new or updated liabilities have been detected on a liabilities item.',
  },
)

export type LiabilitiesDefaultUpdateWebhook = Static<typeof LiabilitiesDefaultUpdateWebhookSchema>

export const LiabilitiesGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of accounts to retrieve for the Item.\n\nAn error will be returned if a provided `account_id` is not associated with the Item',
      }),
    ),
  },
  {
    description:
      'An optional object to filter `/liabilities/get` results. If provided, `options` cannot be null.',
  },
)

export type LiabilitiesGetRequestOptions = Static<typeof LiabilitiesGetRequestOptionsSchema>

export const LiabilitiesGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(LiabilitiesGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'LiabilitiesGetRequest defines the request schema for `/liabilities/get`' },
)

export type LiabilitiesGetRequest = Static<typeof LiabilitiesGetRequestSchema>

export const MortgageInterestRateSchema = Type.Object(
  {
    percentage: Type.Union([
      Type.Number({
        description:
          'Percentage value (interest rate of current mortgage, not APR) of interest payable on a loan.',
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.String({ description: 'The type of interest charged (fixed or variable).' }),
      Type.Null(),
    ]),
  },
  { description: 'Object containing metadata about the interest rate for the mortgage.' },
)

export type MortgageInterestRate = Static<typeof MortgageInterestRateSchema>

export const MortgagePropertyAddressSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'The city name.' }), Type.Null()]),
    country: Type.Union([
      Type.String({ description: 'The ISO 3166-1 alpha-2 country code.' }),
      Type.Null(),
    ]),
    postal_code: Type.Union([
      Type.String({ description: 'The five or nine digit postal code.' }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({ description: 'The region or state (example "NC").' }),
      Type.Null(),
    ]),
    street: Type.Union([
      Type.String({ description: 'The full street address (example "564 Main Street, Apt 15").' }),
      Type.Null(),
    ]),
  },
  { description: 'Object containing fields describing property address.' },
)

export type MortgagePropertyAddress = Static<typeof MortgagePropertyAddressSchema>

export const MortgageLiabilitySchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The ID of the account that this liability belongs to.',
    }),
    account_number: Type.String({ description: 'The account number of the loan.' }),
    current_late_fee: Type.Union([
      Type.Number({ description: 'The current outstanding amount charged for late payment.' }),
      Type.Null(),
    ]),
    escrow_balance: Type.Union([
      Type.Number({
        description:
          'Total amount held in escrow to pay taxes and insurance on behalf of the borrower.',
      }),
      Type.Null(),
    ]),
    has_pmi: Type.Union([
      Type.Boolean({
        description: 'Indicates whether the borrower has private mortgage insurance in effect.',
      }),
      Type.Null(),
    ]),
    has_prepayment_penalty: Type.Union([
      Type.Boolean({
        description:
          'Indicates whether the borrower will pay a penalty for early payoff of mortgage.',
      }),
      Type.Null(),
    ]),
    interest_rate: MortgageInterestRateSchema,
    last_payment_amount: Type.Union([
      Type.Number({ description: 'The amount of the last payment.' }),
      Type.Null(),
    ]),
    last_payment_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    loan_term: Type.Union([
      Type.String({ description: 'Full duration of mortgage as at origination (e.g. `10 year`).' }),
      Type.Null(),
    ]),
    loan_type_description: Type.Union([
      Type.String({
        description:
          'Description of the type of loan, for example `conventional`, `fixed`, or `variable`. This field is provided directly from the loan servicer and does not have an enumerated set of possible values.',
      }),
      Type.Null(),
    ]),
    maturity_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'Original date on which mortgage is due in full. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    next_monthly_payment: Type.Union([
      Type.Number({ description: 'The amount of the next payment.' }),
      Type.Null(),
    ]),
    next_payment_due_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The due date for the next payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    origination_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    origination_principal_amount: Type.Union([
      Type.Number({ description: 'The original principal balance of the mortgage.' }),
      Type.Null(),
    ]),
    past_due_amount: Type.Union([
      Type.Number({ description: 'Amount of loan (principal + interest) past due for payment.' }),
      Type.Null(),
    ]),
    property_address: MortgagePropertyAddressSchema,
    ytd_interest_paid: Type.Union([
      Type.Number({ description: 'The year to date (YTD) interest paid.' }),
      Type.Null(),
    ]),
    ytd_principal_paid: Type.Union([
      Type.Number({ description: 'The YTD principal paid.' }),
      Type.Null(),
    ]),
  },
  { description: 'Contains details about a mortgage account.' },
)

export type MortgageLiability = Static<typeof MortgageLiabilitySchema>

export const StudentLoanStatusSchema = Type.Object(
  {
    end_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date until which the loan will be in its current status. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.Union(
        [
          Type.Literal('cancelled'),
          Type.Literal('charged off'),
          Type.Literal('claim'),
          Type.Literal('consolidated'),
          Type.Literal('deferment'),
          Type.Literal('delinquent'),
          Type.Literal('discharged'),
          Type.Literal('extension'),
          Type.Literal('forbearance'),
          Type.Literal('in grace'),
          Type.Literal('in military'),
          Type.Literal('in school'),
          Type.Literal('not fully disbursed'),
          Type.Literal('other'),
          Type.Literal('paid in full'),
          Type.Literal('refunded'),
          Type.Literal('repayment'),
          Type.Literal('transferred'),
        ],
        { description: 'The status type of the student loan' },
      ),
      Type.Null(),
    ]),
  },
  { description: 'An object representing the status of the student loan' },
)

export type StudentLoanStatus = Static<typeof StudentLoanStatusSchema>

export const PSLFStatusSchema = Type.Object(
  {
    estimated_eligibility_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The estimated date borrower will have completed 120 qualifying monthly payments. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    payments_made: Type.Union([
      Type.Number({ description: 'The number of qualifying payments that have been made.' }),
      Type.Null(),
    ]),
    payments_remaining: Type.Union([
      Type.Number({ description: 'The number of qualifying payments remaining.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      "Information about the student's eligibility in the Public Service Loan Forgiveness program. This is only returned if the institution is FedLoan (`ins_116527`). ",
  },
)

export type PSLFStatus = Static<typeof PSLFStatusSchema>

export const StudentRepaymentPlanSchema = Type.Object(
  {
    description: Type.Union([
      Type.String({
        description: 'The description of the repayment plan as provided by the servicer.',
      }),
      Type.Null(),
    ]),
    type: Type.Union([
      Type.Union(
        [
          Type.Literal('extended graduated'),
          Type.Literal('extended standard'),
          Type.Literal('graduated'),
          Type.Literal('income-contingent repayment'),
          Type.Literal('income-based repayment'),
          Type.Literal('interest-only'),
          Type.Literal('other'),
          Type.Literal('pay as you earn'),
          Type.Literal('revised pay as you earn'),
          Type.Literal('standard'),
        ],
        { description: 'The type of the repayment plan.' },
      ),
      Type.Null(),
    ]),
  },
  { description: 'An object representing the repayment plan for the student loan' },
)

export type StudentRepaymentPlan = Static<typeof StudentRepaymentPlanSchema>

export const ServicerAddressDataSchema = Type.Object(
  {
    city: Type.Union([Type.String({ description: 'The full city name' }), Type.Null()]),
    country: Type.Union([
      Type.String({ description: 'The ISO 3166-1 alpha-2 country code' }),
      Type.Null(),
    ]),
    postal_code: Type.Union([Type.String({ description: 'The postal code' }), Type.Null()]),
    region: Type.Union([
      Type.String({ description: 'The region or state\nExample: `"NC"`' }),
      Type.Null(),
    ]),
    street: Type.Union([
      Type.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'The address of the student loan servicer. This is generally the remittance address to which payments should be sent.',
  },
)

export type ServicerAddressData = Static<typeof ServicerAddressDataSchema>

export const StudentLoanSchema = Type.Object(
  {
    account_id: Type.Union([
      Type.String({ description: 'The ID of the account that this liability belongs to.' }),
      Type.Null(),
    ]),
    account_number: Type.Union([
      Type.String({
        description:
          'The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number).',
      }),
      Type.Null(),
    ]),
    disbursement_dates: Type.Union([
      Type.Array(Type.String({ format: 'date' }), {
        description:
          'The dates on which loaned funds were disbursed or will be disbursed. These are often in the past. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    expected_payoff_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date when the student loan is expected to be paid off. Availability for this field is limited. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    guarantor: Type.Union([
      Type.String({ description: 'The guarantor of the student loan.' }),
      Type.Null(),
    ]),
    interest_rate_percentage: Type.Number({
      description: 'The interest rate on the loan as a percentage.',
    }),
    is_overdue: Type.Union([
      Type.Boolean({
        description:
          '`true` if a payment is currently overdue. Availability for this field is limited.',
      }),
      Type.Null(),
    ]),
    last_payment_amount: Type.Union([
      Type.Number({ description: 'The amount of the last payment.' }),
      Type.Null(),
    ]),
    last_payment_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    last_statement_issue_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    loan_name: Type.Union([
      Type.String({ description: 'The type of loan, e.g., "Consolidation Loans".' }),
      Type.Null(),
    ]),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: Type.Union([
      Type.Number({
        description:
          'The minimum payment due for the next billing cycle. There are some exceptions:\nSome institutions require a minimum payment across all loans associated with an account number. Our API presents that same minimum payment amount on each loan. The institutions that do this are: Great Lakes ( `ins_116861`), Firstmark (`ins_116295`), Commonbond Firstmark Services (`ins_116950`), Nelnet (`ins_116528`), EdFinancial Services (`ins_116304`), Granite State (`ins_116308`), and Oklahoma Student Loan Authority (`ins_116945`).\nFirstmark (`ins_116295` ) and Navient (`ins_116248`) will display as $0 if there is an autopay program in effect.',
      }),
      Type.Null(),
    ]),
    next_payment_due_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. A payment is not expected if `loan_status.type` is `deferment`, `in_school`, `consolidated`, `paid in full`, or `transferred`. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      Type.Null(),
    ]),
    origination_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
      Type.Null(),
    ]),
    origination_principal_amount: Type.Union([
      Type.Number({ description: 'The original principal balance of the loan.' }),
      Type.Null(),
    ]),
    outstanding_interest_amount: Type.Union([
      Type.Number({
        description:
          'The total dollar amount of the accrued interest balance. For Sallie Mae ( `ins_116944`), this amount is included in the current balance of the loan, so this field will return as `null`.',
      }),
      Type.Null(),
    ]),
    payment_reference_number: Type.Union([
      Type.String({
        description:
          'The relevant account number that should be used to reference this loan for payments. In the majority of cases, `payment_reference_number` will match `account_number,` but in some institutions, such as Great Lakes (`ins_116861`), it will be different.',
      }),
      Type.Null(),
    ]),
    pslf_status: PSLFStatusSchema,
    repayment_plan: StudentRepaymentPlanSchema,
    sequence_number: Type.Union([
      Type.String({
        description:
          'The sequence number of the student loan. Heartland ECSI (`ins_116948`) does not make this field available.',
      }),
      Type.Null(),
    ]),
    servicer_address: ServicerAddressDataSchema,
    ytd_interest_paid: Type.Union([
      Type.Number({
        description:
          'The year to date (YTD) interest paid. Availability for this field is limited.',
      }),
      Type.Null(),
    ]),
    ytd_principal_paid: Type.Union([
      Type.Number({
        description:
          'The year to date (YTD) principal paid. Availability for this field is limited.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Contains details about a student loan account' },
)

export type StudentLoan = Static<typeof StudentLoanSchema>

export const LiabilitiesObjectSchema = Type.Object(
  {
    credit: Type.Union([
      Type.Array(CreditCardLiabilitySchema, { description: 'The credit accounts returned.' }),
      Type.Null(),
    ]),
    mortgage: Type.Union([
      Type.Array(MortgageLiabilitySchema, { description: 'The mortgage accounts returned.' }),
      Type.Null(),
    ]),
    student: Type.Union([
      Type.Array(StudentLoanSchema, { description: 'The student loan accounts returned.' }),
      Type.Null(),
    ]),
  },
  { description: 'An object containing liability accounts' },
)

export type LiabilitiesObject = Static<typeof LiabilitiesObjectSchema>

export const LiabilitiesGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description: 'An array of accounts associated with the Item',
    }),
    item: ItemSchema,
    liabilities: LiabilitiesObjectSchema,
    request_id: RequestIDSchema,
  },
  { description: 'LiabilitiesGetResponse defines the response schema for `/liabilities/get`' },
)

export type LiabilitiesGetResponse = Static<typeof LiabilitiesGetResponseSchema>

export const StudentLoanRepaymentModelSchema = Type.Object(
  {
    non_repayment_months: Type.Number({
      description: 'Configures the number of months before repayment starts.',
    }),
    repayment_months: Type.Number({
      description: 'Configures the number of months of repayments before the loan is paid off.',
    }),
    type: Type.String({
      description: 'The only currently supported value for this field is `standard`.',
    }),
  },
  {
    description:
      'Student loan repayment information used to configure Sandbox test data for the Liabilities product',
  },
)

export type StudentLoanRepaymentModel = Static<typeof StudentLoanRepaymentModelSchema>

export const LiabilityOverrideSchema = Type.Object(
  {
    balance_transfer_apr: Type.Number({
      description:
        'The balance transfer APR percentage value. Can only be set if `type` is `credit`.',
    }),
    cash_apr: Type.Number({
      description: 'The cash APR percentage value. Can only be set if `type` is `credit`.',
    }),
    expected_payoff_date: Type.String({
      format: 'date',
      description:
        'Override the `expected_payoff_date` field. Can only be set if `type` is `student`.',
    }),
    guarantor: Type.String({
      description: 'Override the `guarantor` field. Can only be set if `type` is `student`.',
    }),
    interest_capitalization_grace_period_months: Type.Number({
      description:
        'If set, interest capitalization begins at the given number of months after loan origination. By default interest is never capitalized. Can only be set if `type` is `student`.',
    }),
    is_federal: Type.Boolean({
      description: 'Override the `is_federal` field. Can only be set if `type` is `student`.',
    }),
    is_overdue: Type.Boolean({ description: 'Override the `is_overdue` field' }),
    last_payment_amount: Type.Number({
      description:
        'Override the `last_payment_amount` field. Can only be set if `type` is `credit`.',
    }),
    loan_name: Type.String({
      description: 'Override the `loan_name` field. Can only be set if `type` is `student`.',
    }),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: Type.Number({
      description:
        'Override the `minimum_payment_amount` field. Can only be set if `type` is `credit` or `student`.',
    }),
    nominal_apr: Type.Number({
      description:
        'The interest rate on the loan as a percentage. Can only be set if `type` is `student`.',
    }),
    origination_date: Type.String({
      format: 'date',
      description:
        'The date on which the loan was initially lent, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Can only be set if `type` is `student`.',
    }),
    payment_reference_number: Type.String({
      description:
        'Override the `payment_reference_number` field. Can only be set if `type` is `student`.',
    }),
    principal: Type.Number({
      description: 'The original loan principal. Can only be set if `type` is `student`.',
    }),
    pslf_status: PSLFStatusSchema,
    purchase_apr: Type.Number({
      description:
        'The purchase APR percentage value. For simplicity, this is the only interest rate used to calculate interest charges. Can only be set if `type` is `credit`.',
    }),
    repayment_model: StudentLoanRepaymentModelSchema,
    repayment_plan_description: Type.String({
      description:
        'Override the `repayment_plan.description` field. Can only be set if `type` is `student`.',
    }),
    repayment_plan_type: Type.String({
      description:
        'Override the `repayment_plan.type` field. Can only be set if `type` is `student`. Possible values are: `"extended graduated"`, `"extended standard"`, `"graduated"`, `"income-contingent repayment"`, `"income-based repayment"`, `"interest only"`, `"other"`, `"pay as you earn"`, `"revised pay as you earn"`, or `"standard"`.',
    }),
    sequence_number: Type.String({
      description: 'Override the `sequence_number` field. Can only be set if `type` is `student`.',
    }),
    servicer_address: AddressSchema,
    special_apr: Type.Number({
      description: 'The special APR percentage value. Can only be set if `type` is `credit`.',
    }),
    type: Type.String({
      description:
        'The type of the liability object, either `credit` or `student`. Mortgages are not currently supported in the custom Sandbox.',
    }),
  },
  { description: 'Used to configure Sandbox test data for the Liabilities product' },
)

export type LiabilityOverride = Static<typeof LiabilityOverrideSchema>

export const LinkDeliveryVerificationStatusSchema = Type.Union(
  [
    Type.Literal('automatically_verified'),
    Type.Literal('pending_automatic_verification'),
    Type.Literal('pending_manual_verification'),
    Type.Literal('manually_verified'),
    Type.Literal('verification_expired'),
    Type.Literal('verification_failed'),
  ],
  { description: "Indicates an Item's micro-deposit-based verification status." },
)

export type LinkDeliveryVerificationStatus = Static<typeof LinkDeliveryVerificationStatusSchema>

export const LinkDeliveryAccountSchema = Type.Object(
  {
    class_type: Type.Optional(
      Type.String({
        description:
          'If micro-deposit verification is being used, indicates whether the account being verified is a `business` or `personal` account.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The Plaid `account_id`' })),
    mask: Type.Optional(
      Type.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts. It may also not match the mask that the bank displays to the user.",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The official account name' })),
    subtype: Type.Optional(
      Type.String({
        description:
          'The account subtype. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The account type. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      }),
    ),
    verification_status: Type.Optional(LinkDeliveryVerificationStatusSchema),
  },
  { description: 'Information related to account attached to the connected Item' },
)

export type LinkDeliveryAccount = Static<typeof LinkDeliveryAccountSchema>

export const LinkDeliveryInstitutionSchema = Type.Object(
  {
    institution_id: Type.Optional(Type.String({ description: 'The Plaid institution identifier' })),
    name: Type.Optional(
      Type.String({ description: "The full institution name, such as 'Wells Fargo'" }),
    ),
  },
  { description: 'Information related to the financial institution.' },
)

export type LinkDeliveryInstitution = Static<typeof LinkDeliveryInstitutionSchema>

export const LinkCallbackMetadataSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(LinkDeliveryAccountSchema, {
        description:
          'A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, accounts will only include selected accounts.',
      }),
    ),
    event_name: Type.Optional(
      Type.String({
        description: 'Name of the Link callback e.g `onEvent`, `onExit`, `onSuccess`',
      }),
    ),
    institution: Type.Optional(LinkDeliveryInstitutionSchema),
    link_session_id: Type.Optional(
      Type.String({
        description:
          "A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround.",
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'The request ID for the last request made by Link. This can be shared with Plaid Support to expedite investigation.',
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Indicates where in the flow the Link user exited' }),
    ),
  },
  { description: 'Information related to the callback from the hosted Link session.' },
)

export type LinkCallbackMetadata = Static<typeof LinkCallbackMetadataSchema>

export const LinkDeliveryCallbackWebhookSchema = Type.Object(
  {
    error: Type.Optional(PlaidErrorSchema),
    link_callback_metadata: LinkCallbackMetadataSchema,
    link_delivery_session_id: Type.String({ description: 'The ID of the link delivery session.' }),
    timestamp: Type.String({
      description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_code: Type.String({ description: '`LINK_CALLBACK`' }),
    webhook_type: Type.String({ description: '`LINK_DELIVERY`' }),
  },
  {
    description:
      'Webhook containing metadata proxied over from Link callback e.g `onEvent`, `onExit`, `onSuccess`.',
  },
)

export type LinkDeliveryCallbackWebhook = Static<typeof LinkDeliveryCallbackWebhookSchema>

export const LinkDeliveryDeliveryMethodSchema = Type.Union(
  [Type.Literal('SMS'), Type.Literal('EMAIL')],
  {
    description:
      'The delivery method to be used to deliver the Link Delivery URL.\n\n`SMS`: The URL will be delivered through SMS\n\n`EMAIL`: The URL will be delivered through email',
  },
)

export type LinkDeliveryDeliveryMethod = Static<typeof LinkDeliveryDeliveryMethodSchema>

export const LinkDeliveryCommunicationMethodSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'The address to deliver the Link Delivery URL' }),
    ),
    method: Type.Optional(LinkDeliveryDeliveryMethodSchema),
  },
  { description: 'The communication method containing both the type and address to send the URL.' },
)

export type LinkDeliveryCommunicationMethod = Static<typeof LinkDeliveryCommunicationMethodSchema>

export const LinkDeliveryCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    communication_methods: Type.Array(LinkDeliveryCommunicationMethodSchema, {
      description: 'The list of communication methods to send the Link Delivery URL to.',
    }),
    link_token: Type.String({
      description:
        'A `link_token` from a previous invocation of `/link/token/create` with Link Delivery enabled.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'LinkDeliveryCreateRequest defines the request schema for `/link_delivery/create`',
  },
)

export type LinkDeliveryCreateRequest = Static<typeof LinkDeliveryCreateRequestSchema>

export const LinkDeliveryCreateResponseSchema = Type.Object(
  {
    link_delivery_session_id: Type.String({
      description:
        'The ID for the Link Delivery session. Same as the `link_token` string excluding the "link-{env}-" prefix.',
    }),
    link_delivery_url: Type.String({
      description:
        'The URL to the Link Delivery session, which will be delivered by the specified delivery method.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'LinkDeliveryCreateResponse defines the response schema for `/link_delivery/create`',
  },
)

export type LinkDeliveryCreateResponse = Static<typeof LinkDeliveryCreateResponseSchema>

export const LinkDeliveryGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    link_delivery_session_id: Type.String({
      description:
        'The ID for the Link Delivery session from a previous invocation of `/link_delivery/create`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'LinkDeliveryGetRequest defines the request schema for `/link_delivery/get`' },
)

export type LinkDeliveryGetRequest = Static<typeof LinkDeliveryGetRequestSchema>

export const LinkDeliverySessionStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('OPENED'),
    Type.Literal('COMPLETED'),
    Type.Literal('EXPIRED'),
  ],
  {
    description:
      'The status of the given Link Delivery Session.\n\n`CREATED`: The session is created but not yet accessed by the user\n\n`OPENED`: The session is opened by the user but not yet completed\n\n`COMPLETED`: The session has been completed by the user\n\n`EXPIRED`: The session has expired',
  },
)

export type LinkDeliverySessionStatus = Static<typeof LinkDeliverySessionStatusSchema>

export const LinkDeliveryGetResponseSchema = Type.Object(
  {
    access_tokens: Type.Optional(
      Type.Union([
        Type.Array(AccessTokenSchema, {
          description: 'An array of access tokens associated with the Link Delivery session.',
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was completed at.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was created at.',
    }),
    item_ids: Type.Optional(
      Type.Union([
        Type.Array(ItemIdSchema, {
          description: 'An array of `item_id`s associated with the Link Delivery session.',
        }),
        Type.Null(),
      ]),
    ),
    request_id: RequestIDSchema,
    status: LinkDeliverySessionStatusSchema,
  },
  { description: 'LinkDeliveryGetRequest defines the response schema for `/link_delivery/get`' },
)

export type LinkDeliveryGetResponse = Static<typeof LinkDeliveryGetResponseSchema>

export const LinkDeliveryWebhookCommunicationMethodSchema = Type.Union(
  [Type.Literal('sms'), Type.Literal('email')],
  { description: 'The communication method used to deliver the hosted link session' },
)

export type LinkDeliveryWebhookCommunicationMethod = Static<
  typeof LinkDeliveryWebhookCommunicationMethodSchema
>

export const LinkDeliveryWebhookDeliveryStatusSchema = Type.Union(
  [Type.Literal('succeeded'), Type.Literal('failed')],
  { description: 'The status of the delivery of the hosted link to the user' },
)

export type LinkDeliveryWebhookDeliveryStatus = Static<
  typeof LinkDeliveryWebhookDeliveryStatusSchema
>

export const LinkDeliveryMetadataSchema = Type.Object(
  {
    communication_method: Type.Optional(LinkDeliveryWebhookCommunicationMethodSchema),
    delivery_status: Type.Optional(LinkDeliveryWebhookDeliveryStatusSchema),
  },
  {
    description: 'Information related to the related to the delivery of the link session to users',
  },
)

export type LinkDeliveryMetadata = Static<typeof LinkDeliveryMetadataSchema>

export const LinkOAuthCorrelationIdExchangeRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    link_correlation_id: Type.String({
      description: 'A `link_correlation_id` from a received OAuth redirect URI callback',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'LinkOAuthCorrelationIdExchangeRequest defines the request schema for `/link/oauth/correlation_id/exchange`',
  },
)

export type LinkOAuthCorrelationIdExchangeRequest = Static<
  typeof LinkOAuthCorrelationIdExchangeRequestSchema
>

export const LinkOAuthCorrelationIdExchangeResponseSchema = Type.Object(
  {
    link_token: Type.String({
      description:
        'The `link_token` associated to the given `link_correlation_id`, which can be used to re-initialize Link.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'LinkOAuthCorrelationIdExchangeResponse defines the response schema for `/link/oauth/correlation_id/exchange`',
  },
)

export type LinkOAuthCorrelationIdExchangeResponse = Static<
  typeof LinkOAuthCorrelationIdExchangeResponseSchema
>

export const LinkTokenAccountFiltersSchema = Type.Object(
  {
    credit: Type.Optional(CreditFilterSchema),
    depository: Type.Optional(DepositoryFilterSchema),
    investment: Type.Optional(InvestmentFilterSchema),
    loan: Type.Optional(LoanFilterSchema),
  },
  {
    description:
      'By default, Link will provide limited account filtering: it will only display Institutions that are compatible with all products supplied in the `products` parameter of `/link/token/create`, and, if `auth` is specified in the `products` array, will also filter out accounts other than `checking` and `savings` accounts on the Account Select pane. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of accounts shown by the bank in the OAuth window.\n',
  },
)

export type LinkTokenAccountFilters = Static<typeof LinkTokenAccountFiltersSchema>

export const LinkTokenCreateCreditFilterSchema = Type.Object(
  { account_subtypes: Type.Optional(CreditAccountSubtypesSchema) },
  { description: 'A filter to apply to `credit`-type accounts' },
)

export type LinkTokenCreateCreditFilter = Static<typeof LinkTokenCreateCreditFilterSchema>

export const LinkTokenCreateDepositoryFilterSchema = Type.Object(
  { account_subtypes: Type.Optional(DepositoryAccountSubtypesSchema) },
  { description: 'A filter to apply to `depository`-type accounts' },
)

export type LinkTokenCreateDepositoryFilter = Static<typeof LinkTokenCreateDepositoryFilterSchema>

export const LinkTokenCreateInstitutionDataSchema = Type.Object(
  {
    routing_number: Type.Optional(
      Type.String({ description: 'The routing number of the bank to highlight.' }),
    ),
  },
  { description: 'A map containing data used to highlight institutions in Link.' },
)

export type LinkTokenCreateInstitutionData = Static<typeof LinkTokenCreateInstitutionDataSchema>

export const LinkTokenCreateInvestmentFilterSchema = Type.Object(
  { account_subtypes: Type.Optional(InvestmentAccountSubtypesSchema) },
  {
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  },
)

export type LinkTokenCreateInvestmentFilter = Static<typeof LinkTokenCreateInvestmentFilterSchema>

export const LinkTokenCreateLoanFilterSchema = Type.Object(
  { account_subtypes: Type.Optional(LoanAccountSubtypesSchema) },
  { description: 'A filter to apply to `loan`-type accounts' },
)

export type LinkTokenCreateLoanFilter = Static<typeof LinkTokenCreateLoanFilterSchema>

export const LinkTokenCreateRequestAuthSchema = Type.Object(
  {
    auth_type_select_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether Auth Type Select is enabled for the Link session, allowing the end user to choose between linking instantly or manually prior to selecting their financial institution. Note that this can only be true if `same_day_microdeposits_enabled` is set to true.',
        default: false,
      }),
    ),
    automated_microdeposits_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the Link session is enabled for the Automated Micro-deposits flow.',
      }),
    ),
    flow_type: Type.Optional(
      Type.Literal('FLEXIBLE_AUTH', {
        description: 'This field has been deprecated in favor of `auth_type_select_enabled`.',
        deprecated: true,
      }),
    ),
    instant_match_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the Link session is enabled for the Instant Match flow. As of November 2022, Instant Match will be enabled by default. Instant Match can be disabled by setting this field to `false`.',
      }),
    ),
    same_day_microdeposits_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the Link session is enabled for the Same Day Micro-deposits flow.',
      }),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Auth product. This field can be used to enable or disable extended Auth flows for the resulting Link session. Omitting any field will result in a default that can be configured by your account manager.',
  },
)

export type LinkTokenCreateRequestAuth = Static<typeof LinkTokenCreateRequestAuthSchema>

export const LinkTokenCreateRequestDepositSwitchSchema = Type.Object(
  {
    deposit_switch_id: Type.String({
      description: 'The `deposit_switch_id` provided by the `/deposit_switch/create` endpoint.',
    }),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Deposit Switch (beta) product. This field is required if `deposit_switch` is included in the `products` array.',
  },
)

export type LinkTokenCreateRequestDepositSwitch = Static<
  typeof LinkTokenCreateRequestDepositSwitchSchema
>

export const LinkTokenCreateRequestEmploymentBankIncomeSchema = Type.Object(
  {
    days_requested: Type.Integer({
      description: 'The number of days of data to request for the Bank Employment product.',
    }),
  },
  {
    description:
      'Specifies options for initializing Link for use with Bank Employment. This field is required if `employment` is included in the `products` array and `bank` is specified in `employment_source_types`.',
  },
)

export type LinkTokenCreateRequestEmploymentBankIncome = Static<
  typeof LinkTokenCreateRequestEmploymentBankIncomeSchema
>

export const LinkTokenCreateRequestEmploymentSchema = Type.Object(
  {
    bank_employment: Type.Optional(LinkTokenCreateRequestEmploymentBankIncomeSchema),
    employment_source_types: Type.Optional(
      Type.Array(EmploymentSourceTypeSchema, {
        description:
          'The types of source employment data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      }),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Employment product. This field is required if `employment` is included in the `products` array.',
  },
)

export type LinkTokenCreateRequestEmployment = Static<typeof LinkTokenCreateRequestEmploymentSchema>

export const LinkTokenEUConfigSchema = Type.Object(
  {
    headless: Type.Optional(
      Type.Boolean({
        description: 'If `true`, open Link without an initial UI. Defaults to `false`.',
      }),
    ),
  },
  { description: 'Configuration parameters for EU flows' },
)

export type LinkTokenEUConfig = Static<typeof LinkTokenEUConfigSchema>

export const LinkTokenCreateRequestIdentityVerificationSchema = Type.Object(
  {
    consent: Type.Optional(IdentityVerificationConsentSchema),
    gave_consent: Type.Optional(IdentityVerificationConsentSchema),
    template_id: IdentityVerificationTemplateIDSchema,
  },
  {
    description:
      'Specifies option for initializing Link for use with the Identity Verification product.',
  },
)

export type LinkTokenCreateRequestIdentityVerification = Static<
  typeof LinkTokenCreateRequestIdentityVerificationSchema
>

export const LinkTokenCreateRequestIncomeVerificationBankIncomeSchema = Type.Object(
  {
    days_requested: Type.Integer({
      description: 'The number of days of data to request for the Bank Income product',
    }),
    enable_multiple_items: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether to enable multiple Items to be added in the Link session',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for use with Bank Income. This field is required if `income_verification` is included in the `products` array and `bank` is specified in `income_source_types`.',
  },
)

export type LinkTokenCreateRequestIncomeVerificationBankIncome = Static<
  typeof LinkTokenCreateRequestIncomeVerificationBankIncomeSchema
>

export const LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema = Type.Object(
  {
    flow_types: Type.Optional(
      Type.Union([
        Type.Array(IncomeVerificationPayrollFlowTypeSchema, {
          description:
            'The types of payroll income verification to enable for the Link session. If none are specified, then users will see both document and digital payroll income.',
        }),
        Type.Null(),
      ]),
    ),
    is_update_mode: Type.Optional(
      Type.Boolean({
        description:
          'An identifier to indicate whether the income verification Link token will be used for an update or not',
        default: false,
      }),
    ),
  },
  { description: 'Specifies options for initializing Link for use with Payroll Income.' },
)

export type LinkTokenCreateRequestIncomeVerificationPayrollIncome = Static<
  typeof LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema
>

export const UserStatedIncomeSourceCategorySchema = Type.Union(
  [
    Type.Literal('OTHER'),
    Type.Literal('SALARY'),
    Type.Literal('UNEMPLOYMENT'),
    Type.Literal('CASH'),
    Type.Literal('GIG_ECONOMY'),
    Type.Literal('RENTAL'),
    Type.Literal('CHILD_SUPPORT'),
    Type.Literal('MILITARY'),
    Type.Literal('RETIREMENT'),
    Type.Literal('LONG_TERM_DISABILITY'),
    Type.Literal('BANK_INTEREST'),
  ],
  { description: 'The income category for a specified income source' },
)

export type UserStatedIncomeSourceCategory = Static<typeof UserStatedIncomeSourceCategorySchema>

export const UserStatedIncomeSourceFrequencySchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('WEEKLY'),
    Type.Literal('BIWEEKLY'),
    Type.Literal('SEMI_MONTHLY'),
    Type.Literal('MONTHLY'),
  ],
  { description: 'The pay frequency of a specified income source' },
)

export type UserStatedIncomeSourceFrequency = Static<typeof UserStatedIncomeSourceFrequencySchema>

export const UserStatedIncomeSourcePayTypeSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('GROSS'), Type.Literal('NET')],
  { description: 'The pay type - `GROSS`, `NET`, or `UNKNOWN` for a specified income source' },
)

export type UserStatedIncomeSourcePayType = Static<typeof UserStatedIncomeSourcePayTypeSchema>

export const LinkTokenCreateRequestUserStatedIncomeSourceSchema = Type.Object(
  {
    category: Type.Optional(UserStatedIncomeSourceCategorySchema),
    employer: Type.Optional(
      Type.String({
        description: 'The employer corresponding to an income source specified by the user',
      }),
    ),
    pay_annual: Type.Optional(
      Type.Number({ description: 'The income amount paid annually for a specified income source' }),
    ),
    pay_frequency: Type.Optional(UserStatedIncomeSourceFrequencySchema),
    pay_per_cycle: Type.Optional(
      Type.Number({
        description: 'The income amount paid per cycle for a specified income source',
      }),
    ),
    pay_type: Type.Optional(UserStatedIncomeSourcePayTypeSchema),
  },
  { description: 'Specifies user stated income sources for the Income product' },
)

export type LinkTokenCreateRequestUserStatedIncomeSource = Static<
  typeof LinkTokenCreateRequestUserStatedIncomeSourceSchema
>

export const LinkTokenCreateRequestIncomeVerificationSchema = Type.Object(
  {
    access_tokens: Type.Optional(
      Type.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items that a user has previously connected with. Data from these institutions will be cross-referenced with document data received during the Document Income flow to help verify that the uploaded documents are accurate. If the `transactions` product was not initialized for these Items during link, it will be initialized after this Link session.\n\nThis field should only be used with the `payroll` income source type.',
      }),
    ),
    asset_report_id: Type.Optional(
      Type.String({
        description:
          'The `asset_report_id` of an asset report associated with the user, as provided by `/asset_report/create`. Providing an `asset_report_id` is optional and can be used to verify the user through a streamlined flow. If provided, the bank linking flow will be skipped.',
      }),
    ),
    bank_income: Type.Optional(LinkTokenCreateRequestIncomeVerificationBankIncomeSchema),
    income_source_types: Type.Optional(
      Type.Array(IncomeVerificationSourceTypeSchema, {
        description:
          'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      }),
    ),
    income_verification_id: Type.Optional(
      Type.String({
        description:
          'The `income_verification_id` of the verification instance, as provided by `/income/verification/create`.',
        deprecated: true,
      }),
    ),
    payroll_income: Type.Optional(LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema),
    precheck_id: Type.Optional(
      Type.String({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow by streamlining the Link interface presented to the end user.',
      }),
    ),
    stated_income_sources: Type.Optional(
      Type.Array(LinkTokenCreateRequestUserStatedIncomeSourceSchema, {
        description: 'A list of user stated income sources',
      }),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Income product. This field is required if `income_verification` is included in the `products` array.',
  },
)

export type LinkTokenCreateRequestIncomeVerification = Static<
  typeof LinkTokenCreateRequestIncomeVerificationSchema
>

export const LinkTokenInvestmentsSchema = Type.Object(
  {
    allow_unverified_crypto_wallets: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, allow self-custody crypto wallets to be added without requiring signature verification. Defaults to `false`.',
      }),
    ),
  },
  { description: 'Configuration parameters for the Investments product' },
)

export type LinkTokenInvestments = Static<typeof LinkTokenInvestmentsSchema>

export const LinkTokenCreateRequestPaymentInitiationSchema = Type.Object(
  {
    consent_id: Type.Optional(
      Type.String({
        description:
          'The `consent_id` provided by the `/payment_initiation/consent/create` endpoint.',
      }),
    ),
    payment_id: Type.Optional(
      Type.String({
        description:
          'The `payment_id` provided by the `/payment_initiation/payment/create` endpoint.',
      }),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Payment Initiation (Europe) product. This field is required if `payment_initiation` is included in the `products` array. Either `payment_id` or `consent_id` must be provided.',
  },
)

export type LinkTokenCreateRequestPaymentInitiation = Static<
  typeof LinkTokenCreateRequestPaymentInitiationSchema
>

export const LinkTokenCreateRequestTransferSchema = Type.Object(
  {
    intent_id: Type.Optional(
      Type.String({ description: 'The `id` returned by the `/transfer/intent/create` endpoint.' }),
    ),
    payment_profile_token: Type.Optional(
      Type.String({
        description:
          'The `payment_profile_token` returned by the `/payment_profile/create` endpoint.',
      }),
    ),
  },
  { description: 'Specifies options for initializing Link for use with the Transfer product.' },
)

export type LinkTokenCreateRequestTransfer = Static<typeof LinkTokenCreateRequestTransferSchema>

export const LinkTokenCreateRequestUpdateSchema = Type.Object(
  {
    account_selection_enabled: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, enables [update mode with Account Select](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
        default: false,
      }),
    ),
  },
  {
    description:
      'Specifies options for initializing Link for [update mode](https://plaid.com/docs/link/update-mode).',
  },
)

export type LinkTokenCreateRequestUpdate = Static<typeof LinkTokenCreateRequestUpdateSchema>

export const LinkTokenCreateRequestUserSchema = Type.Object(
  {
    address: Type.Optional(UserAddressSchema),
    client_user_id: Type.String({
      description:
        'A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in the Plaid Dashboard.',
    }),
    date_of_birth: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'To be provided in the format "yyyy-mm-dd". Not currently used.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    email_address: Type.Optional(
      Type.String({
        description:
          "The user's email address. This field is optional, but required to enable the [pre-authenticated returning user flow](https://plaid.com/docs/link/returning-user/#pre-authenticated-rux).",
      }),
    ),
    email_address_verified_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time the email address was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for an email address that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    id_number: Type.Optional(UserIDNumberSchema),
    legal_name: Type.Optional(
      Type.String({
        description:
          "The user's full legal name, used for [micro-deposit based verification flows](https://plaid.com/docs/auth/coverage/). For a small number of customers on legacy flows, providing this field is required to enable micro-deposit-based flows. For all other customers, this field is optional, but providing the user's name in this field when using micro-deposit-based verification will enable certain risk checks and can reduce micro-deposit fraud.",
      }),
    ),
    name: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            "The user's full name. Optional if using the [Identity Verification](https://plaid.com/docs/api/products/identity-verification) product; if not using Identity Verification, this field is not allowed. Users will not be asked for their name when this field is provided.",
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.String({
        description:
          "The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. This field is optional, but required to enable the [returning user experience](https://plaid.com/docs/link/returning-user).",
      }),
    ),
    phone_number_verified_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time the phone number was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for a phone number that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`\n',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    ssn: Type.Optional(
      Type.String({
        description: 'To be provided in the format "ddd-dd-dddd". Not currently used.',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'An object specifying information about the end user who will be linking their account.',
  },
)

export type LinkTokenCreateRequestUser = Static<typeof LinkTokenCreateRequestUserSchema>

export const LinkTokenCreateRequestSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description:
          'The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-day (manual) Micro-deposit flow, or (optionally) when initializing Link for a returning user as part of the Transfer UI flow.',
      }),
    ),
    account_filters: Type.Optional(LinkTokenAccountFiltersSchema),
    additional_consented_products: Type.Optional(
      Type.Array(ProductsSchema, {
        description:
          '(Beta) This field has no effect unless you are participating in the Product Scope Transparency beta program.\nList of additional Plaid product(s) you wish to collect consent for. These products will not be billed until you start using them by calling the relevant endpoints.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically have consent collected.\n\nInstitutions that do not support these products will still be shown in Link',
      }),
    ),
    android_package_name: Type.Optional(
      Type.String({
        description:
          "The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. When creating a `link_token` for initializing Link on other platforms, this field must be left blank. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). ",
      }),
    ),
    auth: Type.Optional(LinkTokenCreateRequestAuthSchema),
    client_id: Type.Optional(APIClientIDSchema),
    client_name: Type.String({
      description:
        'The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead.',
    }),
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      description:
        "Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see https://plaid.com/global/.\n\nIf Link is launched with multiple country codes, only products that you are enabled for in all countries will be used by Link. Note that while all countries are enabled by default in Sandbox and Development, in Production only US and Canada are enabled by default. To gain access to European institutions in the Production environment, [file a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access) via the Plaid dashboard. If you initialize with a European country code, your users will see the European consent panel during the Link flow.\n\nIf using a Link customization, make sure the country codes in the customization match those specified in `country_codes`. If both `country_codes` and a Link customization are used, the value in `country_codes` may override the value in the customization.\n\nIf using the Auth features Instant Match, Same-day Micro-deposits, or Automated Micro-deposits, `country_codes` must be set to `['US']`.",
    }),
    deposit_switch: Type.Optional(LinkTokenCreateRequestDepositSwitchSchema),
    employment: Type.Optional(LinkTokenCreateRequestEmploymentSchema),
    eu_config: Type.Optional(LinkTokenEUConfigSchema),
    identity_verification: Type.Optional(LinkTokenCreateRequestIdentityVerificationSchema),
    income_verification: Type.Optional(LinkTokenCreateRequestIncomeVerificationSchema),
    institution_data: Type.Optional(LinkTokenCreateInstitutionDataSchema),
    institution_id: Type.Optional(
      Type.String({
        description:
          'Used for certain Europe-only configurations, as well as certain legacy use cases in other regions.',
      }),
    ),
    investments: Type.Optional(LinkTokenInvestmentsSchema),
    language: Type.String({
      description:
        "The language that Link should be displayed in.\n\nSupported languages are:\n- Danish (`'da'`)\n- Dutch (`'nl'`)\n- English (`'en'`)\n- Estonian (`'et'`)\n- French (`'fr'`)\n- German (`'de'`)\n- Italian (`'it'`)\n- Latvian (`'lv'`)\n- Lithuanian (`'lt'`)\n- Norwegian (`'no'`)\n- Polish (`'po'`)\n- Romanian (`'ro'`)\n- Spanish (`'es'`)\n- Swedish (`'se'`)\n\nWhen using a Link customization, the language configured here must match the setting in the customization, or the customization will not be applied.",
    }),
    link_customization_name: Type.Optional(
      Type.String({
        description:
          'The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in the customization should match the country codes selected via `country_codes`.',
      }),
    ),
    payment_initiation: Type.Optional(LinkTokenCreateRequestPaymentInitiationSchema),
    products: Type.Optional(
      Type.Array(ProductsSchema, {
        description:
          'List of Plaid product(s) you wish to use. If launching Link in update mode, should be omitted; required otherwise.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically be initialized when any other product is initialized.\n\nThe products specified here will determine which institutions will be available to your users in Link. Only institutions that support *all* requested products can be selected; a if a user attempts to select an institution that does not support a listed product, a "Connectivity not supported" error message will appear in Link. To maximize the number of institutions available, initialize Link with the minimal product set required for your use case. Additional products can be added after Link initialization by calling the relevant endpoints. For details and exceptions, see [Choosing when to initialize products](https://plaid.com/docs/link/initializing-products/).\n\nNote that, unless you have opted to disable Instant Match support, institutions that support Instant Match will also be shown in Link if `auth` is specified as a product, even though these institutions do not contain `auth` in their product array.\n\nIn Production, you will be billed for each product that you specify when initializing Link. Note that a product cannot be removed from an Item once the Item has been initialized with that product. To stop billing on an Item for subscription-based products, such as Liabilities, Investments, and Transactions, remove the Item via `/item/remove`.',
      }),
    ),
    redirect_uri: Type.Optional(
      Type.String({
        description:
          'A URI indicating the destination where a user should be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. The `redirect_uri` should not contain any query parameters. When used in Production or Development, must be an https URI. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. If `android_package_name` is specified, this field should be left blank.  Note that any redirect URI must also be added to the Allowed redirect URIs list in the [developer dashboard](https://dashboard.plaid.com/team/api).',
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    transfer: Type.Optional(LinkTokenCreateRequestTransferSchema),
    update: Type.Optional(LinkTokenCreateRequestUpdateSchema),
    user: LinkTokenCreateRequestUserSchema,
    user_token: Type.Optional(
      Type.String({
        description:
          'A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user.',
      }),
    ),
    webhook: Type.Optional(
      Type.String({ description: 'The destination URL to which any webhooks should be sent.' }),
    ),
  },
  { description: 'LinkTokenCreateRequest defines the request schema for `/link/token/create`' },
)

export type LinkTokenCreateRequest = Static<typeof LinkTokenCreateRequestSchema>

export const LinkTokenCreateRequestAccountSubtypesSchema = Type.Object(
  {
    credit: Type.Optional(LinkTokenCreateCreditFilterSchema),
    depository: Type.Optional(LinkTokenCreateDepositoryFilterSchema),
    investment: Type.Optional(LinkTokenCreateInvestmentFilterSchema),
    loan: Type.Optional(LinkTokenCreateLoanFilterSchema),
  },
  {
    description:
      'By default, Link will only display account types that are compatible with all products supplied in the `products` parameter of `/link/token/create`. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link.\n\nFor a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of institutions or accounts shown by the bank in the OAuth window.\n',
  },
)

export type LinkTokenCreateRequestAccountSubtypes = Static<
  typeof LinkTokenCreateRequestAccountSubtypesSchema
>

export const LinkTokenCreateResponseSchema = Type.Object(
  {
    expiration: Type.String({
      format: 'date-time',
      description:
        'The expiration date for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours. A `link_token` created for an existing Item (such as when updating an existing `access_token` by launching Link in update mode) expires after 30 minutes.',
    }),
    link_token: Type.String({
      description:
        'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'LinkTokenCreateResponse defines the response schema for `/link/token/create`' },
)

export type LinkTokenCreateResponse = Static<typeof LinkTokenCreateResponseSchema>

export const LinkTokenGetMetadataResponseSchema = Type.Object(
  {
    account_filters: Type.Optional(AccountFiltersResponseSchema),
    client_name: Type.Union([
      Type.String({ description: 'The `client_name` specified in the `/link/token/create` call.' }),
      Type.Null(),
    ]),
    country_codes: Type.Array(CountryCodeSchema, {
      description: 'The `country_codes` specified in the `/link/token/create` call.',
    }),
    initial_products: Type.Array(ProductsSchema, {
      description: 'The `products` specified in the `/link/token/create` call.',
    }),
    institution_data: Type.Optional(LinkTokenCreateInstitutionDataSchema),
    language: Type.Union([
      Type.String({ description: 'The `language` specified in the `/link/token/create` call.' }),
      Type.Null(),
    ]),
    redirect_uri: Type.Union([
      Type.String({
        description: 'The `redirect_uri` specified in the `/link/token/create` call.',
      }),
      Type.Null(),
    ]),
    webhook: Type.Union([
      Type.String({ description: 'The `webhook` specified in the `/link/token/create` call.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'An object specifying the arguments originally provided to the `/link/token/create` call.',
  },
)

export type LinkTokenGetMetadataResponse = Static<typeof LinkTokenGetMetadataResponseSchema>

export const LinkTokenGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    link_token: Type.String({
      description: 'A `link_token` from a previous invocation of `/link/token/create`',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'LinkTokenGetRequest defines the request schema for `/link/token/get`' },
)

export type LinkTokenGetRequest = Static<typeof LinkTokenGetRequestSchema>

export const LinkTokenGetResponseSchema = Type.Object(
  {
    created_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The creation timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
      Type.Null(),
    ]),
    expiration: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The expiration timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
      Type.Null(),
    ]),
    link_token: Type.String({
      description:
        'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
    }),
    metadata: LinkTokenGetMetadataResponseSchema,
    request_id: RequestIDSchema,
  },
  { description: 'LinkTokenGetResponse defines the response schema for `/link/token/get`' },
)

export type LinkTokenGetResponse = Static<typeof LinkTokenGetResponseSchema>

export const LinkUserDeliveryStatusWebhookSchema = Type.Object(
  {
    link_delivery_metadata: LinkDeliveryMetadataSchema,
    link_delivery_session_id: Type.String({ description: 'The ID of the link delivery session.' }),
    timestamp: Type.String({
      description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_code: Type.String({ description: '`DELIVERY_STATUS`' }),
    webhook_type: Type.String({ description: '`LINK_DELIVERY`' }),
  },
  {
    description:
      'Webhook indicating that the status of the delivery of the hosted link session to a user',
  },
)

export type LinkUserDeliveryStatusWebhook = Static<typeof LinkUserDeliveryStatusWebhookSchema>

export const LoanAccountSchema = Type.Object(
  {
    auto: Type.String({ description: 'Auto loan' }),
    business: Type.String({ description: 'Business loan' }),
    commercial: Type.String({ description: 'Commercial loan' }),
    construction: Type.String({ description: 'Construction loan' }),
    consumer: Type.String({ description: 'Consumer loan' }),
    'home equity': Type.String({ description: 'Home Equity Line of Credit (HELOC)' }),
    'line of credit': Type.String({ description: 'Pre-approved line of credit' }),
    loan: Type.String({ description: 'General loan' }),
    mortgage: Type.String({ description: 'Mortgage loan' }),
    other: Type.String({ description: 'Other loan type or unknown loan type' }),
    overdraft: Type.String({
      description: 'Pre-approved overdraft account, usually tied to a checking account',
    }),
    student: Type.String({ description: 'Student loan' }),
  },
  {
    description:
      'A loan type account. Supported products for `loan` accounts are: Balance, Liabilities, and Transactions.',
  },
)

export type LoanAccount = Static<typeof LoanAccountSchema>

export const MFASchema = Type.Object(
  {
    question_rounds: Type.Number({
      description: 'Number of rounds of questions. Required if value of `type` is `questions`. ',
    }),
    questions_per_round: Type.Number({
      description:
        'Number of questions per round. Required if value of `type` is `questions`. If value of type is `selections`, default value is 2.',
    }),
    selection_rounds: Type.Number({
      description: 'Number of rounds of selections, used if `type` is `selections`. Defaults to 1.',
    }),
    selections_per_question: Type.Number({
      description:
        'Number of available answers per question, used if `type` is `selection`. Defaults to 2.\n',
    }),
    type: Type.String({
      description:
        'Possible values are `device`, `selections`, or `questions`.\n\nIf value is `device`, the MFA answer is `1234`.\n\nIf value is `selections`, the MFA answer is always the first option.\n\nIf value is `questions`, the MFA answer is  `answer_<i>_<j>` for the j-th question in the i-th round, starting from 0. For example, the answer to the first question in the second round is `answer_1_0`.',
    }),
  },
  {
    description: 'Specifies the multi-factor authentication settings to use with this test account',
  },
)

export type MFA = Static<typeof MFASchema>

export const MetaSchema = Type.Object(
  {
    limit: Type.Number({ description: "The account's limit" }),
    mask: Type.String({
      pattern: '^[A-Za-z0-9]{2,4}$',
      minLength: 2,
      maxLength: 4,
      description:
        "The account's mask. Should be a string of 2-4 alphanumeric characters. This allows you to model a mask which does not match the account number (such as with a virtual account number).",
    }),
    name: Type.String({ description: "The account's name" }),
    official_name: Type.String({ description: "The account's official name" }),
  },
  { description: 'Allows specifying the metadata of the test account' },
)

export type Meta = Static<typeof MetaSchema>

export const NewAccountsAvailableWebhookSchema = Type.Object(
  {
    environment: Type.Optional(WebhookEnvironmentValuesSchema),
    error: Type.Optional(PlaidErrorSchema),
    item_id: Type.Optional(ItemIdSchema),
    webhook_code: Type.Optional(Type.String({ description: '`NEW_ACCOUNTS_AVAILABLE`' })),
    webhook_type: Type.Optional(Type.String({ description: '`ITEM`' })),
  },
  {
    description:
      'Fired when Plaid detects a new account for Items created or updated with [Account Select v2](https://plaid.com/docs/link/customization/#account-select). Upon receiving this webhook, you can prompt your users to share new accounts with you through [Account Select v2 update mode](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
  },
)

export type NewAccountsAvailableWebhook = Static<typeof NewAccountsAvailableWebhookSchema>

export const NumbersSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ description: 'Will be used for the account number.' })),
    ach_routing: Type.Optional(Type.String({ description: 'Must be a valid ACH routing number.' })),
    ach_wire_routing: Type.Optional(
      Type.String({ description: 'Must be a valid wire transfer routing number.' }),
    ),
    bacs_sort_code: Type.Optional(Type.String({ description: 'BACS sort code' })),
    eft_branch: Type.Optional(
      Type.String({
        description: 'EFT branch number. Must be specified alongside `eft_institution`.',
      }),
    ),
    eft_institution: Type.Optional(
      Type.String({
        description: 'EFT institution number. Must be specified alongside `eft_branch`.',
      }),
    ),
    international_bic: Type.Optional(
      Type.String({
        description:
          'Bank identifier code (BIC). Must be specified alongside `international_iban`.',
      }),
    ),
    international_iban: Type.Optional(
      Type.String({
        description:
          'International bank account number (IBAN). If no account number is specified via `account`, will also be used as the account number by default. Must be specified alongside `international_bic`.',
      }),
    ),
  },
  {
    description:
      'Account and bank identifier number data used to configure the test account. All values are optional.',
  },
)

export type Numbers = Static<typeof NumbersSchema>

export const NumbersACHNullableSchema = Type.Union([
  Type.Intersect([NumbersACHSchema, Type.Any()], {
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  }),
  Type.Null(),
])

export type NumbersACHNullable = Static<typeof NumbersACHNullableSchema>

export const NumbersBACSNullableSchema = Type.Union([
  Type.Intersect([NumbersBACSSchema, Type.Any()], {
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  }),
  Type.Null(),
])

export type NumbersBACSNullable = Static<typeof NumbersBACSNullableSchema>

export const NumbersEFTNullableSchema = Type.Union([
  Type.Intersect([NumbersEFTSchema, Type.Any()], {
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  }),
  Type.Null(),
])

export type NumbersEFTNullable = Static<typeof NumbersEFTNullableSchema>

export const NumbersIBANSchema = Type.String({
  minLength: 15,
  maxLength: 34,
  description: 'International Bank Account Number (IBAN).',
})

export type NumbersIBAN = Static<typeof NumbersIBANSchema>

export const NumbersIBANNullableSchema = Type.Union([NumbersIBANSchema, Type.Null()])

export type NumbersIBANNullable = Static<typeof NumbersIBANNullableSchema>

export const NumbersInternationalIBANSchema = Type.Union([
  Type.Object(
    {
      bic: Type.String({
        minLength: 8,
        maxLength: 11,
        description:
          'The Business Identifier Code, also known as SWIFT code, for this bank account.',
      }),
      iban: NumbersIBANSchema,
    },
    {
      description:
        'Account numbers using the International Bank Account Number and BIC/SWIFT code format.',
    },
  ),
  Type.Null(),
])

export type NumbersInternationalIBAN = Static<typeof NumbersInternationalIBANSchema>

export const NumbersInternationalNullableSchema = Type.Union([
  Type.Intersect([NumbersInternationalSchema, Type.Any()], {
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  }),
  Type.Null(),
])

export type NumbersInternationalNullable = Static<typeof NumbersInternationalNullableSchema>

export const OriginatorSchema = Type.Object(
  {
    client_id: Type.String({ description: 'Originator’s client ID.' }),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  },
  { description: 'Originator and their status.' },
)

export type Originator = Static<typeof OriginatorSchema>

export const OverrideAccountTypeSchema = Type.Union(
  [
    Type.Literal('investment'),
    Type.Literal('credit'),
    Type.Literal('depository'),
    Type.Literal('loan'),
    Type.Literal('payroll'),
    Type.Literal('other'),
  ],
  {
    description:
      '`investment:` Investment account.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`payroll:` Payroll account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  },
)

export type OverrideAccountType = Static<typeof OverrideAccountTypeSchema>

export const OwnerOverrideSchema = Type.Object(
  {
    addresses: Type.Array(AddressSchema, {
      description: 'Data about the various addresses associated with the account.',
    }),
    emails: Type.Array(EmailSchema, {
      description: 'A list of email addresses associated with the account.',
    }),
    names: Type.Array(Type.String(), {
      description:
        'A list of names associated with the account by the financial institution. These should always be the names of individuals, even for business accounts. Note that the same name data will be used for all accounts associated with an Item.',
    }),
    phone_numbers: Type.Array(PhoneNumberSchema, {
      description: 'A list of phone numbers associated with the account.',
    }),
  },
  {
    description:
      'Data about the owner or owners of an account. Any fields not specified will be filled in with default Sandbox information.',
  },
)

export type OwnerOverride = Static<typeof OwnerOverrideSchema>

export const TransactionOverrideSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The transaction amount. Can be negative.' }),
    currency: Type.Optional(
      Type.String({ description: 'The ISO-4217 format currency code for the transaction.' }),
    ),
    date_posted: Type.String({
      format: 'date',
      description:
        'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Posted dates in the past or present will result in posted transactions; posted dates in the future will result in pending transactions.',
    }),
    date_transacted: Type.String({
      format: 'date',
      description:
        'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Transactions in Sandbox will move from pending to posted once their transaction date has been reached. If a `date_transacted` is not provided by the institution, a transaction date may be available in the [`authorized_date`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-authorized-date) field.',
    }),
    description: Type.String({ description: 'The transaction description.' }),
  },
  {
    description:
      'Data to populate as test transaction data. If not specified, random transactions will be generated instead.',
  },
)

export type TransactionOverride = Static<typeof TransactionOverrideSchema>

export const OverrideAccountsSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'ISO-4217 currency code. If provided, the account will be denominated in the given currency. Transactions will also be in this currency by default.',
    }),
    force_available_balance: Type.Number({
      description:
        'If provided, the account will always have this amount as its  available balance, regardless of current balance or changes in transactions over time.',
    }),
    holdings: Type.Optional(HoldingsOverrideSchema),
    identity: OwnerOverrideSchema,
    income: Type.Optional(IncomeOverrideSchema),
    inflow_model: InflowModelSchema,
    investment_transactions: Type.Optional(InvestmentsTransactionsOverrideSchema),
    liability: LiabilityOverrideSchema,
    meta: MetaSchema,
    numbers: NumbersSchema,
    starting_balance: Type.Number({
      description: 'If provided, the account will start with this amount as the current balance.\n',
    }),
    subtype: AccountSubtypeSchema,
    transactions: Type.Array(TransactionOverrideSchema, {
      description: 'Specify the list of transactions on the account.',
    }),
    type: OverrideAccountTypeSchema,
  },
  {
    description:
      'Data to use to set values of test accounts. Some values cannot be specified in the schema and will instead will be calculated from other test data in order to achieve more consistent, realistic test data.',
  },
)

export type OverrideAccounts = Static<typeof OverrideAccountsSchema>

export const PartnerEndCustomerAddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country_code: Type.Optional(
      Type.String({ description: 'ISO-3166-1 alpha-2 country code standard.' }),
    ),
    postal_code: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    street: Type.Optional(Type.String()),
  },
  { description: "The end customer's address." },
)

export type PartnerEndCustomerAddress = Static<typeof PartnerEndCustomerAddressSchema>

export const PartnerEndCustomerAssetsUnderManagementSchema = Type.Object(
  { amount: Type.Number(), iso_currency_code: Type.String() },
  {
    description:
      'Assets under management for the given end customer. Required for end customers with monthly service commitments.',
  },
)

export type PartnerEndCustomerAssetsUnderManagement = Static<
  typeof PartnerEndCustomerAssetsUnderManagementSchema
>

export const PartnerEndCustomerBillingContactSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    family_name: Type.Optional(Type.String()),
    given_name: Type.Optional(Type.String()),
  },
  {
    description:
      "The billing contact for the end customer. Defaults to partner's technical contact if omitted.",
  },
)

export type PartnerEndCustomerBillingContact = Static<typeof PartnerEndCustomerBillingContactSchema>

export const PartnerEndCustomerCustomerSupportInfoSchema = Type.Object(
  {
    contact_url: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    link_update_url: Type.Optional(Type.String()),
    phone_number: Type.Optional(Type.String()),
  },
  {
    description:
      "This information is public. Users of your app will see this information when managing connections between your app and their bank accounts in Plaid Portal. Defaults to partner's customer support info if omitted.",
  },
)

export type PartnerEndCustomerCustomerSupportInfo = Static<
  typeof PartnerEndCustomerCustomerSupportInfoSchema
>

export const PartnerEndCustomerTechnicalContactSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    family_name: Type.Optional(Type.String()),
    given_name: Type.Optional(Type.String()),
  },
  {
    description:
      "The technical contact for the end customer. Defaults to partner's technical contact if omitted.",
  },
)

export type PartnerEndCustomerTechnicalContact = Static<
  typeof PartnerEndCustomerTechnicalContactSchema
>

export const PartnerCustomerCreateRequestSchema = Type.Object(
  {
    address: PartnerEndCustomerAddressSchema,
    application_name: Type.String({
      description:
        "The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow.",
    }),
    assets_under_management: Type.Optional(PartnerEndCustomerAssetsUnderManagementSchema),
    billing_contact: Type.Optional(PartnerEndCustomerBillingContactSchema),
    client_id: Type.Optional(APIClientIDSchema),
    company_name: Type.String({
      description:
        'The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users.',
    }),
    create_link_customization: Type.Optional(
      Type.Boolean({
        description:
          "If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information.",
      }),
    ),
    customer_support_info: Type.Optional(PartnerEndCustomerCustomerSupportInfoSchema),
    is_bank_addendum_completed: Type.Boolean({
      description:
        'Denotes whether the partner has forwarded the Plaid bank addendum to the end customer.',
    }),
    is_diligence_attested: Type.Boolean({
      description:
        'Denotes whether or not the partner has completed attestation of diligence for the end customer to be created.',
    }),
    legal_entity_name: Type.String({
      description:
        "The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users.",
    }),
    logo: Type.Optional(
      Type.String({
        description:
          "Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, a stock logo will be used.",
      }),
    ),
    products: Type.Array(ProductsSchema, {
      description: 'The products to be enabled for the end customer.',
    }),
    redirect_uris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. URIs should not contain any query parameters. When used in Production or Development, URIs must use https. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard.",
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    technical_contact: Type.Optional(PartnerEndCustomerTechnicalContactSchema),
    website: Type.String({ description: "The end customer's website." }),
  },
  { description: 'Request schema for `/partner/customer/create`.' },
)

export type PartnerCustomerCreateRequest = Static<typeof PartnerCustomerCreateRequestSchema>

export const PartnerEndCustomerStatusSchema = Type.Union(
  [
    Type.Literal('UNDER_REVIEW'),
    Type.Literal('PENDING_ENABLEMENT'),
    Type.Literal('ACTIVE'),
    Type.Literal('DENIED'),
  ],
  {
    description:
      'The status of the given end customer.\n\n`UNDER_REVIEW`: The end customer has been created and enabled in the non-Production environments. The end customer must be manually reviewed by the Plaid team before it can be enabled in production, at which point its status will automatically transition to `PENDING_ENABLEMENT` or `DENIED`.\n\n`PENDING_ENABLEMENT`: The end customer is ready to be enabled in the Production environment. Call the `/partner/customer/enable` endpoint to enable the end customer in Production.\n\n`ACTIVE`: The end customer has been enabled in all environments.\n\n`DENIED`: The end customer has been created and enabled in the non-Production environments, but it did not pass review by the Plaid team and therefore cannot be enabled in the Production environment. Talk to your Account Manager for more information.',
  },
)

export type PartnerEndCustomerStatus = Static<typeof PartnerEndCustomerStatusSchema>

export const PartnerEndCustomerSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String()),
    company_name: Type.Optional(Type.String()),
    status: Type.Optional(PartnerEndCustomerStatusSchema),
  },
  { description: 'The details for an end customer.' },
)

export type PartnerEndCustomer = Static<typeof PartnerEndCustomerSchema>

export const PartnerEndCustomerSecretsSchema = Type.Object(
  {
    development: Type.Optional(
      Type.String({
        description: "The end customer's secret key for the Development environment.",
      }),
    ),
    sandbox: Type.Optional(
      Type.String({ description: "The end customer's secret key for the Sandbox environment." }),
    ),
  },
  { description: 'The secrets for the newly created end customer in non-Production environments.' },
)

export type PartnerEndCustomerSecrets = Static<typeof PartnerEndCustomerSecretsSchema>

export const PartnerEndCustomerWithSecretsSchema = Type.Intersect(
  [
    PartnerEndCustomerSchema,
    Type.Object({ secrets: Type.Optional(PartnerEndCustomerSecretsSchema) }),
  ],
  {
    description:
      'The details for the newly created end customer, including secrets for non-Production environments.',
  },
)

export type PartnerEndCustomerWithSecrets = Static<typeof PartnerEndCustomerWithSecretsSchema>

export const PartnerCustomerCreateResponseSchema = Type.Object(
  {
    end_customer: Type.Optional(PartnerEndCustomerWithSecretsSchema),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/create`.' },
)

export type PartnerCustomerCreateResponse = Static<typeof PartnerCustomerCreateResponseSchema>

export const PartnerCustomerEnableRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    end_customer_client_id: Type.String(),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/enable`.' },
)

export type PartnerCustomerEnableRequest = Static<typeof PartnerCustomerEnableRequestSchema>

export const PartnerCustomerEnableResponseSchema = Type.Object(
  {
    production_secret: Type.Optional(
      Type.String({ description: "The end customer's secret key for the Production environment." }),
    ),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/enable`.' },
)

export type PartnerCustomerEnableResponse = Static<typeof PartnerCustomerEnableResponseSchema>

export const PartnerCustomerGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    end_customer_client_id: Type.String(),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/get`.' },
)

export type PartnerCustomerGetRequest = Static<typeof PartnerCustomerGetRequestSchema>

export const PartnerCustomerGetResponseSchema = Type.Object(
  {
    end_customer: Type.Optional(PartnerEndCustomerSchema),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/get`.' },
)

export type PartnerCustomerGetResponse = Static<typeof PartnerCustomerGetResponseSchema>

export const PartnerCustomerOAuthInstitutionsGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    end_customer_client_id: Type.String(),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/oauth_institutions/get`.' },
)

export type PartnerCustomerOAuthInstitutionsGetRequest = Static<
  typeof PartnerCustomerOAuthInstitutionsGetRequestSchema
>

export const PartnerEndCustomerFlowdownStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_REVIEW'),
    Type.Literal('NEGOTIATION'),
    Type.Literal('COMPLETE'),
  ],
  { description: 'The status of the addendum to the Plaid MSA ("flowdown") for the end customer.' },
)

export type PartnerEndCustomerFlowdownStatus = Static<typeof PartnerEndCustomerFlowdownStatusSchema>

export const PartnerEndCustomerOAuthInstitutionApplicationStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('PROCESSING'),
    Type.Literal('APPROVED'),
    Type.Literal('ENABLED'),
    Type.Literal('ATTENTION_REQUIRED'),
  ],
  { description: "The registration status for the end customer's application." },
)

export type PartnerEndCustomerOAuthInstitutionApplicationStatus = Static<
  typeof PartnerEndCustomerOAuthInstitutionApplicationStatusSchema
>

export const PartnerEndCustomerOAuthInstitutionEnvironmentsSchema = Type.Object(
  {
    development: Type.Optional(PartnerEndCustomerOAuthInstitutionApplicationStatusSchema),
    production: Type.Optional(PartnerEndCustomerOAuthInstitutionApplicationStatusSchema),
  },
  { description: 'Registration statuses by environment.' },
)

export type PartnerEndCustomerOAuthInstitutionEnvironments = Static<
  typeof PartnerEndCustomerOAuthInstitutionEnvironmentsSchema
>

export const PartnerEndCustomerOAuthInstitutionSchema = Type.Object(
  {
    classic_disablement_date: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which non-OAuth Item adds will no longer be supported for this institution, or an empty string if no such date has been set by the institution.',
        }),
        Type.Null(),
      ]),
    ),
    environments: Type.Optional(PartnerEndCustomerOAuthInstitutionEnvironmentsSchema),
    institution_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    production_enablement_date: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The date on which the end customer's application was approved by the institution, or an empty string if their application has not yet been approved.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'The OAuth registration information for an institution.' },
)

export type PartnerEndCustomerOAuthInstitution = Static<
  typeof PartnerEndCustomerOAuthInstitutionSchema
>

export const PartnerEndCustomerQuestionnaireStatusSchema = Type.Union(
  [Type.Literal('NOT_STARTED'), Type.Literal('RECEIVED'), Type.Literal('COMPLETE')],
  { description: "The status of the end customer's security questionnaire." },
)

export type PartnerEndCustomerQuestionnaireStatus = Static<
  typeof PartnerEndCustomerQuestionnaireStatusSchema
>

export const PartnerCustomerOAuthInstitutionsGetResponseSchema = Type.Object(
  {
    flowdown_status: Type.Optional(PartnerEndCustomerFlowdownStatusSchema),
    institutions: Type.Optional(
      Type.Array(PartnerEndCustomerOAuthInstitutionSchema, {
        description:
          "The OAuth institutions with which the end customer's application is being registered.",
      }),
    ),
    questionnaire_status: Type.Optional(PartnerEndCustomerQuestionnaireStatusSchema),
    request_id: Type.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/oauth_institutions/get`.' },
)

export type PartnerCustomerOAuthInstitutionsGetResponse = Static<
  typeof PartnerCustomerOAuthInstitutionsGetResponseSchema
>

export const PartnerCustomerRemoveRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    end_customer_client_id: Type.String(),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/remove`.' },
)

export type PartnerCustomerRemoveRequest = Static<typeof PartnerCustomerRemoveRequestSchema>

export const PartnerCustomerRemoveResponseSchema = Type.Object(
  { request_id: Type.Optional(RequestIDSchema) },
  { description: 'Response schema for `/partner/customer/remove`.' },
)

export type PartnerCustomerRemoveResponse = Static<typeof PartnerCustomerRemoveResponseSchema>

export const PartnerEndCustomerOAuthStatusUpdatedValuesSchema = Type.Union(
  [
    Type.Literal('not-started'),
    Type.Literal('processing'),
    Type.Literal('approved'),
    Type.Literal('enabled'),
    Type.Literal('attention-required'),
  ],
  { description: 'The OAuth status of the update' },
)

export type PartnerEndCustomerOAuthStatusUpdatedValues = Static<
  typeof PartnerEndCustomerOAuthStatusUpdatedValuesSchema
>

export const PartnerEndCustomerOAuthStatusUpdatedWebhookSchema = Type.Object(
  {
    end_customer_client_id: Type.String({ description: 'The client ID of the end customer' }),
    environment: WebhookEnvironmentValuesSchema,
    institution_id: Type.String({ description: 'The institution ID' }),
    institution_name: Type.String({ description: 'The institution name' }),
    status: PartnerEndCustomerOAuthStatusUpdatedValuesSchema,
    webhook_code: Type.String({ description: '`END_CUSTOMER_OAUTH_STATUS_UPDATED`' }),
    webhook_type: Type.String({ description: '`PARTNER`' }),
  },
  {
    description:
      "The webhook of type `PARTNER` and code `END_CUSTOMER_OAUTH_STATUS_UPDATED` will be fired when a partner's end customer has an update on their OAuth registration status with an institution.",
  },
)

export type PartnerEndCustomerOAuthStatusUpdatedWebhook = Static<
  typeof PartnerEndCustomerOAuthStatusUpdatedWebhookSchema
>

export const PaymentAmountCurrencySchema = Type.Union(
  [
    Type.Literal('GBP'),
    Type.Literal('EUR'),
    Type.Literal('PLN'),
    Type.Literal('SEK'),
    Type.Literal('DKK'),
    Type.Literal('NOK'),
  ],
  {
    description:
      'The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used.',
  },
)

export type PaymentAmountCurrency = Static<typeof PaymentAmountCurrencySchema>

export const PaymentAmountSchema = Type.Object(
  {
    currency: PaymentAmountCurrencySchema,
    value: Type.Number({
      description:
        'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
    }),
  },
  { description: 'The amount and currency of a payment' },
)

export type PaymentAmount = Static<typeof PaymentAmountSchema>

export const PaymentAmountNullableSchema = Type.Union([
  Type.Object(
    {
      currency: PaymentAmountCurrencySchema,
      value: Type.Number({
        description:
          'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
      }),
    },
    { description: 'The amount and currency of a payment' },
  ),
  Type.Null(),
])

export type PaymentAmountNullable = Static<typeof PaymentAmountNullableSchema>

export const PaymentAmountRefundedSchema = Type.Intersect(
  [
    PaymentAmountNullableSchema,
    Type.Any({
      description:
        'The amount that has been refunded already. Subtract this from the payment amount to calculate the amount still available to refund.',
    }),
  ],
  { description: 'The amount and currency of a payment' },
)

export type PaymentAmountRefunded = Static<typeof PaymentAmountRefundedSchema>

export const PaymentAmountToRefundSchema = Type.Intersect(
  [
    PaymentAmountNullableSchema,
    Type.Any({
      description:
        'An amount to refund the payment partially. If this amount is not specified, the payment is refunded fully for the remaining amount.',
    }),
  ],
  { description: 'The amount and currency of a payment' },
)

export type PaymentAmountToRefund = Static<typeof PaymentAmountToRefundSchema>

export const PaymentConsentMaxPaymentAmountSchema = PaymentAmountSchema

export type PaymentConsentMaxPaymentAmount = Static<typeof PaymentConsentMaxPaymentAmountSchema>

export const PaymentConsentPeriodicAlignmentSchema = Type.Union(
  [Type.Literal('CALENDAR'), Type.Literal('CONSENT')],
  {
    description:
      'Where the payment consent period should start.\n\n`CALENDAR`: line up with a calendar.\n\n`CONSENT`: on the date of consent creation.',
  },
)

export type PaymentConsentPeriodicAlignment = Static<typeof PaymentConsentPeriodicAlignmentSchema>

export const PaymentConsentPeriodicAmountAmountSchema = PaymentAmountSchema

export type PaymentConsentPeriodicAmountAmount = Static<
  typeof PaymentConsentPeriodicAmountAmountSchema
>

export const PaymentConsentPeriodicIntervalSchema = Type.Union(
  [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH'), Type.Literal('YEAR')],
  { description: 'Payment consent periodic interval.' },
)

export type PaymentConsentPeriodicInterval = Static<typeof PaymentConsentPeriodicIntervalSchema>

export const PaymentConsentPeriodicAmountSchema = Type.Object(
  {
    alignment: PaymentConsentPeriodicAlignmentSchema,
    amount: PaymentConsentPeriodicAmountAmountSchema,
    interval: PaymentConsentPeriodicIntervalSchema,
  },
  { description: 'Defines consent payments limitations per period.' },
)

export type PaymentConsentPeriodicAmount = Static<typeof PaymentConsentPeriodicAmountSchema>

export const PaymentConsentValidDateTimeSchema = Type.Union([
  Type.Object(
    {
      from: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
          }),
          Type.Null(),
        ]),
      ),
      to: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      description:
        'Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation.',
    },
  ),
  Type.Null(),
])

export type PaymentConsentValidDateTime = Static<typeof PaymentConsentValidDateTimeSchema>

export const PaymentInitiationAddressSchema = Type.Union([
  Type.Object(
    {
      city: Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'The city where the recipient is located. Maximum of 35 characters.',
      }),
      country: Type.String({
        minLength: 2,
        maxLength: 2,
        description: 'The ISO 3166-1 alpha-2 country code where the recipient is located.',
      }),
      postal_code: Type.String({
        minLength: 1,
        maxLength: 16,
        description: 'The postal code where the recipient is located. Maximum of 16 characters.',
      }),
      street: Type.Array(Type.String({ minLength: 1 }), {
        minItems: 1,
        description:
          'An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters.',
      }),
    },
    { description: 'The optional address of the payment recipient.' },
  ),
  Type.Null(),
])

export type PaymentInitiationAddress = Static<typeof PaymentInitiationAddressSchema>

export const PaymentInitiationConsentConstraintsSchema = Type.Object(
  {
    max_payment_amount: PaymentConsentMaxPaymentAmountSchema,
    periodic_amounts: Type.Array(PaymentConsentPeriodicAmountSchema, {
      minItems: 1,
      description: 'A list of amount limitations per period of time.',
    }),
    valid_date_time: Type.Optional(PaymentConsentValidDateTimeSchema),
  },
  {
    description:
      'Limitations that will be applied to payments initiated using the payment consent.',
  },
)

export type PaymentInitiationConsentConstraints = Static<
  typeof PaymentInitiationConsentConstraintsSchema
>

export const PaymentInitiationConsentScopeSchema = Type.Union(
  [Type.Literal('ME_TO_ME'), Type.Literal('EXTERNAL')],
  {
    description:
      "Payment consent scope. Defines possible directions for payments made with the given consent.\n\n`ME_TO_ME`: Allows moving money between accounts owned by the same user.\n\n`EXTERNAL`: Allows initiating payments from the user's account to third parties.",
  },
)

export type PaymentInitiationConsentScope = Static<typeof PaymentInitiationConsentScopeSchema>

export const PaymentInitiationConsentStatusSchema = Type.Union(
  [
    Type.Literal('UNAUTHORISED'),
    Type.Literal('AUTHORISED'),
    Type.Literal('REVOKED'),
    Type.Literal('REJECTED'),
    Type.Literal('EXPIRED'),
  ],
  {
    description:
      'The status of the payment consent.\n\n`UNAUTHORISED`: Consent created, but requires user authorisation.\n\n`REJECTED`: Consent authorisation was rejected by the user and/or the bank.\n\n`AUTHORISED`: Consent is active and ready to be used.\n\n`REVOKED`: Consent has been revoked and can no longer be used.\n\n`EXPIRED`: Consent is no longer valid.',
  },
)

export type PaymentInitiationConsentStatus = Static<typeof PaymentInitiationConsentStatusSchema>

export const PaymentInitiationConsentSchema = Type.Object(
  {
    consent_id: Type.String({ minLength: 1, description: 'The consent ID.' }),
    constraints: PaymentInitiationConsentConstraintsSchema,
    created_at: Type.String({
      format: 'date-time',
      description:
        'Consent creation timestamp, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    recipient_id: Type.String({
      minLength: 1,
      description: 'The ID of the recipient the payment consent is for.',
    }),
    reference: Type.String({ description: 'A reference for the payment consent.' }),
    scopes: Type.Array(PaymentInitiationConsentScopeSchema, {
      description: 'An array of payment consent scopes.',
    }),
    status: PaymentInitiationConsentStatusSchema,
  },
  { description: 'PaymentInitiationConsent defines a payment initiation consent.' },
)

export type PaymentInitiationConsent = Static<typeof PaymentInitiationConsentSchema>

export const PaymentInitiationConsentCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    constraints: PaymentInitiationConsentConstraintsSchema,
    options: Type.Optional(ExternalPaymentInitiationConsentOptionsSchema),
    recipient_id: Type.String({
      description:
        'The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only.',
    }),
    reference: Type.String({
      minLength: 1,
      maxLength: 18,
      description:
        'A reference for the payment consent. This must be an alphanumeric string with at most 18 characters and must not contain any special characters.',
    }),
    scopes: Type.Array(PaymentInitiationConsentScopeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'An array of payment consent scopes.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentCreateRequest defines the request schema for `/payment_initiation/consent/create`',
  },
)

export type PaymentInitiationConsentCreateRequest = Static<
  typeof PaymentInitiationConsentCreateRequestSchema
>

export const PaymentInitiationConsentCreateResponseSchema = Type.Object(
  {
    consent_id: Type.String({ description: 'A unique ID identifying the payment consent.' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationConsentStatusSchema,
  },
  {
    description:
      'PaymentInitiationConsentCreateResponse defines the response schema for `/payment_initiation/consent/create`',
  },
)

export type PaymentInitiationConsentCreateResponse = Static<
  typeof PaymentInitiationConsentCreateResponseSchema
>

export const PaymentInitiationConsentGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    consent_id: Type.String({
      description: 'The `consent_id` returned from `/payment_initiation/consent/create`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentGetRequest defines the request schema for `/payment_initiation/consent/get`',
  },
)

export type PaymentInitiationConsentGetRequest = Static<
  typeof PaymentInitiationConsentGetRequestSchema
>

export const PaymentInitiationConsentGetResponseSchema = Type.Intersect(
  [PaymentInitiationConsentSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationConsentGetResponse defines the response schema for `/payment_initation/consent/get`',
  },
)

export type PaymentInitiationConsentGetResponse = Static<
  typeof PaymentInitiationConsentGetResponseSchema
>

export const PaymentInitiationConsentPaymentExecuteRequestSchema = Type.Object(
  {
    amount: PaymentAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    consent_id: Type.String({ description: 'The consent ID.' }),
    idempotency_key: ConsentPaymentIdempotencyKeySchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentPaymentExecuteRequest defines the request schema for `/payment_initiation/consent/payment/execute`',
  },
)

export type PaymentInitiationConsentPaymentExecuteRequest = Static<
  typeof PaymentInitiationConsentPaymentExecuteRequestSchema
>

export const PaymentInitiationPaymentStatusSchema = Type.Union(
  [
    Type.Literal('PAYMENT_STATUS_INPUT_NEEDED'),
    Type.Literal('PAYMENT_STATUS_PROCESSING'),
    Type.Literal('PAYMENT_STATUS_INITIATED'),
    Type.Literal('PAYMENT_STATUS_COMPLETED'),
    Type.Literal('PAYMENT_STATUS_INSUFFICIENT_FUNDS'),
    Type.Literal('PAYMENT_STATUS_FAILED'),
    Type.Literal('PAYMENT_STATUS_BLOCKED'),
    Type.Literal('PAYMENT_STATUS_UNKNOWN'),
    Type.Literal('PAYMENT_STATUS_EXECUTED'),
    Type.Literal('PAYMENT_STATUS_SETTLED'),
    Type.Literal('PAYMENT_STATUS_AUTHORISING'),
    Type.Literal('PAYMENT_STATUS_CANCELLED'),
    Type.Literal('PAYMENT_STATUS_ESTABLISHED'),
    Type.Literal('PAYMENT_STATUS_REJECTED'),
  ],
  {
    description:
      'The status of the payment.\n\n`PAYMENT_STATUS_INPUT_NEEDED`: This is the initial state of all payments. It indicates that the payment is waiting on user input to continue processing. A payment may re-enter this state later on if further input is needed.\n\n`PAYMENT_STATUS_INITIATED`: The payment has been successfully authorised and accepted by the financial institution but has not been executed.\n\n`PAYMENT_STATUS_INSUFFICIENT_FUNDS`: The payment has failed due to insufficient funds.\n\n`PAYMENT_STATUS_FAILED`: The payment has failed to be initiated. This error is retryable once the root cause is resolved.\n\n`PAYMENT_STATUS_BLOCKED`: The payment has been blocked. This is a retryable error.\n\n`PAYMENT_STATUS_AUTHORISING`: The payment is currently being processed. The payment will automatically exit this state when the financial institution has authorised the transaction.\n\n`PAYMENT_STATUS_CANCELLED`: The payment was cancelled during authorisation.\n\n`PAYMENT_STATUS_EXECUTED`: The payment has been successfully executed and is considered complete.\n\n`PAYMENT_STATUS_SETTLED`: The payment has settled and funds are available for use. Payment settlement can only be guaranteed by using Plaid virtual accounts. A payment will typically settle within seconds to several days, depending on which payment rail is used.\n\n`PAYMENT_STATUS_ESTABLISHED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.\n\n`PAYMENT_STATUS_REJECTED`: The payment was rejected by the financial institution.\n\nDeprecated:\nThese statuses will be removed in a future release.\n\n`PAYMENT_STATUS_UNKNOWN`: The payment status is unknown.\n\n`PAYMENT_STATUS_PROCESSING`: The payment is currently being processed. The payment will automatically exit this state when processing is complete.\n\n`PAYMENT_STATUS_COMPLETED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.',
  },
)

export type PaymentInitiationPaymentStatus = Static<typeof PaymentInitiationPaymentStatusSchema>

export const PaymentInitiationConsentPaymentExecuteResponseSchema = Type.Object(
  {
    payment_id: Type.String({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentStatusSchema,
  },
  {
    description:
      'PaymentInitiationConsentPaymentExecuteResponse defines the response schema for `/payment_initiation/consent/payment/execute`',
  },
)

export type PaymentInitiationConsentPaymentExecuteResponse = Static<
  typeof PaymentInitiationConsentPaymentExecuteResponseSchema
>

export const PaymentInitiationConsentRevokeRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    consent_id: Type.String({ description: 'The consent ID.' }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentRevokeRequest defines the request schema for `/payment_initiation/consent/revoke`',
  },
)

export type PaymentInitiationConsentRevokeRequest = Static<
  typeof PaymentInitiationConsentRevokeRequestSchema
>

export const PaymentInitiationConsentRevokeResponseSchema = Type.Object(
  { request_id: Type.Optional(RequestIDSchema) },
  {
    description:
      'PaymentInitiationConsentRevokeResponse defines the response schema for `/payment_initation/consent/revoke`',
  },
)

export type PaymentInitiationConsentRevokeResponse = Static<
  typeof PaymentInitiationConsentRevokeResponseSchema
>

export const SenderBACSNullableSchema = Type.Union([
  Type.Intersect(
    [
      RecipientBACSSchema,
      Type.Any({
        description:
          "The account number and sort code of the sender's account, if specified in the `/payment_initiation/payment/create` call.",
      }),
    ],
    {
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  Type.Null(),
])

export type SenderBACSNullable = Static<typeof SenderBACSNullableSchema>

export const PaymentInitiationPaymentSchema = Type.Object(
  {
    adjusted_reference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
        }),
        Type.Null(),
      ]),
    ),
    adjusted_scheme: Type.Optional(PaymentSchemeSchema),
    amount: PaymentAmountSchema,
    amount_refunded: Type.Optional(PaymentAmountRefundedSchema),
    bacs: SenderBACSNullableSchema,
    consent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The payment consent ID that this payment was initiated with. Is present only when payment was initiated using the payment consent.',
        }),
        Type.Null(),
      ]),
    ),
    iban: Type.Union([
      Type.String({
        description:
          'The International Bank Account Number (IBAN) for the sender, if specified in the `/payment_initiation/payment/create` call.',
      }),
      Type.Null(),
    ]),
    last_status_update: Type.String({
      format: 'date-time',
      description:
        'The date and time of the last time the `status` was updated, in IS0 8601 format',
    }),
    payment_id: Type.String({
      description:
        'The ID of the payment. Like all Plaid identifiers, the `payment_id` is case sensitive.',
    }),
    recipient_id: Type.String({ description: 'The ID of the recipient' }),
    reference: Type.String({ description: 'A reference for the payment.' }),
    refund_details: Type.Optional(ExternalPaymentRefundDetailsSchema),
    refund_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Refund IDs associated with the payment.' }),
        Type.Null(),
      ]),
    ),
    schedule: Type.Optional(ExternalPaymentScheduleGetSchema),
    scheme: Type.Optional(PaymentSchemeSchema),
    status: PaymentInitiationPaymentStatusSchema,
    transaction_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The transaction ID that this payment is associated with, if any. This is present only when a payment was initiated using virtual accounts.',
        }),
        Type.Null(),
      ]),
    ),
    wallet_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'PaymentInitiationPayment defines a payment initiation payment' },
)

export type PaymentInitiationPayment = Static<typeof PaymentInitiationPaymentSchema>

export const PaymentInitiationPaymentCreateRequestSchema = Type.Object(
  {
    amount: PaymentAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(ExternalPaymentOptionsSchema),
    recipient_id: Type.String({ description: 'The ID of the recipient the payment is for.' }),
    reference: Type.String({
      minLength: 1,
      maxLength: 18,
      description:
        'A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them).\nIn order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it.\nBoth the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively.',
    }),
    schedule: Type.Optional(ExternalPaymentScheduleRequestSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentCreateRequest defines the request schema for `/payment_initiation/payment/create`',
  },
)

export type PaymentInitiationPaymentCreateRequest = Static<
  typeof PaymentInitiationPaymentCreateRequestSchema
>

export const PaymentInitiationPaymentCreateStatusSchema = Type.Literal(
  'PAYMENT_STATUS_INPUT_NEEDED',
  {
    description:
      'For a payment returned by this endpoint, there is only one possible value:\n\n`PAYMENT_STATUS_INPUT_NEEDED`: The initial phase of the payment',
  },
)

export type PaymentInitiationPaymentCreateStatus = Static<
  typeof PaymentInitiationPaymentCreateStatusSchema
>

export const PaymentInitiationPaymentCreateResponseSchema = Type.Object(
  {
    payment_id: Type.String({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentCreateStatusSchema,
  },
  {
    description:
      'PaymentInitiationPaymentCreateResponse defines the response schema for `/payment_initiation/payment/create`',
  },
)

export type PaymentInitiationPaymentCreateResponse = Static<
  typeof PaymentInitiationPaymentCreateResponseSchema
>

export const PaymentInitiationPaymentGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    payment_id: Type.String({
      description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentGetRequest defines the request schema for `/payment_initiation/payment/get`',
  },
)

export type PaymentInitiationPaymentGetRequest = Static<
  typeof PaymentInitiationPaymentGetRequestSchema
>

export const PaymentInitiationPaymentGetResponseSchema = Type.Intersect(
  [PaymentInitiationPaymentSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationPaymentGetResponse defines the response schema for `/payment_initation/payment/get`',
  },
)

export type PaymentInitiationPaymentGetResponse = Static<
  typeof PaymentInitiationPaymentGetResponseSchema
>

export const PaymentInitiationPaymentListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    consent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The consent ID. If specified, only payments, executed using this consent, will be returned.',
        }),
        Type.Null(),
      ]),
    ),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 200,
          description:
            'The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified).',
          default: 10,
        }),
        Type.Null(),
      ]),
    ),
    cursor: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentListRequest defines the request schema for `/payment_initiation/payment/list`',
  },
)

export type PaymentInitiationPaymentListRequest = Static<
  typeof PaymentInitiationPaymentListRequestSchema
>

export const PaymentInitiationPaymentListResponseSchema = Type.Object(
  {
    next_cursor: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The value that, when used as the optional `cursor` parameter to `/payment_initiation/payment/list`, will return the next unreturned payment as its first payment.',
      }),
      Type.Null(),
    ]),
    payments: Type.Array(PaymentInitiationPaymentSchema, {
      description:
        'An array of payments that have been created, associated with the given `client_id`.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationPaymentListResponse defines the response schema for `/payment_initiation/payment/list`',
  },
)

export type PaymentInitiationPaymentListResponse = Static<
  typeof PaymentInitiationPaymentListResponseSchema
>

export const WalletTransactionIdempotencyKeySchema = Type.String({
  minLength: 1,
  maxLength: 128,
  description:
    'A random key provided by the client, per unique wallet transaction. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a wallet transaction fails due to a network connection error, then after a minimum delay of one minute, you can retry the request with the same idempotency key to guarantee that only a single wallet transaction is created. If the request was successfully processed, it will prevent any transaction that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
})

export type WalletTransactionIdempotencyKey = Static<typeof WalletTransactionIdempotencyKeySchema>

export const PaymentInitiationPaymentReverseRequestSchema = Type.Object(
  {
    amount: Type.Optional(PaymentAmountToRefundSchema),
    client_id: Type.Optional(APIClientIDSchema),
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    payment_id: Type.String({ description: 'The ID of the payment to reverse' }),
    reference: Type.String({
      minLength: 6,
      maxLength: 18,
      description:
        'A reference for the refund. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentReverseRequest defines the request schema for `/payment_initiation/payment/reverse`',
  },
)

export type PaymentInitiationPaymentReverseRequest = Static<
  typeof PaymentInitiationPaymentReverseRequestSchema
>

export const WalletTransactionStatusSchema = Type.Union(
  [
    Type.Literal('AUTHORISING'),
    Type.Literal('INITIATED'),
    Type.Literal('EXECUTED'),
    Type.Literal('SETTLED'),
    Type.Literal('BLOCKED'),
    Type.Literal('FAILED'),
  ],
  {
    description:
      'The status of the transaction.\n\n`AUTHORISING`: The transaction is being processed for validation and compliance.\n\n`INITIATED`: The transaction has been initiated and is currently being processed.\n\n`EXECUTED`: The transaction has been successfully executed and is considered complete. This is only applicable for debit transactions.\n\n`SETTLED`: The transaction has settled and funds are available for use. This is only applicable for credit transactions. A transaction will typically settle within seconds to several days, depending on which payment rail is used.\n\n`FAILED`: The transaction failed to process successfully. This is a terminal status.\n\n`BLOCKED`: The transaction has been blocked for violating compliance rules. This is a terminal status.',
  },
)

export type WalletTransactionStatus = Static<typeof WalletTransactionStatusSchema>

export const PaymentInitiationPaymentReverseResponseSchema = Type.Object(
  {
    refund_id: Type.String({ description: 'A unique ID identifying the refund' }),
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
  },
  {
    description:
      'PaymentInitiationPaymentReverseResponse defines the response schema for `/payment_initation/payment/reverse`',
  },
)

export type PaymentInitiationPaymentReverseResponse = Static<
  typeof PaymentInitiationPaymentReverseResponseSchema
>

export const PaymentInitiationPaymentTokenCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    payment_id: Type.String({
      description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentTokenCreateRequest defines the request schema for `/payment_initiation/payment/token/create`',
  },
)

export type PaymentInitiationPaymentTokenCreateRequest = Static<
  typeof PaymentInitiationPaymentTokenCreateRequestSchema
>

export const PaymentInitiationPaymentTokenCreateResponseSchema = Type.Object(
  {
    payment_token: Type.String({
      description:
        'A `payment_token` that can be provided to Link initialization to enter the payment initiation flow',
    }),
    payment_token_expiration_time: Type.String({
      format: 'date-time',
      description:
        'The date and time at which the token will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `payment_token` expires after 15 minutes.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationPaymentTokenCreateResponse defines the response schema for `/payment_initiation/payment/token/create`',
  },
)

export type PaymentInitiationPaymentTokenCreateResponse = Static<
  typeof PaymentInitiationPaymentTokenCreateResponseSchema
>

export const PaymentInitiationRecipientSchema = Type.Object(
  {
    address: Type.Optional(PaymentInitiationAddressSchema),
    bacs: Type.Optional(RecipientBACSNullableSchema),
    iban: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The International Bank Account Number (IBAN) for the recipient.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The name of the recipient.' }),
    recipient_id: Type.String({ description: 'The ID of the recipient.' }),
  },
  { description: 'PaymentInitiationRecipient defines a payment initiation recipient' },
)

export type PaymentInitiationRecipient = Static<typeof PaymentInitiationRecipientSchema>

export const PaymentInitiationRecipientCreateRequestSchema = Type.Object(
  {
    address: Type.Optional(PaymentInitiationAddressSchema),
    bacs: Type.Optional(RecipientBACSNullableSchema),
    client_id: Type.Optional(APIClientIDSchema),
    iban: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 15,
          maxLength: 34,
          description:
            'The International Bank Account Number (IBAN) for the recipient. If BACS data is not provided, an IBAN is required.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 1,
      description:
        'The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationRecipientCreateRequest defines the request schema for `/payment_initiation/recipient/create`',
  },
)

export type PaymentInitiationRecipientCreateRequest = Static<
  typeof PaymentInitiationRecipientCreateRequestSchema
>

export const PaymentInitiationRecipientCreateResponseSchema = Type.Object(
  {
    recipient_id: Type.String({ description: 'A unique ID identifying the recipient' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationRecipientCreateResponse defines the response schema for `/payment_initation/recipient/create`',
  },
)

export type PaymentInitiationRecipientCreateResponse = Static<
  typeof PaymentInitiationRecipientCreateResponseSchema
>

export const PaymentInitiationRecipientGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    recipient_id: Type.String({ description: 'The ID of the recipient' }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationRecipientGetRequest defines the request schema for `/payment_initiation/recipient/get`',
  },
)

export type PaymentInitiationRecipientGetRequest = Static<
  typeof PaymentInitiationRecipientGetRequestSchema
>

export const PaymentInitiationRecipientGetResponseSchema = Type.Intersect(
  [PaymentInitiationRecipientSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationRecipientGetResponse defines the response schema for `/payment_initiation/recipient/get`',
  },
)

export type PaymentInitiationRecipientGetResponse = Static<
  typeof PaymentInitiationRecipientGetResponseSchema
>

export const PaymentInitiationRecipientListRequestSchema = Type.Object(
  { client_id: Type.Optional(APIClientIDSchema), secret: Type.Optional(APISecretSchema) },
  {
    description:
      'PaymentInitiationRecipientListRequest defines the request schema for `/payment_initiation/recipient/list`',
  },
)

export type PaymentInitiationRecipientListRequest = Static<
  typeof PaymentInitiationRecipientListRequestSchema
>

export const PaymentInitiationRecipientListResponseSchema = Type.Object(
  {
    recipients: Type.Array(PaymentInitiationRecipientSchema, {
      description: 'An array of payment recipients created for Payment Initiation',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationRecipientListResponse defines the response schema for `/payment_initiation/recipient/list`',
  },
)

export type PaymentInitiationRecipientListResponse = Static<
  typeof PaymentInitiationRecipientListResponseSchema
>

export const PaymentProfileCreateRequestSchema = Type.Object(
  { client_id: Type.Optional(APIClientIDSchema), secret: Type.Optional(APISecretSchema) },
  {
    description:
      'PaymentProfileCreateRequest defines the request schema for `/payment_profile/create`',
  },
)

export type PaymentProfileCreateRequest = Static<typeof PaymentProfileCreateRequestSchema>

export const PaymentProfileTokenSchema = Type.String({
  description:
    'A payment profile token associated with the Payment Profile data that is being requested.',
})

export type PaymentProfileToken = Static<typeof PaymentProfileTokenSchema>

export const PaymentProfileCreateResponseSchema = Type.Object(
  { payment_profile_token: PaymentProfileTokenSchema, request_id: RequestIDSchema },
  {
    description:
      'PaymentProfileCreateResponse defines the response schema for `/payment_profile/create`',
  },
)

export type PaymentProfileCreateResponse = Static<typeof PaymentProfileCreateResponseSchema>

export const PaymentProfileGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'PaymentProfileGetRequest defines the request schema for `/payment_profile/get`' },
)

export type PaymentProfileGetRequest = Static<typeof PaymentProfileGetRequestSchema>

export const PaymentProfileStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('READY'), Type.Literal('REMOVED')],
  {
    description:
      'The status of the given Payment Profile.\n\n`READY`: This Payment Profile is ready to be used to create transfers using `/transfer/authorization/create` and `/transfer/create`.\n\n`PENDING`: This Payment Profile is not ready to be used. You’ll need to call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field to initiate the account linking experience.\n\n`REMOVED`: This Payment Profile has been removed.',
  },
)

export type PaymentProfileStatus = Static<typeof PaymentProfileStatusSchema>

export const PaymentProfileGetResponseSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was created at',
    }),
    deleted_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was deleted at. Always `null` if the Payment Profile has not been deleted',
      }),
      Type.Null(),
    ]),
    request_id: RequestIDSchema,
    status: PaymentProfileStatusSchema,
    updated_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time the given Payment Profile was updated at',
    }),
  },
  {
    description: 'PaymentProfileGetResponse defines the response schema for `/payment_profile/get`',
  },
)

export type PaymentProfileGetResponse = Static<typeof PaymentProfileGetResponseSchema>

export const PaymentProfileRemoveRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentProfileRemoveRequest defines the request schema for `/payment_profile/remove`',
  },
)

export type PaymentProfileRemoveRequest = Static<typeof PaymentProfileRemoveRequestSchema>

export const PaymentProfileRemoveResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'PaymentProfileRemoveResponse defines the response schema for `/payment_profile/remove`',
  },
)

export type PaymentProfileRemoveResponse = Static<typeof PaymentProfileRemoveResponseSchema>

export const PaymentStatusUpdateWebhookSchema = Type.Object(
  {
    adjusted_reference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
        }),
        Type.Null(),
      ]),
    ),
    adjusted_start_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, or if the payment is not a standing order, this field will be `null`.',
      }),
      Type.Null(),
    ]),
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    new_payment_status: PaymentInitiationPaymentStatusSchema,
    old_payment_status: PaymentInitiationPaymentStatusSchema,
    original_reference: Type.Union([
      Type.String({
        description: 'The original value of the reference when creating the payment.',
      }),
      Type.Null(),
    ]),
    original_start_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The original value of the `start_date` provided during the creation of a standing order. If the payment is not a standing order, this field will be `null`.',
      }),
      Type.Null(),
    ]),
    payment_id: Type.String({ description: 'The `payment_id` for the payment being updated' }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
    }),
    webhook_code: Type.String({ description: '`PAYMENT_STATUS_UPDATE`' }),
    webhook_type: Type.String({ description: '`PAYMENT_INITIATION`' }),
  },
  { description: 'Fired when the status of a payment has changed.' },
)

export type PaymentStatusUpdateWebhook = Static<typeof PaymentStatusUpdateWebhookSchema>

export const PaystubDeductionSchema = Type.Object(
  {
    is_pretax: Type.Union([
      Type.Boolean({ description: '`true` if the deduction is pre-tax; `false` otherwise.' }),
      Type.Null(),
    ]),
    total: Type.Union([Type.Number({ description: 'The amount of the deduction.' }), Type.Null()]),
    type: Type.Union([
      Type.String({
        description:
          'The description of the deduction, as provided on the paystub. For example: `"401(k)"`, `"FICA MED TAX"`.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Deduction on the paystub' },
)

export type PaystubDeduction = Static<typeof PaystubDeductionSchema>

export const PendingExpirationWebhookSchema = Type.Object(
  {
    consent_expiration_time: Type.String({
      format: 'date-time',
      description:
        "The date and time at which the Item's access consent will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format",
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`PENDING_EXPIRATION`' }),
    webhook_type: Type.String({ description: '`ITEM`' }),
  },
  {
    description:
      'Fired when an Item’s access consent is expiring in 7 days. Some Items have explicit expiration times and we try to relay this when possible to reduce service disruption. This can be resolved by having the user go through Link’s update mode.',
  },
)

export type PendingExpirationWebhook = Static<typeof PendingExpirationWebhookSchema>

export const ProcessorApexProcessorTokenCreateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_id: Type.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorApexProcessorTokenCreateRequest defines the request schema for `/processor/apex/processor_token/create`',
  },
)

export type ProcessorApexProcessorTokenCreateRequest = Static<
  typeof ProcessorApexProcessorTokenCreateRequestSchema
>

export const ProcessorTokenSchema = Type.String({
  description:
    'The processor token obtained from the Plaid integration partner. Processor tokens are in the format: `processor-<environment>-<identifier>`',
})

export type ProcessorToken = Static<typeof ProcessorTokenSchema>

export const ProcessorAuthGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'ProcessorAuthGetRequest defines the request schema for `/processor/auth/get`' },
)

export type ProcessorAuthGetRequest = Static<typeof ProcessorAuthGetRequestSchema>

export const ProcessorNumberSchema = Type.Object(
  {
    ach: Type.Optional(NumbersACHNullableSchema),
    bacs: Type.Optional(NumbersBACSNullableSchema),
    eft: Type.Optional(NumbersEFTNullableSchema),
    international: Type.Optional(NumbersInternationalNullableSchema),
  },
  {
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `account`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by the `account` for which auth data has been requested, a null value will be returned.',
  },
)

export type ProcessorNumber = Static<typeof ProcessorNumberSchema>

export const ProcessorAuthGetResponseSchema = Type.Object(
  { account: AccountBaseSchema, numbers: ProcessorNumberSchema, request_id: RequestIDSchema },
  { description: 'ProcessorAuthGetResponse defines the response schema for `/processor/auth/get`' },
)

export type ProcessorAuthGetResponse = Static<typeof ProcessorAuthGetResponseSchema>

export const ProcessorBalanceGetRequestOptionsSchema = Type.Object(
  { min_last_updated_datetime: Type.Optional(MinLastUpdatedDatetimeSchema) },
  { description: 'An optional object to filter `/processor/balance/get` results.' },
)

export type ProcessorBalanceGetRequestOptions = Static<
  typeof ProcessorBalanceGetRequestOptionsSchema
>

export const ProcessorBalanceGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(ProcessorBalanceGetRequestOptionsSchema),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorBalanceGetRequest defines the request schema for `/processor/balance/get`',
  },
)

export type ProcessorBalanceGetRequest = Static<typeof ProcessorBalanceGetRequestSchema>

export const ProcessorBalanceGetResponseSchema = Type.Object(
  { account: AccountBaseSchema, request_id: RequestIDSchema },
  {
    description:
      'ProcessorBalanceGetResponse defines the response schema for `/processor/balance/get`',
  },
)

export type ProcessorBalanceGetResponse = Static<typeof ProcessorBalanceGetResponseSchema>

export const ProcessorBankTransferCreateRequestSchema = Type.Object(
  {
    ach_class: Type.Optional(ACHClassSchema),
    amount: BankTransferAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    custom_tag: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount – should be set to "USD".',
    }),
    metadata: Type.Optional(BankTransferMetadataSchema),
    network: BankTransferNetworkSchema,
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified.',
        }),
        Type.Null(),
      ]),
    ),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  { description: 'Defines the request schema for `/processor/bank_transfer/create`' },
)

export type ProcessorBankTransferCreateRequest = Static<
  typeof ProcessorBankTransferCreateRequestSchema
>

export const ProcessorBankTransferCreateResponseSchema = Type.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/processor/bank_transfer/create`' },
)

export type ProcessorBankTransferCreateResponse = Static<
  typeof ProcessorBankTransferCreateResponseSchema
>

export const ProcessorIdentityGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorIdentityGetRequest defines the request schema for `/processor/identity/get`',
  },
)

export type ProcessorIdentityGetRequest = Static<typeof ProcessorIdentityGetRequestSchema>

export const ProcessorIdentityGetResponseSchema = Type.Object(
  { account: AccountIdentitySchema, request_id: RequestIDSchema },
  {
    description:
      'ProcessorIdentityGetResponse defines the response schema for `/processor/identity/get`',
  },
)

export type ProcessorIdentityGetResponse = Static<typeof ProcessorIdentityGetResponseSchema>

export const SignalDecisionOutcomeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('APPROVE'),
      Type.Literal('REVIEW'),
      Type.Literal('REJECT'),
      Type.Literal('TAKE_OTHER_RISK_MEASURES'),
      Type.Literal('NOT_EVALUATED'),
    ],
    {
      description:
        'The payment decision from the risk assessment.\n\n`APPROVE`: approve the transaction without requiring further actions from your customers. For example, use this field if you are placing a standard hold for all the approved transactions before making funds available to your customers. You should also use this field if you decide to accelerate the fund availability for your customers.\n\n`REVIEW`: the transaction requires manual review\n\n`REJECT`: reject the transaction\n\n`TAKE_OTHER_RISK_MEASURES`: for example, placing a longer hold on funds than those approved transactions or introducing customer frictions such as step-up verification/authentication\n\n`NOT_EVALUATED`: if only logging the Signal results without using them\n\nPossible values:  `APPROVE`, `REVIEW`, `REJECT`, `TAKE_OTHER_RISK_MEASURES`, `NOT_EVALUATED`\n',
    },
  ),
  Type.Null(),
])

export type SignalDecisionOutcome = Static<typeof SignalDecisionOutcomeSchema>

export const SignalPaymentMethodSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('SAME_DAY_ACH'),
      Type.Literal('NEXT_DAY_ACH'),
      Type.Literal('STANDARD_ACH'),
      Type.Literal('REAL_TIME_PAYMENTS'),
      Type.Literal('DEBIT_CARD'),
      Type.Literal('MULTIPLE_PAYMENT_METHODS'),
    ],
    {
      description:
        'The payment method to complete the transaction after the risk assessment. It may be different from the default payment method.\n\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n\n`STANDARD_ACH`: standard ACH by NACHA\n\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n\n`DEBIT_CARD`: if the default payment is over debit card networks\n\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\n\nPossible values: `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`\n',
    },
  ),
  Type.Null(),
])

export type SignalPaymentMethod = Static<typeof SignalPaymentMethodSchema>

export const ProcessorSignalDecisionReportRequestSchema = Type.Object(
  {
    amount_instantly_available: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
        }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    days_funds_on_hold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
        }),
        Type.Null(),
      ]),
    ),
    decision_outcome: Type.Optional(SignalDecisionOutcomeSchema),
    initiated: Type.Boolean({
      description:
        '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    payment_method: Type.Optional(SignalPaymentMethodSchema),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorSignalDecisionReportRequest defines the request schema for `/processor/signal/decision/report`',
  },
)

export type ProcessorSignalDecisionReportRequest = Static<
  typeof ProcessorSignalDecisionReportRequestSchema
>

export const ProcessorSignalDecisionReportResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'ProcessorSignalDecisionReportResponse defines the response schema for `/processor/signal/decision/report`',
  },
)

export type ProcessorSignalDecisionReportResponse = Static<
  typeof ProcessorSignalDecisionReportResponseSchema
>

export const SignalDeviceSchema = Type.Object(
  {
    ip_address: Type.Optional(
      Type.Union([
        Type.String({ description: 'The IP address of the device that initiated the transaction' }),
        Type.Null(),
      ]),
    ),
    user_agent: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user agent of the device that initiated the transaction (e.g. "Mozilla/5.0")',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: "Details about the end user's device" },
)

export type SignalDevice = Static<typeof SignalDeviceSchema>

export const SignalPersonNameSchema = Type.Union([
  Type.Object(
    {
      family_name: Type.Optional(
        Type.Union([Type.String({ description: "The user's family name / surname" }), Type.Null()]),
      ),
      given_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The user's given name. If the user has a one-word name, it should be provided in this field.",
          }),
          Type.Null(),
        ]),
      ),
      middle_name: Type.Optional(
        Type.Union([Type.String({ description: "The user's middle name" }), Type.Null()]),
      ),
      prefix: Type.Optional(
        Type.Union([
          Type.String({ description: 'The user\'s name prefix (e.g. "Mr.")' }),
          Type.Null(),
        ]),
      ),
      suffix: Type.Optional(
        Type.Union([
          Type.String({ description: 'The user\'s name suffix (e.g. "II")' }),
          Type.Null(),
        ]),
      ),
    },
    { description: "The user's legal name" },
  ),
  Type.Null(),
])

export type SignalPersonName = Static<typeof SignalPersonNameSchema>

export const SignalUserSchema = Type.Object(
  {
    address: Type.Optional(SignalAddressDataSchema),
    email_address: Type.Optional(
      Type.Union([Type.String({ description: "The user's email address." }), Type.Null()]),
    ),
    name: Type.Optional(SignalPersonNameSchema),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567"',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'Details about the end user initiating the transaction (i.e., the account holder).',
  },
)

export type SignalUser = Static<typeof SignalUserSchema>

export const ProcessorSignalEvaluateRequestSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The transaction amount, in USD (e.g. `102.05`)' }),
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    }),
    client_user_id: Type.Optional(
      Type.String({
        maxLength: 36,
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      }),
    ),
    default_payment_method: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
        }),
        Type.Null(),
      ]),
    ),
    device: Type.Optional(SignalDeviceSchema),
    is_recurring: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '**true** if the ACH transaction is a recurring transaction; **false** otherwise ',
        }),
        Type.Null(),
      ]),
    ),
    processor_token: ProcessorTokenSchema,
    secret: Type.Optional(APISecretSchema),
    user: Type.Optional(SignalUserSchema),
    user_present: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'ProcessorSignalEvaluateRequest defines the request schema for `/processor/signal/evaluate`',
  },
)

export type ProcessorSignalEvaluateRequest = Static<typeof ProcessorSignalEvaluateRequestSchema>

export const SignalEvaluateCoreAttributesSchema = Type.Object(
  {
    address_change_count_28d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's addresses on file have changed over the past 28 days",
        }),
        Type.Null(),
      ]),
    ),
    address_change_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's addresses on file have changed over the past 90 days",
        }),
        Type.Null(),
      ]),
    ),
    available_balance: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Available balance, as of the `balance_last_updated` time. The available balance is the current balance less any outstanding holds or debits that have not yet posted to the account.',
        }),
        Type.Null(),
      ]),
    ),
    balance_last_updated: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the balance for the given account has been updated.',
        }),
        Type.Null(),
      ]),
    ),
    credit_transactions_count_10d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of credit (inflow) transactions over the past 10 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    credit_transactions_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of credit (inflow) transactions over the past 30 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    credit_transactions_count_60d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of credit (inflow) transactions over the past 60 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    credit_transactions_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of credit (inflow) transactions over the past 90 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    current_balance: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Current balance, as of the `balance_last_updated` time. The current balance is the total amount of funds in the account.',
        }),
        Type.Null(),
      ]),
    ),
    days_since_first_plaid_connection: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of days since the first time the Item was connected to an application via Plaid',
        }),
        Type.Null(),
      ]),
    ),
    days_with_negative_balance_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of days within the past 90 days when the account that will be debited had a negative end-of-day available balance',
        }),
        Type.Null(),
      ]),
    ),
    debit_transactions_count_10d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of debit (outflow) transactions over the past 10 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    debit_transactions_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of debit (outflow) transactions over the past 30 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    debit_transactions_count_60d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of debit (outflow) transactions over the past 60 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    debit_transactions_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of debit (outflow) transactions over the past 90 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    email_change_count_28d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's email addresses on file have changed over the past 28 days",
        }),
        Type.Null(),
      ]),
    ),
    email_change_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's email addresses on file have changed over the past 90 days",
        }),
        Type.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
        }),
        Type.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_3d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
        }),
        Type.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_7d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
        }),
        Type.Null(),
      ]),
    ),
    is_savings_or_money_market_account: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the ACH transaction funding account is a savings/money market account',
        }),
        Type.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 30 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_60d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 60 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_7d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 7 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 90 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    p10_eod_balance_30d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 10th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p10_eod_balance_31d_to_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 10th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p10_eod_balance_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 10th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p10_eod_balance_61d_to_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 10th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p10_eod_balance_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 10th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_credit_transactions_amount_28d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_debit_transactions_amount_28d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_eod_balance_30d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_eod_balance_31d_to_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_eod_balance_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_eod_balance_61d_to_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p50_eod_balance_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 50th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p90_eod_balance_30d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 90th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p90_eod_balance_31d_to_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 90th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p90_eod_balance_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 90th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p90_eod_balance_61d_to_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 90th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p90_eod_balance_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 90th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p95_credit_transactions_amount_28d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 95th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    p95_debit_transactions_amount_28d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The 95th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    phone_change_count_28d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's phone numbers on file have changed over the past 28 days",
        }),
        Type.Null(),
      ]),
    ),
    phone_change_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of times the account's phone numbers on file have changed over the past 90 days",
        }),
        Type.Null(),
      ]),
    ),
    plaid_connections_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of times the Item has been connected to applications via Plaid over the past 30 days',
        }),
        Type.Null(),
      ]),
    ),
    plaid_connections_count_7d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of times the Item has been connected to applications via Plaid over the past 7 days',
        }),
        Type.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
        }),
        Type.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_3d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
        }),
        Type.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_7d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
        }),
        Type.Null(),
      ]),
    ),
    total_credit_transactions_amount_10d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total credit (inflow) transaction amount over the past 10 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_credit_transactions_amount_30d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total credit (inflow) transaction amount over the past 30 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_credit_transactions_amount_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total credit (inflow) transaction amount over the past 60 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_credit_transactions_amount_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total credit (inflow) transaction amount over the past 90 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_debit_transactions_amount_10d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total debit (outflow) transaction amount over the past 10 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_debit_transactions_amount_30d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total debit (outflow) transaction amount over the past 30 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_debit_transactions_amount_60d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total debit (outflow) transaction amount over the past 60 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_debit_transactions_amount_90d: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The total debit (outflow) transaction amount over the past 90 days from the account that will be debited',
        }),
        Type.Null(),
      ]),
    ),
    total_plaid_connections_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The total number of times the Item has been connected to applications via Plaid',
        }),
        Type.Null(),
      ]),
    ),
    transactions_last_updated: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the transactions for the given account have been updated.',
        }),
        Type.Null(),
      ]),
    ),
    unauthorized_transactions_count_30d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 30 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    unauthorized_transactions_count_60d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 60 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    unauthorized_transactions_count_7d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 7 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
    unauthorized_transactions_count_90d: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 90 days from the account that will be debited.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'The core attributes object contains additional data that can be used to assess the ACH return risk. Examples of data include:\n\n`days_since_first_plaid_connection`: The number of days since the first time the Item was connected to an application via Plaid\n`plaid_connections_count_7d`: The number of times the Item has been connected to applications via Plaid over the past 7 days\n`plaid_connections_count_30d`: The number of times the Item has been connected to applications via Plaid over the past 30 days\n`total_plaid_connections_count`: The number of times the Item has been connected to applications via Plaid\n`is_savings_or_money_market_account`: Indicates whether the ACH transaction funding account is a savings/money market account\n\nFor the full list and detailed documentation of core attributes available, or to request that core attributes not be returned, contact Sales or your Plaid account manager',
  },
)

export type SignalEvaluateCoreAttributes = Static<typeof SignalEvaluateCoreAttributesSchema>

export const SignalScoresSchema = Type.Object(
  {
    bank_initiated_return_risk: Type.Optional(BankInitiatedReturnRiskSchema),
    customer_initiated_return_risk: Type.Optional(CustomerInitiatedReturnRiskSchema),
  },
  { description: 'Risk scoring details broken down by risk category.' },
)

export type SignalScores = Static<typeof SignalScoresSchema>

export const ProcessorSignalEvaluateResponseSchema = Type.Object(
  {
    core_attributes: Type.Optional(SignalEvaluateCoreAttributesSchema),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  },
  {
    description:
      'ProcessorSignalEvaluateResponse defines the response schema for `/processor/signal/evaluate`',
  },
)

export type ProcessorSignalEvaluateResponse = Static<typeof ProcessorSignalEvaluateResponseSchema>

export const ProcessorSignalReturnReportRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate`',
    }),
    processor_token: ProcessorTokenSchema,
    return_code: Type.String({
      description:
        'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    returned_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorSignalReturnReportRequest defines the request schema for `/processor/signal/return/report`',
  },
)

export type ProcessorSignalReturnReportRequest = Static<
  typeof ProcessorSignalReturnReportRequestSchema
>

export const ProcessorSignalReturnReportResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'ProcessorSignalReturnReportResponse defines the response schema for `/processor/signal/return/report`',
  },
)

export type ProcessorSignalReturnReportResponse = Static<
  typeof ProcessorSignalReturnReportResponseSchema
>

export const ProcessorStripeBankAccountTokenCreateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_id: Type.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorStripeBankAccountTokenCreateRequest defines the request schema for `/processor/stripe/bank_account/create`',
  },
)

export type ProcessorStripeBankAccountTokenCreateRequest = Static<
  typeof ProcessorStripeBankAccountTokenCreateRequestSchema
>

export const ProcessorStripeBankAccountTokenCreateResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    stripe_bank_account_token: Type.String({
      description: 'A token that can be sent to Stripe for use in making API calls to Plaid',
    }),
  },
  {
    description:
      'ProcessorStripeBankAccountTokenCreateResponse defines the response schema for `/processor/stripe/bank_account/create`',
  },
)

export type ProcessorStripeBankAccountTokenCreateResponse = Static<
  typeof ProcessorStripeBankAccountTokenCreateResponseSchema
>

export const ProcessorTokenCreateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_id: Type.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    processor: Type.Union(
      [
        Type.Literal('dwolla'),
        Type.Literal('galileo'),
        Type.Literal('modern_treasury'),
        Type.Literal('ocrolus'),
        Type.Literal('prime_trust'),
        Type.Literal('vesta'),
        Type.Literal('drivewealth'),
        Type.Literal('vopay'),
        Type.Literal('achq'),
        Type.Literal('check'),
        Type.Literal('checkbook'),
        Type.Literal('circle'),
        Type.Literal('sila_money'),
        Type.Literal('rize'),
        Type.Literal('svb_api'),
        Type.Literal('unit'),
        Type.Literal('wyre'),
        Type.Literal('lithic'),
        Type.Literal('alpaca'),
        Type.Literal('astra'),
        Type.Literal('moov'),
        Type.Literal('treasury_prime'),
        Type.Literal('marqeta'),
        Type.Literal('checkout'),
        Type.Literal('solid'),
        Type.Literal('highnote'),
        Type.Literal('apex_clearing'),
        Type.Literal('gusto'),
        Type.Literal('adyen'),
        Type.Literal('atomic'),
        Type.Literal('i2c'),
        Type.Literal('wepay'),
        Type.Literal('riskified'),
      ],
      { description: 'The processor you are integrating with.' },
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorTokenCreateRequest defines the request schema for `/processor/token/create`',
  },
)

export type ProcessorTokenCreateRequest = Static<typeof ProcessorTokenCreateRequestSchema>

export const ProcessorTokenCreateResponseSchema = Type.Object(
  {
    processor_token: Type.String({
      description:
        'The `processor_token` that can then be used by the Plaid partner to make API requests',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'ProcessorTokenCreateResponse defines the response schema for `/processor/token/create` and `/processor/apex/processor_token/create`',
  },
)

export type ProcessorTokenCreateResponse = Static<typeof ProcessorTokenCreateResponseSchema>

export const RecaptchaRequiredErrorSchema = Type.Object(
  {
    common_causes: Type.String({
      description:
        "Plaid's fraud system detects abusive traffic and considers a variety of parameters throughout Item creation requests. When a request is considered risky or possibly fraudulent, Link presents a reCAPTCHA for the user to solve.",
    }),
    display_message: Type.String(),
    error_code: Type.String({ description: 'RECAPTCHA_REQUIRED' }),
    error_type: Type.String({ description: 'RECAPTCHA_ERROR' }),
    http_code: Type.String({ description: '400' }),
    link_user_experience: Type.String({
      description:
        "Your user will be prompted to solve a Google reCAPTCHA challenge in the Link Recaptcha pane. If they solve the challenge successfully, the user's request is resubmitted and they are directed to the next Item creation step.",
    }),
    troubleshooting_steps: Type.String({
      description:
        'Link will automatically guide your user through reCAPTCHA verification. As a general rule, we recommend instrumenting basic fraud monitoring to detect and protect your website from spam and abuse.\n\nIf your user cannot verify their session, please submit a Support ticket with the following identifiers: `link_session_id` or `request_id`',
    }),
  },
  {
    description:
      "The request was flagged by Plaid's fraud system, and requires additional verification to ensure they are not a bot.",
  },
)

export type RecaptchaRequiredError = Static<typeof RecaptchaRequiredErrorSchema>

export const RecurringTransferIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a recurring transfer.',
})

export type RecurringTransferID = Static<typeof RecurringTransferIDSchema>

export const RecurringCancelledWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    webhook_code: Type.String({ description: '`RECURRING_CANCELLED`' }),
    webhook_type: Type.String({ description: '`TRANSFER`' }),
  },
  { description: 'Fired when a recurring transfer is cancelled by Plaid.' },
)

export type RecurringCancelledWebhook = Static<typeof RecurringCancelledWebhookSchema>

export const TransferIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a transfer.',
})

export type TransferID = Static<typeof TransferIDSchema>

export const RecurringNewTransferWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    transfer_id: TransferIDSchema,
    webhook_code: Type.String({ description: '`RECURRING_NEW_TRANSFER`' }),
    webhook_type: Type.String({ description: '`TRANSFER`' }),
  },
  { description: 'Fired when a new transfer of a recurring transfer is originated.' },
)

export type RecurringNewTransferWebhook = Static<typeof RecurringNewTransferWebhookSchema>

export const RecurringTransactionFrequencySchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('WEEKLY'),
    Type.Literal('BIWEEKLY'),
    Type.Literal('SEMI_MONTHLY'),
    Type.Literal('MONTHLY'),
  ],
  {
    description:
      'Describes the frequency of the transaction stream.\n\n`WEEKLY`: Assigned to a transaction stream that occurs approximately every week.\n\n`BIWEEKLY`: Assigned to a transaction stream that occurs approximately every 2 weeks.\n\n`SEMI_MONTHLY`: Assigned to a transaction stream that occurs approximately twice per month. This frequency is typically seen for inflow transaction streams.\n\n`MONTHLY`: Assigned to a transaction stream that occurs approximately every month.\n\n`UNKNOWN`: Assigned to a transaction stream that does not fit any of the pre-defined frequencies.',
  },
)

export type RecurringTransactionFrequency = Static<typeof RecurringTransactionFrequencySchema>

export const RecurringTransactionsUpdateWebhookSchema = Type.Object(
  {
    account_ids: Type.Array(Type.String(), {
      description:
        'A list of `account_ids` for accounts that have new or updated recurring transactions data.',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`RECURRING_TRANSACTIONS_UPDATE`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      'Fired when recurring transactions data is updated. This includes when a new recurring stream is detected or when a new transaction is added to an existing recurring stream. The `RECURRING_TRANSACTIONS_UPDATE` webhook will also fire when one or more attributes of the recurring stream changes, which is usually a result of the addition, update, or removal of transactions to the stream.\n\nAfter receipt of this webhook, the updated data can be fetched from `/transactions/recurring/get`.',
  },
)

export type RecurringTransactionsUpdateWebhook = Static<
  typeof RecurringTransactionsUpdateWebhookSchema
>

export const TransferAmountSchema = Type.String({
  description:
    'The amount of the transfer (decimal string with two digits of precision e.g. "10.00").',
})

export type TransferAmount = Static<typeof TransferAmountSchema>

export const TransferFundingAccountIDResponseSchema = Type.String({
  description:
    'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited.',
})

export type TransferFundingAccountIDResponse = Static<typeof TransferFundingAccountIDResponseSchema>

export const TransferNetworkSchema = Type.Union(
  [Type.Literal('ach'), Type.Literal('same-day-ach'), Type.Literal('rtp')],
  {
    description:
      'The network or rails used for the transfer.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  },
)

export type TransferNetwork = Static<typeof TransferNetworkSchema>

export const TransferScheduleIntervalCountSchema = Type.Integer({
  description:
    'The number of recurring `interval_units` between originations. The recurring interval(before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`.\nFor instance, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week` and `interval_count` = 2.',
})

export type TransferScheduleIntervalCount = Static<typeof TransferScheduleIntervalCountSchema>

export const TransferScheduleIntervalUnitSchema = Type.Union(
  [Type.Literal('week'), Type.Literal('month')],
  { description: 'The unit of the recurring interval.' },
)

export type TransferScheduleIntervalUnit = Static<typeof TransferScheduleIntervalUnitSchema>

export const TransferRecurringScheduleSchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`.\nIf the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/transfer/recurring/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
        }),
        Type.Null(),
      ]),
    ),
    interval_count: TransferScheduleIntervalCountSchema,
    interval_execution_day: Type.Integer({
      description:
        'The day of the interval on which to schedule the transfer.\n\nIf the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday).\n\nIf the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the transfer on. Integers from 1 to 28 can be used to make a transfer on that day of the month. Negative integers from -1 to -5 can be used to make a transfer relative to the end of the month. To make a transfer on the last day of the month, use -1; to make the transfer on the second-to-last day, use -2, and so on.\n\nThe transfer will be originated on next available banking day if the designated day is a non banking day.',
    }),
    interval_unit: TransferScheduleIntervalUnitSchema,
    start_date: Type.String({
      format: 'date',
      description:
        'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/transfer/recurring/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
    }),
  },
  { description: 'The schedule that the recurring transfer will be executed on.' },
)

export type TransferRecurringSchedule = Static<typeof TransferRecurringScheduleSchema>

export const TransferRecurringStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('cancelled'), Type.Literal('expired')],
  {
    description:
      'The status of the recurring transfer.\n\n`active`: The recurring transfer is currently active.\n`cancelled`: The recurring transfer was cancelled by the client or Plaid.\n`expired`: The recurring transfer has completed all originations according to its recurring schedule.',
  },
)

export type TransferRecurringStatus = Static<typeof TransferRecurringStatusSchema>

export const TransferTypeSchema = Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
  description:
    'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
})

export type TransferType = Static<typeof TransferTypeSchema>

export const TransferUserAddressInResponseSchema = Type.Union([
  Type.Object(
    {
      city: Type.Union([Type.String({ description: 'Ex. "San Francisco"' }), Type.Null()]),
      country: Type.Union([
        Type.String({ description: 'A two-letter country code (e.g., "US").' }),
        Type.Null(),
      ]),
      postal_code: Type.Union([
        Type.String({ description: 'The postal code (e.g., "94103").' }),
        Type.Null(),
      ]),
      region: Type.Union([
        Type.String({ description: 'The state or province (e.g., "CA").' }),
        Type.Null(),
      ]),
      street: Type.Union([
        Type.String({ description: 'The street number and name (i.e., "100 Market St.").' }),
        Type.Null(),
      ]),
    },
    { description: 'The address associated with the account holder.' },
  ),
  Type.Null(),
])

export type TransferUserAddressInResponse = Static<typeof TransferUserAddressInResponseSchema>

export const TransferUserInResponseSchema = Type.Object(
  {
    address: TransferUserAddressInResponseSchema,
    email_address: Type.Union([
      Type.String({ description: "The user's email address." }),
      Type.Null(),
    ]),
    legal_name: Type.String({ description: "The user's legal name." }),
    phone_number: Type.Union([
      Type.String({ description: "The user's phone number." }),
      Type.Null(),
    ]),
  },
  { description: 'The legal name and other information for the account holder.' },
)

export type TransferUserInResponse = Static<typeof TransferUserInResponseSchema>

export const RecurringTransferSchema = Type.Object(
  {
    account_id: Type.String({
      description:
        'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
    }),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    description: Type.String({ description: 'The description of the recurring transfer.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount, e.g. "USD"',
    }),
    network: TransferNetworkSchema,
    next_origination_date: Type.String({
      format: 'date',
      description:
        'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n\nThe next transfer origination date after bank holiday adjustment.',
    }),
    origination_account_id: Type.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
      deprecated: true,
    }),
    recurring_transfer_id: RecurringTransferIDSchema,
    schedule: TransferRecurringScheduleSchema,
    status: TransferRecurringStatusSchema,
    test_clock_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Plaid’s unique identifier for a test clock.' }),
        Type.Null(),
      ]),
    ),
    transfer_ids: Type.Array(TransferIDSchema),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  },
  { description: 'Represents a recurring transfer within the Transfers API.' },
)

export type RecurringTransfer = Static<typeof RecurringTransferSchema>

export const RecurringTransferNullableSchema = Type.Intersect(
  [RecurringTransferSchema, Type.Union([Type.Object({}), Type.Null()])],
  { description: 'Represents a recurring transfer within the Transfers API.' },
)

export type RecurringTransferNullable = Static<typeof RecurringTransferNullableSchema>

export const TransferAuthorizationDecisionSchema = Type.Union(
  [Type.Literal('approved'), Type.Literal('declined')],
  {
    description:
      "\nA decision regarding the proposed transfer.\n\n`approved` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`declined` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  },
)

export type TransferAuthorizationDecision = Static<typeof TransferAuthorizationDecisionSchema>

export const TransferAuthorizationDecisionRationaleCodeSchema = Type.Union(
  [
    Type.Literal('NSF'),
    Type.Literal('RISK'),
    Type.Literal('TRANSFER_LIMIT_REACHED'),
    Type.Literal('MANUALLY_VERIFIED_ITEM'),
    Type.Literal('ITEM_LOGIN_REQUIRED'),
    Type.Literal('PAYMENT_PROFILE_LOGIN_REQUIRED'),
    Type.Literal('ERROR'),
    Type.Literal('MIGRATED_ACCOUNT_ITEM'),
  ],
  {
    description:
      'A code representing the rationale for approving or declining the proposed transfer. Possible values are:\n\n`MANUALLY_VERIFIED_ITEM` – Item created via same-day micro deposits, limited information available. Plaid will offer `approved` as a transaction decision.\n\n`ITEM_LOGIN_REQUIRED` – Unable to collect the account information due to Item staleness. Can be rectified using Link in update mode. Plaid will offer `approved` as a transaction decision.\n\n`PAYMENT_PROFILE_LOGIN_REQUIRED` - Unable to collect the account information due to invalid login when using Payment Profiles. Can be rectified using update mode for Payment Profile. Plaid will offer `approved` as a transaction decision.\n\n`ERROR` – Unable to collect the account information due to an error. Plaid will offer `approved` as a transaction decision.\n\n`NSF` – Transaction likely to result in a return due to insufficient funds. Plaid will offer `declined` as a transaction decision.\n\n`RISK` - Transaction is high-risk. Plaid will offer `declined` as a transaction decision.\n\n`TRANSFER_LIMIT_REACHED` - One or several transfer limits are reached, e.g. monthly transfer limit. Plaid will offer `declined` as a transaction decision.\n\n`MIGRATED_ACCOUNT_ITEM` - Item created via `/transfer/account_migration` endpoint, limited information available. Plaid will offer `approved` as a transaction decision.',
  },
)

export type TransferAuthorizationDecisionRationaleCode = Static<
  typeof TransferAuthorizationDecisionRationaleCodeSchema
>

export const RecurringTransferSkippedWebhookSchema = Type.Object(
  {
    authorization_decision: TransferAuthorizationDecisionSchema,
    authorization_decision_rationale_code: Type.Optional(
      TransferAuthorizationDecisionRationaleCodeSchema,
    ),
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    skipped_origination_date: Type.String({
      format: 'date',
      description:
        'The planned date on which Plaid is unable to originate a new ACH transaction of the recurring transfer. This will be of the form YYYY-MM-DD.',
    }),
    webhook_code: Type.String({ description: '`RECURRING_TRANSFER_SKIPPED`' }),
    webhook_type: Type.String({ description: '`TRANSFER`' }),
  },
  {
    description:
      'Fired when Plaid is unable to originate a new ACH transaction of the recurring transfer on the planned date.',
  },
)

export type RecurringTransferSkippedWebhook = Static<typeof RecurringTransferSkippedWebhookSchema>

export const RemovedTransactionSchema = Type.Object(
  {
    transaction_id: Type.Optional(
      Type.String({ description: 'The ID of the removed transaction.' }),
    ),
  },
  { description: 'A representation of a removed transaction' },
)

export type RemovedTransaction = Static<typeof RemovedTransactionSchema>

export const SandboxBankTransferFireWebhookRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    webhook: Type.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  { description: 'Defines the request schema for `/sandbox/bank_transfer/fire_webhook`' },
)

export type SandboxBankTransferFireWebhookRequest = Static<
  typeof SandboxBankTransferFireWebhookRequestSchema
>

export const SandboxBankTransferFireWebhookResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/bank_transfer/fire_webhook`' },
)

export type SandboxBankTransferFireWebhookResponse = Static<
  typeof SandboxBankTransferFireWebhookResponseSchema
>

export const SandboxBankTransferSimulateRequestSchema = Type.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: Type.Optional(APIClientIDSchema),
    event_type: Type.String({
      description:
        'The asynchronous event to be simulated. May be: `posted`, `failed`, or `reversed`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `reversed`\n',
    }),
    failure_reason: Type.Optional(BankTransferFailureSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/sandbox/bank_transfer/simulate`' },
)

export type SandboxBankTransferSimulateRequest = Static<
  typeof SandboxBankTransferSimulateRequestSchema
>

export const SandboxBankTransferSimulateResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/bank_transfer/simulate`' },
)

export type SandboxBankTransferSimulateResponse = Static<
  typeof SandboxBankTransferSimulateResponseSchema
>

export const SandboxIncomeFireWebhookRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    item_id: Type.String({ description: 'The Item ID associated with the verification.' }),
    secret: Type.Optional(APISecretSchema),
    user_id: Type.Optional(UserIdSchema),
    verification_status: Type.Union(
      [
        Type.Literal('VERIFICATION_STATUS_PROCESSING_COMPLETE'),
        Type.Literal('VERIFICATION_STATUS_PROCESSING_FAILED'),
        Type.Literal('VERIFICATION_STATUS_PENDING_APPROVAL'),
      ],
      {
        description:
          '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
      },
    ),
    webhook: Type.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  {
    description:
      'SandboxIncomeFireWebhookRequest defines the request schema for `/sandbox/income/fire_webhook`',
  },
)

export type SandboxIncomeFireWebhookRequest = Static<typeof SandboxIncomeFireWebhookRequestSchema>

export const SandboxIncomeFireWebhookResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'SandboxIncomeFireWebhookResponse defines the response schema for `/sandbox/income/fire_webhook`',
  },
)

export type SandboxIncomeFireWebhookResponse = Static<typeof SandboxIncomeFireWebhookResponseSchema>

export const WebhookTypeSchema = Type.Union(
  [
    Type.Literal('AUTH'),
    Type.Literal('HOLDINGS'),
    Type.Literal('INVESTMENTS_TRANSACTIONS'),
    Type.Literal('ITEM'),
    Type.Literal('LIABILITIES'),
    Type.Literal('TRANSACTIONS'),
  ],
  { description: 'The webhook types that can be fired by this test endpoint.' },
)

export type WebhookType = Static<typeof WebhookTypeSchema>

export const SandboxItemFireWebhookRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    webhook_code: Type.Union(
      [
        Type.Literal('DEFAULT_UPDATE'),
        Type.Literal('NEW_ACCOUNTS_AVAILABLE'),
        Type.Literal('AUTH_DATA_UPDATE'),
        Type.Literal('RECURRING_TRANSACTIONS_UPDATE'),
        Type.Literal('SYNC_UPDATES_AVAILABLE'),
      ],
      { description: 'The webhook codes that can be fired by this test endpoint.' },
    ),
    webhook_type: Type.Optional(WebhookTypeSchema),
  },
  {
    description:
      'SandboxItemFireWebhookRequest defines the request schema for `/sandbox/item/fire_webhook`',
  },
)

export type SandboxItemFireWebhookRequest = Static<typeof SandboxItemFireWebhookRequestSchema>

export const SandboxItemFireWebhookResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    webhook_fired: Type.Boolean({
      description: 'Value is `true`  if the test` webhook_code`  was successfully fired.',
    }),
  },
  {
    description:
      'SandboxItemFireWebhookResponse defines the response schema for `/sandbox/item/fire_webhook`',
  },
)

export type SandboxItemFireWebhookResponse = Static<typeof SandboxItemFireWebhookResponseSchema>

export const SandboxItemResetLoginRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxItemResetLoginRequest defines the request schema for `/sandbox/item/reset_login`',
  },
)

export type SandboxItemResetLoginRequest = Static<typeof SandboxItemResetLoginRequestSchema>

export const SandboxItemResetLoginResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    reset_login: Type.Boolean({ description: '`true` if the call succeeded' }),
  },
  {
    description:
      'SandboxItemResetLoginResponse defines the response schema for `/sandbox/item/reset_login`',
  },
)

export type SandboxItemResetLoginResponse = Static<typeof SandboxItemResetLoginResponseSchema>

export const SandboxItemSetVerificationStatusRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_id: Type.String({
      description: 'The `account_id` of the account whose verification status is to be modified',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    verification_status: Type.Union(
      [Type.Literal('automatically_verified'), Type.Literal('verification_expired')],
      { description: 'The verification status to set the account to.' },
    ),
  },
  {
    description:
      'SandboxItemSetVerificationStatusRequest defines the request schema for `/sandbox/item/set_verification_status`',
  },
)

export type SandboxItemSetVerificationStatusRequest = Static<
  typeof SandboxItemSetVerificationStatusRequestSchema
>

export const SandboxItemSetVerificationStatusResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'SandboxItemSetVerificationStatusResponse defines the response schema for `/sandbox/item/set_verification_status`',
  },
)

export type SandboxItemSetVerificationStatusResponse = Static<
  typeof SandboxItemSetVerificationStatusResponseSchema
>

export const SandboxOauthSelectAccountsRequestSchema = Type.Object(
  { accounts: Type.Array(Type.String()), oauth_state_id: Type.String() },
  { description: 'Defines the request schema for `sandbox/oauth/select_accounts`' },
)

export type SandboxOauthSelectAccountsRequest = Static<
  typeof SandboxOauthSelectAccountsRequestSchema
>

export const SandboxOauthSelectAccountsResponseSchema = Type.Any({
  description: 'Defines the response schema for `/sandbox/oauth/select_accounts`',
})

export type SandboxOauthSelectAccountsResponse = Static<
  typeof SandboxOauthSelectAccountsResponseSchema
>

export const SandboxOverridePasswordSchema = Type.Optional(
  Type.Union([
    Type.String({
      description:
        'Test password to use for the creation of the Sandbox Item. Default value is `pass_good`.',
      default: 'pass_good',
    }),
    Type.Null(),
  ]),
)

export type SandboxOverridePassword = Static<typeof SandboxOverridePasswordSchema>

export const SandboxOverrideUsernameSchema = Type.Optional(
  Type.Union([
    Type.String({
      description:
        'Test username to use for the creation of the Sandbox Item. Default value is `user_good`.',
      default: 'user_good',
    }),
    Type.Null(),
  ]),
)

export type SandboxOverrideUsername = Static<typeof SandboxOverrideUsernameSchema>

export const SandboxPaymentProfileResetLoginRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxPaymentProfileResetLoginRequest defines the request schema for `/sandbox/payment_profile/reset_login`',
  },
)

export type SandboxPaymentProfileResetLoginRequest = Static<
  typeof SandboxPaymentProfileResetLoginRequestSchema
>

export const SandboxPaymentProfileResetLoginResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    reset_login: Type.Boolean({ description: '`true` if the call succeeded' }),
  },
  {
    description:
      'SandboxPaymentProfileResetLoginResponse defines the response schema for `/sandbox/payment_profile/reset_login`',
  },
)

export type SandboxPaymentProfileResetLoginResponse = Static<
  typeof SandboxPaymentProfileResetLoginResponseSchema
>

export const SandboxProcessorTokenCreateRequestOptionsSchema = Type.Object(
  {
    override_password: Type.Optional(SandboxOverridePasswordSchema),
    override_username: Type.Optional(SandboxOverrideUsernameSchema),
  },
  {
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  },
)

export type SandboxProcessorTokenCreateRequestOptions = Static<
  typeof SandboxProcessorTokenCreateRequestOptionsSchema
>

export const SandboxProcessorTokenCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    institution_id: Type.String({
      description: 'The ID of the institution the Item will be associated with',
    }),
    options: Type.Optional(SandboxProcessorTokenCreateRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxProcessorTokenCreateRequest defines the request schema for `/sandbox/processor_token/create`',
  },
)

export type SandboxProcessorTokenCreateRequest = Static<
  typeof SandboxProcessorTokenCreateRequestSchema
>

export const SandboxProcessorTokenCreateResponseSchema = Type.Object(
  {
    processor_token: Type.String({
      description: 'A processor token that can be used to call the `/processor/` endpoints.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'SandboxProcessorTokenCreateResponse defines the response schema for `/sandbox/processor_token/create`',
  },
)

export type SandboxProcessorTokenCreateResponse = Static<
  typeof SandboxProcessorTokenCreateResponseSchema
>

export const SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema = Type.Object(
  {
    days_requested: Type.Optional(
      Type.Integer({
        description: 'The number of days of data to request for the Bank Income product',
      }),
    ),
  },
  {
    description:
      'Specifies options for Bank Income. This field is required if `income_verification` is included in the `initial_products` array and `bank` is specified in `income_source_types`.',
  },
)

export type SandboxPublicTokenCreateRequestIncomeVerificationBankIncome = Static<
  typeof SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema
>

export const SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema = Type.Object(
  {
    bank_income: Type.Optional(SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema),
    income_source_types: Type.Optional(
      Type.Array(IncomeVerificationSourceTypeSchema, {
        description:
          'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      }),
    ),
  },
  {
    description:
      'A set of parameters for income verification options. This field is required if `income_verification` is included in the `initial_products` array.',
  },
)

export type SandboxPublicTokenCreateRequestOptionsIncomeVerification = Static<
  typeof SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema
>

export const SandboxPublicTokenCreateRequestOptionsTransactionsSchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
    ),
  },
  { description: 'An optional set of parameters corresponding to transactions options.' },
)

export type SandboxPublicTokenCreateRequestOptionsTransactions = Static<
  typeof SandboxPublicTokenCreateRequestOptionsTransactionsSchema
>

export const SandboxPublicTokenCreateRequestOptionsSchema = Type.Object(
  {
    income_verification: Type.Optional(
      SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema,
    ),
    override_password: Type.Optional(SandboxOverridePasswordSchema),
    override_username: Type.Optional(SandboxOverrideUsernameSchema),
    transactions: Type.Optional(SandboxPublicTokenCreateRequestOptionsTransactionsSchema),
    webhook: Type.Optional(
      Type.String({ description: 'Specify a webhook to associate with the new Item.' }),
    ),
  },
  {
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  },
)

export type SandboxPublicTokenCreateRequestOptions = Static<
  typeof SandboxPublicTokenCreateRequestOptionsSchema
>

export const SandboxPublicTokenCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    initial_products: Type.Array(ProductsSchema, {
      minItems: 1,
      description:
        'The products to initially pull for the Item. May be any products that the specified `institution_id`  supports. This array may not be empty.',
    }),
    institution_id: Type.String({
      description: 'The ID of the institution the Item will be associated with',
    }),
    options: Type.Optional(SandboxPublicTokenCreateRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    user_token: Type.Optional(UserTokenSchema),
  },
  {
    description:
      'SandboxPublicTokenCreateRequest defines the request schema for `/sandbox/public_token/create`',
  },
)

export type SandboxPublicTokenCreateRequest = Static<typeof SandboxPublicTokenCreateRequestSchema>

export const SandboxPublicTokenCreateResponseSchema = Type.Object(
  {
    public_token: Type.String({
      description:
        'A public token that can be exchanged for an access token using `/item/public_token/exchange`',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'SandboxPublicTokenCreateResponse defines the response schema for `/sandbox/public_token/create`',
  },
)

export type SandboxPublicTokenCreateResponse = Static<typeof SandboxPublicTokenCreateResponseSchema>

export const SandboxTransferFireWebhookRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    webhook: Type.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  { description: 'Defines the request schema for `/sandbox/transfer/fire_webhook`' },
)

export type SandboxTransferFireWebhookRequest = Static<
  typeof SandboxTransferFireWebhookRequestSchema
>

export const SandboxTransferFireWebhookResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/fire_webhook`' },
)

export type SandboxTransferFireWebhookResponse = Static<
  typeof SandboxTransferFireWebhookResponseSchema
>

export const SandboxTransferRepaymentSimulateRequestSchema = Type.Object(
  { client_id: Type.Optional(APIClientIDSchema), secret: Type.Optional(APISecretSchema) },
  { description: 'Defines the request schema for `/sandbox/transfer/repayment/simulate`' },
)

export type SandboxTransferRepaymentSimulateRequest = Static<
  typeof SandboxTransferRepaymentSimulateRequestSchema
>

export const SandboxTransferRepaymentSimulateResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/repayment/simulate`' },
)

export type SandboxTransferRepaymentSimulateResponse = Static<
  typeof SandboxTransferRepaymentSimulateResponseSchema
>

export const TransferFailureSchema = Type.Union([
  Type.Object(
    {
      ach_return_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `returned`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes).',
          }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description: 'A human-readable description of the reason for the failure or reversal.',
        }),
      ),
    },
    {
      description:
        'The failure reason if the event type for a transfer is `"failed"` or `"returned"`. Null value otherwise.',
    },
  ),
  Type.Null(),
])

export type TransferFailure = Static<typeof TransferFailureSchema>

export const SandboxTransferSimulateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    event_type: Type.String({
      description:
        'The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, or `returned`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `returned`\n\n`posted` --> `settled`\n',
    }),
    failure_reason: Type.Optional(TransferFailureSchema),
    secret: Type.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  { description: 'Defines the request schema for `/sandbox/transfer/simulate`' },
)

export type SandboxTransferSimulateRequest = Static<typeof SandboxTransferSimulateRequestSchema>

export const SandboxTransferSimulateResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/simulate`' },
)

export type SandboxTransferSimulateResponse = Static<typeof SandboxTransferSimulateResponseSchema>

export const SandboxTransferSweepSimulateRequestSchema = Type.Object(
  { client_id: Type.Optional(APIClientIDSchema), secret: Type.Optional(APISecretSchema) },
  { description: 'Defines the request schema for `/sandbox/transfer/sweep/simulate`' },
)

export type SandboxTransferSweepSimulateRequest = Static<
  typeof SandboxTransferSweepSimulateRequestSchema
>

export const TransferSweepSchema = Type.Object(
  {
    amount: Type.String({
      description:
        'Signed decimal amount of the sweep as it appears on your sweep account ledger (e.g. "-10.00")\n\nIf amount is not present, the sweep was net-settled to zero and outstanding debits and credits between the sweep account and Plaid are balanced.',
    }),
    created: Type.String({
      format: 'date-time',
      description: 'The datetime when the sweep occurred, in RFC 3339 format.',
    }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: Type.String({ description: 'Identifier of the sweep.' }),
    iso_currency_code: Type.String({ description: 'The currency of the sweep, e.g. "USD".' }),
    settled: Type.Union([
      Type.String({
        format: 'date',
        description: 'The date when the sweep settled, in the YYYY-MM-DD format.',
      }),
      Type.Null(),
    ]),
  },
  {
    description:
      'Describes a sweep of funds to / from the sweep account.\n\nA sweep is associated with many sweep events (events of type `swept` or `return_swept`) which can be retrieved by invoking the `/transfer/event/list` endpoint with the corresponding `sweep_id`.\n\n`swept` events occur when the transfer amount is credited or debited from your sweep account, depending on the `type` of the transfer. `return_swept` events occur when a transfer is returned and Plaid undoes the credit or debit.\n\nThe total sum of the `swept` and `return_swept` events is equal to the `amount` of the sweep Plaid creates and matches the amount of the entry on your sweep account ledger.',
  },
)

export type TransferSweep = Static<typeof TransferSweepSchema>

export const SimulatedTransferSweepSchema = Type.Intersect(
  [TransferSweepSchema, Type.Union([Type.Object({}), Type.Null()])],
  {
    description:
      'A sweep returned from the `/sandbox/transfer/sweep/simulate` endpoint.\nCan be null if there are no transfers to include in a sweep.',
  },
)

export type SimulatedTransferSweep = Static<typeof SimulatedTransferSweepSchema>

export const SandboxTransferSweepSimulateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, sweep: Type.Optional(SimulatedTransferSweepSchema) },
  { description: 'Defines the response schema for `/sandbox/transfer/sweep/simulate`' },
)

export type SandboxTransferSweepSimulateResponse = Static<
  typeof SandboxTransferSweepSimulateResponseSchema
>

export const VirtualTimeSchema = Type.String({
  format: 'date-time',
  description:
    'The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`.',
})

export type VirtualTime = Static<typeof VirtualTimeSchema>

export const TransferTestClockIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a test clock.',
})

export type TransferTestClockID = Static<typeof TransferTestClockIDSchema>

export const SandboxTransferTestClockAdvanceRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    new_virtual_time: VirtualTimeSchema,
    secret: Type.Optional(APISecretSchema),
    test_clock_id: TransferTestClockIDSchema,
  },
  { description: 'Defines the request schema for `/sandbox/transfer/test_clock/advance`' },
)

export type SandboxTransferTestClockAdvanceRequest = Static<
  typeof SandboxTransferTestClockAdvanceRequestSchema
>

export const SandboxTransferTestClockAdvanceResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/test_clock/advance`' },
)

export type SandboxTransferTestClockAdvanceResponse = Static<
  typeof SandboxTransferTestClockAdvanceResponseSchema
>

export const SandboxTransferTestClockCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    virtual_time: VirtualTimeSchema,
  },
  { description: 'Defines the request schema for `/sandbox/transfer/test_clock/create`' },
)

export type SandboxTransferTestClockCreateRequest = Static<
  typeof SandboxTransferTestClockCreateRequestSchema
>

export const TransferTestClockSchema = Type.Object(
  { test_clock_id: TransferTestClockIDSchema, virtual_time: VirtualTimeSchema },
  { description: 'Defines the test clock for a transfer.' },
)

export type TransferTestClock = Static<typeof TransferTestClockSchema>

export const SandboxTransferTestClockCreateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, test_clock: TransferTestClockSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/test_clock/create`' },
)

export type SandboxTransferTestClockCreateResponse = Static<
  typeof SandboxTransferTestClockCreateResponseSchema
>

export const SandboxTransferTestClockGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    test_clock_id: TransferTestClockIDSchema,
  },
  { description: 'Defines the request schema for `/sandbox/transfer/test_clock/get`' },
)

export type SandboxTransferTestClockGetRequest = Static<
  typeof SandboxTransferTestClockGetRequestSchema
>

export const SandboxTransferTestClockGetResponseSchema = Type.Object(
  { request_id: RequestIDSchema, test_clock: TransferTestClockSchema },
  { description: 'Defines the response schema for `/sandbox/transfer/test_clock/get`' },
)

export type SandboxTransferTestClockGetResponse = Static<
  typeof SandboxTransferTestClockGetResponseSchema
>

export const SandboxTransferTestClockListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of test clocks to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    end_virtual_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of test clocks to skip before returning results.',
        default: 0,
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    start_virtual_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/sandbox/transfer/test_clock/list`' },
)

export type SandboxTransferTestClockListRequest = Static<
  typeof SandboxTransferTestClockListRequestSchema
>

export const SandboxTransferTestClockListResponseSchema = Type.Object(
  { request_id: RequestIDSchema, test_clocks: Type.Array(TransferTestClockSchema) },
  { description: 'Defines the response schema for `/sandbox/transfer/test_clock/list`' },
)

export type SandboxTransferTestClockListResponse = Static<
  typeof SandboxTransferTestClockListResponseSchema
>

export const ScreeningHitAnalysisSchema = Type.Object(
  {
    dates_of_birth: Type.Optional(MatchSummaryCodeSchema),
    documents: Type.Optional(MatchSummaryCodeSchema),
    locations: Type.Optional(MatchSummaryCodeSchema),
    names: Type.Optional(MatchSummaryCodeSchema),
    search_terms_version: Type.Number({
      description:
        "The version of the screening's `search_terms` that were compared when the screening hit was added. screening hits are immutable once they have been reviewed. If changes are detected due to updates to the screening's `search_terms`, the associated program, or the list's source data prior to review, the screening hit will be updated to reflect those changes.",
      examples: [1],
    }),
  },
  {
    description:
      'Analysis information describing why a screening hit matched the provided user information',
  },
)

export type ScreeningHitAnalysis = Static<typeof ScreeningHitAnalysisSchema>

export const ScreeningHitDateOfBirthItemSchema = Type.Object(
  { analysis: Type.Optional(MatchSummarySchema), data: Type.Optional(DateRangeSchema) },
  { description: 'Analyzed date of birth for the associated hit' },
)

export type ScreeningHitDateOfBirthItem = Static<typeof ScreeningHitDateOfBirthItemSchema>

export const WatchlistScreeningDocumentTypeSchema = Type.Union(
  [
    Type.Literal('birth_certificate'),
    Type.Literal('drivers_license'),
    Type.Literal('immigration_number'),
    Type.Literal('military_id'),
    Type.Literal('other'),
    Type.Literal('passport'),
    Type.Literal('personal_identification'),
    Type.Literal('ration_card'),
    Type.Literal('ssn'),
    Type.Literal('student_id'),
    Type.Literal('tax_id'),
    Type.Literal('travel_document'),
    Type.Literal('voter_id'),
  ],
  {
    description:
      'The kind of official document represented by this object.\n\n`birth_certificate` - A certificate of birth\n\n`drivers_license` - A license to operate a motor vehicle\n\n`immigration_number` - Immigration or residence documents\n\n`military_id` - Identification issued by a military group\n\n`other` - Any document not covered by other categories\n\n`passport` - An official passport issue by a government\n\n`personal_identification` - Any generic personal identification that is not covered by other categories\n\n`ration_card` - Identification that entitles the holder to rations\n\n`ssn` - United States Social Security Number\n\n`student_id` - Identification issued by an educational institution\n\n`tax_id` - Identification issued for the purpose of collecting taxes\n\n`travel_document` - Visas, entry permits, refugee documents, etc.\n\n`voter_id` - Identification issued for the purpose of voting',
    examples: ['passport'],
  },
)

export type WatchlistScreeningDocumentType = Static<typeof WatchlistScreeningDocumentTypeSchema>

export const WatchlistScreeningDocumentSchema = Type.Object(
  { number: WatchlistScreeningDocumentValueSchema, type: WatchlistScreeningDocumentTypeSchema },
  {
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  },
)

export type WatchlistScreeningDocument = Static<typeof WatchlistScreeningDocumentSchema>

export const ScreeningHitDocumentsItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(WatchlistScreeningDocumentSchema),
  },
  { description: 'Analyzed document information for the associated hit' },
)

export type ScreeningHitDocumentsItems = Static<typeof ScreeningHitDocumentsItemsSchema>

export const ScreeningHitNamesItemsSchema = Type.Object(
  {
    analysis: Type.Optional(MatchSummarySchema),
    data: Type.Optional(IndividualScreeningHitNamesSchema),
  },
  { description: 'Analyzed name information for the associated hit' },
)

export type ScreeningHitNamesItems = Static<typeof ScreeningHitNamesItemsSchema>

export const ScreeningHitDataSchema = Type.Object(
  {
    dates_of_birth: Type.Optional(
      Type.Array(ScreeningHitDateOfBirthItemSchema, {
        description: 'Dates of birth associated with the watchlist hit',
      }),
    ),
    documents: Type.Optional(
      Type.Array(ScreeningHitDocumentsItemsSchema, {
        description: 'Documents associated with the watchlist hit',
      }),
    ),
    locations: Type.Optional(
      Type.Array(GenericScreeningHitLocationItemsSchema, {
        description: 'Locations associated with the watchlist hit',
      }),
    ),
    names: Type.Optional(
      Type.Array(ScreeningHitNamesItemsSchema, {
        description: 'Names associated with the watchlist hit',
      }),
    ),
  },
  { description: 'Information associated with the watchlist hit' },
)

export type ScreeningHitData = Static<typeof ScreeningHitDataSchema>

export const ScreeningStatusUpdatedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    screening_id: Type.String({ description: 'The ID of the associated screening.' }),
    webhook_code: Type.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: Type.String({ description: '`SCREENING`' }),
  },
  {
    description:
      'Fired when an individual screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  },
)

export type ScreeningStatusUpdatedWebhook = Static<typeof ScreeningStatusUpdatedWebhookSchema>

export const SignalDecisionReportRequestSchema = Type.Object(
  {
    amount_instantly_available: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
        }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    days_funds_on_hold: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
        }),
        Type.Null(),
      ]),
    ),
    decision_outcome: Type.Optional(SignalDecisionOutcomeSchema),
    initiated: Type.Boolean({
      description:
        '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    payment_method: Type.Optional(SignalPaymentMethodSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'SignalDecisionReportRequest defines the request schema for `/signal/decision/report`',
  },
)

export type SignalDecisionReportRequest = Static<typeof SignalDecisionReportRequestSchema>

export const SignalDecisionReportResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'SignalDecisionReportResponse defines the response schema for `/signal/decision/report`',
  },
)

export type SignalDecisionReportResponse = Static<typeof SignalDecisionReportResponseSchema>

export const SignalEvaluateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_id: Type.String({
      description:
        'The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.\n\nThis will return an [`INVALID_ACCOUNT_ID`](/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid.',
    }),
    amount: Type.Number({ description: 'The transaction amount, in USD (e.g. `102.05`)' }),
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    }),
    client_user_id: Type.Optional(
      Type.String({
        maxLength: 36,
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      }),
    ),
    default_payment_method: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
        }),
        Type.Null(),
      ]),
    ),
    device: Type.Optional(SignalDeviceSchema),
    is_recurring: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '`true` if the ACH transaction is a recurring transaction; `false` otherwise ',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    user: Type.Optional(SignalUserSchema),
    user_present: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'SignalEvaluateRequest defines the request schema for `/signal/evaluate`' },
)

export type SignalEvaluateRequest = Static<typeof SignalEvaluateRequestSchema>

export const SignalEvaluateResponseSchema = Type.Object(
  {
    core_attributes: Type.Optional(SignalEvaluateCoreAttributesSchema),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  },
  {
    description: 'SignalEvaluateResponse defines the response schema for `/signal/income/evaluate`',
  },
)

export type SignalEvaluateResponse = Static<typeof SignalEvaluateResponseSchema>

export const SignalPrepareRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'SignalPrepareRequest defines the request schema for `/signal/prepare`' },
)

export type SignalPrepareRequest = Static<typeof SignalPrepareRequestSchema>

export const SignalPrepareResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'SignalPrepareResponse defines the response schema for `/signal/prepare`' },
)

export type SignalPrepareResponse = Static<typeof SignalPrepareResponseSchema>

export const SignalReturnReportRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_transaction_id: Type.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    return_code: Type.String({
      description:
        'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    returned_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description: 'SignalReturnReportRequest defines the request schema for `/signal/return/report`',
  },
)

export type SignalReturnReportRequest = Static<typeof SignalReturnReportRequestSchema>

export const SignalReturnReportResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'SignalReturnReportResponse defines the response schema for `/signal/return/report`',
  },
)

export type SignalReturnReportResponse = Static<typeof SignalReturnReportResponseSchema>

export const StandaloneAccountTypeSchema = Type.Object(
  {
    credit: CreditAccountSchema,
    depository: DepositoryAccountSchema,
    investment: InvestmentAccountSubtypeStandaloneSchema,
    loan: LoanAccountSchema,
    other: Type.String({
      description:
        'Other or unknown account type. Supported products for `other` accounts are: Balance, Transactions, Identity, and Assets.',
    }),
  },
  {
    description:
      'The schema below describes the various `types` and corresponding `subtypes` that Plaid recognizes and reports for financial institution accounts.',
  },
)

export type StandaloneAccountType = Static<typeof StandaloneAccountTypeSchema>

export const UnofficialCurrencyCodeListSchema = Type.Object(
  {
    ADA: Type.String({ description: 'Cardano' }),
    BAT: Type.String({ description: 'Basic Attention Token' }),
    BCH: Type.String({ description: 'Bitcoin Cash' }),
    BNB: Type.String({ description: 'Binance Coin' }),
    BSV: Type.Optional(Type.String({ description: 'Bitcoin Satoshi Vision' })),
    BTC: Type.String({ description: 'Bitcoin' }),
    BTG: Type.String({ description: 'Bitcoin Gold' }),
    CNH: Type.String({ description: 'Chinese Yuan (offshore)' }),
    DASH: Type.String({ description: 'Dash' }),
    DOGE: Type.String({ description: 'Dogecoin' }),
    ETC: Type.String({ description: 'Ethereum Classic' }),
    ETH: Type.String({ description: 'Ethereum' }),
    GBX: Type.String({ description: 'Pence sterling, i.e. British penny' }),
    LSK: Type.String({ description: 'Lisk' }),
    NEO: Type.String({ description: 'Neo' }),
    OMG: Type.String({ description: 'OmiseGO' }),
    QTUM: Type.String({ description: 'Qtum' }),
    USDT: Type.String({ description: 'Tether' }),
    XLM: Type.String({ description: 'Stellar Lumen' }),
    XMR: Type.String({ description: 'Monero' }),
    XRP: Type.String({ description: 'Ripple' }),
    ZEC: Type.String({ description: 'Zcash' }),
    ZRX: Type.String({ description: '0x' }),
  },
  { description: 'List of unofficial currency codes' },
)

export type UnofficialCurrencyCodeList = Static<typeof UnofficialCurrencyCodeListSchema>

export const StandaloneCurrencyCodeListSchema = Type.Object(
  {
    iso_currency_code: Type.String({ description: 'Plaid supports all ISO 4217 currency codes.' }),
    unofficial_currency_code: UnofficialCurrencyCodeListSchema,
  },
  { description: 'The following currency codes are supported by Plaid.' },
)

export type StandaloneCurrencyCodeList = Static<typeof StandaloneCurrencyCodeListSchema>

export const StandaloneInvestmentTransactionBuyTypeSchema = Type.Object(
  {
    assignment: Type.Optional(Type.String({ description: 'Assignment of short option holding' })),
    buy: Type.Optional(Type.String({ description: 'Purchase to open or increase a position' })),
    'buy to cover': Type.Optional(
      Type.String({ description: 'Purchase to close a short position' }),
    ),
    contribution: Type.Optional(
      Type.String({ description: 'Inflow of assets into a tax-advantaged account' }),
    ),
    'dividend reinvestment': Type.Optional(
      Type.String({ description: 'Purchase using proceeds from a cash dividend' }),
    ),
    'interest reinvestment': Type.Optional(
      Type.String({ description: 'Purchase using proceeds from a cash interest payment' }),
    ),
    'long-term capital gain reinvestment': Type.Optional(
      Type.String({ description: 'Purchase using long-term capital gain cash proceeds' }),
    ),
    'short-term capital gain reinvestment': Type.Optional(
      Type.String({ description: 'Purchase using short-term capital gain cash proceeds' }),
    ),
  },
  { description: 'Buying an investment' },
)

export type StandaloneInvestmentTransactionBuyType = Static<
  typeof StandaloneInvestmentTransactionBuyTypeSchema
>

export const StandaloneInvestmentTransactionCashTypeSchema = Type.Object(
  {
    'account fee': Type.Optional(Type.String({ description: 'Fees paid for account maintenance' })),
    contribution: Type.Optional(
      Type.String({ description: 'Inflow of assets into a tax-advantaged account' }),
    ),
    deposit: Type.Optional(Type.String({ description: 'Inflow of cash into an account' })),
    dividend: Type.Optional(Type.String({ description: 'Inflow of cash from a dividend' })),
    interest: Type.Optional(Type.String({ description: 'Inflow of cash from interest' })),
    'legal fee': Type.Optional(
      Type.String({ description: 'Fees paid for legal charges or services' }),
    ),
    'long-term capital gain': Type.Optional(
      Type.String({ description: 'Long-term capital gain received as cash' }),
    ),
    'management fee': Type.Optional(
      Type.String({
        description:
          'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
      }),
    ),
    'margin expense': Type.Optional(
      Type.String({ description: 'Fees paid for maintaining margin debt' }),
    ),
    'non-qualified dividend': Type.Optional(
      Type.String({ description: 'Inflow of cash from a non-qualified dividend' }),
    ),
    'non-resident tax': Type.Optional(
      Type.String({
        description:
          'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
      }),
    ),
    'pending credit': Type.Optional(Type.String({ description: 'Pending inflow of cash' })),
    'pending debit': Type.Optional(Type.String({ description: 'Pending outflow of cash' })),
    'qualified dividend': Type.Optional(
      Type.String({ description: 'Inflow of cash from a qualified dividend' }),
    ),
    'short-term capital gain': Type.Optional(
      Type.String({ description: 'Short-term capital gain received as cash' }),
    ),
    'stock distribution': Type.Optional(
      Type.String({ description: 'Inflow of stock from a distribution' }),
    ),
    tax: Type.Optional(Type.String({ description: 'Taxes paid on behalf of the investor' })),
    'tax withheld': Type.Optional(
      Type.String({ description: 'Taxes withheld on behalf of the customer' }),
    ),
    'transfer fee': Type.Optional(
      Type.String({ description: 'Fees incurred for transfer of a holding or account' }),
    ),
    'trust fee': Type.Optional(
      Type.String({ description: 'Fees related to administration of a trust account' }),
    ),
    'unqualified gain': Type.Optional(
      Type.String({ description: 'Unqualified capital gain received as cash' }),
    ),
    withdrawal: Type.Optional(Type.String({ description: 'Outflow of cash from an account' })),
  },
  { description: 'Activity that modifies a cash position' },
)

export type StandaloneInvestmentTransactionCashType = Static<
  typeof StandaloneInvestmentTransactionCashTypeSchema
>

export const StandaloneInvestmentTransactionFeeTypeSchema = Type.Object(
  {
    'account fee': Type.Optional(Type.String({ description: 'Fees paid for account maintenance' })),
    adjustment: Type.Optional(
      Type.String({ description: 'Increase or decrease in quantity of item' }),
    ),
    dividend: Type.Optional(Type.String({ description: 'Inflow of cash from a dividend' })),
    interest: Type.Optional(Type.String({ description: 'Inflow of cash from interest' })),
    'interest receivable': Type.Optional(
      Type.String({ description: 'Inflow of cash from interest receivable' }),
    ),
    'legal fee': Type.Optional(
      Type.String({ description: 'Fees paid for legal charges or services' }),
    ),
    'long-term capital gain': Type.Optional(
      Type.String({ description: 'Long-term capital gain received as cash' }),
    ),
    'management fee': Type.Optional(
      Type.String({
        description:
          'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
      }),
    ),
    'margin expense': Type.Optional(
      Type.String({ description: 'Fees paid for maintaining margin debt' }),
    ),
    'non-qualified dividend': Type.Optional(
      Type.String({ description: 'Inflow of cash from a non-qualified dividend' }),
    ),
    'non-resident tax': Type.Optional(
      Type.String({
        description:
          'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
      }),
    ),
    'qualified dividend': Type.Optional(
      Type.String({ description: 'Inflow of cash from a qualified dividend' }),
    ),
    'return of principal': Type.Optional(
      Type.String({ description: 'Repayment of loan principal' }),
    ),
    'short-term capital gain': Type.Optional(
      Type.String({ description: 'Short-term capital gain received as cash' }),
    ),
    'stock distribution': Type.Optional(
      Type.String({ description: 'Inflow of stock from a distribution' }),
    ),
    tax: Type.Optional(Type.String({ description: 'Taxes paid on behalf of the investor' })),
    'tax withheld': Type.Optional(
      Type.String({ description: 'Taxes withheld on behalf of the customer' }),
    ),
    'transfer fee': Type.Optional(
      Type.String({ description: 'Fees incurred for transfer of a holding or account' }),
    ),
    'trust fee': Type.Optional(
      Type.String({ description: 'Fees related to administration of a trust account' }),
    ),
    'unqualified gain': Type.Optional(
      Type.String({ description: 'Unqualified capital gain received as cash' }),
    ),
  },
  { description: 'Fees on the account, e.g. commission, bookkeeping, options-related.' },
)

export type StandaloneInvestmentTransactionFeeType = Static<
  typeof StandaloneInvestmentTransactionFeeTypeSchema
>

export const StandaloneInvestmentTransactionSellTypeSchema = Type.Object(
  {
    distribution: Type.Optional(
      Type.String({ description: 'Outflow of assets from a tax-advantaged account' }),
    ),
    exercise: Type.Optional(
      Type.String({ description: 'Exercise of an option or warrant contract' }),
    ),
    sell: Type.Optional(
      Type.String({ description: 'Sell to close or decrease an existing holding' }),
    ),
    'sell short': Type.Optional(Type.String({ description: 'Sell to open a short position' })),
  },
  { description: 'Selling an investment' },
)

export type StandaloneInvestmentTransactionSellType = Static<
  typeof StandaloneInvestmentTransactionSellTypeSchema
>

export const StandaloneInvestmentTransactionTransferTypeSchema = Type.Object(
  {
    adjustment: Type.Optional(
      Type.String({ description: 'Increase or decrease in quantity of item' }),
    ),
    assignment: Type.Optional(Type.String({ description: 'Assignment of short option holding' })),
    exercise: Type.Optional(
      Type.String({ description: 'Exercise of an option or warrant contract' }),
    ),
    expire: Type.Optional(
      Type.String({ description: 'Expiration of an option or warrant contract' }),
    ),
    merger: Type.Optional(
      Type.String({
        description: 'Stock exchanged at a pre-defined ratio as part of a merger between companies',
      }),
    ),
    request: Type.Optional(
      Type.String({ description: 'Request fiat or cryptocurrency to an address or email' }),
    ),
    send: Type.Optional(
      Type.String({
        description: 'Inflow or outflow of fiat or cryptocurrency to an address or email',
      }),
    ),
    'spin off': Type.Optional(
      Type.String({
        description: 'Inflow of stock from spin-off transaction of an existing holding',
      }),
    ),
    split: Type.Optional(
      Type.String({ description: 'Inflow of stock from a forward split of an existing holding' }),
    ),
    trade: Type.Optional(Type.String({ description: 'Trade of one cryptocurrency for another' })),
    transfer: Type.Optional(
      Type.String({ description: 'Movement of assets into or out of an account' }),
    ),
  },
  {
    description:
      'Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
  },
)

export type StandaloneInvestmentTransactionTransferType = Static<
  typeof StandaloneInvestmentTransactionTransferTypeSchema
>

export const StandaloneInvestmentTransactionTypeSchema = Type.Object(
  {
    buy: StandaloneInvestmentTransactionBuyTypeSchema,
    cancel: Type.String({ description: 'A cancellation of a pending transaction' }),
    cash: StandaloneInvestmentTransactionCashTypeSchema,
    fee: StandaloneInvestmentTransactionFeeTypeSchema,
    sell: StandaloneInvestmentTransactionSellTypeSchema,
    transfer: StandaloneInvestmentTransactionTransferTypeSchema,
  },
  {
    description:
      'Valid values for investment transaction types and subtypes. Note that transactions representing inflow of cash will appear as negative amounts, outflow of cash will appear as positive amounts.',
  },
)

export type StandaloneInvestmentTransactionType = Static<
  typeof StandaloneInvestmentTransactionTypeSchema
>

export const SyncUpdatesAvailableWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    historical_update_complete: Type.Boolean({
      description: 'Indicates if historical pull information is available.',
    }),
    initial_update_complete: Type.Boolean({
      description: 'Indicates if initial pull information is available.',
    }),
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`SYNC_UPDATES_AVAILABLE`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      "Fired when an Item's transactions change. This can be due to any event resulting in new changes, such as an initial 30-day transactions fetch upon the initialization of an Item with transactions, the backfill of historical transactions that occurs shortly after, or when changes are populated from a regularly-scheduled transactions update job. It is recommended to listen for the `SYNC_UPDATES_AVAILABLE` webhook when using the `/transactions/sync` endpoint. Note that when using `/transactions/sync` the older webhooks `INITIAL_UPDATE`, `HISTORICAL_UPDATE`, `DEFAULT_UPDATE`, and `TRANSACTIONS_REMOVED`, which are intended for use with `/transactions/get`, will also continue to be sent in order to maintain backwards compatibility. It is not necessary to listen for and respond to those webhooks when using `/transactions/sync`.\n\nAfter receipt of this webhook, the new changes can be fetched for the Item from `/transactions/sync`.\n\nNote that to receive this webhook for an Item, `/transactions/sync` must have been called at least once on that Item. This means that, unlike the `INITIAL_UPDATE` and `HISTORICAL_UPDATE` webhooks, it will not fire immediately upon Item creation. If `/transactions/sync` is called on an Item that was *not* initialized with Transactions, the webhook will fire twice: once the first 30 days of transactions data has been fetched, and a second time when all available historical transactions data has been fetched.\n\nThis webhook will typically not fire in the Sandbox environment, due to the lack of dynamic transactions data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`.",
  },
)

export type SyncUpdatesAvailableWebhook = Static<typeof SyncUpdatesAvailableWebhookSchema>

export const TransactionCounterpartySchema = Type.Object(
  {
    logo_url: Type.Union([
      Type.String({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG filepath.',
      }),
      Type.Null(),
    ]),
    name: Type.String({
      description:
        'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
    }),
    type: CounterpartyTypeSchema,
    website: Type.Union([
      Type.String({ description: 'The website associated with the counterparty.' }),
      Type.Null(),
    ]),
  },
  {
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  },
)

export type TransactionCounterparty = Static<typeof TransactionCounterpartySchema>

export const TransactionCodeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('adjustment'),
      Type.Literal('atm'),
      Type.Literal('bank charge'),
      Type.Literal('bill payment'),
      Type.Literal('cash'),
      Type.Literal('cashback'),
      Type.Literal('cheque'),
      Type.Literal('direct debit'),
      Type.Literal('interest'),
      Type.Literal('purchase'),
      Type.Literal('standing order'),
      Type.Literal('transfer'),
    ],
    {
      description:
        'An identifier classifying the transaction type.\n\nThis field is only populated for European institutions. For institutions in the US and Canada, this field is set to `null`.\n\n`adjustment:` Bank adjustment\n\n`atm:` Cash deposit or withdrawal via an automated teller machine\n\n`bank charge:` Charge or fee levied by the institution\n\n`bill payment`: Payment of a bill\n\n`cash:` Cash deposit or withdrawal\n\n`cashback:` Cash withdrawal while making a debit card purchase\n\n`cheque:` Document ordering the payment of money to another person or organization\n\n`direct debit:` Automatic withdrawal of funds initiated by a third party at a regular interval\n\n`interest:` Interest earned or incurred\n\n`purchase:` Purchase made with a debit or credit card\n\n`standing order:` Payment instructed by the account holder to a third party at a regular interval\n\n`transfer:` Transfer of money between accounts',
    },
  ),
  Type.Null(),
])

export type TransactionCode = Static<typeof TransactionCodeSchema>

export const TransactionSchema = Type.Intersect(
  [
    TransactionBaseSchema,
    Type.Object({
      authorized_date: Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date that the transaction was authorized. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
        }),
        Type.Null(),
      ]),
      authorized_datetime: Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when a transaction was authorized in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        }),
        Type.Null(),
      ]),
      counterparties: Type.Optional(
        Type.Array(TransactionCounterpartySchema, {
          description:
            'The counterparties present in the transaction. Counterparties, such as the financial institutions, are extracted by Plaid from the raw description.',
        }),
      ),
      datetime: Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time when a transaction was posted in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        }),
        Type.Null(),
      ]),
      payment_channel: Type.Union(
        [Type.Literal('online'), Type.Literal('in store'), Type.Literal('other')],
        {
          description:
            'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.\n\nThis field replaces the `transaction_type` field.\n',
        },
      ),
      personal_finance_category: Type.Optional(PersonalFinanceCategorySchema),
      personal_finance_category_icon_url: Type.Optional(
        Type.String({
          description:
            'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
        }),
      ),
      transaction_code: TransactionCodeSchema,
      account_owner: Type.Unknown(),
      pending_transaction_id: Type.Unknown(),
      payment_meta: Type.Unknown(),
      name: Type.Unknown(),
      location: Type.Unknown(),
      category_id: Type.Unknown(),
      category: Type.Unknown(),
    }),
  ],
  { description: 'A representation of a transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionStreamAmountSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Represents the numerical value of an amount.' }),
    ),
    iso_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        Type.Null(),
      ]),
    ),
    unofficial_currency_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unofficial currency code of the amount. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Object with data pertaining to an amount on the transaction stream.' },
)

export type TransactionStreamAmount = Static<typeof TransactionStreamAmountSchema>

export const TransactionStreamStatusSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('MATURE'),
    Type.Literal('EARLY_DETECTION'),
    Type.Literal('TOMBSTONED'),
  ],
  {
    description:
      'The current status of the transaction stream.\n\n`MATURE`: A `MATURE` recurring stream should have at least 3 transactions and happen on a regular cadence.\n\n`EARLY_DETECTION`: When a recurring transaction first appears in the transaction history and before it fulfills the requirement of a mature stream, the status will be `EARLY_DETECTION`.\n\n`TOMBSTONED`: A stream that was previously in the `EARLY_DETECTION` status will move to the `TOMBSTONED` status when no further transactions were found at the next expected date.\n\n`UNKNOWN`: A stream is assigned an `UNKNOWN` status when none of the other statuses are applicable.',
  },
)

export type TransactionStreamStatus = Static<typeof TransactionStreamStatusSchema>

export const TransactionStreamSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The ID of the account to which the stream belongs' }),
    average_amount: TransactionStreamAmountSchema,
    category: Type.Array(Type.String(), {
      description:
        'A hierarchical array of the categories to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    category_id: Type.String({
      description:
        'The ID of the category to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    description: Type.String({ description: 'A description of the transaction stream.' }),
    first_date: Type.String({
      format: 'date',
      description: 'The posted date of the earliest transaction in the stream.',
    }),
    frequency: RecurringTransactionFrequencySchema,
    is_active: Type.Boolean({
      description: 'Indicates whether the transaction stream is still live.',
    }),
    last_amount: TransactionStreamAmountSchema,
    last_date: Type.String({
      format: 'date',
      description: 'The posted date of the latest transaction in the stream.',
    }),
    merchant_name: Type.Union([
      Type.String({ description: 'The merchant associated with the transaction stream.' }),
      Type.Null(),
    ]),
    personal_finance_category: Type.Optional(PersonalFinanceCategorySchema),
    status: TransactionStreamStatusSchema,
    stream_id: Type.String({ description: 'A unique id for the stream' }),
    transaction_ids: Type.Array(Type.String(), {
      description:
        'An array of Plaid transaction IDs belonging to the stream, sorted by posted date.',
    }),
  },
  { description: 'A grouping of related transactions' },
)

export type TransactionStream = Static<typeof TransactionStreamSchema>

export const TransactionsRuleFieldSchema = Type.Union(
  [Type.Literal('TRANSACTION_ID'), Type.Literal('NAME')],
  { description: 'Transaction field for which the rule is defined.' },
)

export type TransactionsRuleField = Static<typeof TransactionsRuleFieldSchema>

export const TransactionsRuleTypeSchema = Type.Union(
  [Type.Literal('EXACT_MATCH'), Type.Literal('SUBSTRING_MATCH')],
  {
    description:
      "Transaction rule's match type. For TRANSACTION_ID field, EXACT_MATCH is available.\nMatches are case sensitive.\n",
  },
)

export type TransactionsRuleType = Static<typeof TransactionsRuleTypeSchema>

export const TransactionsRuleDetailsSchema = Type.Object(
  {
    field: TransactionsRuleFieldSchema,
    query: Type.String({
      description:
        'For TRANSACTION_ID field, provide transaction_id. For NAME field, provide a string pattern.\n',
    }),
    type: TransactionsRuleTypeSchema,
  },
  { description: 'A representation of transactions rule details.' },
)

export type TransactionsRuleDetails = Static<typeof TransactionsRuleDetailsSchema>

export const TransactionsCategoryRuleSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time when a rule was created in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'A unique identifier of the rule created' })),
    item_id: Type.Optional(
      Type.String({ description: 'A unique identifier of the Item the rule was created for.' }),
    ),
    personal_finance_category: Type.Optional(
      Type.String({
        description:
          'Personal finance category unique identifier.\n\nIn the personal finance category taxonomy, this field is represented by the detailed category field.\n',
      }),
    ),
    rule_details: Type.Optional(TransactionsRuleDetailsSchema),
  },
  { description: 'A representation of a transactions category rule.' },
)

export type TransactionsCategoryRule = Static<typeof TransactionsCategoryRuleSchema>

export const TransactionsEnhanceGetRequestSchema = Type.Object(
  {
    account_type: Type.String({
      description: 'The type of account for the requested transactions (`depository` or `credit`).',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    transactions: Type.Array(ClientProvidedRawTransactionSchema, {
      description: 'An array of raw transactions to be enhanced.',
    }),
  },
  {
    description:
      'TransactionsEnhanceGetRequest defines the request schema for `/transactions/enhance`.',
  },
)

export type TransactionsEnhanceGetRequest = Static<typeof TransactionsEnhanceGetRequestSchema>

export const TransactionsEnhanceGetResponseSchema = Type.Object(
  {
    enhanced_transactions: Type.Array(ClientProvidedEnhancedTransactionSchema, {
      description: 'An array of enhanced transactions.',
    }),
  },
  {
    description:
      'TransactionsEnhanceGetResponse defines the response schema for `/beta/transactions/v1/enhance`.',
  },
)

export type TransactionsEnhanceGetResponse = Static<typeof TransactionsEnhanceGetResponseSchema>

export const TransactionsEnrichRequestOptionsSchema = Type.Object(
  {
    include_legacy_category: Type.Optional(
      Type.Boolean({
        description:
          "Include `legacy_category` and `legacy_category_id` in the response (in addition to the default `personal_finance_category`).\n\nCategories are based on Plaid's legacy taxonomy. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).",
        default: false,
      }),
    ),
  },
  { description: 'An optional object to be used with the request.' },
)

export type TransactionsEnrichRequestOptions = Static<typeof TransactionsEnrichRequestOptionsSchema>

export const TransactionsEnrichGetRequestSchema = Type.Object(
  {
    account_type: Type.String({
      description:
        'The account type for the requested transactions (either `depository` or `credit`).',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(TransactionsEnrichRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    transactions: Type.Array(ClientProvidedTransactionSchema, {
      description:
        'An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request.',
    }),
  },
  {
    description:
      'TransactionsEnrichGetRequest defines the request schema for `/transactions/enrich`.',
  },
)

export type TransactionsEnrichGetRequest = Static<typeof TransactionsEnrichGetRequestSchema>

export const TransactionsEnrichGetResponseSchema = Type.Object(
  {
    enriched_transactions: Type.Array(ClientProvidedEnrichedTransactionSchema, {
      description: 'A list of enriched transactions.',
    }),
    request_id: Type.Optional(RequestIDSchema),
  },
  {
    description:
      'TransactionsEnrichGetResponse defines the response schema for `/transactions/enrich`.',
  },
)

export type TransactionsEnrichGetResponse = Static<typeof TransactionsEnrichGetResponseSchema>

export const TransactionsGetRequestOptionsSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transactions to fetch.',
        default: 100,
      }),
    ),
    include_logo_and_counterparty_beta: Type.Optional(
      Type.Boolean({
        description:
          'Include counterparties and extran merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
        default: false,
      }),
    ),
    include_original_description: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    include_personal_finance_category: Type.Optional(
      Type.Boolean({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
        default: false,
      }),
    ),
    include_personal_finance_category_beta: Type.Optional(
      Type.Boolean({
        description:
          'Please use [`include_personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-request-options-include-personal-finance-category) instead.',
        deprecated: true,
        default: false,
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of transactions to skip. The default value is 0.',
        default: 0,
      }),
    ),
  },
  {
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  },
)

export type TransactionsGetRequestOptions = Static<typeof TransactionsGetRequestOptionsSchema>

export const TransactionsGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    end_date: Type.String({
      format: 'date',
      description:
        'The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
    }),
    options: Type.Optional(TransactionsGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.String({
      format: 'date',
      description:
        'The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
    }),
  },
  { description: 'TransactionsGetRequest defines the request schema for `/transactions/get`' },
)

export type TransactionsGetRequest = Static<typeof TransactionsGetRequestSchema>

export const TransactionsGetResponseSchema = Type.Object(
  {
    accounts: Type.Array(AccountBaseSchema, {
      description:
        'An array containing the `accounts` associated with the Item for which transactions are being returned. Each transaction can be mapped to its corresponding account via the `account_id` field.',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    total_transactions: Type.Integer({
      description:
        'The total number of transactions available within the date range specified. If `total_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
    }),
    transactions: Type.Array(TransactionSchema, {
      description:
        'An array containing transactions from the account. Transactions are returned in reverse chronological order, with the most recent at the beginning of the array. The maximum number of transactions returned is determined by the `count` parameter.',
    }),
  },
  { description: 'TransactionsGetResponse defines the response schema for `/transactions/get`' },
)

export type TransactionsGetResponse = Static<typeof TransactionsGetResponseSchema>

export const TransactionsRecurringGetRequestOptionsSchema = Type.Object(
  {
    include_personal_finance_category: Type.Optional(
      Type.Boolean({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object for each transaction stream in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
        default: false,
      }),
    ),
  },
  {
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  },
)

export type TransactionsRecurringGetRequestOptions = Static<
  typeof TransactionsRecurringGetRequestOptionsSchema
>

export const TransactionsRecurringGetRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    account_ids: Type.Array(Type.String(), {
      description:
        'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    options: Type.Optional(TransactionsRecurringGetRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRecurringGetRequest defines the request schema for `/transactions/recurring/get`',
  },
)

export type TransactionsRecurringGetRequest = Static<typeof TransactionsRecurringGetRequestSchema>

export const TransactionsRecurringGetResponseSchema = Type.Object(
  {
    inflow_streams: Type.Array(TransactionStreamSchema, {
      description: 'An array of depository transaction streams.',
    }),
    outflow_streams: Type.Array(TransactionStreamSchema, {
      description: 'An array of expense transaction streams.',
    }),
    request_id: RequestIDSchema,
    updated_datetime: Type.String({
      format: 'date-time',
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time transaction streams for the given account were updated on',
    }),
  },
  {
    description:
      'TransactionsRecurringGetResponse defines the response schema for `/transactions/recurring/get`',
  },
)

export type TransactionsRecurringGetResponse = Static<typeof TransactionsRecurringGetResponseSchema>

export const TransactionsRefreshRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRefreshRequest defines the request schema for `/transactions/refresh`',
  },
)

export type TransactionsRefreshRequest = Static<typeof TransactionsRefreshRequestSchema>

export const TransactionsRefreshResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'TransactionsRefreshResponse defines the response schema for `/transactions/refresh`',
  },
)

export type TransactionsRefreshResponse = Static<typeof TransactionsRefreshResponseSchema>

export const TransactionsRemovedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    removed_transactions: Type.Array(Type.String(), {
      description: 'An array of `transaction_ids` corresponding to the removed transactions',
    }),
    webhook_code: Type.String({ description: '`TRANSACTIONS_REMOVED`' }),
    webhook_type: Type.String({ description: '`TRANSACTIONS`' }),
  },
  {
    description:
      'Fired when transaction(s) for an Item are deleted. The deleted transaction IDs are included in the webhook payload. Plaid will typically check for deleted transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.',
  },
)

export type TransactionsRemovedWebhook = Static<typeof TransactionsRemovedWebhookSchema>

export const TransactionsRulesCreateRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    personal_finance_category: Type.String({
      description:
        'Personal finance detailed category.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n',
    }),
    rule_details: TransactionsRuleDetailsSchema,
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesCreateRequest defines the request schema for `beta/transactions/rules/v1/create`',
  },
)

export type TransactionsRulesCreateRequest = Static<typeof TransactionsRulesCreateRequestSchema>

export const TransactionsRulesCreateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, rule: TransactionsCategoryRuleSchema },
  {
    description:
      'TransactionsRulesCreateResponse defines the response schema for `/beta/transactions/rules/v1/create`',
  },
)

export type TransactionsRulesCreateResponse = Static<typeof TransactionsRulesCreateResponseSchema>

export const TransactionsRulesListRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesListRequest defines the request schema for `/beta/transactions/rules/v1/list`',
  },
)

export type TransactionsRulesListRequest = Static<typeof TransactionsRulesListRequestSchema>

export const TransactionsRulesListResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    rules: Type.Array(TransactionsCategoryRuleSchema, {
      description: "A list of the Item's transaction rules",
    }),
  },
  {
    description:
      'TransactionsRulesListResponse defines the response schema for `/beta/transactions/rules/v1/list`',
  },
)

export type TransactionsRulesListResponse = Static<typeof TransactionsRulesListResponseSchema>

export const TransactionsRulesRemoveRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    rule_id: Type.String({ description: "A rule's unique identifier" }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesRemoveRequest defines the request schema for `/beta/transactions/rules/v1/remove`',
  },
)

export type TransactionsRulesRemoveRequest = Static<typeof TransactionsRulesRemoveRequestSchema>

export const TransactionsRulesRemoveResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'TransactionsRulesRemoveResponse defines the response schema for `/beta/transactions/rules/v1/remove`',
  },
)

export type TransactionsRulesRemoveResponse = Static<typeof TransactionsRulesRemoveResponseSchema>

export const TransactionsSyncRequestOptionsSchema = Type.Object(
  {
    include_logo_and_counterparty_beta: Type.Optional(
      Type.Boolean({
        description:
          'Include counterparties and extra merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
        default: false,
      }),
    ),
    include_original_description: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    include_personal_finance_category: Type.Optional(
      Type.Boolean({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-sync-response-added-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
        default: false,
      }),
    ),
  },
  {
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  },
)

export type TransactionsSyncRequestOptions = Static<typeof TransactionsSyncRequestOptionsSchema>

export const TransactionsSyncRequestSchema = Type.Object(
  {
    access_token: AccessTokenSchema,
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transaction updates to fetch.',
        default: 100,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        description:
          'The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update.\nIf omitted, the entire history of updates will be returned, starting with the first-added transactions on the item.\nNote: The upper-bound length of this cursor is 256 characters of base64.',
      }),
    ),
    options: Type.Optional(TransactionsSyncRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'TransactionsSyncRequest defines the request schema for `/transactions/sync`' },
)

export type TransactionsSyncRequest = Static<typeof TransactionsSyncRequestSchema>

export const TransactionsSyncResponseSchema = Type.Object(
  {
    added: Type.Array(TransactionSchema, {
      description:
        'Transactions that have been added to the Item since `cursor` ordered by ascending last modified time.',
    }),
    has_more: Type.Boolean({
      description:
        'Represents if more than requested count of transaction updates exist. If true, the additional updates can be fetched by making an additional request with `cursor` set to `next_cursor`. If `has_more` is true, it’s important to pull all available pages, to make it less likely for underlying data changes to conflict with pagination.',
    }),
    modified: Type.Array(TransactionSchema, {
      description:
        'Transactions that have been modified on the Item since `cursor` ordered by ascending last modified time.',
    }),
    next_cursor: Type.String({
      description:
        'Cursor used for fetching any future updates after the latest update provided in this response. The cursor obtained after all pages have been pulled (indicated by `has_more` being `false`) will be valid for at least 1 year. This cursor should be persisted for later calls. If transactions are not yet available, this will be an empty string.',
    }),
    removed: Type.Array(RemovedTransactionSchema, {
      description:
        'Transactions that have been removed from the Item since `cursor` ordered by ascending last modified time.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'TransactionsSyncResponse defines the response schema for `/transactions/sync`' },
)

export type TransactionsSyncResponse = Static<typeof TransactionsSyncResponseSchema>

export const TransferAuthorizationGuaranteeDecisionSchema = Type.Union([
  Type.Union([Type.Literal('GUARANTEED'), Type.Literal('NOT_GUARANTEED')], {
    description:
      'Indicates whether the transfer is guaranteed by Plaid (Guarantee customers only). This field will contain either `GUARANTEED` or `NOT_GUARANTEED` indicating whether Plaid will guarantee the transfer. If the transfer is not guaranteed, additional information will be provided in the `guarantee_decision_rationale` field. Refer to the `code` field in `guarantee_decision_rationale` for details.',
  }),
  Type.Null(),
])

export type TransferAuthorizationGuaranteeDecision = Static<
  typeof TransferAuthorizationGuaranteeDecisionSchema
>

export const TransferAuthorizationGuaranteeDecisionRationaleCodeSchema = Type.Union(
  [
    Type.Literal('RETURN_BANK'),
    Type.Literal('RETURN_CUSTOMER'),
    Type.Literal('GUARANTEE_LIMIT_REACHED'),
    Type.Literal('RISK_ESTIMATE_UNAVAILABLE'),
    Type.Literal('REQUIRED_PARAM_MISSING'),
  ],
  {
    description:
      'A code representing the reason Plaid declined to guarantee this transfer:\n\n`RETURN_BANK`: The risk of a bank-initiated return (for example, an R01/NSF) is too high to guarantee this transfer.\n\n`RETURN_CUSTOMER`: The risk of a customer-initiated return (for example, a R10/Unauthorized) is too high to guarantee this transfer.\n\n`GUARANTEE_LIMIT_REACHED`: This transfer is low-risk, but Guarantee has exhausted an internal limit on the number or rate of guarantees that applies to this transfer.\n\n`RISK_ESTIMATE_UNAVAILABLE`: A risk estimate is unavailable for this Item.\n\n`REQUIRED_PARAM_MISSING`: Required fields are missing.',
  },
)

export type TransferAuthorizationGuaranteeDecisionRationaleCode = Static<
  typeof TransferAuthorizationGuaranteeDecisionRationaleCodeSchema
>

export const TransferAuthorizationGuaranteeDecisionRationaleSchema = Type.Union([
  Type.Object(
    {
      code: TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
      description: Type.String({
        description: 'A human-readable description of why the transfer cannot be guaranteed.',
      }),
    },
    {
      description:
        "The rationale for Plaid's decision to not guarantee a transfer. Will be `null` unless `guarantee_decision` is `NOT_GUARANTEED`.",
    },
  ),
  Type.Null(),
])

export type TransferAuthorizationGuaranteeDecisionRationale = Static<
  typeof TransferAuthorizationGuaranteeDecisionRationaleSchema
>

export const TransferMetadataSchema = Type.Union([
  Type.Record(Type.String(), Type.String(), {
    maxProperties: 50,
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  }),
  Type.Null(),
])

export type TransferMetadata = Static<typeof TransferMetadataSchema>

export const TransferRefundAmountSchema = Type.String({
  description:
    'The amount of the refund (decimal string with two digits of precision e.g. "10.00").',
})

export type TransferRefundAmount = Static<typeof TransferRefundAmountSchema>

export const TransferRefundIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a refund.',
})

export type TransferRefundID = Static<typeof TransferRefundIDSchema>

export const TransferRefundStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('posted'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
  ],
  {
    description:
      'The status of the refund.\n\n`pending`: A new refund was created; it is in the pending state.\n`posted`: The refund has been successfully submitted to the payment network.\n`cancelled`: The refund was cancelled by the client.\n`failed`: The refund failed or was returned.',
  },
)

export type TransferRefundStatus = Static<typeof TransferRefundStatusSchema>

export const TransferIDForRefundSchema = Type.String({
  description: 'The ID of the transfer to refund.',
})

export type TransferIDForRefund = Static<typeof TransferIDForRefundSchema>

export const TransferRefundSchema = Type.Object(
  {
    amount: TransferRefundAmountSchema,
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime when this refund was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    id: TransferRefundIDSchema,
    status: TransferRefundStatusSchema,
    transfer_id: TransferIDForRefundSchema,
  },
  { description: 'Represents a refund within the Transfers API.' },
)

export type TransferRefund = Static<typeof TransferRefundSchema>

export const TransferStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('posted'),
    Type.Literal('settled'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
    Type.Literal('returned'),
  ],
  {
    description:
      'The status of the transfer.\n\n`pending`: A new transfer was created; it is in the pending state.\n`posted`: The transfer has been successfully submitted to the payment network.\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n`cancelled`: The transfer was cancelled by the client.\n`failed`: The transfer failed, no funds were moved.\n`returned`: A posted transfer was returned.',
  },
)

export type TransferStatus = Static<typeof TransferStatusSchema>

export const TransferSweepStatusSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('unswept'),
      Type.Literal('swept'),
      Type.Literal('swept_settled'),
      Type.Literal('return_swept'),
    ],
    {
      description:
        "The status of the sweep for the transfer.\n\n`unswept`: The transfer hasn't been swept yet.\n`swept`: The transfer was swept to the sweep account.\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n`return_swept`: The transfer was returned, funds were pulled back or pushed back to the sweep account.\n`null`: The transfer will never be swept (e.g. if the transfer is cancelled or returned before being swept)",
    },
  ),
  Type.Null(),
])

export type TransferSweepStatus = Static<typeof TransferSweepStatusSchema>

export const TransferSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
      }),
    ),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    cancellable: Type.Boolean({ description: 'When `true`, you can still cancel this transfer.' }),
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    description: Type.String({ description: 'The description of the transfer.' }),
    expected_settlement_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'An estimation of the settlement date which can be useful when the transfer is `pending`. Only set for ACH transfers and is `null` for non-ACH transfers. This will be of the form YYYY-MM-DD.',
      }),
      Type.Null(),
    ]),
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: TransferIDSchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount, e.g. "USD"',
    }),
    metadata: TransferMetadataSchema,
    network: TransferNetworkSchema,
    origination_account_id: Type.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
      deprecated: true,
    }),
    originator_client_id: Type.Union([
      Type.String({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
      Type.Null(),
    ]),
    recurring_transfer_id: Type.Union([
      Type.String({
        description:
          'The id of the recurring transfer if this transfer belongs to a recurring transfer.',
      }),
      Type.Null(),
    ]),
    refunds: Type.Array(TransferRefundSchema, {
      description: 'A list of refunds associated with this transfer.',
    }),
    standard_return_window: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date 3 business days from settlement date indicating the following ACH returns can no longer happen: R01, R02, R03, R29. This will be of the form YYYY-MM-DD.',
      }),
      Type.Null(),
    ]),
    status: TransferStatusSchema,
    sweep_status: Type.Optional(TransferSweepStatusSchema),
    type: TransferTypeSchema,
    unauthorized_return_window: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date 61 business days from settlement date indicating the following ACH returns can no longer happen: R05, R07, R10, R11, R51, R33, R37, R38, R51, R52, R53. This will be of the form YYYY-MM-DD.',
      }),
      Type.Null(),
    ]),
    user: TransferUserInResponseSchema,
  },
  { description: 'Represents a transfer within the Transfers API.' },
)

export type Transfer = Static<typeof TransferSchema>

export const TransferAccessTokenSchema = Type.String({
  description:
    'The Plaid `access_token` for the account that will be debited or credited. Required if not using `payment_profile_token`.',
})

export type TransferAccessToken = Static<typeof TransferAccessTokenSchema>

export const TransferAccountIDSchema = Type.String({
  description:
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
})

export type TransferAccountID = Static<typeof TransferAccountIDSchema>

export const TransferAuthorizationDecisionRationaleSchema = Type.Union([
  Type.Object(
    {
      code: TransferAuthorizationDecisionRationaleCodeSchema,
      description: Type.String({
        description:
          'A human-readable description of the code associated with a transfer approval or transfer decline.',
      }),
    },
    {
      description:
        "The rationale for Plaid's decision regarding a proposed transfer. It is always set for `declined` decisions, and may or may not be null for `approved` decisions.",
    },
  ),
  Type.Null(),
])

export type TransferAuthorizationDecisionRationale = Static<
  typeof TransferAuthorizationDecisionRationaleSchema
>

export const TransferAuthorizationIDSchema = Type.String({
  description: 'Plaid’s unique identifier for a transfer authorization.',
})

export type TransferAuthorizationID = Static<typeof TransferAuthorizationIDSchema>

export const TransferAuthorizationProposedTransferSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description: 'The Plaid `account_id` for the account that will be debited or credited.',
      }),
    ),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount. The default value is "USD".',
    }),
    network: Type.String({ description: 'The network or rails used for the transfer.' }),
    origination_account_id: Type.String({
      description:
        "Plaid's unique identifier for the origination account that was used for this transfer.",
      deprecated: true,
    }),
    originator_client_id: Type.Union([
      Type.String({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
      Type.Null(),
    ]),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  },
  { description: 'Details regarding the proposed transfer.' },
)

export type TransferAuthorizationProposedTransfer = Static<
  typeof TransferAuthorizationProposedTransferSchema
>

export const TransferAuthorizationSchema = Type.Object(
  {
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime representing when the authorization was created, in the format `2006-01-02T15:04:05Z`.',
    }),
    decision: TransferAuthorizationDecisionSchema,
    decision_rationale: TransferAuthorizationDecisionRationaleSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: TransferAuthorizationIDSchema,
    proposed_transfer: TransferAuthorizationProposedTransferSchema,
  },
  { description: 'Contains the authorization decision for a proposed transfer.' },
)

export type TransferAuthorization = Static<typeof TransferAuthorizationSchema>

export const TransferAuthorizationDeviceSchema = Type.Object(
  {
    ip_address: Type.Optional(
      Type.String({
        description:
          'The IP address of the device being used to initiate the authorization. Required for Guarantee.',
      }),
    ),
    user_agent: Type.Optional(
      Type.String({
        description:
          'The user agent of the device being used to initiate the authorization. Required for Guarantee.',
      }),
    ),
  },
  { description: 'Information about the device being used to initiate the authorization.' },
)

export type TransferAuthorizationDevice = Static<typeof TransferAuthorizationDeviceSchema>

export const TransferFundingAccountIDRequestSchema = Type.Union([
  Type.String({
    description:
      'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited. Defaults to the account configured during onboarding.',
  }),
  Type.Null(),
])

export type TransferFundingAccountIDRequest = Static<typeof TransferFundingAccountIDRequestSchema>

export const TransferAuthorizationIdempotencyKeySchema = Type.Union([
  Type.String({
    maxLength: 50,
    description:
      'A random key provided by the client, per unique authorization. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create an authorization fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single authorization is created.\n\nFailure to provide this key may result in duplicate charges.\n\nRequired for guaranteed ACH customers.',
  }),
  Type.Null(),
])

export type TransferAuthorizationIdempotencyKey = Static<
  typeof TransferAuthorizationIdempotencyKeySchema
>

export const TransferPaymentProfileTokenSchema = Type.String({
  description:
    'The payment profile token associated with the Payment Profile that will be debited or credited. Required if not using `access_token`.',
})

export type TransferPaymentProfileToken = Static<typeof TransferPaymentProfileTokenSchema>

export const TransferUserAddressInRequestSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'Ex. "San Francisco"' })),
    country: Type.Optional(Type.String({ description: 'A two-letter country code (e.g., "US").' })),
    postal_code: Type.Optional(Type.String({ description: 'The postal code (e.g., "94103").' })),
    region: Type.Optional(Type.String({ description: 'The state or province (e.g., "CA").' })),
    street: Type.Optional(
      Type.String({ description: 'The street number and name (i.e., "100 Market St.").' }),
    ),
  },
  {
    description:
      'The address associated with the account holder. Providing this data will improve the likelihood that Plaid will be able to guarantee the transfer, if applicable.',
  },
)

export type TransferUserAddressInRequest = Static<typeof TransferUserAddressInRequestSchema>

export const TransferAuthorizationUserInRequestSchema = Type.Object(
  {
    address: Type.Optional(TransferUserAddressInRequestSchema),
    email_address: Type.Optional(
      Type.String({
        description:
          "The user's email address. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      }),
    ),
    legal_name: Type.String({ description: "The user's legal name." }),
    phone_number: Type.Optional(
      Type.String({
        description:
          "The user's phone number. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      }),
    ),
  },
  { description: 'The legal name and other information for the account holder.' },
)

export type TransferAuthorizationUserInRequest = Static<
  typeof TransferAuthorizationUserInRequestSchema
>

export const TransferAuthorizationCreateRequestSchema = Type.Object(
  {
    access_token: Type.Optional(TransferAccessTokenSchema),
    account_id: Type.Optional(TransferAccountIDSchema),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    beacon_session_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. Required for Guarantee customers who are not using [Transfer UI](https://plaid.com/docs/transfer/using-transfer-ui/) and have a web checkout experience.",
        }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    device: Type.Optional(TransferAuthorizationDeviceSchema),
    funding_account_id: Type.Optional(TransferFundingAccountIDRequestSchema),
    idempotency_key: Type.Optional(TransferAuthorizationIdempotencyKeySchema),
    iso_currency_code: Type.Optional(
      Type.String({
        description: 'The currency of the transfer amount. The default value is "USD".',
      }),
    ),
    network: TransferNetworkSchema,
    origination_account_id: Type.Optional(
      Type.String({
        description:
          "Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used.",
        deprecated: true,
      }),
    ),
    originator_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a third-party sender (TPS).',
        }),
        Type.Null(),
      ]),
    ),
    payment_profile_token: Type.Optional(TransferPaymentProfileTokenSchema),
    secret: Type.Optional(APISecretSchema),
    type: TransferTypeSchema,
    user: TransferAuthorizationUserInRequestSchema,
    user_present: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Required for Guarantee. If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
        }),
        Type.Null(),
      ]),
    ),
    with_guarantee: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If set to `false`, Plaid will not offer a `guarantee_decision` for this request(Guarantee customers only).',
          default: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/transfer/authorization/create`' },
)

export type TransferAuthorizationCreateRequest = Static<
  typeof TransferAuthorizationCreateRequestSchema
>

export const TransferAuthorizationCreateResponseSchema = Type.Object(
  { authorization: TransferAuthorizationSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/authorization/create`' },
)

export type TransferAuthorizationCreateResponse = Static<
  typeof TransferAuthorizationCreateResponseSchema
>

export const TransferCancelRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  { description: 'Defines the request schema for `/transfer/cancel`' },
)

export type TransferCancelRequest = Static<typeof TransferCancelRequestSchema>

export const TransferCancelResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/cancel`' },
)

export type TransferCancelResponse = Static<typeof TransferCancelResponseSchema>

export const TransferCapabilitiesGetRequestSchema = Type.Object(
  {
    access_token: Type.Optional(TransferAccessTokenSchema),
    account_id: Type.Optional(TransferAccountIDSchema),
    client_id: Type.Optional(APIClientIDSchema),
    payment_profile_token: Type.Optional(PaymentProfileTokenSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/capabilities/get`' },
)

export type TransferCapabilitiesGetRequest = Static<typeof TransferCapabilitiesGetRequestSchema>

export const TransferCapabilitiesGetResponseSchema = Type.Object(
  {
    institution_supported_networks: InstitutionSupportedNetworksSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/transfer/capabilities/get`' },
)

export type TransferCapabilitiesGetResponse = Static<typeof TransferCapabilitiesGetResponseSchema>

export const TransferCreateIdempotencyKeySchema = Type.String({
  maxLength: 50,
  description:
    'Deprecated. `authorization_id` is now used as idempotency instead.\n\nA random key provided by the client, per unique transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single transfer is created.',
  deprecated: true,
})

export type TransferCreateIdempotencyKey = Static<typeof TransferCreateIdempotencyKeySchema>

export const TransferUserInRequestDeprecatedSchema = Type.Union([
  Type.Object(
    {
      address: Type.Optional(TransferUserAddressInRequestSchema),
      email_address: Type.Optional(Type.String({ description: "The user's email address." })),
      legal_name: Type.Optional(Type.String({ description: "The user's legal name." })),
      phone_number: Type.Optional(Type.String({ description: "The user's phone number." })),
    },
    {
      description: 'The legal name and other information for the account holder.',
      deprecated: true,
    },
  ),
  Type.Null(),
])

export type TransferUserInRequestDeprecated = Static<typeof TransferUserInRequestDeprecatedSchema>

export const TransferCreateRequestSchema = Type.Object(
  {
    access_token: Type.Optional(TransferAccessTokenSchema),
    account_id: Type.Optional(TransferAccountIDSchema),
    ach_class: Type.Optional(ACHClassSchema),
    amount: Type.Optional(TransferAmountSchema),
    authorization_id: Type.String({
      description:
        'Plaid’s unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    description: Type.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: Type.Optional(TransferCreateIdempotencyKeySchema),
    iso_currency_code: Type.Optional(
      Type.String({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      }),
    ),
    metadata: Type.Optional(TransferMetadataSchema),
    network: Type.Optional(TransferNetworkSchema),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    payment_profile_token: Type.Optional(TransferPaymentProfileTokenSchema),
    secret: Type.Optional(APISecretSchema),
    type: Type.Optional(TransferTypeSchema),
    user: Type.Optional(TransferUserInRequestDeprecatedSchema),
  },
  { description: 'Defines the request schema for `/transfer/create`' },
)

export type TransferCreateRequest = Static<typeof TransferCreateRequestSchema>

export const TransferCreateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer: TransferSchema },
  { description: 'Defines the response schema for `/transfer/create`' },
)

export type TransferCreateResponse = Static<typeof TransferCreateResponseSchema>

export const TransferDeviceSchema = Type.Object(
  {
    ip_address: Type.String({
      description: 'The IP address of the device being used to initiate the authorization.',
    }),
    user_agent: Type.String({
      description: 'The user agent of the device being used to initiate the authorization.',
    }),
  },
  { description: 'Information about the device being used to initiate the authorization.' },
)

export type TransferDevice = Static<typeof TransferDeviceSchema>

export const TransferEventTypeSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
    Type.Literal('posted'),
    Type.Literal('settled'),
    Type.Literal('returned'),
    Type.Literal('swept'),
    Type.Literal('swept_settled'),
    Type.Literal('return_swept'),
  ],
  {
    description:
      'The type of event that this transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n\n`returned`: A posted transfer was returned.\n\n`swept`: The transfer was swept to / from the sweep account.\n\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n\n`return_swept`: Due to the transfer being returned, funds were pulled from or pushed back to the sweep account.',
  },
)

export type TransferEventType = Static<typeof TransferEventTypeSchema>

export const TransferSweepAmountSchema = Type.Union([
  Type.String({
    description:
      'A signed amount of how much was `swept` or `return_swept` (decimal string with two digits of precision e.g. "-5.50").',
  }),
  Type.Null(),
])

export type TransferSweepAmount = Static<typeof TransferSweepAmountSchema>

export const TransferSweepIDSchema = Type.Union([
  Type.String({ description: 'Plaid’s unique identifier for a sweep.' }),
  Type.Null(),
])

export type TransferSweepID = Static<typeof TransferSweepIDSchema>

export const TransferEventSchema = Type.Object(
  {
    account_id: Type.String({ description: 'The account ID associated with the transfer.' }),
    event_id: Type.Integer({
      minimum: 0,
      description:
        'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
    }),
    event_type: TransferEventTypeSchema,
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    origination_account_id: Type.Union([
      Type.String({
        description: 'The ID of the origination account that this balance belongs to.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    originator_client_id: Type.Union([
      Type.String({
        description:
          'The Plaid client ID that is the originator of the transfer that this event applies to. Only present if the transfer was created on behalf of another client as a third-party sender (TPS).',
      }),
      Type.Null(),
    ]),
    refund_id: Type.Union([
      Type.String({
        description:
          'Plaid’s unique identifier for a refund. A non-null value indicates the event is for the associated refund of the transfer.',
      }),
      Type.Null(),
    ]),
    sweep_amount: TransferSweepAmountSchema,
    sweep_id: TransferSweepIDSchema,
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    transfer_amount: TransferAmountSchema,
    transfer_id: TransferIDSchema,
    transfer_type: TransferTypeSchema,
  },
  { description: 'Represents an event in the Transfers API.' },
)

export type TransferEvent = Static<typeof TransferEventSchema>

export const TransferEventListTransferTypeSchema = Type.Union([
  Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
    description:
      'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  }),
  Type.Null(),
])

export type TransferEventListTransferType = Static<typeof TransferEventListTransferTypeSchema>

export const TransferEventListRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The account ID to get events for all transactions to/from an account.',
        }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description:
            'The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    event_types: Type.Optional(
      Type.Array(TransferEventTypeSchema, { description: 'Filter events by event type.' }),
    ),
    funding_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filter transfer events to only those with the specified `funding_account_id`.',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned.',
          default: 0,
        }),
        Type.Null(),
      ]),
    ),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The origination account ID to get events for transfers from a specific origination account.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    originator_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Filter transfer events to only those with the specified originator client.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    sweep_id: Type.Optional(Type.String({ description: 'Plaid’s unique identifier for a sweep.' })),
    transfer_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Plaid’s unique identifier for a transfer.' }),
        Type.Null(),
      ]),
    ),
    transfer_type: Type.Optional(TransferEventListTransferTypeSchema),
  },
  { description: 'Defines the request schema for `/transfer/event/list`' },
)

export type TransferEventListRequest = Static<typeof TransferEventListRequestSchema>

export const TransferEventListResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer_events: Type.Array(TransferEventSchema) },
  { description: 'Defines the response schema for `/transfer/event/list`' },
)

export type TransferEventListResponse = Static<typeof TransferEventListResponseSchema>

export const TransferEventSyncRequestSchema = Type.Object(
  {
    after_id: Type.Integer({
      minimum: 0,
      description: 'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of transfer events to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/event/sync`' },
)

export type TransferEventSyncRequest = Static<typeof TransferEventSyncRequestSchema>

export const TransferEventSyncResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer_events: Type.Array(TransferEventSchema) },
  { description: 'Defines the response schema for `/transfer/event/sync`' },
)

export type TransferEventSyncResponse = Static<typeof TransferEventSyncResponseSchema>

export const TransferEventsUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: Type.String({ description: '`TRANSFER_EVENTS_UPDATE`' }),
    webhook_type: Type.String({ description: '`TRANSFER`' }),
  },
  {
    description:
      'Fired when new transfer events are available. Receiving this webhook indicates you should fetch the new events from `/transfer/event/sync`.',
  },
)

export type TransferEventsUpdateWebhook = Static<typeof TransferEventsUpdateWebhookSchema>

export const TransferGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  { description: 'Defines the request schema for `/transfer/get`' },
)

export type TransferGetRequest = Static<typeof TransferGetRequestSchema>

export const TransferGetResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer: TransferSchema },
  { description: 'Defines the response schema for `/transfer/get`' },
)

export type TransferGetResponse = Static<typeof TransferGetResponseSchema>

export const TransferIntentAuthorizationDecisionSchema = Type.Union([
  Type.Union([Type.Literal('APPROVED'), Type.Literal('DECLINED')], {
    description:
      "\nA decision regarding the proposed transfer.\n\n`APPROVED` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`DECLINED` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  }),
  Type.Null(),
])

export type TransferIntentAuthorizationDecision = Static<
  typeof TransferIntentAuthorizationDecisionSchema
>

export const TransferIntentCreateModeSchema = Type.Union(
  [Type.Literal('PAYMENT'), Type.Literal('DISBURSEMENT')],
  {
    description:
      "The direction of the flow of transfer funds.\n\n`PAYMENT`: Transfers funds from an end user's account to your business account.\n\n`DISBURSEMENT`: Transfers funds from your business account to an end user's account.",
  },
)

export type TransferIntentCreateMode = Static<typeof TransferIntentCreateModeSchema>

export const TransferIntentCreateNetworkSchema = Type.Optional(
  Type.Union([Type.Literal('ach'), Type.Literal('same-day-ach')], {
    description:
      'The network or rails used for the transfer. Defaults to `same-day-ach`.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
    default: 'same-day-ach',
  }),
)

export type TransferIntentCreateNetwork = Static<typeof TransferIntentCreateNetworkSchema>

export const TransferIntentStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  {
    description:
      'The status of the transfer intent.\n\n`PENDING`: The transfer intent is pending.\n`SUCCEEDED`: The transfer intent was successfully created.\n`FAILED`: The transfer intent was unable to be created.',
  },
)

export type TransferIntentStatus = Static<typeof TransferIntentStatusSchema>

export const TransferIntentCreateSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
        }),
        Type.Null(),
      ]),
    ),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    description: Type.String({
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: Type.String({ description: "Plaid's unique identifier for the transfer intent object." }),
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount, e.g. "USD"',
    }),
    metadata: Type.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: Type.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: Type.String({
      description:
        'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
      deprecated: true,
    }),
    require_guarantee: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
        }),
        Type.Null(),
      ]),
    ),
    status: TransferIntentStatusSchema,
    user: TransferUserInResponseSchema,
  },
  { description: 'Represents a transfer intent within Transfer UI.' },
)

export type TransferIntentCreate = Static<typeof TransferIntentCreateSchema>

export const TransferUserInRequestSchema = Type.Object(
  {
    address: Type.Optional(TransferUserAddressInRequestSchema),
    email_address: Type.Optional(Type.String({ description: "The user's email address." })),
    legal_name: Type.String({ description: "The user's legal name." }),
    phone_number: Type.Optional(Type.String({ description: "The user's phone number." })),
  },
  { description: 'The legal name and other information for the account holder.' },
)

export type TransferUserInRequest = Static<typeof TransferUserInRequestSchema>

export const TransferIntentCreateRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
        }),
        Type.Null(),
      ]),
    ),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    description: Type.String({
      minLength: 1,
      maxLength: 8,
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    funding_account_id: Type.Optional(TransferFundingAccountIDRequestSchema),
    iso_currency_code: Type.Optional(
      Type.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    ),
    metadata: Type.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: Type.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    require_guarantee: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
          default: false,
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    user: TransferUserInRequestSchema,
  },
  { description: 'Defines the request schema for `/transfer/intent/create`' },
)

export type TransferIntentCreateRequest = Static<typeof TransferIntentCreateRequestSchema>

export const TransferIntentCreateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer_intent: TransferIntentCreateSchema },
  { description: 'Defines the response schema for `/transfer/intent/create`' },
)

export type TransferIntentCreateResponse = Static<typeof TransferIntentCreateResponseSchema>

export const TransferIntentGetFailureReasonSchema = Type.Union([
  Type.Object(
    {
      error_code: Type.Optional(
        Type.String({
          description:
            'A code representing the reason for a failed transfer intent (i.e., an API error or the authorization being declined).',
        }),
      ),
      error_message: Type.Optional(
        Type.String({
          description:
            'A human-readable description of the code associated with a failed transfer intent.',
        }),
      ),
      error_type: Type.Optional(
        Type.String({ description: 'A broad categorization of the error.' }),
      ),
    },
    {
      description:
        'The reason for a failed transfer intent. Returned only if the transfer intent status is `failed`. Null otherwise.',
    },
  ),
  Type.Null(),
])

export type TransferIntentGetFailureReason = Static<typeof TransferIntentGetFailureReasonSchema>

export const TransferIntentGetSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Plaid `account_id` for the account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
        }),
        Type.Null(),
      ]),
    ),
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    authorization_decision: TransferIntentAuthorizationDecisionSchema,
    authorization_decision_rationale: TransferAuthorizationDecisionRationaleSchema,
    created: Type.String({
      format: 'date-time',
      description:
        'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    description: Type.String({
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    failure_reason: TransferIntentGetFailureReasonSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: Type.String({ description: "Plaid's unique identifier for a transfer intent object." }),
    iso_currency_code: Type.String({
      description: 'The currency of the transfer amount, e.g. "USD"',
    }),
    metadata: Type.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: Type.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: Type.String({
      description: 'Plaid’s unique identifier for the origination account used for the transfer.',
      deprecated: true,
    }),
    require_guarantee: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
        }),
        Type.Null(),
      ]),
    ),
    status: TransferIntentStatusSchema,
    transfer_id: Type.Union([
      Type.String({
        description:
          "Plaid's unique identifier for the transfer created through the UI. Returned only if the transfer was successfully created. Null value otherwise.",
      }),
      Type.Null(),
    ]),
    user: TransferUserInResponseSchema,
  },
  { description: 'Represents a transfer intent within Transfer UI.' },
)

export type TransferIntentGet = Static<typeof TransferIntentGetSchema>

export const TransferIntentGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    transfer_intent_id: Type.String({
      description: "Plaid's unique identifier for a transfer intent object.",
    }),
  },
  { description: 'Defines the request schema for `/transfer/intent/get`' },
)

export type TransferIntentGetRequest = Static<typeof TransferIntentGetRequestSchema>

export const TransferIntentGetResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfer_intent: TransferIntentGetSchema },
  { description: 'Defines the response schema for `/transfer/intent/get`' },
)

export type TransferIntentGetResponse = Static<typeof TransferIntentGetResponseSchema>

export const TransferListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of transfers to return.',
        default: 25,
      }),
    ),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    funding_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Filter transfers to only those with the specified `funding_account_id`.',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of transfers to skip before returning results.',
        default: 0,
      }),
    ),
    origination_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filter transfers to only those originated through the specified origination account.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    originator_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Filter transfers to only those with the specified originator client.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/transfer/list`' },
)

export type TransferListRequest = Static<typeof TransferListRequestSchema>

export const TransferListResponseSchema = Type.Object(
  { request_id: RequestIDSchema, transfers: Type.Array(TransferSchema) },
  { description: 'Defines the response schema for `/transfer/list`' },
)

export type TransferListResponse = Static<typeof TransferListResponseSchema>

export const TransferMigrateAccountRequestSchema = Type.Object(
  {
    account_number: Type.String({ description: "The user's account number." }),
    account_type: Type.String({
      description: 'The type of the bank account (`checking` or `savings`).',
    }),
    client_id: Type.Optional(APIClientIDSchema),
    routing_number: Type.String({ description: "The user's routing number." }),
    secret: Type.Optional(APISecretSchema),
    wire_routing_number: Type.Optional(
      Type.String({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      }),
    ),
  },
  { description: 'Defines the request schema for `/transfer/migrate_account`' },
)

export type TransferMigrateAccountRequest = Static<typeof TransferMigrateAccountRequestSchema>

export const TransferMigrateAccountResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'The Plaid `access_token` for the newly created Item.',
    }),
    account_id: Type.String({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/transfer/migrate_account`' },
)

export type TransferMigrateAccountResponse = Static<typeof TransferMigrateAccountResponseSchema>

export const TransferOriginatorCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    company_name: Type.String({
      minLength: 1,
      description:
        'The company name of the end customer being created. This will be displayed in public-facing surfaces, e.g. Plaid Dashboard.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/originator/create`' },
)

export type TransferOriginatorCreateRequest = Static<typeof TransferOriginatorCreateRequestSchema>

export const TransferOriginatorCreateResponseSchema = Type.Object(
  {
    company_name: Type.String({ description: 'The company name of the end customer.' }),
    originator_client_id: Type.String({
      description:
        'Client ID of the originator. This identifier will be used when creating transfers and should be stored associated with end user information.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/transfer/originator/create`' },
)

export type TransferOriginatorCreateResponse = Static<typeof TransferOriginatorCreateResponseSchema>

export const TransferOriginatorGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    originator_client_id: Type.String({
      description: 'Client ID of the end customer (i.e. the originator).',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/originator/get`' },
)

export type TransferOriginatorGetRequest = Static<typeof TransferOriginatorGetRequestSchema>

export const TransferOriginatorGetResponseSchema = Type.Object(
  { originator: DetailedOriginatorSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/originator/get`' },
)

export type TransferOriginatorGetResponse = Static<typeof TransferOriginatorGetResponseSchema>

export const TransferOriginatorListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of originators to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The number of originators to skip before returning results.',
          default: 0,
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/originator/list`' },
)

export type TransferOriginatorListRequest = Static<typeof TransferOriginatorListRequestSchema>

export const TransferOriginatorListResponseSchema = Type.Object(
  { originators: Type.Array(OriginatorSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/originator/list`' },
)

export type TransferOriginatorListResponse = Static<typeof TransferOriginatorListResponseSchema>

export const TransferQuestionnaireCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    originator_client_id: Type.String({ description: 'Client ID of the end customer.' }),
    redirect_uri: Type.String({
      description:
        'URL the end customer will be redirected to after completing questions in Plaid-hosted onboarding flow.',
    }),
    secret: Type.Optional(APISecretSchema),
    disbursement_limits: Type.Unknown(),
    payment_limits: Type.Unknown(),
    transaction_frequency: Type.Unknown(),
  },
  { description: 'Defines the request schema for `/transfer/questionnaire/create`' },
)

export type TransferQuestionnaireCreateRequest = Static<
  typeof TransferQuestionnaireCreateRequestSchema
>

export const TransferQuestionnaireCreateResponseSchema = Type.Object(
  {
    onboarding_url: Type.String({
      description: 'Plaid-hosted onboarding URL that you will redirect the end customer to.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/transfer/questionnaire/create`' },
)

export type TransferQuestionnaireCreateResponse = Static<
  typeof TransferQuestionnaireCreateResponseSchema
>

export const TransferRecurringCancelRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/recurring/cancel`' },
)

export type TransferRecurringCancelRequest = Static<typeof TransferRecurringCancelRequestSchema>

export const TransferRecurringCancelResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/recurring/cancel`' },
)

export type TransferRecurringCancelResponse = Static<typeof TransferRecurringCancelResponseSchema>

export const TransferRecurringIdempotencyKeySchema = Type.String({
  maxLength: 50,
  description:
    'A random key provided by the client, per unique recurring transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a recurring fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single recurring transfer is created.',
})

export type TransferRecurringIdempotencyKey = Static<typeof TransferRecurringIdempotencyKeySchema>

export const TransferRecurringCreateRequestSchema = Type.Object(
  {
    access_token: TransferAccessTokenSchema,
    account_id: TransferAccountIDSchema,
    ach_class: Type.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    description: Type.String({ description: 'The description of the recurring transfer.' }),
    device: TransferDeviceSchema,
    funding_account_id: Type.Optional(TransferFundingAccountIDRequestSchema),
    idempotency_key: TransferRecurringIdempotencyKeySchema,
    iso_currency_code: Type.Optional(
      Type.String({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      }),
    ),
    network: TransferNetworkSchema,
    schedule: TransferRecurringScheduleSchema,
    secret: Type.Optional(APISecretSchema),
    test_clock_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Plaid’s unique identifier for a test clock.' }),
        Type.Null(),
      ]),
    ),
    type: TransferTypeSchema,
    user: TransferUserInRequestSchema,
    user_present: Type.Union([
      Type.Boolean({
        description:
          'If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
      }),
      Type.Null(),
    ]),
  },
  { description: 'Defines the request schema for `/transfer/recurring/create`' },
)

export type TransferRecurringCreateRequest = Static<typeof TransferRecurringCreateRequestSchema>

export const TransferRecurringCreateResponseSchema = Type.Object(
  {
    decision: TransferAuthorizationDecisionSchema,
    decision_rationale: Type.Optional(TransferAuthorizationDecisionRationaleSchema),
    recurring_transfer: Type.Optional(RecurringTransferNullableSchema),
    request_id: RequestIDSchema,
  },
  { description: 'Defines the response schema for `/transfer/recurring/create`' },
)

export type TransferRecurringCreateResponse = Static<typeof TransferRecurringCreateResponseSchema>

export const TransferRecurringGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/recurring/get`' },
)

export type TransferRecurringGetRequest = Static<typeof TransferRecurringGetRequestSchema>

export const TransferRecurringGetResponseSchema = Type.Object(
  { recurring_transfer: RecurringTransferSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/recurring/get`' },
)

export type TransferRecurringGetResponse = Static<typeof TransferRecurringGetResponseSchema>

export const TransferRecurringListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of recurring transfers to return.',
        default: 25,
      }),
    ),
    end_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The end datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
    funding_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filter recurring transfers to only those with the specified `funding_account_id`.',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of recurring transfers to skip before returning results.',
        default: 0,
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The start datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/transfer/recurring/list`' },
)

export type TransferRecurringListRequest = Static<typeof TransferRecurringListRequestSchema>

export const TransferRecurringListResponseSchema = Type.Object(
  { recurring_transfers: Type.Array(RecurringTransferSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/recurring/list`' },
)

export type TransferRecurringListResponse = Static<typeof TransferRecurringListResponseSchema>

export const TransferRefundCancelRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    refund_id: TransferRefundIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/refund/cancel`' },
)

export type TransferRefundCancelRequest = Static<typeof TransferRefundCancelRequestSchema>

export const TransferRefundCancelResponseSchema = Type.Object(
  { request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/refund/cancel`' },
)

export type TransferRefundCancelResponse = Static<typeof TransferRefundCancelResponseSchema>

export const TransferRefundIdempotencyKeySchema = Type.String({
  maxLength: 50,
  description:
    'A random key provided by the client, per unique refund. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a refund fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single refund is created.',
})

export type TransferRefundIdempotencyKey = Static<typeof TransferRefundIdempotencyKeySchema>

export const TransferRefundCreateRequestSchema = Type.Object(
  {
    amount: TransferRefundAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    idempotency_key: TransferRefundIdempotencyKeySchema,
    secret: Type.Optional(APISecretSchema),
    transfer_id: TransferIDForRefundSchema,
  },
  { description: 'Defines the request schema for `/transfer/refund/create`' },
)

export type TransferRefundCreateRequest = Static<typeof TransferRefundCreateRequestSchema>

export const TransferRefundCreateResponseSchema = Type.Object(
  { refund: TransferRefundSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/refund/create`' },
)

export type TransferRefundCreateResponse = Static<typeof TransferRefundCreateResponseSchema>

export const TransferRefundGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    refund_id: TransferRefundIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/refund/get`' },
)

export type TransferRefundGetRequest = Static<typeof TransferRefundGetRequestSchema>

export const TransferRefundGetResponseSchema = Type.Object(
  { refund: TransferRefundSchema, request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/refund/get`' },
)

export type TransferRefundGetResponse = Static<typeof TransferRefundGetResponseSchema>

export const TransferRepaymentSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Decimal amount of the repayment as it appears on your account ledger.',
    }),
    created: Type.String({
      format: 'date-time',
      description: 'The datetime when the repayment occurred, in RFC 3339 format.',
    }),
    iso_currency_code: Type.String({ description: 'The currency of the repayment, e.g. "USD".' }),
    repayment_id: Type.String({ description: 'Identifier of the repayment.' }),
  },
  {
    description:
      'A repayment is created automatically after one or more guaranteed transactions receive a return. If there are multiple eligible returns in a day, they are batched together into a single repayment.\n\nRepayments are sent over ACH, with funds typically available on the next banking day.',
  },
)

export type TransferRepayment = Static<typeof TransferRepaymentSchema>

export const TransferRepaymentListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of repayments to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The end datetime of repayments to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of repayments to skip before returning results.',
        default: 0,
      }),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The start datetime of repayments to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/transfer/repayment/list`' },
)

export type TransferRepaymentListRequest = Static<typeof TransferRepaymentListRequestSchema>

export const TransferRepaymentListResponseSchema = Type.Object(
  { repayments: Type.Array(TransferRepaymentSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/repayments/list`' },
)

export type TransferRepaymentListResponse = Static<typeof TransferRepaymentListResponseSchema>

export const TransferRepaymentReturnSchema = Type.Object(
  {
    amount: Type.String({ description: 'The value of the returned transfer.' }),
    event_id: Type.Integer({
      minimum: 0,
      description: 'The unique identifier of the corresponding `returned` transfer event.',
    }),
    iso_currency_code: Type.String({ description: 'The currency of the repayment, e.g. "USD".' }),
    transfer_id: Type.String({
      description: 'The unique identifier of the guaranteed transfer that was returned.',
    }),
  },
  {
    description:
      'Represents a return on a Guaranteed ACH transfer that is included in the specified repayment.',
  },
)

export type TransferRepaymentReturn = Static<typeof TransferRepaymentReturnSchema>

export const TransferRepaymentReturnListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of repayments to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of repayments to skip before returning results.',
        default: 0,
      }),
    ),
    repayment_id: Type.String({ description: 'Identifier of the repayment to query.' }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Defines the request schema for `/transfer/repayment/return/list`' },
)

export type TransferRepaymentReturnListRequest = Static<
  typeof TransferRepaymentReturnListRequestSchema
>

export const TransferRepaymentReturnListResponseSchema = Type.Object(
  { repayment_returns: Type.Array(TransferRepaymentReturnSchema), request_id: RequestIDSchema },
  { description: 'Defines the response schema for `/transfer/repayments/return/list`' },
)

export type TransferRepaymentReturnListResponse = Static<
  typeof TransferRepaymentReturnListResponseSchema
>

export const TransferSweepGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    sweep_id: Type.String({ description: 'Plaid’s unique identifier for a sweep.' }),
  },
  { description: 'Defines the request schema for `/transfer/sweep/get`' },
)

export type TransferSweepGetRequest = Static<typeof TransferSweepGetRequestSchema>

export const TransferSweepGetResponseSchema = Type.Object(
  { request_id: RequestIDSchema, sweep: TransferSweepSchema },
  { description: 'Defines the response schema for `/transfer/sweep/get`' },
)

export type TransferSweepGetResponse = Static<typeof TransferSweepGetResponseSchema>

export const TransferSweepListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of sweeps to return.',
          default: 25,
        }),
        Type.Null(),
      ]),
    ),
    end_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The end datetime of sweeps to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
    funding_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Filter sweeps to only those with the specified `funding_account_id`.',
        }),
        Type.Null(),
      ]),
    ),
    offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of sweeps to skip before returning results.',
        default: 0,
      }),
    ),
    originator_client_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Filter sweeps to only those with the specified originator client.',
        }),
        Type.Null(),
      ]),
    ),
    secret: Type.Optional(APISecretSchema),
    start_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The start datetime of sweeps to return (RFC 3339 format).',
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Defines the request schema for `/transfer/sweep/list`' },
)

export type TransferSweepListRequest = Static<typeof TransferSweepListRequestSchema>

export const TransferSweepListResponseSchema = Type.Object(
  { request_id: RequestIDSchema, sweeps: Type.Array(TransferSweepSchema) },
  { description: 'Defines the response schema for `/transfer/sweep/list`' },
)

export type TransferSweepListResponse = Static<typeof TransferSweepListResponseSchema>

export const UpdateEntityScreeningRequestSearchTermsSchema = Type.Union([
  Type.Object(
    {
      client_id: APIClientIDSchema,
      country: Type.Optional(GenericCountryCodeSchema),
      document_number: Type.Optional(WatchlistScreeningDocumentValueSchema),
      email_address: Type.Optional(EmailAddressSchema),
      entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
      legal_name: Type.Optional(EntityWatchlistScreeningNameSchema),
      phone_number: Type.Optional(WatchlistScreeningPhoneNumberSchema),
      secret: APISecretSchema,
      url: Type.Optional(URLSchema),
    },
    { description: 'Search terms for editing an entity watchlist screening' },
  ),
  Type.Null(),
])

export type UpdateEntityScreeningRequestSearchTerms = Static<
  typeof UpdateEntityScreeningRequestSearchTermsSchema
>

export const WatchlistScreeningIndividualNameSchema = Type.String({
  minLength: 1,
  description: 'The legal name of the individual being screened.',
  examples: ['Aleksey Potemkin'],
})

export type WatchlistScreeningIndividualName = Static<typeof WatchlistScreeningIndividualNameSchema>

export const UpdateIndividualScreeningRequestSearchTermsSchema = Type.Union([
  Type.Object(
    {
      country: Type.Optional(GenericCountryCodeSchema),
      date_of_birth: Type.Optional(ISO8601DateSchema),
      document_number: Type.Optional(WatchlistScreeningDocumentValueSchema),
      legal_name: Type.Optional(WatchlistScreeningIndividualNameSchema),
      watchlist_program_id: Type.Optional(WatchlistProgramIDSchema),
    },
    { description: 'Search terms for editing an individual watchlist screening' },
  ),
  Type.Null(),
])

export type UpdateIndividualScreeningRequestSearchTerms = Static<
  typeof UpdateIndividualScreeningRequestSearchTermsSchema
>

export const UserCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.String({
      minLength: 1,
      maxLength: 128,
      description:
        'A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
    }),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'UserCreateRequest defines the request schema for `/user/create`' },
)

export type UserCreateRequest = Static<typeof UserCreateRequestSchema>

export const UserCreateResponseSchema = Type.Object(
  { request_id: RequestIDSchema, user_id: UserIdSchema, user_token: UserTokenSchema },
  { description: 'UserCreateResponse defines the response schema for `/user/create`' },
)

export type UserCreateResponse = Static<typeof UserCreateResponseSchema>

export const UserCustomPasswordSchema = Type.Object(
  {
    force_error: Type.String({
      description:
        'An error code to force on Item creation. Possible values are:\n\n`"INSTITUTION_NOT_RESPONDING"`\n`"INSTITUTION_NO_LONGER_SUPPORTED"`\n`"INVALID_CREDENTIALS"`\n`"INVALID_MFA"`\n`"ITEM_LOCKED"`\n`"ITEM_LOGIN_REQUIRED"`\n`"ITEM_NOT_SUPPORTED"`\n`"INVALID_LINK_TOKEN"`\n`"MFA_NOT_SUPPORTED"`\n`"NO_ACCOUNTS"`\n`"PLAID_ERROR"`\n`"USER_INPUT_TIMEOUT"`\n`"USER_SETUP_REQUIRED"`',
    }),
    mfa: MFASchema,
    override_accounts: Type.Array(OverrideAccountsSchema, {
      description:
        'An array of account overrides to configure the accounts for the Item. By default, if no override is specified, transactions and account data will be randomly generated based on the account type and subtype, and other products will have fixed or empty data.',
    }),
    recaptcha: Type.String({
      description:
        'You may trigger a reCAPTCHA in Plaid Link in the Sandbox environment by using the recaptcha field. Possible values are `good` or `bad`. A value of `good` will result in successful Item creation and `bad` will result in a `RECAPTCHA_BAD` error to simulate a failed reCAPTCHA. Both values require the reCAPTCHA to be manually solved within Plaid Link.',
    }),
    seed: Type.String({
      description:
        "A seed, in the form of a string, that will be used to randomly generate account and transaction data, if this data is not specified using the `override_accounts` argument. If no seed is specified, the randomly generated data will be different each time.\n\nNote that transactions data is generated relative to the Item's creation date. Different Items created on different dates with the same seed for transactions data will have different dates for the transactions. The number of days between each transaction and the Item creation will remain constant. For example, an Item created on December 15 might show a transaction on December 14. An Item created on December 20, using the same seed, would show that same transaction occurring on December 19.",
    }),
    version: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The version of the password schema to use, possible values are 1 or 2. The default value is 2. You should only specify 1 if you know it is necessary for your test suite.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    description:
      'Custom test accounts are configured with a JSON configuration object formulated according to the schema below. All top level fields are optional. Sending an empty object as a configuration will result in an account configured with random balances and transaction history.',
  },
)

export type UserCustomPassword = Static<typeof UserCustomPasswordSchema>

export const UserPermissionRevokedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`USER_PERMISSION_REVOKED`' }),
    webhook_type: Type.String({ description: '`ITEM`' }),
  },
  {
    description:
      'The `USER_PERMISSION_REVOKED` webhook is fired when an end user has used either the [my.plaid.com portal](https://my.plaid.com) or the financial institution’s consent portal to revoke the permission that they previously granted to access an Item. Once access to an Item has been revoked, it cannot be restored. If the user subsequently returns to your application, a new Item must be created for the user.',
  },
)

export type UserPermissionRevokedWebhook = Static<typeof UserPermissionRevokedWebhookSchema>

export const VerificationExpiredWebhookSchema = Type.Object(
  {
    account_id: Type.String({
      description: 'The `account_id` of the account associated with the webhook',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: Type.String({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: Type.String({ description: '`AUTH`' }),
  },
  {
    description:
      'Fired when an Item was not verified via automated micro-deposits after seven days since the automated micro-deposit was made.',
  },
)

export type VerificationExpiredWebhook = Static<typeof VerificationExpiredWebhookSchema>

export const VerificationRefreshStatusSchema = Type.Union(
  [
    Type.Literal('VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED'),
    Type.Literal('VERIFICATION_REFRESH_SUCCESSFUL'),
    Type.Literal('VERIFICATION_REFRESH_NOT_FOUND'),
  ],
  {
    description:
      'The verification refresh status. One of the following:\n\n`"VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"VERIFICATION_REFRESH_SUCCESSFUL"` The income verification refresh was successful.\n`"VERIFICATION_REFRESH_NOT_FOUND"` No new data was found after the income verification refresh.',
  },
)

export type VerificationRefreshStatus = Static<typeof VerificationRefreshStatusSchema>

export const WalletBalanceSchema = Type.Object(
  {
    current: Type.Number({ description: 'The total amount of funds in the account' }),
    iso_currency_code: Type.String({ description: 'The ISO-4217 currency code of the balance' }),
  },
  { description: 'An object representing the e-wallet balance' },
)

export type WalletBalance = Static<typeof WalletBalanceSchema>

export const WalletNumbersSchema = Type.Object(
  {
    bacs: Type.Optional(RecipientBACSSchema),
    international: Type.Optional(NumbersInternationalIBANSchema),
  },
  { description: 'An object representing the e-wallet account numbers' },
)

export type WalletNumbers = Static<typeof WalletNumbersSchema>

export const WalletStatusSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('ACTIVE'), Type.Literal('CLOSED')],
  {
    description:
      'The status of the wallet.\n\n`UNKNOWN`: The wallet status is unknown.\n\n`ACTIVE`: The wallet is active and ready to send money to and receive money from.\n\n`CLOSED`: The wallet is closed. Any transactions made to or from this wallet will error.',
  },
)

export type WalletStatus = Static<typeof WalletStatusSchema>

export const WalletSchema = Type.Object(
  {
    balance: WalletBalanceSchema,
    numbers: WalletNumbersSchema,
    recipient_id: Type.Optional(
      Type.String({
        description: 'The ID of the recipient that corresponds to the e-wallet account numbers',
      }),
    ),
    status: WalletStatusSchema,
    wallet_id: Type.String({ description: 'A unique ID identifying the e-wallet' }),
  },
  { description: 'An object representing the e-wallet' },
)

export type Wallet = Static<typeof WalletSchema>

export const WalletISOCurrencyCodeSchema = Type.Union([Type.Literal('GBP'), Type.Literal('EUR')], {
  description: 'An ISO-4217 currency code, used with e-wallets and transactions.',
})

export type WalletISOCurrencyCode = Static<typeof WalletISOCurrencyCodeSchema>

export const WalletCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    iso_currency_code: WalletISOCurrencyCodeSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'WalletCreateRequest defines the request schema for `/wallet/create`' },
)

export type WalletCreateRequest = Static<typeof WalletCreateRequestSchema>

export const WalletCreateResponseSchema = Type.Intersect(
  [WalletSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  { description: 'WalletCreateResponse defines the response schema for `/wallet/create`' },
)

export type WalletCreateResponse = Static<typeof WalletCreateResponseSchema>

export const WalletGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    wallet_id: Type.String({ minLength: 1, description: 'The ID of the e-wallet' }),
  },
  { description: 'WalletGetRequest defines the request schema for `/wallet/get`' },
)

export type WalletGetRequest = Static<typeof WalletGetRequestSchema>

export const WalletGetResponseSchema = Type.Intersect(
  [WalletSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  { description: 'WalletGetResponse defines the response schema for `/wallet/get`' },
)

export type WalletGetResponse = Static<typeof WalletGetResponseSchema>

export const WalletListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description: 'The number of e-wallets to fetch',
        default: 10,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets starting from the most recent, and in descending order.',
      }),
    ),
    iso_currency_code: Type.Optional(WalletISOCurrencyCodeSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'WalletListRequest defines the request schema for `/wallet/list`' },
)

export type WalletListRequest = Static<typeof WalletListRequestSchema>

export const WalletListResponseSchema = Type.Object(
  {
    next_cursor: Type.Optional(
      Type.String({
        description:
          'Cursor used for fetching e-wallets created before the latest e-wallet provided in this response',
      }),
    ),
    request_id: RequestIDSchema,
    wallets: Type.Array(WalletSchema, { description: 'An array of e-wallets' }),
  },
  { description: 'WalletListResponse defines the response schema for `/wallet/list`' },
)

export type WalletListResponse = Static<typeof WalletListResponseSchema>

export const WalletTransactionAmountSchema = Type.Object(
  {
    iso_currency_code: WalletISOCurrencyCodeSchema,
    value: Type.Number({
      minimum: 1,
      description:
        'The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`.',
    }),
  },
  { description: 'The amount and currency of a transaction' },
)

export type WalletTransactionAmount = Static<typeof WalletTransactionAmountSchema>

export const WalletTransactionCounterpartyBACSSchema = Type.Intersect(
  [RecipientBACSSchema, Type.Any()],
  { description: "The account number and sort code of the counterparty's account" },
)

export type WalletTransactionCounterpartyBACS = Static<
  typeof WalletTransactionCounterpartyBACSSchema
>

export const WalletTransactionCounterpartyInternationalSchema = Type.Union([
  Type.Object(
    { iban: Type.Optional(NumbersIBANSchema) },
    { description: 'International Bank Account Number for a Wallet Transaction' },
  ),
  Type.Null(),
])

export type WalletTransactionCounterpartyInternational = Static<
  typeof WalletTransactionCounterpartyInternationalSchema
>

export const WalletTransactionCounterpartyNumbersSchema = Type.Object(
  {
    bacs: Type.Optional(WalletTransactionCounterpartyBACSSchema),
    international: Type.Optional(WalletTransactionCounterpartyInternationalSchema),
  },
  {
    description:
      "The counterparty's bank account numbers. Exactly one of IBAN or BACS data is required.",
  },
)

export type WalletTransactionCounterpartyNumbers = Static<
  typeof WalletTransactionCounterpartyNumbersSchema
>

export const WalletTransactionCounterpartySchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'The name of the counterparty' }),
    numbers: WalletTransactionCounterpartyNumbersSchema,
  },
  { description: "An object representing the e-wallet transaction's counterparty" },
)

export type WalletTransactionCounterparty = Static<typeof WalletTransactionCounterpartySchema>

export const WalletTransactionSchema = Type.Object(
  {
    amount: WalletTransactionAmountSchema,
    counterparty: WalletTransactionCounterpartySchema,
    created_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp when the transaction was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    last_status_update: Type.String({
      format: 'date-time',
      description:
        'The date and time of the last time the `status` was updated, in IS0 8601 format',
    }),
    payment_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The payment id that this transaction is associated with, if any. This is present only for transaction types `PIS_PAY_IN` and `REFUND`.',
        }),
        Type.Null(),
      ]),
    ),
    reference: Type.String({ description: 'A reference for the transaction' }),
    status: WalletTransactionStatusSchema,
    transaction_id: Type.String({ description: 'A unique ID identifying the transaction' }),
    type: Type.Union(
      [
        Type.Literal('BANK_TRANSFER'),
        Type.Literal('PAYOUT'),
        Type.Literal('PIS_PAY_IN'),
        Type.Literal('REFUND'),
        Type.Literal('FUNDS_SWEEP'),
      ],
      {
        description:
          "The type of the transaction. The supported transaction types that are returned are:\n`BANK_TRANSFER:` a transaction which credits an e-wallet through an external bank transfer.\n\n`PAYOUT:` a transaction which debits an e-wallet by disbursing funds to a counterparty.\n\n`PIS_PAY_IN:` a payment which credits an e-wallet through Plaid's Payment Initiation Services (PIS) APIs. For more information see the [Payment Initiation endpoints](https://plaid.com/docs/api/products/payment-initiation/).\n\n`REFUND:` a transaction which debits an e-wallet by refunding a previously initiated payment made through Plaid's [PIS APIs](https://plaid.com/docs/api/products/payment-initiation/).\n\n`FUNDS_SWEEP`: an automated transaction which debits funds from an e-wallet to a designated client-owned account.",
      },
    ),
    wallet_id: Type.String({
      description:
        'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
    }),
  },
  { description: 'The transaction details' },
)

export type WalletTransaction = Static<typeof WalletTransactionSchema>

export const WalletTransactionExecuteRequestSchema = Type.Object(
  {
    amount: WalletTransactionAmountSchema,
    client_id: Type.Optional(APIClientIDSchema),
    counterparty: WalletTransactionCounterpartySchema,
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    reference: Type.String({
      minLength: 6,
      maxLength: 18,
      description:
        'A reference for the transaction. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.\nEnsure that the `reference` field is unique for each transaction.',
    }),
    secret: Type.Optional(APISecretSchema),
    wallet_id: Type.String({ minLength: 1, description: 'The ID of the e-wallet to debit from' }),
  },
  {
    description:
      'WalletTransactionExecuteRequest defines the request schema for `/wallet/transaction/execute`',
  },
)

export type WalletTransactionExecuteRequest = Static<typeof WalletTransactionExecuteRequestSchema>

export const WalletTransactionExecuteResponseSchema = Type.Object(
  {
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
    transaction_id: Type.String({ description: 'A unique ID identifying the transaction' }),
  },
  {
    description:
      'WalletTransactionExecuteResponse defines the response schema for `/wallet/transaction/execute`',
  },
)

export type WalletTransactionExecuteResponse = Static<typeof WalletTransactionExecuteResponseSchema>

export const WalletTransactionGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    transaction_id: Type.String({
      minLength: 1,
      description: 'The ID of the transaction to fetch',
    }),
  },
  {
    description:
      'WalletTransactionGetRequest defines the request schema for `/wallet/transaction/get`',
  },
)

export type WalletTransactionGetRequest = Static<typeof WalletTransactionGetRequestSchema>

export const WalletTransactionGetResponseSchema = Type.Intersect(
  [WalletTransactionSchema, Type.Object({ request_id: Type.Optional(RequestIDSchema) })],
  {
    description:
      'WalletTransactionGetResponse defines the response schema for `/wallet/transaction/get`',
  },
)

export type WalletTransactionGetResponse = Static<typeof WalletTransactionGetResponseSchema>

export const WalletTransactionListRequestOptionsSchema = Type.Union([
  Type.Object(
    {
      end_time: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
        }),
      ),
      start_time: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
        }),
      ),
    },
    { description: 'Additional wallet transaction options' },
  ),
  Type.Null(),
])

export type WalletTransactionListRequestOptions = Static<
  typeof WalletTransactionListRequestOptionsSchema
>

export const WalletTransactionListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'The number of transactions to fetch',
        default: 10,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      }),
    ),
    options: Type.Optional(WalletTransactionListRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    wallet_id: Type.String({
      minLength: 1,
      description: 'The ID of the e-wallet to fetch transactions from',
    }),
  },
  {
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  },
)

export type WalletTransactionListRequest = Static<typeof WalletTransactionListRequestSchema>

export const WalletTransactionListResponseSchema = Type.Object(
  {
    next_cursor: Type.Optional(
      Type.String({
        description:
          'Cursor used for fetching transactions created before the latest transaction provided in this response',
      }),
    ),
    request_id: RequestIDSchema,
    transactions: Type.Array(WalletTransactionSchema, {
      description: 'An array of transactions of an e-wallet, associated with the given `wallet_id`',
    }),
  },
  {
    description:
      'WalletTransactionListResponse defines the response schema for `/wallet/transaction/list`',
  },
)

export type WalletTransactionListResponse = Static<typeof WalletTransactionListResponseSchema>

export const WalletTransactionStatusUpdateWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    new_status: WalletTransactionStatusSchema,
    old_status: WalletTransactionStatusSchema,
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
    }),
    transaction_id: Type.String({
      description: 'The `transaction_id` for the wallet transaction being updated',
    }),
    webhook_code: Type.String({ description: '`WALLET_TRANSACTION_STATUS_UPDATE`' }),
    webhook_type: Type.String({ description: '`WALLET`' }),
  },
  { description: 'Fired when the status of a wallet transaction has changed.' },
)

export type WalletTransactionStatusUpdateWebhook = Static<
  typeof WalletTransactionStatusUpdateWebhookSchema
>

export const WalletTransactionsListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'The number of transactions to fetch',
        default: 10,
      }),
    ),
    cursor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      }),
    ),
    options: Type.Optional(WalletTransactionListRequestOptionsSchema),
    secret: Type.Optional(APISecretSchema),
    wallet_id: Type.String({
      minLength: 1,
      description: 'The ID of the e-wallet to fetch transactions from',
    }),
  },
  {
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  },
)

export type WalletTransactionsListRequest = Static<typeof WalletTransactionsListRequestSchema>

export const WatchlistScreeningEntityCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    search_terms: EntityWatchlistSearchTermsSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for creating an entity screening review' },
)

export type WatchlistScreeningEntityCreateRequest = Static<
  typeof WatchlistScreeningEntityCreateRequestSchema
>

export const WatchlistScreeningEntityCreateResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  },
)

export type WatchlistScreeningEntityCreateResponse = Static<
  typeof WatchlistScreeningEntityCreateResponseSchema
>

export const WatchlistScreeningEntityGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an entity watchlist screening' },
)

export type WatchlistScreeningEntityGetRequest = Static<
  typeof WatchlistScreeningEntityGetRequestSchema
>

export const WatchlistScreeningEntityGetResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  },
)

export type WatchlistScreeningEntityGetResponse = Static<
  typeof WatchlistScreeningEntityGetResponseSchema
>

export const WatchlistScreeningEntityHistoryListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing changes to entity watchlist screenings' },
)

export type WatchlistScreeningEntityHistoryListRequest = Static<
  typeof WatchlistScreeningEntityHistoryListRequestSchema
>

export const WatchlistScreeningEntityHistoryListResponseSchema = Type.Object(
  {
    entity_watchlist_screenings: Type.Array(EntityWatchlistScreeningSchema, {
      description: 'List of entity watchlist screening',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screenings' },
)

export type WatchlistScreeningEntityHistoryListResponse = Static<
  typeof WatchlistScreeningEntityHistoryListResponseSchema
>

export const WatchlistScreeningEntityHitListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing hits for an entity watchlist screening' },
)

export type WatchlistScreeningEntityHitListRequest = Static<
  typeof WatchlistScreeningEntityHitListRequestSchema
>

export const WatchlistScreeningEntityHitListResponseSchema = Type.Object(
  {
    entity_watchlist_screening_hits: Type.Array(EntityWatchlistScreeningHitSchema, {
      description: 'List of entity watchlist screening hits',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening hits' },
)

export type WatchlistScreeningEntityHitListResponse = Static<
  typeof WatchlistScreeningEntityHitListResponseSchema
>

export const WatchlistScreeningEntityListRequestSchema = Type.Object(
  {
    assignee: Type.Optional(DashboardUserIDSchema),
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    cursor: Type.Optional(CursorSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: Type.Optional(APISecretSchema),
    status: Type.Optional(WatchlistScreeningStatusSchema),
  },
  { description: 'Request input for listing entity watchlist screenings' },
)

export type WatchlistScreeningEntityListRequest = Static<
  typeof WatchlistScreeningEntityListRequestSchema
>

export const WatchlistScreeningEntityListResponseSchema = Type.Object(
  {
    entity_watchlist_screenings: Type.Array(EntityWatchlistScreeningSchema, {
      description: 'List of entity watchlist screening',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screenings' },
)

export type WatchlistScreeningEntityListResponse = Static<
  typeof WatchlistScreeningEntityListResponseSchema
>

export const WatchlistScreeningEntityProgramGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an entity watchlist program' },
)

export type WatchlistScreeningEntityProgramGetRequest = Static<
  typeof WatchlistScreeningEntityProgramGetRequestSchema
>

export const WatchlistScreeningEntityProgramGetResponseSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: Type.Boolean({
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
      examples: [true],
    }),
    lists_enabled: Type.Array(EntityWatchlistCodeSchema, {
      uniqueItems: true,
      description: 'Watchlists enabled for the associated program',
      examples: [['EU_CON']],
    }),
    name: EntityWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  },
)

export type WatchlistScreeningEntityProgramGetResponse = Static<
  typeof WatchlistScreeningEntityProgramGetResponseSchema
>

export const WatchlistScreeningEntityProgramListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing entity watchlist screening programs' },
)

export type WatchlistScreeningEntityProgramListRequest = Static<
  typeof WatchlistScreeningEntityProgramListRequestSchema
>

export const WatchlistScreeningEntityProgramListResponseSchema = Type.Object(
  {
    entity_watchlist_programs: Type.Array(EntityWatchlistProgramSchema, {
      description: 'List of entity watchlist screening programs',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening programs' },
)

export type WatchlistScreeningEntityProgramListResponse = Static<
  typeof WatchlistScreeningEntityProgramListResponseSchema
>

export const WatchlistScreeningEntityReviewCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    comment: Type.Optional(ReviewCommentSchema),
    confirmed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for creating a review for an entity screening' },
)

export type WatchlistScreeningEntityReviewCreateRequest = Static<
  typeof WatchlistScreeningEntityReviewCreateRequestSchema
>

export const WatchlistScreeningEntityReviewCreateResponseSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: EntityWatchlistScreeningReviewIDSchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export type WatchlistScreeningEntityReviewCreateResponse = Static<
  typeof WatchlistScreeningEntityReviewCreateResponseSchema
>

export const WatchlistScreeningEntityReviewListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing reviews for an entity watchlist screening' },
)

export type WatchlistScreeningEntityReviewListRequest = Static<
  typeof WatchlistScreeningEntityReviewListRequestSchema
>

export const WatchlistScreeningEntityReviewListResponseSchema = Type.Object(
  {
    entity_watchlist_screening_reviews: Type.Array(EntityWatchlistScreeningReviewSchema, {
      description: 'List of entity watchlist screening reviews',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening reviews' },
)

export type WatchlistScreeningEntityReviewListResponse = Static<
  typeof WatchlistScreeningEntityReviewListResponseSchema
>

export const WatchlistScreeningEntityUpdateRequestResettableFieldSchema = Type.Literal('assignee', {
  description: 'The name of a field that can be reset back to null',
})

export type WatchlistScreeningEntityUpdateRequestResettableField = Static<
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldSchema
>

export const WatchlistScreeningEntityUpdateRequestResettableFieldListSchema = Type.Union([
  Type.Array(WatchlistScreeningEntityUpdateRequestResettableFieldSchema, {
    description: 'A list of fields to reset back to null',
  }),
  Type.Null(),
])

export type WatchlistScreeningEntityUpdateRequestResettableFieldList = Static<
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldListSchema
>

export const WatchlistScreeningEntityUpdateRequestSchema = Type.Object(
  {
    assignee: Type.Optional(DashboardUserIDSchema),
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    reset_fields: Type.Optional(WatchlistScreeningEntityUpdateRequestResettableFieldListSchema),
    search_terms: Type.Optional(UpdateEntityScreeningRequestSearchTermsSchema),
    secret: Type.Optional(APISecretSchema),
    status: Type.Optional(WatchlistScreeningStatusSchema),
  },
  { description: 'Request input for editing an entity watchlist screening' },
)

export type WatchlistScreeningEntityUpdateRequest = Static<
  typeof WatchlistScreeningEntityUpdateRequestSchema
>

export const WatchlistScreeningEntityUpdateResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  },
)

export type WatchlistScreeningEntityUpdateResponse = Static<
  typeof WatchlistScreeningEntityUpdateResponseSchema
>

export const WatchlistScreeningHitIDSchema = Type.String({
  description: 'ID of the associated screening hit.',
  examples: ['scrhit_52xR9LKo77r1Np'],
})

export type WatchlistScreeningHitID = Static<typeof WatchlistScreeningHitIDSchema>

export const WatchlistScreeningHitSchema = Type.Object(
  {
    analysis: Type.Optional(ScreeningHitAnalysisSchema),
    data: Type.Optional(ScreeningHitDataSchema),
    first_active: TimestampSchema,
    historical_since: TimestampNullableSchema,
    id: WatchlistScreeningHitIDSchema,
    inactive_since: TimestampNullableSchema,
    list_code: IndividualWatchlistCodeSchema,
    plaid_uid: InternalUIDSchema,
    review_status: WatchlistScreeningHitStatusSchema,
    source_uid: SourceUIDSchema,
  },
  {
    description:
      'Data from a government watchlist or PEP list that has been attached to the screening.',
  },
)

export type WatchlistScreeningHit = Static<typeof WatchlistScreeningHitSchema>

export const WatchlistScreeningIndividualIDSchema = Type.String({
  description: 'ID of the associated screening.',
  examples: ['scr_52xR9LKo77r1Np'],
})

export type WatchlistScreeningIndividualID = Static<typeof WatchlistScreeningIndividualIDSchema>

export const WatchlistScreeningSearchTermsSchema = Type.Object(
  {
    country: GenericCountryCodeNullableSchema,
    date_of_birth: ISO8601DateNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    legal_name: WatchlistScreeningIndividualNameSchema,
    version: Type.Number({
      description:
        'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
      examples: [1],
    }),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Search terms for creating an individual watchlist screening' },
)

export type WatchlistScreeningSearchTerms = Static<typeof WatchlistScreeningSearchTermsSchema>

export const WatchlistScreeningIndividualSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  },
)

export type WatchlistScreeningIndividual = Static<typeof WatchlistScreeningIndividualSchema>

export const WatchlistScreeningRequestSearchTermsSchema = Type.Object(
  {
    country: Type.Optional(GenericCountryCodeSchema),
    date_of_birth: Type.Optional(ISO8601DateSchema),
    document_number: Type.Optional(WatchlistScreeningDocumentValueSchema),
    legal_name: WatchlistScreeningIndividualNameSchema,
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Search inputs for creating a watchlist screening' },
)

export type WatchlistScreeningRequestSearchTerms = Static<
  typeof WatchlistScreeningRequestSearchTermsSchema
>

export const WatchlistScreeningIndividualCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    search_terms: WatchlistScreeningRequestSearchTermsSchema,
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for creating an individual watchlist screening' },
)

export type WatchlistScreeningIndividualCreateRequest = Static<
  typeof WatchlistScreeningIndividualCreateRequestSchema
>

export const WatchlistScreeningIndividualCreateResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  },
)

export type WatchlistScreeningIndividualCreateResponse = Static<
  typeof WatchlistScreeningIndividualCreateResponseSchema
>

export const WatchlistScreeningIndividualGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for fetching an individual watchlist screening' },
)

export type WatchlistScreeningIndividualGetRequest = Static<
  typeof WatchlistScreeningIndividualGetRequestSchema
>

export const WatchlistScreeningIndividualGetResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  },
)

export type WatchlistScreeningIndividualGetResponse = Static<
  typeof WatchlistScreeningIndividualGetResponseSchema
>

export const WatchlistScreeningIndividualHistoryListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing changes to watchlist screenings for individuals' },
)

export type WatchlistScreeningIndividualHistoryListRequest = Static<
  typeof WatchlistScreeningIndividualHistoryListRequestSchema
>

export const WatchlistScreeningIndividualHistoryListResponseSchema = Type.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: Type.Array(WatchlistScreeningIndividualSchema, {
      description: 'List of individual watchlist screenings',
    }),
  },
  { description: 'Paginated list of individual watchlist screenings.' },
)

export type WatchlistScreeningIndividualHistoryListResponse = Static<
  typeof WatchlistScreeningIndividualHistoryListResponseSchema
>

export const WatchlistScreeningIndividualHitListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing hits for an individual watchlist screening' },
)

export type WatchlistScreeningIndividualHitListRequest = Static<
  typeof WatchlistScreeningIndividualHitListRequestSchema
>

export const WatchlistScreeningIndividualHitListResponseSchema = Type.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_hits: Type.Array(WatchlistScreeningHitSchema, {
      description: 'List of individual watchlist screening hits',
    }),
  },
  { description: 'Paginated list of individual watchlist screening hits' },
)

export type WatchlistScreeningIndividualHitListResponse = Static<
  typeof WatchlistScreeningIndividualHitListResponseSchema
>

export const WatchlistScreeningIndividualListRequestSchema = Type.Object(
  {
    assignee: Type.Optional(DashboardUserIDSchema),
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
    status: Type.Optional(WatchlistScreeningStatusSchema),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Request input for listinging watchlist screenings for individuals' },
)

export type WatchlistScreeningIndividualListRequest = Static<
  typeof WatchlistScreeningIndividualListRequestSchema
>

export const WatchlistScreeningIndividualListResponseSchema = Type.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: Type.Array(WatchlistScreeningIndividualSchema, {
      description: 'List of individual watchlist screenings',
    }),
  },
  { description: 'Paginated list of individual watchlist screenings.' },
)

export type WatchlistScreeningIndividualListResponse = Static<
  typeof WatchlistScreeningIndividualListResponseSchema
>

export const WatchlistScreeningIndividualProgramGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    secret: Type.Optional(APISecretSchema),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Request input for fetching an individual watchlist program' },
)

export type WatchlistScreeningIndividualProgramGetRequest = Static<
  typeof WatchlistScreeningIndividualProgramGetRequestSchema
>

export const WatchlistScreeningIndividualProgramGetResponseSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: Type.Boolean({
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
      examples: [true],
    }),
    lists_enabled: Type.Array(IndividualWatchlistCodeSchema, {
      uniqueItems: true,
      description: 'Watchlists enabled for the associated program',
      examples: [['US_SDN']],
    }),
    name: IndividualWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  },
)

export type WatchlistScreeningIndividualProgramGetResponse = Static<
  typeof WatchlistScreeningIndividualProgramGetResponseSchema
>

export const WatchlistScreeningIndividualProgramListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
  },
  { description: 'Request input for listing watchlist screening programs for individuals' },
)

export type WatchlistScreeningIndividualProgramListRequest = Static<
  typeof WatchlistScreeningIndividualProgramListRequestSchema
>

export const WatchlistScreeningIndividualProgramListResponseSchema = Type.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_programs: Type.Array(IndividualWatchlistProgramSchema, {
      description: 'List of individual watchlist screening programs',
    }),
  },
  { description: 'Paginated list of individual watchlist screening programs' },
)

export type WatchlistScreeningIndividualProgramListResponse = Static<
  typeof WatchlistScreeningIndividualProgramListResponseSchema
>

export const WatchlistScreeningIndividualReviewCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    comment: Type.Optional(ReviewCommentSchema),
    confirmed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    secret: Type.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for creating a screening review' },
)

export type WatchlistScreeningIndividualReviewCreateRequest = Static<
  typeof WatchlistScreeningIndividualReviewCreateRequestSchema
>

export const WatchlistScreeningReviewIDSchema = Type.String({
  description: 'ID of the associated review.',
  examples: ['rev_aCLNRxK3UVzn2r'],
})

export type WatchlistScreeningReviewID = Static<typeof WatchlistScreeningReviewIDSchema>

export const WatchlistScreeningIndividualReviewCreateResponseSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: WatchlistScreeningReviewIDSchema,
    request_id: RequestIDSchema,
  },
  {
    description:
      'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export type WatchlistScreeningIndividualReviewCreateResponse = Static<
  typeof WatchlistScreeningIndividualReviewCreateResponseSchema
>

export const WatchlistScreeningIndividualReviewListRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    cursor: Type.Optional(CursorSchema),
    secret: Type.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing reviews for an individual watchlist screening' },
)

export type WatchlistScreeningIndividualReviewListRequest = Static<
  typeof WatchlistScreeningIndividualReviewListRequestSchema
>

export const WatchlistScreeningReviewSchema = Type.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: Type.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: WatchlistScreeningReviewIDSchema,
  },
  {
    description:
      'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export type WatchlistScreeningReview = Static<typeof WatchlistScreeningReviewSchema>

export const WatchlistScreeningIndividualReviewListResponseSchema = Type.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_reviews: Type.Array(WatchlistScreeningReviewSchema, {
      description: 'List of screening reviews',
    }),
  },
  { description: 'Paginated list of screening reviews' },
)

export type WatchlistScreeningIndividualReviewListResponse = Static<
  typeof WatchlistScreeningIndividualReviewListResponseSchema
>

export const WatchlistScreeningIndividualUpdateRequestResettableFieldSchema = Type.Literal(
  'assignee',
  { description: 'The name of a field that can be reset back to null' },
)

export type WatchlistScreeningIndividualUpdateRequestResettableField = Static<
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldSchema
>

export const WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema = Type.Union([
  Type.Array(WatchlistScreeningIndividualUpdateRequestResettableFieldSchema, {
    description: 'A list of fields to reset back to null',
  }),
  Type.Null(),
])

export type WatchlistScreeningIndividualUpdateRequestResettableFieldList = Static<
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema
>

export const WatchlistScreeningIndividualUpdateRequestSchema = Type.Object(
  {
    assignee: Type.Optional(DashboardUserIDSchema),
    client_id: Type.Optional(APIClientIDSchema),
    client_user_id: Type.Optional(ClientUserIDSchema),
    reset_fields: Type.Optional(WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema),
    search_terms: Type.Optional(UpdateIndividualScreeningRequestSearchTermsSchema),
    secret: Type.Optional(APISecretSchema),
    status: Type.Optional(WatchlistScreeningStatusSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for editing an individual watchlist screening' },
)

export type WatchlistScreeningIndividualUpdateRequest = Static<
  typeof WatchlistScreeningIndividualUpdateRequestSchema
>

export const WatchlistScreeningIndividualUpdateResponseSchema = Type.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  },
)

export type WatchlistScreeningIndividualUpdateResponse = Static<
  typeof WatchlistScreeningIndividualUpdateResponseSchema
>

export const WebhookUpdateAcknowledgedWebhookSchema = Type.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: Type.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_webhook_url: Type.String({ description: 'The new webhook URL' }),
    webhook_code: Type.String({ description: '`WEBHOOK_UPDATE_ACKNOWLEDGED`' }),
    webhook_type: Type.String({ description: '`ITEM`' }),
  },
  {
    description:
      "Fired when an Item's webhook is updated. This will be sent to the newly specified webhook.",
  },
)

export type WebhookUpdateAcknowledgedWebhook = Static<typeof WebhookUpdateAcknowledgedWebhookSchema>

export const WebhookVerificationKeyGetRequestSchema = Type.Object(
  {
    client_id: Type.Optional(APIClientIDSchema),
    key_id: Type.String({ description: 'The key ID ( `kid` ) from the JWT header.' }),
    secret: Type.Optional(APISecretSchema),
  },
  {
    description:
      'WebhookVerificationKeyGetRequest defines the request schema for `/webhook_verification_key/get`',
  },
)

export type WebhookVerificationKeyGetRequest = Static<typeof WebhookVerificationKeyGetRequestSchema>

export const WebhookVerificationKeyGetResponseSchema = Type.Object(
  { key: JWKPublicKeySchema, request_id: RequestIDSchema },
  {
    description:
      'WebhookVerificationKeyGetResponse defines the response schema for `/webhook_verification_key/get`',
  },
)

export type WebhookVerificationKeyGetResponse = Static<
  typeof WebhookVerificationKeyGetResponseSchema
>

export const ClientIdSecurityScheme = { in: 'header', name: 'PLAID-CLIENT-ID', type: 'apiKey' }
export const PlaidVersionSecurityScheme = { in: 'header', name: 'Plaid-Version', type: 'apiKey' }
export const SecretSecurityScheme = { in: 'header', name: 'PLAID-SECRET', type: 'apiKey' }
