import { t } from 'elysia'

export const ACHClassSchema = t.UnionEnum(['ccd', 'ppd', 'tel', 'web'], {
  title: 'ACHClass',
  description:
    'Specifies the use case of the transfer. Required for transfers on an ACH network.\n\n`"ccd"` - Corporate Credit or Debit - fund transfer between two corporate bank accounts\n\n`"ppd"` - Prearranged Payment or Deposit - the transfer is part of a pre-existing relationship with a consumer, eg. bill payment\n\n`"tel"` - Telephone-Initiated Entry\n\n`"web"` - Internet-Initiated Entry - debits from a consumer’s account where their authorization is obtained over the Internet',
  default: undefined,
})

export const APIClientIDSchema = t.String({
  title: 'ClientID',
  description:
    'Your Plaid API `client_id`. The `client_id` is required and may be provided either in the `PLAID-CLIENT-ID` header or as part of a request body.',
})

export const APISecretSchema = t.String({
  title: 'APISecret',
  description:
    'Your Plaid API `secret`. The `secret` is required and may be provided either in the `PLAID-SECRET` header or as part of a request body.',
})

export const APRSchema = t.Object(
  {
    apr_percentage: t.Number({
      format: 'double',
      description: 'Annual Percentage Rate applied.\n',
    }),
    apr_type: t.UnionEnum(['balance_transfer_apr', 'cash_apr', 'purchase_apr', 'special'], {
      description: 'The type of balance to which the APR applies.',
      default: undefined,
    }),
    balance_subject_to_apr: t.Union([
      t.Number({
        format: 'double',
        description:
          'Amount of money that is subjected to the APR if a balance was carried beyond payment due date. How it is calculated can vary by card issuer. It is often calculated as an average daily balance.',
      }),
      t.Null(),
    ]),
    interest_charge_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'Amount of money charged due to interest from last statement.',
      }),
      t.Null(),
    ]),
  },
  { title: 'APR', description: 'Information about the APR on the account.' },
)

export const AccessTokenSchema = t.String({
  title: 'AccessToken',
  description: 'The access token associated with the Item data is being requested for.',
})

export const AccessTokenNullableSchema = t.Union([
  t.String({
    description: 'The access token associated with the Item data is being requested for.',
  }),
  t.Null(),
])

export const AccountProductAccessSchema = t.Object(
  {
    account_data: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow the application to access account data. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    statements: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow the application to access bank statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    tax_documents: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow the application to access tax documents. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Allow the application to access specific products on this account' },
)

export const AccountProductAccessNullableSchema = t.Union([
  t.Intersect([AccountProductAccessSchema, t.Object({})], {
    description: 'Allow the application to access specific products on this account',
  }),
  t.Null(),
])

export const AccountAccessSchema = t.Object(
  {
    account_product_access: t.Optional(AccountProductAccessNullableSchema),
    authorized: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow the application to see this account (and associated details, including balance) in the list of accounts  If unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    unique_id: t.String({
      description:
        'The unique account identifier for this account. This value must match that returned by the data access API for this account.',
    }),
  },
  {
    description:
      'Allow or disallow product access by account. Unlisted (e.g. missing) accounts will be considered `new_accounts`.',
  },
)

export const AccountBalanceSchema = t.Object(
  {
    available: t.Union([
      t.Number({
        format: 'double',
        description:
          'The amount of funds available to be withdrawn from the account, as determined by the financial institution.\n\nFor `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows.\n\nFor `depository`-type accounts, the `available` balance typically equals the `current` balance less any pending outflows plus any pending inflows. For `depository`-type accounts, the `available` balance does not include the overdraft limit.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the `available` balance is the total cash available to withdraw as presented by the institution.\n\nNote that not all institutions calculate the `available`  balance. In the event that `available` balance is unavailable, Plaid will return an `available` balance value of `null`.\n\nAvailable balance may be cached and is not guaranteed to be up-to-date in realtime unless the value was returned by `/accounts/balance/get`.\n\nIf `current` is `null` this field is guaranteed not to be `null`.',
      }),
      t.Null(),
    ]),
    current: t.Union([
      t.Number({
        format: 'double',
        description:
          "The total amount of funds in or owed by the account.\n\nFor `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder.\n\nFor `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case of student loan accounts at Sallie Mae (`ins_116944`). For Sallie Mae student loans, the account's balance includes both principal and any outstanding interest.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the current balance is the total value of assets as presented by the institution.\n\nNote that balance information may be cached unless the value was returned by `/accounts/balance/get`; if the Item is enabled for Transactions, the balance will be at least as recent as the most recent Transaction update. If you require realtime balance information, use the `available` balance as provided by `/accounts/balance/get`.\n\nWhen returned by `/accounts/balance/get`, this field may be `null`. When this happens, `available` is guaranteed not to be `null`.",
      }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    last_updated_datetime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time that the balance for the given account has been updated\n\nThis is currently only provided when the `min_last_updated_datetime` is passed when calling `/accounts/balance/get` for `ins_128026` (Capital One).',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Union([
      t.Number({
        format: 'double',
        description:
          'For `credit`-type accounts, this represents the credit limit.\n\nFor `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe.\n\nIn North America, this field is typically only available for `credit`-type accounts.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'AccountBalance',
    description:
      'A set of fields describing the balance for an account. Balance information may be cached unless the balance object was returned by `/accounts/balance/get`.',
  },
)

export const AccountSubtypeSchema = t.Union([
  t.Union(
    [
      t.Literal('401a'),
      t.Literal('401k'),
      t.Literal('403B'),
      t.Literal('457b'),
      t.Literal('529'),
      t.Literal('brokerage'),
      t.Literal('cash isa'),
      t.Literal('crypto exchange'),
      t.Literal('education savings account'),
      t.Literal('ebt'),
      t.Literal('fixed annuity'),
      t.Literal('gic'),
      t.Literal('health reimbursement arrangement'),
      t.Literal('hsa'),
      t.Literal('isa'),
      t.Literal('ira'),
      t.Literal('lif'),
      t.Literal('life insurance'),
      t.Literal('lira'),
      t.Literal('lrif'),
      t.Literal('lrsp'),
      t.Literal('non-custodial wallet'),
      t.Literal('non-taxable brokerage account'),
      t.Literal('other'),
      t.Literal('other insurance'),
      t.Literal('other annuity'),
      t.Literal('prif'),
      t.Literal('rdsp'),
      t.Literal('resp'),
      t.Literal('rlif'),
      t.Literal('rrif'),
      t.Literal('pension'),
      t.Literal('profit sharing plan'),
      t.Literal('retirement'),
      t.Literal('roth'),
      t.Literal('roth 401k'),
      t.Literal('rrsp'),
      t.Literal('sep ira'),
      t.Literal('simple ira'),
      t.Literal('sipp'),
      t.Literal('stock plan'),
      t.Literal('thrift savings plan'),
      t.Literal('tfsa'),
      t.Literal('trust'),
      t.Literal('ugma'),
      t.Literal('utma'),
      t.Literal('variable annuity'),
      t.Literal('credit card'),
      t.Literal('paypal'),
      t.Literal('cd'),
      t.Literal('checking'),
      t.Literal('savings'),
      t.Literal('money market'),
      t.Literal('prepaid'),
      t.Literal('auto'),
      t.Literal('business'),
      t.Literal('commercial'),
      t.Literal('construction'),
      t.Literal('consumer'),
      t.Literal('home equity'),
      t.Literal('loan'),
      t.Literal('mortgage'),
      t.Literal('overdraft'),
      t.Literal('line of credit'),
      t.Literal('student'),
      t.Literal('cash management'),
      t.Literal('keogh'),
      t.Literal('mutual fund'),
      t.Literal('recurring'),
      t.Literal('rewards'),
      t.Literal('safe deposit'),
      t.Literal('sarsep'),
      t.Literal('payroll'),
      t.Null(),
    ],
    {
      title: 'AccountSubtype',
      description:
        'See the [Account type schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full listing of account types and corresponding subtypes.',
    },
  ),
  t.Null(),
])

export const AccountTypeSchema = t.UnionEnum(
  ['investment', 'credit', 'depository', 'loan', 'brokerage', 'other'],
  {
    title: 'AccountType',
    description:
      '`investment:` Investment account. In API versions 2018-05-22 and earlier, this type is called `brokerage` instead.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
    default: undefined,
  },
)

export const AccountBaseSchema = t.Object(
  {
    account_id: t.String({
      description:
        "Plaid’s unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the account.\n\nThe `account_id` can also change if the `access_token` is deleted and the same credentials that were used to generate that `access_token` are used to generate a new `access_token` on a later date. In that case, the new `account_id` will be different from the old `account_id`.\n\nIf an account with a specific `account_id` disappears instead of changing, the account is likely closed. Closed accounts are not returned by the Plaid API.\n\nLike all Plaid identifiers, the `account_id` is case sensitive.",
    }),
    balances: AccountBalanceSchema,
    mask: t.Union([
      t.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
      t.Null(),
    ]),
    name: t.String({
      description:
        'The name of the account, either assigned by the user or by the financial institution itself',
    }),
    official_name: t.Union([
      t.String({
        description: 'The official name of the account as given by the financial institution',
      }),
      t.Null(),
    ]),
    persistent_account_id: t.Optional(
      t.String({
        description:
          'A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This is currently an opt-in field and only supported for Chase Items.',
      }),
    ),
    subtype: AccountSubtypeSchema,
    type: AccountTypeSchema,
    verification_status: t.Optional(
      t.UnionEnum(
        [
          'automatically_verified',
          'pending_automatic_verification',
          'pending_manual_verification',
          'manually_verified',
          'verification_expired',
          'verification_failed',
        ],
        {
          description:
            'The current verification status of an Auth Item initiated through Automated or Manual micro-deposits.  Returned for Auth Items only.\n\n`pending_automatic_verification`: The Item is pending automatic verification\n\n`pending_manual_verification`: The Item is pending manual micro-deposit verification. Items remain in this state until the user successfully verifies the two amounts.\n\n`automatically_verified`: The Item has successfully been automatically verified\t\n\n`manually_verified`: The Item has successfully been manually verified\n\n`verification_expired`: Plaid was unable to automatically verify the deposit within 7 calendar days and will no longer attempt to validate the Item. Users may retry by submitting their information again through Link.\n\n`verification_failed`: The Item failed manual micro-deposit verification because the user exhausted all 3 verification attempts. Users may retry by submitting their information again through Link.\t\n\t',
          default: undefined,
        },
      ),
    ),
  },
  { title: 'Account', description: 'A single account at a financial institution.' },
)

export const HistoricalBalanceSchema = t.Object(
  {
    current: t.Number({
      format: 'double',
      description:
        'The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction.\n\nIf the account has any pending transactions, historical balance amounts on or after the date of the earliest pending transaction may differ if retrieved in subsequent Asset Reports as a result of those pending transactions posting.',
    }),
    date: t.Date({
      description:
        'The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD)',
    }),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'HistoricalBalance',
    description: 'An object representing a balance held by an account in the past',
  },
)

export const AddressDataSchema = t.Object(
  {
    city: t.Union([t.String({ description: 'The full city name' }), t.Null()]),
    country: t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code' }), t.Null()]),
    postal_code: t.Union([
      t.String({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
      t.Null(),
    ]),
    region: t.Union([
      t.String({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      }),
      t.Null(),
    ]),
    street: t.String({
      description: 'The full street address\nExample: `"564 Main Street, APT 15"`',
    }),
  },
  { title: 'AddressData', description: 'Data about the components comprising an address.' },
)

export const AddressSchema = t.Object(
  {
    data: AddressDataSchema,
    primary: t.Optional(
      t.Boolean({
        description: 'When `true`, identifies the address as the primary address on an account.',
      }),
    ),
  },
  { title: 'Address', description: 'A physical mailing address.' },
)

export const EmailSchema = t.Object(
  {
    data: t.String({ description: 'The email address.' }),
    primary: t.Boolean({
      description: 'When `true`, identifies the email address as the primary email on an account.',
    }),
    type: t.UnionEnum(['primary', 'secondary', 'other'], {
      description: 'The type of email account as described by the financial institution.',
      default: undefined,
    }),
  },
  { title: 'Email', description: 'An object representing an email address' },
)

export const PhoneNumberSchema = t.Object(
  {
    data: t.String({ description: 'The phone number.' }),
    primary: t.Boolean({
      description: 'When `true`, identifies the phone number as the primary number on an account.',
    }),
    type: t.UnionEnum(['home', 'work', 'office', 'mobile', 'mobile1', 'other'], {
      description: 'The type of phone number.',
      default: undefined,
    }),
  },
  { title: 'PhoneNumber', description: 'A phone number' },
)

export const OwnerSchema = t.Object(
  {
    addresses: t.Array(AddressSchema, {
      description:
        'Data about the various addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
    emails: t.Array(EmailSchema, {
      description:
        'A list of email addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
    names: t.Array(t.String(), {
      description:
        "A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders.\n\nIf an Item contains multiple accounts with different owner names, some institutions will report all names associated with the Item in each account's `names` array.",
    }),
    phone_numbers: t.Array(PhoneNumberSchema, {
      description:
        'A list of phone numbers associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
    }),
  },
  {
    title: 'Owner',
    description:
      'Data returned from the financial institution about the owner or owners of an account. Only the `names` array must be non-empty.',
  },
)

export const OwnershipTypeSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('individual'),
      t.Literal('joint'),
      t.Literal('association'),
      t.Literal('trust'),
    ],
    {
      description:
        'How an asset is owned.\n\n`association`: Ownership by a corporation, partnership, or unincorporated association, including for-profit and not-for-profit organizations.\n`individual`: Ownership by an individual.\n`joint`: Joint ownership by multiple parties.\n`trust`: Ownership by a revocable or irrevocable trust.',
    },
  ),
  t.Null(),
])

export const LocationSchema = t.Object(
  {
    address: t.Union([
      t.String({ description: 'The street address where the transaction occurred.' }),
      t.Null(),
    ]),
    city: t.Union([
      t.String({ description: 'The city where the transaction occurred.' }),
      t.Null(),
    ]),
    country: t.Union([
      t.String({
        description: 'The ISO 3166-1 alpha-2 country code where the transaction occurred.',
      }),
      t.Null(),
    ]),
    lat: t.Union([
      t.Number({ format: 'double', description: 'The latitude where the transaction occurred.' }),
      t.Null(),
    ]),
    lon: t.Union([
      t.Number({ format: 'double', description: 'The longitude where the transaction occurred.' }),
      t.Null(),
    ]),
    postal_code: t.Union([
      t.String({
        description:
          'The postal code where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
      t.Null(),
    ]),
    region: t.Union([
      t.String({
        description:
          'The region or state where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `state`.',
      }),
      t.Null(),
    ]),
    store_number: t.Union([
      t.String({
        description: 'The merchant defined store number where the transaction occurred.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Transaction Location',
    description: 'A representation of where a transaction took place',
  },
)

export const PaymentMetaSchema = t.Object(
  {
    by_order_of: t.Union([
      t.String({
        description:
          'The party initiating a wire transfer. Will be `null` if the transaction is not a wire transfer.',
      }),
      t.Null(),
    ]),
    payee: t.Union([
      t.String({ description: 'For transfers, the party that is receiving the transaction.' }),
      t.Null(),
    ]),
    payer: t.Union([
      t.String({ description: 'For transfers, the party that is paying the transaction.' }),
      t.Null(),
    ]),
    payment_method: t.Union([
      t.String({ description: "The type of transfer, e.g. 'ACH'" }),
      t.Null(),
    ]),
    payment_processor: t.Union([
      t.String({ description: 'The name of the payment processor' }),
      t.Null(),
    ]),
    ppd_id: t.Union([t.String({ description: 'The ACH PPD ID for the payer.' }), t.Null()]),
    reason: t.Union([
      t.String({ description: 'The payer-supplied description of the transfer.' }),
      t.Null(),
    ]),
    reference_number: t.Union([
      t.String({
        description: 'The transaction reference number supplied by the financial institution.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'PaymentMeta',
    description:
      'Transaction information specific to inter-bank transfers. If the transaction was not an inter-bank transfer, all fields will be `null`.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, the `payment_meta` key will always appear, but no data elements are guaranteed. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  },
)

export const TransactionBaseSchema = t.Object(
  {
    account_id: t.String({
      description: 'The ID of the account in which this transaction occurred.',
    }),
    account_owner: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts.',
        }),
        t.Null(),
      ]),
    ),
    amount: t.Number({
      format: 'double',
      description:
        "The settled value of the transaction, denominated in the transactions's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
    }),
    category: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
        }),
        t.Null(),
      ]),
    ),
    category_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
        }),
        t.Null(),
      ]),
    ),
    check_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        t.Null(),
      ]),
    ),
    date: t.Date({
      description:
        'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
    }),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    location: t.Optional(LocationSchema),
    logo_url: t.Optional(
      t.Union([
        t.String({
          description:
            'The logo associated with the merchant, if available. Formatted as a 100x100 pixels PNG file path.',
        }),
        t.Null(),
      ]),
    ),
    merchant_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({
        description:
          'The merchant name or transaction description.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, this field will always appear. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
      }),
    ),
    original_description: t.Optional(
      t.Union([
        t.String({
          description:
            'The string returned by the financial institution to describe the transaction. For transactions returned by `/transactions/get`, this field is in beta and will be omitted unless the client is both enrolled in the closed beta program and has set `options.include_original_description` to `true`.',
        }),
        t.Null(),
      ]),
    ),
    payment_meta: t.Optional(PaymentMetaSchema),
    pending: t.Boolean({
      description:
        'When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled.',
    }),
    pending_transaction_id: t.Optional(
      t.Union([
        t.String({
          description:
            "The ID of a posted transaction's associated pending transaction, where applicable.",
        }),
        t.Null(),
      ]),
    ),
    transaction_id: t.String({
      description:
        'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
    }),
    transaction_type: t.Optional(
      t.UnionEnum(['digital', 'place', 'special', 'unresolved'], {
        description:
          'Please use the `payment_channel` field, `transaction_type` will be deprecated in the future.\n\n`digital:` transactions that took place online.\n\n`place:` transactions that were made at a physical location.\n\n`special:` transactions that relate to banks, e.g. fees or deposits.\n\n`unresolved:` transactions that do not fit into the other three types.\n',
        deprecated: true,
        default: undefined,
      }),
    ),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    website: t.Optional(
      t.Union([
        t.String({ description: 'The website associated with the merchant, if available.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'TransactionBase', description: 'A representation of a transaction' },
)

export const CreditCategorySchema = t.Union([
  t.Object(
    {
      detailed: t.String({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
      primary: t.String({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
    },
    {
      title: 'CreditCategory',
      description:
        'Information describing the intent of the transaction. Most relevant for credit use cases, but not limited to such use cases.',
    },
  ),
  t.Null(),
])

export const AssetReportTransactionSchema = t.Intersect(
  [
    TransactionBaseSchema,
    t.Object({
      credit_category: t.Optional(CreditCategorySchema),
      date_transacted: t.Optional(
        t.Union([
          t.String({
            description: 'The date on which the transaction took place, in IS0 8601 format.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'AssetReportTransaction', description: 'A transaction on the asset report' },
)

export const AccountAssetsSchema = t.Intersect(
  [
    AccountBaseSchema,
    t.Object({
      days_available: t.Optional(
        t.Number({
          description:
            'The duration of transaction history available for this Item, typically defined as the time since the date of the earliest transaction in that account. Only returned by Assets endpoints.',
        }),
      ),
      historical_balances: t.Optional(
        t.Array(HistoricalBalanceSchema, {
          description:
            'Calculated data about the historical balances on the account. Only returned by Assets endpoints and currently not supported by `brokerage` or `investment` accounts.',
        }),
      ),
      owners: t.Optional(
        t.Array(OwnerSchema, {
          description:
            'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        }),
      ),
      ownership_type: t.Optional(OwnershipTypeSchema),
      transactions: t.Optional(
        t.Array(AssetReportTransactionSchema, {
          description:
            'Transaction history associated with the account. Only returned by Assets endpoints. Transaction history returned by endpoints such as `/transactions/get` or `/investments/transactions/get` will be returned in the top-level `transactions` field instead.',
        }),
      ),
    }),
  ],
  { title: 'AccountAssets', description: 'Asset information about an account' },
)

export const AccountFilterSubtypesSchema = t.Array(
  t.String({ description: 'List of account subtypes.' }),
  { description: 'A list of account subtypes to be filtered.' },
)

export const AccountFilterSchema = t.Object(
  {
    credit: t.Optional(AccountFilterSubtypesSchema),
    depository: t.Optional(AccountFilterSubtypesSchema),
    investment: t.Optional(AccountFilterSubtypesSchema),
    loan: t.Optional(AccountFilterSubtypesSchema),
  },
  {
    description:
      'Enumerates the account subtypes that the application wishes for the user to be able to select from. For more details refer to Plaid documentation on account filters.',
  },
)

export const CreditAccountSubtypeSchema = t.UnionEnum(['credit card', 'paypal', 'all'], {
  description:
    'Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit).',
  default: undefined,
})

export const CreditAccountSubtypesSchema = t.Array(CreditAccountSubtypeSchema, {
  title: 'CreditAccountSubtypes',
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export const CreditFilterSchema = t.Object(
  { account_subtypes: CreditAccountSubtypesSchema },
  { title: 'CreditFilter', description: 'A filter to apply to `credit`-type accounts' },
)

export const DepositoryAccountSubtypeSchema = t.UnionEnum(
  [
    'checking',
    'savings',
    'hsa',
    'cd',
    'money market',
    'paypal',
    'prepaid',
    'cash management',
    'ebt',
    'all',
  ],
  {
    description:
      'Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository).',
    default: undefined,
  },
)

export const DepositoryAccountSubtypesSchema = t.Array(DepositoryAccountSubtypeSchema, {
  title: 'DepositoryAccountSubtypes',
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export const DepositoryFilterSchema = t.Object(
  { account_subtypes: DepositoryAccountSubtypesSchema },
  { title: 'DepositoryFilter', description: 'A filter to apply to `depository`-type accounts' },
)

export const InvestmentAccountSubtypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment).',
    default: undefined,
  },
)

export const InvestmentAccountSubtypesSchema = t.Array(InvestmentAccountSubtypeSchema, {
  title: 'InvestmentAccountSubtypes',
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export const InvestmentFilterSchema = t.Object(
  { account_subtypes: InvestmentAccountSubtypesSchema },
  {
    title: 'InvestmentFilter',
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  },
)

export const LoanAccountSubtypeSchema = t.UnionEnum(
  [
    'auto',
    'business',
    'commercial',
    'construction',
    'consumer',
    'home equity',
    'loan',
    'mortgage',
    'line of credit',
    'student',
    'other',
    'all',
  ],
  {
    description:
      'Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan).',
    default: undefined,
  },
)

export const LoanAccountSubtypesSchema = t.Array(LoanAccountSubtypeSchema, {
  title: 'LoanAccountSubtypes',
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export const LoanFilterSchema = t.Object(
  { account_subtypes: LoanAccountSubtypesSchema },
  { title: 'LoanFilter', description: 'A filter to apply to `loan`-type accounts' },
)

export const AccountFiltersResponseSchema = t.Object(
  {
    credit: t.Optional(CreditFilterSchema),
    depository: t.Optional(DepositoryFilterSchema),
    investment: t.Optional(InvestmentFilterSchema),
    loan: t.Optional(LoanFilterSchema),
  },
  {
    title: 'AccountFiltersResponse',
    description: 'The `account_filters` specified in the original call to `/link/token/create`.\n',
  },
)

export const AccountIdentitySchema = t.Intersect(
  [
    AccountBaseSchema,
    t.Object({
      owners: t.Array(OwnerSchema, {
        description:
          'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
      }),
    }),
  ],
  { title: 'AccountIdentity', description: 'Identity information about an account' },
)

export const AddressMatchScoreSchema = t.Union([
  t.Object(
    {
      is_postal_code_match: t.Optional(
        t.Union([
          t.Boolean({ description: 'postal code was provided for both and was a match' }),
          t.Null(),
        ]),
      ),
      score: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Match score for address. 100 is a perfect match and 0 is a no match. If the address is missing from either the API or financial institution, this is empty.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'AddressMatchScore',
      description:
        'Score found by matching address provided by the API with the address on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  t.Null(),
])

export const EmailAddressMatchScoreSchema = t.Union([
  t.Object(
    {
      score: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Match score for normalized email. 100 is a perfect match and 0 is a no match. If the email is missing from either the API or financial institution, this is empty.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'EmailAddressMatchScore',
      description:
        'Score found by matching email provided by the API with the email on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  t.Null(),
])

export const NameMatchScoreSchema = t.Union([
  t.Object(
    {
      is_business_name_detected: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'If the name on either of the names that was matched for the score was a business name, with corp, llc, ltd etc in the name. While this being true confirms business name, false means it was either not a business name or Plaid could not detect it as such, since a lot of business names match owner names and are hard to detect.',
          }),
          t.Null(),
        ]),
      ),
      is_first_name_or_last_name_match: t.Optional(
        t.Union([t.Boolean({ description: 'first or last name completely matched' }), t.Null()]),
      ),
      is_nickname_match: t.Optional(
        t.Union([
          t.Boolean({ description: 'nickname matched, example Jennifer and Jenn.' }),
          t.Null(),
        ]),
      ),
      score: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Represents the match score for name. 100 is a perfect score, 85-99 means a strong match, 50-84 is a partial match, less than 50 is a weak match and 0 is a complete mismatch. If the name is missing from either the API or financial institution, this is empty.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'NameMatchScore',
      description:
        'Score found by matching name provided by the API with the name on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  t.Null(),
])

export const PhoneNumberMatchScoreSchema = t.Union([
  t.Object(
    {
      score: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Match score for normalized phone number. 100 is a perfect match and 0 is a no match. If the phone number is missing from either the API or financial institution, this is empty.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'PhoneNumberMatchScore',
      description:
        'Score found by matching phone number provided by the API with the phone number on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
    },
  ),
  t.Null(),
])

export const AccountIdentityMatchScoreSchema = t.Intersect(
  [
    AccountBaseSchema,
    t.Object({
      address: t.Optional(AddressMatchScoreSchema),
      email_address: t.Optional(EmailAddressMatchScoreSchema),
      legal_name: t.Optional(NameMatchScoreSchema),
      phone_number: t.Optional(PhoneNumberMatchScoreSchema),
    }),
  ],
  { title: 'AccountIdentityMatchScore', description: 'Identity match scores for an account' },
)

export const IdentityUpdateTypesSchema = t.UnionEnum(['PHONES', 'ADDRESSES', 'EMAILS', 'NAMES'], {
  description: 'The possible types of identity data that may have changed.',
  default: undefined,
})

export const AccountIdsWithUpdatedIdentitySchema = t.Record(
  t.String(),
  t.Array(IdentityUpdateTypesSchema),
  {
    title: 'AccountIdsWithUpdatedIdentity',
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective identity attributes that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["PHONES"] }`\n',
  },
)

export const AccountSelectionCardinalitySchema = t.UnionEnum(
  ['SINGLE_SELECT', 'MULTI_SELECT', 'ALL'],
  {
    description:
      'The application requires that accounts be limited to a specific cardinality.\n`MULTI_SELECT`: indicates that the user should be allowed to pick multiple accounts.\n`SINGLE_SELECT`: indicates that the user should be allowed to pick only a single account.\n`ALL`: indicates that the user must share all of their accounts and should not be given the opportunity to de-select',
    default: undefined,
  },
)

export const AccountSubtypesSchema = t.Array(AccountSubtypeSchema, {
  title: 'AccountSubtypes',
  description:
    'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
})

export const MinLastUpdatedDatetimeSchema = t.Date({
  title: 'MinLastUpdatedDatetime',
  description:
    'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`.\n\nIf the balance that is pulled for `ins_128026` (Capital One) is older than the given timestamp, an `INVALID_REQUEST` error with the code of `LAST_UPDATED_DATETIME_OUT_OF_RANGE` will be returned with the most recent timestamp for the requested account contained in the response.\n\nThis field is only used when the institution is `ins_128026` (Capital One), in which case a value must be provided or an `INVALID_REQUEST` error with the code of `INVALID_FIELD` will be returned. For all other institutions, this field is ignored.',
})

export const AccountsBalanceGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item. The default value is `null`.\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
    min_last_updated_datetime: t.Optional(MinLastUpdatedDatetimeSchema),
  },
  { description: 'An optional object to filter `/accounts/balance/get` results.' },
)

export const AccountsBalanceGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(AccountsBalanceGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description: 'AccountsBalanceGetRequest defines the request schema for `/accounts/balance/get`',
  },
)

export const AccountsGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
        description: 'An array of `account_ids` to retrieve for the Account.',
      }),
    ),
  },
  { description: 'An optional object to filter `/accounts/get` results.' },
)

export const AccountsGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(AccountsGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AccountsGetRequest defines the request schema for `/accounts/get`' },
)

export const ProductsSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'Products',
    description:
      'A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization.',
    default: undefined,
  },
)

export const PlaidErrorTypeSchema = t.UnionEnum(
  [
    'INVALID_REQUEST',
    'INVALID_RESULT',
    'INVALID_INPUT',
    'INSTITUTION_ERROR',
    'RATE_LIMIT_EXCEEDED',
    'API_ERROR',
    'ITEM_ERROR',
    'ASSET_REPORT_ERROR',
    'RECAPTCHA_ERROR',
    'OAUTH_ERROR',
    'PAYMENT_ERROR',
    'BANK_TRANSFER_ERROR',
    'INCOME_VERIFICATION_ERROR',
    'MICRODEPOSITS_ERROR',
  ],
  {
    title: 'PlaidErrorType',
    description: 'A broad categorization of the error. Safe for programmatic use.',
    default: undefined,
  },
)

export const PlaidErrorSchema = t.Union([
  t.Object(
    {
      causes: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'In the Assets product, a request can pertain to more than one Item. If an error is returned for such a request, `causes` will return an array of errors containing a breakdown of these errors on the individual Item level, if any can be identified.\n\n`causes` will only be provided for the `error_type` `ASSET_REPORT_ERROR`. `causes` will also not be populated inside an error nested within a `warning` object.',
        }),
      ),
      display_message: t.Union([
        t.String({
          description:
            'A user-friendly representation of the error code. `null` if the error is not related to user action.\n\nThis may change over time and is not safe for programmatic use.',
        }),
        t.Null(),
      ]),
      documentation_url: t.Optional(
        t.String({
          description:
            'The URL of a Plaid documentation page with more information about the error',
        }),
      ),
      error_code: t.String({
        description: 'The particular error code. Safe for programmatic use.',
      }),
      error_message: t.String({
        description:
          'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
      }),
      error_type: PlaidErrorTypeSchema,
      request_id: t.Optional(
        t.String({
          description:
            'A unique ID identifying the request, to be used for troubleshooting purposes. This field will be omitted in errors provided by webhooks.',
        }),
      ),
      status: t.Optional(
        t.Union([
          t.Number({
            description:
              'The HTTP status code associated with the error. This will only be returned in the response body when the error information is provided via a webhook.',
          }),
          t.Null(),
        ]),
      ),
      suggested_action: t.Optional(
        t.Union([t.String({ description: 'Suggested steps for resolving the error' }), t.Null()]),
      ),
    },
    {
      title: 'Error',
      description:
        'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. An Item with a non-`null` error object will only be part of an API response when calling `/item/get` to view Item status. Otherwise, error fields will be `null` if no error has occurred; if an error has occurred, an error code will be returned instead.',
    },
  ),
  t.Null(),
])

export const ItemSchema = t.Object(
  {
    available_products: t.Array(ProductsSchema, {
      description:
        'A list of products available for the Item that have not yet been accessed. The contents of this array will be mutually exclusive with `billed_products`.',
    }),
    billed_products: t.Array(ProductsSchema, {
      description:
        'A list of products that have been billed for the Item. The contents of this array will be mutually exclusive with `available_products`. Note - `billed_products` is populated in all environments but only requests in Production are billed. Also note that products that are billed on a pay-per-call basis rather than a pay-per-Item basis, such as `balance`, will not appear here.\n',
    }),
    consent_expiration_time: t.Union([
      t.Date({
        description:
          'The RFC 3339 timestamp after which the consent provided by the end user will expire. Upon consent expiration, the item will enter the `ITEM_LOGIN_REQUIRED` error state. To circumvent the `ITEM_LOGIN_REQUIRED` error and maintain continuous consent, the end user can reauthenticate via Link’s update mode in advance of the consent expiration time.\n\nNote - This is only relevant for certain OAuth-based institutions. For all other institutions, this field will be null.\n',
      }),
      t.Null(),
    ]),
    consented_products: t.Optional(
      t.Array(ProductsSchema, {
        description:
          'Beta: A list of products that have gone through consent collection for the Item. Only present for those enabled in the beta.\n',
      }),
    ),
    error: PlaidErrorSchema,
    institution_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The Plaid Institution ID associated with the Item. Field is `null` for Items created via Same Day Micro-deposits.',
        }),
        t.Null(),
      ]),
    ),
    item_id: t.String({
      description:
        'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
    }),
    products: t.Optional(
      t.Array(ProductsSchema, { description: 'A list of authorized products for the Item.\n' }),
    ),
    update_type: t.UnionEnum(['background', 'user_present_required'], {
      description:
        'Indicates whether an Item requires user interaction to be updated, which can be the case for Items with some forms of two-factor authentication.\n\n`background` - Item can be updated in the background\n\n`user_present_required` - Item requires user interaction to be updated',
      default: undefined,
    }),
    webhook: t.Union([
      t.String({ description: 'The URL registered to receive webhooks for the Item.' }),
      t.Null(),
    ]),
  },
  { description: 'Metadata about the Item.' },
)

export const RequestIDSchema = t.String({
  title: 'RequestID',
  description:
    'A unique identifier for the request, which can be used for troubleshooting. This identifier, like all Plaid identifiers, is case sensitive.',
})

export const AccountsGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, {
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

export const ActionStateSchema = t.UnionEnum(
  ['UNKNOWN', 'ATTEMPT', 'SUCCESS', 'FAILURE', 'SKIPPED'],
  { description: 'Enum representing the state of the action/activity.', default: undefined },
)

export const ActivityTypeSchema = t.UnionEnum(
  [
    'UNKNOWN',
    'ITEM_CREATE',
    'ITEM_IMPORT',
    'ITEM_UPDATE',
    'ITEM_UNLINK',
    'PORTAL_UNLINK',
    'PORTAL_ITEMS_DELETE',
    'ITEM_REMOVE',
    'INVARIANT_CHECKER_DELETION',
    'SCOPES_UPDATE',
  ],
  { description: 'Types of consent activities', default: undefined },
)

export const ProductAccessSchema = t.Object(
  {
    accounts_details_transactions: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to "accounts_details_transactions". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    accounts_routing_number: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to "accounts_routing_number". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    accounts_statements: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to "accounts_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    accounts_tax_statements: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to "accounts_tax_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    auth: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to account number details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    customers_profiles: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to "customers_profiles". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    identity: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to the Identity product (name, email, phone, address). Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    statements: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    transactions: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to transaction details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The product access being requested. Used to or disallow product access across all accounts. If unset, defaults to all products allowed.',
  },
)

export const ScopesSchema = t.Object(
  {
    accounts: t.Optional(t.Array(AccountAccessSchema)),
    new_accounts: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Allow access to newly opened accounts as they are opened. If unset, defaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
    product_access: t.Optional(ProductAccessSchema),
  },
  { description: 'The scopes object' },
)

export const ScopesNullableSchema = t.Union([
  t.Intersect([ScopesSchema, t.Object({})], { description: 'The scopes object' }),
  t.Null(),
])

export const ApplicationIDSchema = t.String({
  title: 'ApplicationID',
  description:
    'This field will map to the application ID that is returned from /item/applications/list, or provided to the institution in an oauth redirect.',
})

export const ActivitySchema = t.Object(
  {
    activity: ActivityTypeSchema,
    id: t.String({ description: 'A unique identifier for the activity' }),
    initiated_date: t.String({
      example: '2020-01-01',
      description:
        'The date and time this activity was initiated [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
    }),
    initiator: t.String({
      description: 'Application ID of the client who initiated the activity.',
    }),
    scopes: t.Optional(ScopesNullableSchema),
    state: ActionStateSchema,
    target_application_id: t.Optional(ApplicationIDSchema),
  },
  { description: 'Describes a consent activity.' },
)

export const AddressDataNullableSchema = t.Union([
  t.Intersect([AddressDataSchema, t.Object({})], {
    description: 'Data about the components comprising an address.',
  }),
  t.Null(),
])

export const AddressNullableSchema = t.Union([
  t.Intersect([AddressSchema, t.Object({})], { description: 'A physical mailing address.' }),
  t.Null(),
])

export const AddressPurposeLabelSchema = t.UnionEnum(['residential', 'commercial', 'no_data'], {
  example: 'residential',
  description:
    "Field describing whether the associated address is being used for commercial or residential purposes.\n\nNote: This value will be `no_data` when Plaid does not have sufficient data to determine the address's use.",
  default: undefined,
})

export const ApplicationSchema = t.Object(
  {
    application_id: ApplicationIDSchema,
    application_url: t.Union([
      t.String({ description: "The URL for the application's website" }),
      t.Null(),
    ]),
    city: t.Union([
      t.String({ description: 'A string representing the city of the client’s headquarters.' }),
      t.Null(),
    ]),
    company_legal_name: t.Union([
      t.String({ description: 'A string representing the name of client’s legal entity.' }),
      t.Null(),
    ]),
    country_code: t.Union([
      t.String({
        description: 'A string representing the country code of the client’s headquarters.',
      }),
      t.Null(),
    ]),
    display_name: t.Union([
      t.String({ description: 'A human-readable name of the application for display purposes' }),
      t.Null(),
    ]),
    join_date: t.Date({
      description:
        'The date this application was granted production access at Plaid in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
    }),
    logo_url: t.Union([
      t.String({ description: 'A URL that links to the application logo image.' }),
      t.Null(),
    ]),
    name: t.String({ description: 'The name of the application' }),
    postal_code: t.Union([
      t.String({
        description: 'A string representing the postal code of the client’s headquarters.',
      }),
      t.Null(),
    ]),
    reason_for_access: t.Union([
      t.String({
        description:
          'A string provided by the connected app stating why they use their respective enabled products.',
      }),
      t.Null(),
    ]),
    region: t.Union([
      t.String({ description: 'A string representing the region of the client’s headquarters.' }),
      t.Null(),
    ]),
    use_case: t.Union([
      t.String({
        description: 'A string representing client’s broad use case as assessed by Plaid.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Metadata about the application' },
)

export const ApplicationGetRequestSchema = t.Object(
  { application_id: ApplicationIDSchema, client_id: APIClientIDSchema, secret: APISecretSchema },
  { description: 'ApplicationGetRequest defines the schema for `/application/get`' },
)

export const ApplicationGetResponseSchema = t.Object(
  { application: ApplicationSchema, request_id: RequestIDSchema },
  { description: 'ApplicationGetResponse defines the response schema for `/application/get`' },
)

export const AssetTypeSchema = t.UnionEnum(
  ['CheckingAccount', 'SavingsAccount', 'Investment', 'MoneyMarketFund', 'Other'],
  {
    title: 'AssetType',
    description:
      'A value from a MISMO prescribed list that specifies financial assets in a mortgage loan transaction. Assets may be either liquid or fixed and are associated with a corresponding asset amount.',
    default: undefined,
  },
)

export const AssetDetailSchema = t.Object(
  {
    AssetAccountIdentifier: t.String({
      description: 'A unique alphanumeric string identifying an asset.',
    }),
    AssetAsOfDate: t.String({
      description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD',
    }),
    AssetAvailableBalanceAmount: t.Number({
      format: 'double',
      description: 'Asset Account Available Balance.',
    }),
    AssetCurrentBalanceAmount: t.Number({
      format: 'double',
      description: 'A vendor created unique Identifier',
    }),
    AssetDaysRequestedCount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
    }),
    AssetDescription: t.Union([
      t.String({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
      t.Null(),
    ]),
    AssetOwnershipType: t.Union([
      t.String({ description: 'Ownership type of the asset account.' }),
      t.Null(),
    ]),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: t.Union([
      t.String({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
      t.Null(),
    ]),
    AssetUniqueIdentifier: t.String({ description: 'A vendor created unique Identifier.' }),
  },
  { title: 'AssetDetail', description: 'Details about an asset.' },
)

export const AssetHolderNameSchema = t.Object(
  {
    FullName: t.String({
      description: 'The unparsed name of either an individual or a legal entity.',
    }),
  },
  {
    title: 'NAME',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetHolderSchema = t.Object(
  { NAME: AssetHolderNameSchema },
  {
    title: 'AssetHolder',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetOwnerSchema = t.Object(
  { AssetOwnerText: t.Union([t.String({ description: 'Account Owner Full Name.' }), t.Null()]) },
  {
    title: 'AssetOwner',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetOwnersSchema = t.Object(
  {
    ASSET_OWNER: t.Array(AssetOwnerSchema, {
      description: 'Multiple Occurances of Account Owners Full Name up to 4.',
    }),
  },
  {
    title: 'AssetOwners',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetTransactionDescriptionSchema = t.Object(
  {
    AssetTransactionDescription: t.String({
      description: 'Asset Transaction Description String up to 3 occurances 1 required.',
    }),
  },
  {
    title: 'AssetTransactionDescription',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetTransactionCategoryTypeSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      title: 'AssetTransactionCategoryType',
      description: 'Asset Transaction Category Type Enumerated derived by Vendor.',
      default: undefined,
    },
  ),
  t.Null(),
])

export const AssetTransactionTypeSchema = t.UnionEnum(['Credit', 'Debit'], {
  title: 'AssetTransactionType',
  description: 'Asset Transaction Type.',
  default: undefined,
})

export const AssetTransactionDetailSchema = t.Object(
  {
    AssetTransactionAmount: t.Number({ description: 'Asset Transaction Amount.' }),
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: t.Date({ description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: t.Union([
      t.String({ description: 'Populate with who did the transaction.' }),
      t.Null(),
    ]),
    AssetTransactionPostDate: t.Date({ description: 'Asset Transaction Post Date.' }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: t.Union([
      t.String({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
      t.Null(),
    ]),
    AssetTransactionUniqueIdentifier: t.String({
      description: 'A vendor created unique Identifier.',
    }),
    FinancialInstitutionTransactionIdentifier: t.Union([
      t.String({ description: 'FI provided Transaction Identifier.' }),
      t.Null(),
    ]),
  },
  {
    title: 'AssetTransactionDetail',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetTransactionSchema = t.Object(
  {
    ASSET_TRANSACTION_DESCRIPTON: t.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  },
  { title: 'AssetTransaction', description: 'An object representing...' },
)

export const AssetTransactionsSchema = t.Object(
  { ASSET_TRANSACTION: t.Array(AssetTransactionSchema) },
  {
    title: 'AssetTransactions',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const ValidationSourceSchema = t.Object(
  {
    ValidationSourceName: t.Union([
      t.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
      t.Null(),
    ]),
    ValidationSourceReferenceIdentifier: t.Union([
      t.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'ValidationSource',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const ValidationSourcesSchema = t.Object(
  {
    VALIDATION_SOURCE: t.Array(ValidationSourceSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'ValidationSources',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetSchema = t.Object(
  {
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: AssetTransactionsSchema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  },
  {
    title: 'Asset',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const AssetReportIdSchema = t.String({
  title: 'AssetReportId',
  description:
    'A unique ID identifying an Asset Report. Like all Plaid identifiers, this ID is case sensitive.',
})

export const ItemIdSchema = t.String({
  title: 'ItemId',
  description: 'The `item_id` of the Item associated with this webhook, warning, or error',
})

export const AssetReportItemSchema = t.Object(
  {
    accounts: t.Array(AccountAssetsSchema, {
      description: 'Data about each of the accounts open on the Item.',
    }),
    date_last_updated: t.Date({
      description:
        'The date and time when this Item’s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    institution_id: t.String({
      description: 'The id of the financial institution associated with the Item.',
    }),
    institution_name: t.String({
      description: 'The full financial institution name associated with the Item.',
    }),
    item_id: ItemIdSchema,
  },
  { title: 'AssetReportItem', description: 'A representation of an Item within an Asset Report.' },
)

export const AssetReportUserSchema = t.Object(
  {
    client_user_id: t.Optional(
      t.Union([
        t.String({ description: 'An identifier you determine and submit for the user.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(t.Union([t.String({ description: "The user's email address." }), t.Null()])),
    first_name: t.Optional(
      t.Union([
        t.String({
          description:
            "The user's first name. Required for the Fannie Mae Day 1 Certainty™ program.",
        }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(
      t.Union([
        t.String({
          description:
            "The user's last name.  Required for the Fannie Mae Day 1 Certainty™ program.",
        }),
        t.Null(),
      ]),
    ),
    middle_name: t.Optional(
      t.Union([t.String({ description: "The user's middle name" }), t.Null()]),
    ),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
        }),
        t.Null(),
      ]),
    ),
    ssn: t.Optional(
      t.Union([
        t.String({
          description:
            'The user\'s Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program.\n\nFormat: "ddd-dd-dddd"',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'AssetReportUser',
    description:
      'The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae’s Day 1 Certainty™ program.',
  },
)

export const AssetReportSchema = t.Object(
  {
    asset_report_id: AssetReportIdSchema,
    client_report_id: t.Union([
      t.String({ description: 'An identifier you determine and submit for the Asset Report.' }),
      t.Null(),
    ]),
    date_generated: t.Date({
      description:
        'The date and time when the Asset Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
    days_requested: t.Number({ description: 'The duration of transaction history you requested' }),
    items: t.Array(AssetReportItemSchema, {
      description: 'Data returned by Plaid about each of the Items included in the Asset Report.',
    }),
    user: AssetReportUserSchema,
  },
  { title: 'AssetReport', description: 'An object representing an Asset Report' },
)

export const AssetReportAddOnsSchema = t.UnionEnum(['investments', 'fast_assets'], {
  title: 'AssetReportAddOns',
  description: 'A list of add-ons that should be included in the Asset Report',
  default: undefined,
})

export const AssetReportTokenSchema = t.String({
  title: 'AssetReportToken',
  description:
    'A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report.',
})

export const AssetReportAuditCopyCreateRequestSchema = t.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    auditor_id: t.Optional(
      t.String({
        description:
          'The `auditor_id` of the third party with whom you would like to share the Asset Report.',
      }),
    ),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportAuditCopyCreateRequest defines the request schema for `/asset_report/audit_copy/get`',
  },
)

export const AssetReportAuditCopyCreateResponseSchema = t.Object(
  {
    audit_copy_token: t.String({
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

export const AssetReportAuditCopyGetRequestSchema = t.Object(
  {
    audit_copy_token: t.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to get.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'AssetReportAuditCopyGetRequest',
    description:
      'AssetReportAuditCopyGetRequest defines the request schema for `/asset_report/audit_copy/get`',
  },
)

export const AssetReportAuditCopyRemoveRequestSchema = t.Object(
  {
    audit_copy_token: t.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'AssetReportAuditCopyRemoveRequest defines the request schema for `/asset_report/audit_copy/remove`',
  },
)

export const AssetReportAuditCopyRemoveResponseSchema = t.Object(
  {
    removed: t.Boolean({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'AssetReportAuditCopyRemoveResponse defines the response schema for `/asset_report/audit_copy/remove`',
  },
)

export const AssetReportCreateRequestOptionsSchema = t.Object(
  {
    add_ons: t.Optional(
      t.Array(AssetReportAddOnsSchema, {
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`, `"fast_assets"`',
      }),
    ),
    client_report_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Client-generated identifier, which can be used by lenders to track loan applications.',
        }),
        t.Null(),
      ]),
    ),
    include_fast_report: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'true to return balance and identity earlier as a fast report. Defaults to false if omitted.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    products: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`',
        deprecated: true,
      }),
    ),
    user: t.Optional(AssetReportUserSchema),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "An optional object to filter `/asset_report/create` results. If provided, must be non-`null`. The optional `user` object is required for the report to be eligible for Fannie Mae's Day 1 Certainty program.",
  },
)

export const FreddieReportTypeSchema = t.Literal('VERIFICATION_OF_EMPLOYMENT', {
  description:
    'When set to `VERIFICATION_OF_EMPLOYMENT` and the Asset Report is added to an Audit Copy Token, the Asset Report will be retrieved by Freddie Mac in the Verification Of Employment (VOE) version instead of the default Verification Of Assets (VOA) version.',
})

export const AssetReportCreateRequestSchema = t.Object(
  {
    access_tokens: t.Array(AccessTokenSchema, {
      minItems: 1,
      maxItems: 99,
      description:
        'An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during link; the Assets product cannot be added after initialization.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    days_requested: t.Integer({
      minimum: 0,
      maximum: 731,
      description:
        'The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings.\n\nAn Asset Report requested with "Additional History" (that is, with more than 61 days of transaction history) will incur an Additional History fee.',
    }),
    options: t.Optional(AssetReportCreateRequestOptionsSchema),
    report_type: t.Optional(FreddieReportTypeSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AssetReportCreateRequest defines the request schema for `/asset_report/create`' },
)

export const AssetReportCreateResponseSchema = t.Object(
  {
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportCreateResponse defines the response schema for `/asset_report/create`',
  },
)

export const AssetReportFilterRequestSchema = t.Object(
  {
    account_ids_to_exclude: t.Array(t.String(), {
      description: 'The accounts to exclude from the Asset Report, identified by `account_id`.',
    }),
    asset_report_token: AssetReportTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AssetReportFilterRequest defines the request schema for `/asset_report/filter`' },
)

export const AssetReportFilterResponseSchema = t.Object(
  {
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportFilterResponse defines the response schema for `/asset_report/filter`',
  },
)

export const LoanIdentifierTypeSchema = t.Union([
  t.UnionEnum(['LenderLoan', 'UniversalLoan'], {
    title: 'LoanIdentifierType',
    description: 'A value from a MISMO prescribed list that specifies the type of loan identifier.',
    default: undefined,
  }),
  t.Null(),
])

export const LoanIdentifierSchema = t.Object(
  {
    LoanIdentifier: t.Union([
      t.String({ description: 'The value of the identifier for the specified type.' }),
      t.Null(),
    ]),
    LoanIdentifierType: LoanIdentifierTypeSchema,
  },
  {
    title: 'LoanIdentifier',
    description:
      'The information used to identify this loan by various parties to the transaction or other organizations.',
  },
)

export const LoanIdentifiersSchema = t.Object(
  { LOAN_IDENTIFIER: LoanIdentifierSchema },
  {
    title: 'LoanIdentifiers',
    description: 'Collection of current and previous identifiers for this loan.',
  },
)

export const LoanSchema = t.Object(
  { LOAN_IDENTIFIERS: LoanIdentifiersSchema },
  {
    title: 'Loan',
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  },
)

export const LoansSchema = t.Object(
  { LOAN: LoanSchema },
  { title: 'Loans', description: 'A collection of loans that are part of a single deal.' },
)

export const IndividualNameSchema = t.Object(
  {
    FirstName: t.String({
      description: 'The first name of the individual represented by the parent object.',
    }),
    LastName: t.String({
      description: 'The last name of the individual represented by the parent object.',
    }),
  },
  {
    title: 'NAME',
    description:
      'Parent container for name that allows for choice group between parsed and unparsed containers.Parent container for name that allows for choice group between parsed and unparsed containers.',
  },
)

export const PartyIndividualSchema = t.Object(
  { NAME: IndividualNameSchema },
  {
    title: 'INDIVIDUAL',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const PartyRoleTypeSchema = t.Literal('Borrower', {
  title: 'PartyRoleType',
  description:
    'A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.',
})

export const RoleDetailSchema = t.Object(
  { PartyRoleType: PartyRoleTypeSchema },
  {
    title: 'RoleDetail',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const RoleSchema = t.Object(
  { ROLE_DETAIL: RoleDetailSchema },
  {
    title: 'Role',
    description:
      'ADocumentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const RolesSchema = t.Object(
  { ROLE: RoleSchema },
  {
    title: 'Roles',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const TaxpayerIdentifierTypeSchema = t.Union([
  t.UnionEnum(['IndividualTaxpayerIdentificationNumber', 'SocialSecurityNumber'], {
    title: 'TaxpayerIdentifierType',
    description:
      'A value from a MISMO prescribed list that classifies identification numbers used by the Internal Revenue Service (IRS) in the administration of tax laws. A Social Security number (SSN) is issued by the SSA; all other taxpayer identification numbers are issued by the IRS.',
    default: undefined,
  }),
  t.Null(),
])

export const TaxpayerIdentifierSchema = t.Object(
  {
    TaxpayerIdentifierType: TaxpayerIdentifierTypeSchema,
    TaxpayerIdentifierValue: t.Union([
      t.String({
        description:
          'The value of the taxpayer identifier as assigned by the IRS to the individual or legal entity.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'TaxpayerIdentifier',
    description:
      'Information about the Taxpayer identification values assigned to the individual or legal entity.Information about the Taxpayer identification values assigned to the individual or legal entity.',
  },
)

export const TaxpayerIdentifiersSchema = t.Object(
  { TAXPAYER_IDENTIFIER: TaxpayerIdentifierSchema },
  {
    title: 'TaxpayerIdentifiers',
    description: 'The collection of TAXPAYER_IDENTIFICATION elements',
  },
)

export const PartySchema = t.Object(
  {
    INDIVIDUAL: PartyIndividualSchema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  },
  {
    title: 'Party',
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  },
)

export const PartiesSchema = t.Object(
  { PARTY: t.Array(PartySchema) },
  {
    title: 'Parties',
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  },
)

export const StatusSchema = t.Object(
  {
    StatusCode: t.Union([t.String({ description: 'Satus Code.' }), t.Null()]),
    StatusDescription: t.Union([t.String({ description: 'Status Description.' }), t.Null()]),
  },
  {
    title: 'Status',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const StatusesSchema = t.Object(
  { STATUS: StatusSchema },
  { title: 'Statuses', description: 'A collection of STATUS containers.' },
)

export const ReportingInformationSchema = t.Object(
  {
    ReportingInformationIdentifier: t.String({
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'ReportingInformation',
    description: 'Information about an report identifier and a report name.',
  },
)

export const ServiceProductFulfillmentIdentifierSchema = t.UnionEnum(['VOA', 'VOETRANSACTIONS'], {
  title: 'ServiceProductFulfillmentIdentifier',
  description: 'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  default: undefined,
})

export const ServiceProductFulfillmentDetailSchema = t.Object(
  {
    ServiceProductFulfillmentIdentifier: ServiceProductFulfillmentIdentifierSchema,
    VendorOrderIdentifier: t.Union([
      t.String({
        description: 'A string that uniquely identifies a type of order Verification of Asset.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'ServiceProductFulfillmentDetail',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const ServiceProductFulfillmentSchema = t.Object(
  { SERVICE_PRODUCT_FULFILLMENT_DETAIL: ServiceProductFulfillmentDetailSchema },
  {
    title: 'ServiceProductFulfillment',
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export const AssetsSchema = t.Object(
  {
    ASSET: t.Array(AssetSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'Assets',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const VerificationOfAssetResponseSchema = t.Object(
  { ASSETS: AssetsSchema },
  {
    title: 'VerificationOfAssetResponse',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const VerificationOfAssetSchema = t.Object(
  {
    REPORTING_INFORMATION: ReportingInformationSchema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: VerificationOfAssetResponseSchema,
  },
  {
    title: 'VerificationOfAsset',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const ServiceSchema = t.Object(
  { STATUSES: StatusesSchema, VERIFICATION_OF_ASSET: VerificationOfAssetSchema },
  {
    title: 'Service',
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export const ServicesSchema = t.Object(
  { SERVICE: ServiceSchema },
  {
    title: 'Services',
    description: 'A collection of objects that describe requests and responses for services.',
  },
)

export const AssetReportFreddieSchema = t.Object(
  { LOANS: LoansSchema, PARTIES: PartiesSchema, SERVICES: ServicesSchema },
  {
    title: 'AssetReportFreddie',
    description: 'An object representing an Asset Report with Freddie Mac schema.',
  },
)

export const AssetReportFreddieGetRequestSchema = t.Object(
  {
    audit_copy_token: t.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'AssetReportFreddieGetRequest',
    description:
      'AssetReportFreddieGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  },
)

export const AssetReportFreddieGetResponseSchema = t.Object(
  {
    DEAL: AssetReportFreddieSchema,
    SchemaVersion: t.Number({
      description: 'The Verification Of Assets (aka VOA or Freddie Mac Schema) schema version.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'AssetReportFreddieGetResponse',
    description:
      'AssetReportFreddieGetResponse defines the response schema for `/asset_report/get`',
  },
)

export const AssetReportGetRequestOptionsSchema = t.Object(
  {
    days_to_include: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum integer number of days of history to include in the Asset Report.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  },
)

export const AssetReportGetRequestSchema = t.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    fast_report: t.Optional(
      t.Boolean({
        description:
          '`true` to fetch "fast" version of asset report. Defaults to false if omitted.',
        default: false,
      }),
    ),
    include_insights: t.Optional(
      t.Boolean({
        description:
          '`true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted.',
        default: false,
      }),
    ),
    options: t.Optional(AssetReportGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AssetReportGetRequest defines the request schema for `/asset_report/get`' },
)

export const CauseSchema = t.Intersect(
  [PlaidErrorSchema, t.Object({ item_id: t.Optional(ItemIdSchema) })],
  {
    title: 'Cause',
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  },
)

export const WarningSchema = t.Object(
  {
    cause: CauseSchema,
    warning_code: t.Literal('OWNERS_UNAVAILABLE', {
      description:
        'The warning code identifies a specific kind of warning. Currently, the only possible warning code is `OWNERS_UNAVAILABLE`, which indicates that account-owner information is not available.',
    }),
    warning_type: t.String({
      description: 'The warning type, which will always be `ASSET_REPORT_WARNING`',
    }),
  },
  {
    title: 'Warning',
    description:
      'It is possible for an Asset Report to be returned with missing account owner information. In such cases, the Asset Report will contain warning data in the response, indicating why obtaining the owner information failed.',
  },
)

export const AssetReportGetResponseSchema = t.Object(
  {
    report: AssetReportSchema,
    request_id: RequestIDSchema,
    warnings: t.Array(WarningSchema, {
      description:
        'If the Asset Report generation was successful but identity information cannot be returned, this array will contain information about the errors causing identity information to be missing',
    }),
  },
  { description: 'AssetReportGetResponse defines the response schema for `/asset_report/get`' },
)

export const AssetReportPDFGetRequestOptionsSchema = t.Object(
  {
    days_to_include: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum integer number of days of history to include in the Asset Report.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  },
)

export const AssetReportPDFGetRequestSchema = t.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(AssetReportPDFGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description: 'AssetReportPDFGetRequest defines the request schema for `/asset_report/pdf/get`',
  },
)

export const AssetReportPDFGetResponseSchema = t.File({
  description: 'AssetReportPDFGetResponse defines the response schema for `/asset_report/pdf/get`',
})

export const AssetReportRefreshAssetReportTokenSchema = t.String({
  title: 'AssetReportRefreshAssetReportToken',
  description: 'The `asset_report_token` returned by the original call to `/asset_report/create`',
})

export const AssetReportRefreshRequestOptionsSchema = t.Object(
  {
    client_report_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Client-generated identifier, which can be used by lenders to track loan applications.',
        }),
        t.Null(),
      ]),
    ),
    user: t.Optional(AssetReportUserSchema),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An optional object to filter `/asset_report/refresh` results. If provided, cannot be `null`. If not specified, the `options` from the original call to `/asset_report/create` will be used.',
  },
)

export const AssetReportRefreshRequestSchema = t.Object(
  {
    asset_report_token: AssetReportRefreshAssetReportTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    days_requested: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 731,
          description:
            'The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used.',
        }),
        t.Null(),
      ]),
    ),
    options: t.Optional(AssetReportRefreshRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description: 'AssetReportRefreshRequest defines the request schema for `/asset_report/refresh`',
  },
)

export const AssetReportRefreshResponseSchema = t.Object(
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

export const AssetReportRemoveRequestSchema = t.Object(
  {
    asset_report_token: AssetReportTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AssetReportRemoveRequest defines the request schema for `/asset_report/remove`' },
)

export const AssetReportRemoveResponseSchema = t.Object(
  {
    removed: t.Boolean({ description: '`true` if the Asset Report was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description: 'AssetReportRemoveResponse defines the response schema for `/asset_report/remove`',
  },
)

export const AssetsErrorWebhookSchema = t.Object(
  {
    asset_report_id: t.String({ description: 'The ID associated with the Asset Report.' }),
    error: PlaidErrorSchema,
    webhook_code: t.String({ description: '`ERROR`' }),
    webhook_type: t.String({ description: '`ASSETS`' }),
  },
  {
    title: 'AssetsErrorWebhook',
    description:
      'Fired when Asset Report generation has failed. The resulting `error` will have an `error_type` of `ASSET_REPORT_ERROR`.',
  },
)

export const AssetsProductReadyWebhookSchema = t.Object(
  {
    asset_report_id: t.String({
      description:
        'The `asset_report_id` corresponding to the Asset Report the webhook has fired for.',
    }),
    webhook_code: t.String({ description: '`PRODUCT_READY`' }),
    webhook_type: t.String({ description: '`ASSETS`' }),
  },
  {
    title: 'AssetsProductReadyWebhook',
    description:
      'Fired when the Asset Report has been generated and `/asset_report/get` is ready to be called.  If you attempt to retrieve an Asset Report before this webhook has fired, you’ll receive a response with the HTTP status code 400 and a Plaid error code of `PRODUCT_NOT_READY`.',
  },
)

export const NumbersACHSchema = t.Object(
  {
    account: t.String({
      description:
        'The ACH account number for the account.\n\nNote that when using OAuth with Chase Bank (`ins_56`), Chase will issue "tokenized" routing and account numbers, which are not the user\'s actual account and routing numbers. These tokenized numbers should work identically to normal account and routing numbers. The digits returned in the `mask` field will continue to reflect the actual account number, rather than the tokenized account number; for this reason, when displaying account numbers to the user to help them identify their account in your UI, always use the `mask` rather than truncating the `account` number. If a user revokes their permissions to your app, the tokenized numbers will continue to work for ACH deposits, but not withdrawals.',
    }),
    account_id: t.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    can_transfer_in: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the account supports ACH transfers into the account' }),
        t.Null(),
      ]),
    ),
    can_transfer_out: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the account supports ACH transfers out of the account' }),
        t.Null(),
      ]),
    ),
    routing: t.String({
      description:
        'The ACH routing number for the account. If the institution is `ins_56`, this may be a tokenized routing number. For more information, see the description of the `account` field.',
    }),
    wire_routing: t.Union([
      t.String({ description: 'The wire transfer routing number for the account, if available' }),
      t.Null(),
    ]),
  },
  {
    title: 'NumbersACH',
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  },
)

export const NumbersBACSSchema = t.Object(
  {
    account: t.String({ description: 'The BACS account number for the account' }),
    account_id: t.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    sort_code: t.String({ description: 'The BACS sort code for the account' }),
  },
  {
    title: 'NumbersBACS',
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  },
)

export const NumbersEFTSchema = t.Object(
  {
    account: t.String({ description: 'The EFT account number for the account' }),
    account_id: t.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    branch: t.String({ description: 'The EFT branch number for the account' }),
    institution: t.String({ description: 'The EFT institution number for the account' }),
  },
  {
    title: 'NumbersEFT',
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  },
)

export const NumbersInternationalSchema = t.Object(
  {
    account_id: t.String({
      description: 'The Plaid account ID associated with the account numbers',
    }),
    bic: t.String({ description: 'The Bank Identifier Code (BIC) for the account' }),
    iban: t.String({ description: 'The International Bank Account Number (IBAN) for the account' }),
  },
  {
    title: 'NumbersInternational',
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  },
)

export const AuthGetNumbersSchema = t.Object(
  {
    ach: t.Array(NumbersACHSchema, {
      description: 'An array of ACH numbers identifying accounts.',
    }),
    bacs: t.Array(NumbersBACSSchema, {
      description: 'An array of BACS numbers identifying accounts.',
    }),
    eft: t.Array(NumbersEFTSchema, {
      description: 'An array of EFT numbers identifying accounts.',
    }),
    international: t.Array(NumbersInternationalSchema, {
      description: 'An array of IBAN numbers identifying accounts.',
    }),
  },
  {
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `accounts`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by any `accounts` for which data has been requested, the array for that type will be empty.',
  },
)

export const AuthGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
  },
  { description: 'An optional object to filter `/auth/get` results.' },
)

export const AuthGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(AuthGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'AuthGetRequest defines the request schema for `/auth/get`' },
)

export const AuthGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, {
      description: 'The `accounts` for which numbers are being retrieved.',
    }),
    item: ItemSchema,
    numbers: AuthGetNumbersSchema,
    request_id: RequestIDSchema,
  },
  { description: 'AuthGetResponse defines the response schema for `/auth/get`' },
)

export const AuthSupportedMethodsSchema = t.Union([
  t.Object(
    {
      automated_micro_deposits: t.Boolean({
        description: 'Indicates if automated microdeposits are supported.',
      }),
      instant_auth: t.Boolean({ description: 'Indicates if instant auth is supported.' }),
      instant_match: t.Boolean({ description: 'Indicates if instant match is supported.' }),
    },
    {
      title: 'AuthSupportedMethods',
      description: 'Metadata specifically related to which auth methods an institution supports.',
    },
  ),
  t.Null(),
])

export const AuthMetadataSchema = t.Union([
  t.Object(
    { supported_methods: AuthSupportedMethodsSchema },
    {
      title: 'AuthMetadata',
      description: 'Metadata that captures information about the Auth features of an institution.',
    },
  ),
  t.Null(),
])

export const WebhookEnvironmentValuesSchema = t.UnionEnum(
  ['development', 'sandbox', 'production'],
  { description: 'The Plaid environment the webhook was sent from', default: undefined },
)

export const AutomaticallyVerifiedWebhookSchema = t.Object(
  {
    account_id: t.String({
      description: 'The `account_id` of the account associated with the webhook',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: t.String({ description: '`AUTH`' }),
  },
  {
    title: 'AutomaticallyVerifiedWebhook',
    description:
      'Fired when an Item is verified via automated micro-deposits. We recommend communicating to your users when this event is received to notify them that their account is verified and ready for use.',
  },
)

export const BankInitiatedRiskTierSchema = t.Integer({
  minimum: 1,
  maximum: 8,
  description:
    'In the `bank_initiated_return_risk` object, there are eight risk tiers corresponding to the scores:\n  1: Predicted bank-initiated return incidence rate between 0.0% - 0.5%\n  2: Predicted bank-initiated return incidence rate between 0.5% - 1.5%\n  3: Predicted bank-initiated return incidence rate between 1.5% - 3%\n  4: Predicted bank-initiated return incidence rate between 3% - 5%\n  5: Predicted bank-initiated return incidence rate between 5% - 10%\n  6: Predicted bank-initiated return incidence rate between 10% - 15%\n  7: Predicted bank-initiated return incidence rate between 15% and 50%\n  8: Predicted bank-initiated return incidence rate greater than 50%\n',
})

export const SignalScoreSchema = t.Integer({
  minimum: 1,
  maximum: 99,
  description:
    'A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood.',
})

export const BankInitiatedReturnRiskSchema = t.Object(
  { risk_tier: BankInitiatedRiskTierSchema, score: SignalScoreSchema },
  {
    title: 'BankInitiatedReturnRisk',
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk because an account is overdrawn or because an ineligible account is used. Common return codes in this category include: "R01", "R02", "R03", "R04", "R06", "R08",  "R09", "R13", "R16", "R17", "R20", "R23". These returns have a turnaround time of 2 banking days.',
  },
)

export const BankTransferAmountSchema = t.String({
  title: 'BankTransferAmount',
  description:
    'The amount of the bank transfer (decimal string with two digits of precision e.g. "10.00").',
})

export const BankTransferDirectionSchema = t.Union([
  t.Union([t.Literal('outbound'), t.Literal('inbound'), t.Null()], {
    title: 'BankTransferDirection',
    description:
      'Indicates the direction of the transfer: `outbound` for API-initiated transfers, or `inbound` for payments received by the FBO account.',
  }),
  t.Null(),
])

export const BankTransferFailureSchema = t.Union([
  t.Object(
    {
      ach_return_code: t.Optional(
        t.Union([
          t.String({
            description:
              'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `reversed`. For a full listing of ACH return codes, see [Bank Transfers errors](https://plaid.com/docs/errors/bank-transfers/#ach-return-codes).',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.String({
          description: 'A human-readable description of the reason for the failure or reversal.',
        }),
      ),
    },
    {
      title: 'BankTransferFailure',
      description:
        'The failure reason if the type of this transfer is `"failed"` or `"reversed"`. Null value otherwise.',
    },
  ),
  t.Null(),
])

export const BankTransferIDSchema = t.String({
  title: 'BankTransferID',
  description: 'Plaid’s unique identifier for a bank transfer.',
})

export const BankTransferMetadataSchema = t.Union([
  t.Record(t.String(), t.String(), {
    maxProperties: 50,
    title: 'BankTransferMetadata',
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  }),
  t.Null(),
])

export const BankTransferNetworkSchema = t.UnionEnum(['ach', 'same-day-ach', 'wire'], {
  title: 'BankTransferNetwork',
  description:
    'The network or rails used for the transfer. Valid options are `ach`, `same-day-ach`, or `wire`.',
  default: undefined,
})

export const BankTransferStatusSchema = t.UnionEnum(
  ['pending', 'posted', 'cancelled', 'failed', 'reversed'],
  { title: 'BankTransferStatus', description: 'The status of the transfer.', default: undefined },
)

export const BankTransferTypeSchema = t.UnionEnum(['debit', 'credit'], {
  title: 'BankTransferType',
  description:
    'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  default: undefined,
})

export const BankTransferUserSchema = t.Object(
  {
    email_address: t.Optional(
      t.Union([t.String({ description: 'The account holder’s email.' }), t.Null()]),
    ),
    legal_name: t.String({
      description:
        'The account holder’s full legal name. If the transfer `ach_class` is `ccd`, this should be the business name of the account holder.',
    }),
    routing_number: t.ReadonlyOptional(
      t.String({
        description:
          "The account holder's routing number. This field is only used in response data. Do not provide this field when making requests.",
        readOnly: true,
      }),
    ),
  },
  {
    title: 'BankTransferUser',
    description: 'The legal name and other information for the account holder.',
  },
)

export const BankTransferSchema = t.Object(
  {
    account_id: t.String({
      description: 'The account ID that should be credited/debited for this bank transfer.',
    }),
    ach_class: ACHClassSchema,
    amount: BankTransferAmountSchema,
    cancellable: t.Boolean({
      description: 'When `true`, you can still cancel this bank transfer.',
    }),
    created: t.Date({
      description:
        'The datetime when this bank transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    custom_tag: t.Union([
      t.String({
        description:
          'A string containing the custom tag provided by the client in the create request. Will be null if not provided.',
      }),
      t.Null(),
    ]),
    description: t.String({ description: 'The description of the transfer.' }),
    direction: BankTransferDirectionSchema,
    failure_reason: BankTransferFailureSchema,
    id: BankTransferIDSchema,
    iso_currency_code: t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: BankTransferMetadataSchema,
    network: BankTransferNetworkSchema,
    origination_account_id: t.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
    }),
    status: BankTransferStatusSchema,
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  {
    title: 'BankTransfer',
    description: 'Represents a bank transfer within the Bank Transfers API.',
  },
)

export const BankTransferAccessTokenSchema = t.String({
  description: 'The Plaid `access_token` for the account that will be debited or credited.',
})

export const BankTransferBalanceSchema = t.Object(
  {
    available: t.String({
      description:
        'The total available balance - the sum of all successful debit transfer amounts minus all credit transfer amounts.',
    }),
    transactable: t.String({
      description:
        'The transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.',
    }),
  },
  { title: 'BankTransferBalance', description: 'Information about the balance of a bank transfer' },
)

export const BankTransferBalanceGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'If multiple origination accounts are available, `origination_account_id` must be used to specify the account for which balance will be returned.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'BankTransferBalanceGetRequest',
    description: 'Defines the request schema for `/bank_transfer/balance/get`',
  },
)

export const BankTransferBalanceGetResponseSchema = t.Object(
  {
    balance: BankTransferBalanceSchema,
    origination_account_id: t.Union([
      t.String({ description: 'The ID of the origination account that this balance belongs to.' }),
      t.Null(),
    ]),
    request_id: RequestIDSchema,
  },
  {
    title: 'BankTransferBalanceGetResponse',
    description: 'Defines the response schema for `/bank_transfer/balance/get`',
  },
)

export const BankTransferCancelRequestSchema = t.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'BankTransferCancelRequest',
    description: 'Defines the request schema for `/bank_transfer/cancel`',
  },
)

export const BankTransferCancelResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'BankTransferCancelResponse',
    description: 'Defines the response schema for `/bank_transfer/cancel`',
  },
)

export const BankTransferIdempotencyKeySchema = t.String({
  maxLength: 50,
  title: 'BankTransferIdempotencyKey',
  description:
    'A random key provided by the client, per unique bank transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a bank transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single bank transfer is created.',
})

export const BankTransferCreateRequestSchema = t.Object(
  {
    access_token: BankTransferAccessTokenSchema,
    account_id: t.String({
      description: 'The Plaid `account_id` for the account that will be debited or credited.',
    }),
    ach_class: t.Optional(ACHClassSchema),
    amount: BankTransferAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    custom_tag: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    description: t.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: t.String({
      description: 'The currency of the transfer amount – should be set to "USD".',
    }),
    metadata: t.Optional(BankTransferMetadataSchema),
    network: BankTransferNetworkSchema,
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  {
    title: 'BankTransferCreateRequest',
    description: 'Defines the request schema for `/bank_transfer/create`',
  },
)

export const BankTransferCreateResponseSchema = t.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  {
    title: 'BankTransferCreateResponse',
    description: 'Defines the response schema for `/bank_transfer/create`',
  },
)

export const BankTransferEventTypeSchema = t.UnionEnum(
  ['pending', 'cancelled', 'failed', 'posted', 'reversed'],
  {
    title: 'BankTransferEventType',
    description:
      'The type of event that this bank transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`reversed`: A posted transfer was reversed.',
    default: undefined,
  },
)

export const BankTransferEventSchema = t.Object(
  {
    account_id: t.String({ description: 'The account ID associated with the bank transfer.' }),
    bank_transfer_amount: t.String({ description: 'The bank transfer amount.' }),
    bank_transfer_id: BankTransferIDSchema,
    bank_transfer_iso_currency_code: t.String({
      description: 'The currency of the bank transfer amount.',
    }),
    bank_transfer_type: BankTransferTypeSchema,
    direction: BankTransferDirectionSchema,
    event_id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
    }),
    event_type: BankTransferEventTypeSchema,
    failure_reason: BankTransferFailureSchema,
    origination_account_id: t.Union([
      t.String({ description: 'The ID of the origination account that this balance belongs to.' }),
      t.Null(),
    ]),
    timestamp: t.Date({
      description:
        'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
  },
  { title: 'BankTransferEvent', description: 'Represents an event in the Bank Transfers API.' },
)

export const BankTransferEventListBankTransferTypeSchema = t.Union([
  t.Union([t.Literal('debit'), t.Literal('credit'), t.Null()], {
    title: 'BankTransferType',
    description:
      'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  }),
  t.Null(),
])

export const BankTransferEventListDirectionSchema = t.Union([
  t.Union([t.Literal('inbound'), t.Literal('outbound'), t.Null()], {
    title: 'BankTransferDirection',
    description:
      'Indicates the direction of the transfer: `outbound`: for API-initiated transfers\n`inbound`: for payments received by the FBO account.',
  }),
  t.Null(),
])

export const BankTransferEventListRequestSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          description: 'The account ID to get events for all transactions to/from an account.',
        }),
        t.Null(),
      ]),
    ),
    bank_transfer_id: t.Optional(
      t.Union([
        t.String({
          title: 'BankTransferID',
          description: 'Plaid’s unique identifier for a bank transfer.',
        }),
        t.Null(),
      ]),
    ),
    bank_transfer_type: t.Optional(BankTransferEventListBankTransferTypeSchema),
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description:
            'The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    direction: t.Optional(BankTransferEventListDirectionSchema),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    event_types: t.Optional(
      t.Array(BankTransferEventTypeSchema, { description: 'Filter events by event type.' }),
    ),
    offset: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned.',
          default: 0,
        }),
        t.Null(),
      ]),
    ),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The origination account ID to get events for transfers from a specific origination account.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'BankTransferEventListRequest',
    description: 'Defines the request schema for `/bank_transfer/event/list`',
  },
)

export const BankTransferEventListResponseSchema = t.Object(
  { bank_transfer_events: t.Array(BankTransferEventSchema), request_id: RequestIDSchema },
  {
    title: 'BankTransferEventListResponse',
    description: 'Defines the response schema for `/bank_transfer/event/list`',
  },
)

export const BankTransferEventSyncRequestSchema = t.Object(
  {
    after_id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of bank transfer events to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'BankTransferEventSyncRequest',
    description: 'Defines the request schema for `/bank_transfer/event/sync`',
  },
)

export const BankTransferEventSyncResponseSchema = t.Object(
  { bank_transfer_events: t.Array(BankTransferEventSchema), request_id: RequestIDSchema },
  {
    title: 'BankTransferEventSyncResponse',
    description: 'Defines the response schema for `/bank_transfer/event/sync`',
  },
)

export const BankTransferGetRequestSchema = t.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'BankTransferGetRequest',
    description: 'Defines the request schema for `/bank_transfer/get`',
  },
)

export const BankTransferGetResponseSchema = t.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  {
    title: 'BankTransferGetResponse',
    description: 'Defines the response schema for `/bank_transfer/get`',
  },
)

export const BankTransferListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of bank transfers to return.',
        default: 25,
      }),
    ),
    direction: t.Optional(BankTransferDirectionSchema),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of bank transfers to skip before returning results.',
        default: 0,
      }),
    ),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter bank transfers to only those originated through the specified origination account.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'BankTransferListRequest',
    description: 'Defines the request schema for `/bank_transfer/list`',
  },
)

export const BankTransferListResponseSchema = t.Object(
  { bank_transfers: t.Array(BankTransferSchema), request_id: RequestIDSchema },
  {
    title: 'BankTransferListResponse',
    description: 'Defines the response schema for `/bank_transfer/list`',
  },
)

export const BankTransferMigrateAccountRequestSchema = t.Object(
  {
    account_number: t.String({ description: "The user's account number." }),
    account_type: t.String({
      description: 'The type of the bank account (`checking` or `savings`).',
    }),
    client_id: t.Optional(APIClientIDSchema),
    routing_number: t.String({ description: "The user's routing number." }),
    secret: t.Optional(APISecretSchema),
    wire_routing_number: t.Optional(
      t.String({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      }),
    ),
  },
  {
    title: 'BankTransferMigrateAccountRequest',
    description: 'Defines the request schema for `/bank_transfer/migrate_account`',
  },
)

export const BankTransferMigrateAccountResponseSchema = t.Object(
  {
    access_token: t.String({ description: 'The Plaid `access_token` for the newly created Item.' }),
    account_id: t.String({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  },
  {
    title: 'BankTransferMigrateAccountResponse',
    description: 'Defines the response schema for `/bank_transfer/migrate_account`',
  },
)

export const BankTransferSweepSchema = t.Object(
  {
    amount: t.String({ description: 'The amount of the sweep.' }),
    created_at: t.Date({
      description: 'The datetime when the sweep occurred, in RFC 3339 format.',
    }),
    id: t.String({ description: 'Identifier of the sweep.' }),
    iso_currency_code: t.String({ description: 'The currency of the sweep, e.g. "USD".' }),
  },
  { title: 'BankTransferSweep', description: 'BankTransferSweep describes a sweep transfer.' },
)

export const BankTransferSweepGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    sweep_id: t.String({ description: 'Identifier of the sweep.' }),
  },
  {
    title: 'BankTransferSweepGetRequest',
    description: 'Defines the request schema for `/bank_transfer/sweep/get`',
  },
)

export const BankTransferSweepGetResponseSchema = t.Object(
  { request_id: RequestIDSchema, sweep: BankTransferSweepSchema },
  {
    title: 'BankTransferSweepGetResponse',
    description:
      'BankTransferSweepGetResponse defines the response schema for `/bank_transfer/sweep/get`',
  },
)

export const BankTransferSweepListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of sweeps to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    end_time: t.Optional(
      t.Union([
        t.Date({ description: 'The end datetime of sweeps to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'If multiple origination accounts are available, `origination_account_id` must be used to specify the account that the sweeps belong to.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_time: t.Optional(
      t.Union([
        t.Date({ description: 'The start datetime of sweeps to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'BankTransferSweepListRequest',
    description:
      'BankTransferSweepListRequest defines the request schema for `/bank_transfer/sweep/list`',
  },
)

export const BankTransferSweepListResponseSchema = t.Object(
  { request_id: RequestIDSchema, sweeps: t.Array(BankTransferSweepSchema) },
  {
    title: 'BankTransferSweepListResponse',
    description:
      'BankTransferSweepListResponse defines the response schema for `/bank_transfer/sweep/list`',
  },
)

export const BankTransfersEventsUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: t.String({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: t.String({ description: '`BANK_TRANSFERS`' }),
  },
  {
    title: 'BankTransfersEventsUpdateWebhook',
    description:
      'Fired when new bank transfer events are available. Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`.',
  },
)

export const BankTransfersEventsUpdateWebhookForAuthSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: t.String({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: t.String({ description: '`BANK_TRANSFERS`' }),
  },
  {
    title: 'BankTransfersEventsUpdateWebhookForAuth',
    description:
      'Fired when new ACH events are available. To begin receiving this webhook, you must first register your webhook listener endpoint via the [webhooks page in the Dashboard](https://dashboard.plaid.com/team/webhooks). The `BANK_TRANSFERS_EVENTS_UPDATE` webhook can be used to track the progress of ACH transfers used in [micro-deposit verification](/docs/auth/coverage/microdeposit-events/). Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`. Note that [Transfer](https://plaid.com/docs/transfer) customers should use Transfer webhooks instead of using `BANK_TRANSFERS_EVENTS_UPDATE`; see [micro-deposit events documentation](https://plaid.com/docs/auth/coverage/microdeposit-events/) for more details.',
  },
)

export const CategoriesGetRequestSchema = t.Object(
  {},
  { description: 'CategoriesGetRequest defines the request schema for `/categories/get`' },
)

export const CategorySchema = t.Object(
  {
    category_id: t.String({
      description:
        'An identifying number for the category. `category_id` is a Plaid-specific identifier and does not necessarily correspond to merchant category codes.',
    }),
    group: t.String({
      description:
        '`place` for physical transactions or `special` for other transactions such as bank charges.',
    }),
    hierarchy: t.Array(t.String(), {
      description: 'A hierarchical array of the categories to which this `category_id` belongs.',
    }),
  },
  { title: 'Category', description: 'Information describing a transaction category' },
)

export const CategoriesGetResponseSchema = t.Object(
  {
    categories: t.Array(CategorySchema, {
      description: 'An array of all of the transaction categories used by Plaid.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'CategoriesGetResponse defines the response schema for `/categories/get`' },
)

export const CitySchema = t.String({
  example: 'Pawnee',
  title: 'CityName',
  description: "City from the end user's address",
})

export const CityNullableSchema = t.Union([
  t.String({
    example: 'Pawnee',
    title: 'CityName',
    description: "City from the end user's address",
  }),
  t.Null(),
])

export const CounterpartyTypeSchema = t.UnionEnum(
  ['merchant', 'financial_institution', 'payment_app', 'marketplace', 'payment_terminal'],
  {
    title: 'CounterpartyType',
    description:
      'The counterparty type.\n\n`merchant`: a provider of goods or services for purchase\n`financial_institution`: a financial entity (bank, credit union, BNPL, fintech)\n`payment_app`: a transfer or P2P app (e.g. Zelle)\n`marketplace`: a marketplace (e.g DoorDash, Google Play Store)\n`payment_terminal`: a point-of-sale payment terminal (e.g Square, Toast)',
    default: undefined,
  },
)

export const CounterpartySchema = t.Object(
  {
    entity_id: t.Optional(
      t.Union([
        t.String({
          description: 'A unique, stable, Plaid-generated id that maps to the counterparty.',
        }),
        t.Null(),
      ]),
    ),
    logo_url: t.Union([
      t.String({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
      t.Null(),
    ]),
    name: t.String({
      description:
        'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
    }),
    type: CounterpartyTypeSchema,
    website: t.Union([
      t.String({ description: 'The website associated with the counterparty.' }),
      t.Null(),
    ]),
  },
  {
    title: 'Counterparty',
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  },
)

export const PaymentChannelSchema = t.UnionEnum(['online', 'in store', 'other'], {
  title: 'Transaction Payment Channel',
  description:
    'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.',
  default: undefined,
})

export const PersonalFinanceCategorySchema = t.Union([
  t.Object(
    {
      detailed: t.String({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
      primary: t.String({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
    },
    {
      title: 'PersonalFinanceCategory',
      description:
        'Information describing the intent of the transaction. Most relevant for personal finance use cases, but not limited to such use cases.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
    },
  ),
  t.Null(),
])

export const EnhancementsSchema = t.Object(
  {
    category: t.Array(t.String(), {
      description:
        'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    category_id: t.Union([
      t.String({
        description:
          'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
      t.Null(),
    ]),
    check_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        t.Null(),
      ]),
    ),
    counterparties: t.Optional(
      t.Array(CounterpartySchema, {
        description:
          'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
      }),
    ),
    location: LocationSchema,
    logo_url: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
        }),
        t.Null(),
      ]),
    ),
    merchant_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
        }),
        t.Null(),
      ]),
    ),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: t.Optional(PersonalFinanceCategorySchema),
    personal_finance_category_icon_url: t.Optional(
      t.String({
        description:
          'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
      }),
    ),
    website: t.Optional(
      t.Union([
        t.String({ description: 'The website associated with this transaction, if available.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Enhancements',
    description: 'A grouping of the Plaid produced transaction enhancement fields.',
  },
)

export const ClientProvidedEnhancedTransactionSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      description:
        "The value of the transaction, denominated in the account's currency, as stated in `iso_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
    }),
    description: t.String({ description: 'The raw description of the transaction.' }),
    enhancements: EnhancementsSchema,
    id: t.String({
      description: "Unique transaction identifier to tie transactions back to clients' systems.",
    }),
    iso_currency_code: t.String({ description: 'The ISO-4217 currency code of the transaction.' }),
  },
  {
    title: 'ClientProvidedEnhancedTransaction',
    description: 'A client-provided transaction that Plaid has enhanced.',
  },
)

export const EnrichTransactionDirectionSchema = t.UnionEnum(['INFLOW', 'OUTFLOW'], {
  title: 'EnrichTransactionDirection',
  description:
    'The direction of the transaction from the perspective of the account holder:\n\n`OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.)\n\n`INFLOW` - Includes incoming transfers, refunds, and income. (Typically represented as a positive value on checking accounts and debit cards and a negative value on credit cards.)',
  default: undefined,
})

export const EnrichmentsSchema = t.Object(
  {
    check_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        t.Null(),
      ]),
    ),
    counterparties: t.Array(CounterpartySchema, {
      description:
        'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
    }),
    entity_id: t.Optional(
      t.Union([
        t.String({
          description:
            'A unique, stable, Plaid-generated id that maps to the primary counterparty.',
        }),
        t.Null(),
      ]),
    ),
    legacy_category: t.Optional(
      t.Array(t.String(), {
        description:
          'A hierarchical array of the legacy categories to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
        deprecated: true,
      }),
    ),
    legacy_category_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the legacy category to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    location: LocationSchema,
    logo_url: t.Union([
      t.String({
        description:
          'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
      t.Null(),
    ]),
    merchant_name: t.Union([
      t.String({
        description:
          'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      }),
      t.Null(),
    ]),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: PersonalFinanceCategorySchema,
    personal_finance_category_icon_url: t.String({
      description:
        'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
    }),
    website: t.Union([
      t.String({ description: 'The website associated with this transaction.' }),
      t.Null(),
    ]),
  },
  {
    title: 'Enrichments',
    description: 'A grouping of the Plaid produced transaction enrichment fields.',
  },
)

export const ClientProvidedEnrichedTransactionSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      description: 'The absolute value of the transaction (>= 0)',
    }),
    description: t.String({ description: 'The raw description of the transaction.' }),
    direction: t.Optional(EnrichTransactionDirectionSchema),
    enrichments: EnrichmentsSchema,
    id: t.String({
      description: 'The unique ID for the transaction as provided by you in the request.',
    }),
    iso_currency_code: t.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
  },
  {
    title: 'ClientProvidedEnrichedTransaction',
    description: 'A client-provided transaction that Plaid has enriched.',
  },
)

export const ClientProvidedRawTransactionSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      description:
        'The value of the transaction with direction. (NOTE: this will affect enrichment results, so directions are important):.\n  Negative (-) for credits (e.g., incoming transfers, refunds)\n  Positive (+) for debits (e.g., purchases, fees, outgoing transfers)',
    }),
    description: t.String({ description: 'The raw description of the transaction.' }),
    id: t.String({
      description:
        'A unique ID for the transaction used to help you tie data back to your systems.',
    }),
    iso_currency_code: t.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
  },
  {
    title: 'ClientProvidedRawTransaction',
    description: 'A client-provided transaction for Plaid to enhance.',
  },
)

export const ClientProvidedTransactionLocationSchema = t.Object(
  {
    address: t.Optional(
      t.String({ description: 'The street address where the transaction occurred.' }),
    ),
    city: t.Optional(t.String({ description: 'The city where the transaction occurred.' })),
    country: t.Optional(t.String({ description: 'The country where the transaction occurred.' })),
    postal_code: t.Optional(
      t.String({ description: 'The postal code where the transaction occurred.' }),
    ),
    region: t.Optional(
      t.String({ description: 'The region or state where the transaction occurred.' }),
    ),
  },
  {
    title: 'ClientProvidedTransactionLocation',
    description:
      'A representation of where a transaction took place. \n\nUse this field to pass in structured location information you may have about your transactions. Providing location data is optional but can increase result quality. If you have unstructured location information, it may be appended to the `description` field.',
  },
)

export const ClientProvidedTransactionSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      description:
        'The absolute value of the transaction (>= 0). When testing Enrich, note that `amount` data should be realistic. Unrealistic or inaccurate `amount` data may result in reduced quality output.',
    }),
    date_posted: t.Optional(
      t.Date({
        description:
          'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format.',
      }),
    ),
    description: t.String({
      description:
        'The raw description of the transaction. If you have location data in available an unstructured format, it may be appended to the `description` field.',
    }),
    direction: EnrichTransactionDirectionSchema,
    id: t.String({
      description:
        'A unique ID for the transaction used to help you tie data back to your systems.',
    }),
    iso_currency_code: t.String({
      description: 'The ISO-4217 currency code of the transaction e.g. USD.',
    }),
    location: t.Optional(ClientProvidedTransactionLocationSchema),
    mcc: t.Optional(
      t.String({
        description:
          "Merchant category codes (MCCs) are four-digit numbers that describe a merchant's primary business activities.",
      }),
    ),
  },
  {
    title: 'ClientProvidedTransaction',
    description: 'A client-provided transaction for Plaid to enrich.',
  },
)

export const ClientUserIDSchema = t.String({
  minLength: 1,
  example: 'your-db-id-3b24110',
  title: 'ClientUserID',
  description:
    'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
})

export const ClientUserIDNullableSchema = t.Union([
  t.String({
    minLength: 1,
    example: 'your-db-id-3b24110',
    title: 'ClientUserID',
    description:
      'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
  }),
  t.Null(),
])

export const ConnectedApplicationSchema = t.Object(
  {
    application_id: ApplicationIDSchema,
    application_url: t.Optional(
      t.Union([t.String({ description: "The URL for the application's website" }), t.Null()]),
    ),
    created_at: t.Date({
      example: '2020-01-01',
      description:
        'The date this application was linked in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
    }),
    display_name: t.Optional(
      t.Union([
        t.String({ description: 'A human-readable name of the application for display purposes' }),
        t.Null(),
      ]),
    ),
    logo_url: t.Optional(
      t.Union([
        t.String({ description: 'A URL that links to the application logo image.' }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The name of the application' }),
    reason_for_access: t.Optional(
      t.Union([
        t.String({
          description:
            'A string provided by the connected app stating why they use their respective enabled products.',
        }),
        t.Null(),
      ]),
    ),
    scopes: t.Optional(ScopesNullableSchema),
  },
  { description: 'Describes the connected application for a particular end user.' },
)

export const ConsentPaymentIdempotencyKeySchema = t.String({
  minLength: 1,
  maxLength: 128,
  title: 'ConsentPaymentIdempotencyKey',
  description:
    'A random key provided by the client, per unique consent payment. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a consent payment fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single payment is created. If the request was successfully processed, it will prevent any payment that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
})

export const CountryCodeSchema = t.UnionEnum(
  ['US', 'GB', 'ES', 'NL', 'FR', 'IE', 'CA', 'DE', 'IT', 'PL', 'DK', 'NO', 'SE', 'EE', 'LT', 'LV'],
  {
    title: 'CountryCode',
    description: 'ISO-3166-1 alpha-2 country code standard.',
    default: undefined,
  },
)

export const CreditDocumentTypeSchema = t.Union([
  t.String({
    title: 'CreditDocumentType',
    description:
      'The type of document.\n\n`PAYSTUB`: A paystub.\n\n`BANK_STATEMENT`: A bank statement.\n\n`US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`US_MILITARY_CLES`: A Civilian Leave and Earnings Statment (CLES) issued by the US military.\n\n`GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`NONE`: Used to indicate that there is no underlying document for the data.\n\n`UNKNOWN`: Document type could not be determined.',
  }),
  t.Null(),
])

export const CreditDocumentMetadataSchema = t.Object(
  {
    document_type: CreditDocumentTypeSchema,
    download_url: t.Union([
      t.String({ description: 'Signed URL to retrieve the underlying file.' }),
      t.Null(),
    ]),
    name: t.String({ description: 'The name of the document.' }),
    status: t.Union([
      t.String({ description: 'The processing status of the document.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditDocumentMetadata',
    description: 'Object representing metadata pertaining to the document.',
  },
)

export const CreditPayStubAddressSchema = t.Object(
  {
    city: t.Union([t.String({ description: 'The full city name.' }), t.Null()]),
    country: t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code.' }), t.Null()]),
    postal_code: t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
    region: t.Union([t.String({ description: 'The region or state.\nExample: `"NC"`' }), t.Null()]),
    street: t.Union([t.String({ description: 'The full street address.' }), t.Null()]),
  },
  { title: 'CreditPayStubAddress', description: 'Address on the pay stub.' },
)

export const Credit1099FilerSchema = t.Object(
  {
    address: t.Optional(CreditPayStubAddressSchema),
    name: t.Optional(t.Union([t.String({ description: 'Name of filer.' }), t.Null()])),
    tin: t.Optional(
      t.Union([t.String({ description: 'Tax identification number of filer.' }), t.Null()]),
    ),
    type: t.Optional(
      t.Union([
        t.String({
          description:
            'One of the following values will be provided: Payment Settlement Entity (PSE), Electronic Payment Facilitator (EPF), Other Third Party',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Credit1099Filer',
    description: 'An object representing a filer used by 1099-K tax documents.',
  },
)

export const Form1099TypeSchema = t.UnionEnum(
  ['FORM_1099_TYPE_UNKNOWN', 'FORM_1099_TYPE_MISC', 'FORM_1099_TYPE_K'],
  { title: 'Form1099Type', description: 'Form 1099 Type', default: undefined },
)

export const Credit1099PayerSchema = t.Object(
  {
    address: t.Optional(CreditPayStubAddressSchema),
    name: t.Optional(t.Union([t.String({ description: 'Name of payer.' }), t.Null()])),
    telephone_number: t.Optional(
      t.Union([t.String({ description: 'Telephone number of payer.' }), t.Null()]),
    ),
    tin: t.Optional(
      t.Union([t.String({ description: 'Tax identification number of payer.' }), t.Null()]),
    ),
  },
  {
    title: 'Credit1099Payer',
    description: 'An object representing a payer used by 1099-MISC tax documents.',
  },
)

export const Credit1099RecipientSchema = t.Object(
  {
    account_number: t.Optional(
      t.Union([t.String({ description: 'Account number number of recipient.' }), t.Null()]),
    ),
    address: t.Optional(CreditPayStubAddressSchema),
    facta_filing_requirement: t.Optional(
      t.Union([t.String({ description: 'Checked if FACTA is a filing requirement.' }), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Name of recipient.' }), t.Null()])),
    second_tin_exists: t.Optional(
      t.Union([t.String({ description: 'Checked if 2nd TIN exists.' }), t.Null()]),
    ),
    tin: t.Optional(
      t.Union([t.String({ description: 'Tax identification number of recipient.' }), t.Null()]),
    ),
  },
  {
    title: 'Credit1099Recipient',
    description:
      'An object representing a recipient used in both 1099-K and 1099-MISC tax documents.',
  },
)

export const Credit1099Schema = t.Object(
  {
    april_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for April.' }),
        t.Null(),
      ]),
    ),
    august_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for August.' }),
        t.Null(),
      ]),
    ),
    card_not_present_transaction: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount in card not present transactions.' }),
        t.Null(),
      ]),
    ),
    crop_insurance_proceeds: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount of crop insurance proceeds.' }),
        t.Null(),
      ]),
    ),
    december_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for December.' }),
        t.Null(),
      ]),
    ),
    document_id: t.Union([
      t.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
      t.Null(),
    ]),
    document_metadata: t.Optional(CreditDocumentMetadataSchema),
    excess_golden_parachute_payments: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of golden parachute payments made by payer.',
        }),
        t.Null(),
      ]),
    ),
    february_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for February.' }),
        t.Null(),
      ]),
    ),
    federal_income_tax_withheld: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of federal income tax withheld from payer.',
        }),
        t.Null(),
      ]),
    ),
    filer: t.Optional(Credit1099FilerSchema),
    fishing_boat_proceeds: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount of fishing boat proceeds from payer.' }),
        t.Null(),
      ]),
    ),
    form_1099_type: t.Optional(Form1099TypeSchema),
    gross_amount: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Gross amount reported.' }), t.Null()]),
    ),
    gross_proceeds_paid_to_an_attorney: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of gross proceeds paid to an attorney by payer.',
        }),
        t.Null(),
      ]),
    ),
    january_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for January.' }),
        t.Null(),
      ]),
    ),
    july_amount: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Amount reported for July.' }), t.Null()]),
    ),
    june_amount: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Amount reported for June.' }), t.Null()]),
    ),
    march_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for March.' }),
        t.Null(),
      ]),
    ),
    may_amount: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Amount reported for May.' }), t.Null()]),
    ),
    medical_and_healthcare_payments: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of medical and healthcare payments from payer.',
        }),
        t.Null(),
      ]),
    ),
    merchant_category_code: t.Optional(
      t.Union([t.String({ description: 'Merchant category of filer.' }), t.Null()]),
    ),
    nonemployee_compensation: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of nonemployee compensation from payer.',
        }),
        t.Null(),
      ]),
    ),
    november_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for November.' }),
        t.Null(),
      ]),
    ),
    number_of_payment_transactions: t.Optional(
      t.Union([t.String({ description: 'Number of payment transactions made.' }), t.Null()]),
    ),
    october_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for October.' }),
        t.Null(),
      ]),
    ),
    other_income: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount in other income by payer.' }),
        t.Null(),
      ]),
    ),
    payer: t.Optional(Credit1099PayerSchema),
    payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer: t.Optional(
      t.Union([
        t.String({
          description: 'Whether or not payer made direct sales over $5000 of consumer products.',
        }),
        t.Null(),
      ]),
    ),
    payer_state_number: t.Optional(
      t.Union([t.String({ description: 'Primary state ID.' }), t.Null()]),
    ),
    payer_state_number_lower: t.Optional(
      t.Union([t.String({ description: 'Secondary state ID.' }), t.Null()]),
    ),
    primary_state: t.Optional(
      t.Union([t.String({ description: 'Primary state of business.' }), t.Null()]),
    ),
    primary_state_id: t.Optional(
      t.Union([t.String({ description: 'Primary state ID.' }), t.Null()]),
    ),
    primary_state_income_tax: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'State income tax reported for primary state.' }),
        t.Null(),
      ]),
    ),
    pse_name: t.Optional(
      t.Union([
        t.String({ description: 'Name of the PSE (Payment Settlement Entity).' }),
        t.Null(),
      ]),
    ),
    pse_telephone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'Formatted (XXX) XXX-XXXX. Phone number of the PSE (Payment Settlement Entity).',
        }),
        t.Null(),
      ]),
    ),
    recipient: t.Optional(Credit1099RecipientSchema),
    rents: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Amount in rent by payer.' }), t.Null()]),
    ),
    royalties: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount in royalties by payer.' }),
        t.Null(),
      ]),
    ),
    secondary_state: t.Optional(
      t.Union([t.String({ description: 'Secondary state of business.' }), t.Null()]),
    ),
    secondary_state_id: t.Optional(
      t.Union([t.String({ description: 'Secondary state ID.' }), t.Null()]),
    ),
    secondary_state_income_tax: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'State income tax reported for secondary state.',
        }),
        t.Null(),
      ]),
    ),
    section_409a_deferrals: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount of 409A deferrals earned by payer.' }),
        t.Null(),
      ]),
    ),
    section_409a_income: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount of 409A income earned by payer.' }),
        t.Null(),
      ]),
    ),
    september_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount reported for September.' }),
        t.Null(),
      ]),
    ),
    state_income: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'State income reported for primary state.' }),
        t.Null(),
      ]),
    ),
    state_income_lower: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'State income reported for secondary state.' }),
        t.Null(),
      ]),
    ),
    state_tax_withheld: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of state tax withheld of payer for primary state.',
        }),
        t.Null(),
      ]),
    ),
    state_tax_withheld_lower: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Amount of state tax withheld of payer for secondary state.',
        }),
        t.Null(),
      ]),
    ),
    substitute_payments_in_lieu_of_dividends_or_interest: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Amount of substitute payments made by payer.' }),
        t.Null(),
      ]),
    ),
    tax_year: t.Optional(
      t.Union([t.String({ description: 'Tax year of the tax form.' }), t.Null()]),
    ),
    transactions_reported: t.Optional(
      t.Union([
        t.String({
          description: 'One of the values will be provided Payment card Third party network',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Credit1099', description: "An object representing an end user's 1099 tax form" },
)

export const CreditAccountSchema = t.String({
  title: 'CreditAccount',
  description:
    'A credit card type account. Supported products for `credit` accounts are: Balance, Transactions, Identity, and Liabilities.',
})

export const CreditIsoCurrencyCodeSchema = t.Union([
  t.String({ description: 'The ISO 4217 currency code of the amount or balance.' }),
  t.Null(),
])

export const CreditUnofficialCurrencyCodeSchema = t.Union([
  t.String({
    description:
      'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
  }),
  t.Null(),
])

export const CreditAmountWithCurrencySchema = t.Object(
  {
    amount: t.Optional(t.Number({ description: 'Value of amount with up to 2 decimal places.' })),
    iso_currency_code: t.Optional(CreditIsoCurrencyCodeSchema),
    unofficial_currency_code: t.Optional(CreditUnofficialCurrencyCodeSchema),
  },
  {
    description:
      'This contains an amount, denominated in the currency specified by either `iso_currency_code` or `unofficial_currency_code`',
  },
)

export const CreditAuditCopyTokenCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    report_tokens: t.Array(
      t.String({
        description: 'The report token. It can be an asset report token or an income report token.',
      }),
      {
        description:
          'List of report tokens; can include both Asset Report tokens and Income Report tokens.',
      },
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenCreateRequest defines the request schema for `/credit/audit_copy_token/create`',
  },
)

export const CreditAuditCopyTokenCreateResponseSchema = t.Object(
  {
    audit_copy_token: t.String({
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

export const CreditAuditCopyTokenRemoveRequestSchema = t.Object(
  {
    audit_copy_token: t.String({
      description:
        'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenRemoveRequest defines the request schema for `/credit/audit_copy_token/remove`',
  },
)

export const CreditAuditCopyTokenRemoveResponseSchema = t.Object(
  {
    removed: t.Boolean({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditAuditCopyTokenRemoveResponse defines the response schema for `/credit/audit_copy_token/remove`',
  },
)

export const CreditAuditCopyTokenUpdateRequestSchema = t.Object(
  {
    audit_copy_token: t.String({ description: 'The `audit_copy_token` you would like to update.' }),
    client_id: t.Optional(APIClientIDSchema),
    report_tokens: t.Array(AssetReportTokenSchema, {
      description:
        'Array of tokens which the specified Audit Copy Token will be updated with. The types of token supported are asset report token and employment report token. There can be at most 1 of each type can be in the array.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'CreditAuditCopyTokenUpdateRequest defines the request schema for `/credit/audit_copy_token/update`',
  },
)

export const CreditAuditCopyTokenUpdateResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    updated: t.Boolean({ description: '`true` if the Audit Copy Token was successfully updated.' }),
  },
  {
    description:
      'CreditAuditCopyTokenUpdateResponse defines the response schema for `/credit/audit_copy_token/update`',
  },
)

export const CreditBankEmployerSchema = t.Object(
  { name: t.String({ description: 'Name of the employer.' }) },
  { description: 'Object containing employer data.' },
)

export const CreditBankEmploymentSchema = t.Object(
  {
    account_id: t.String({ description: "Plaid's unique identifier for the account." }),
    bank_employment_id: t.String({ description: 'A unique identifier for the bank employment.' }),
    earliest_deposit_date: t.Date({
      description:
        'The date of the earliest deposit from this employer from within the period of the days requested.',
    }),
    employer: CreditBankEmployerSchema,
    latest_deposit_date: t.Date({
      description: 'The date of the most recent deposit from this employer.',
    }),
  },
  { description: 'Detailed information for the bank employment.' },
)

export const UserTokenSchema = t.String({
  title: 'UserToken',
  description: 'The user token associated with the User data is being requested for.',
})

export const CreditBankEmploymentGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    title: 'CreditBankEmploymentGetRequest',
    description:
      'CreditBankEmploymentGetRequest defines the request schema for `/beta/credit/v1/bank_employment/get`.',
  },
)

export const CreditBankIncomeAccountTypeSchema = t.Literal('depository', {
  description: 'The account type. This will always be `depository`.',
})

export const CreditBankIncomeAccountSchema = t.Object(
  {
    account_id: t.String({ description: "Plaid's unique identifier for the account." }),
    mask: t.Union([
      t.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.\nNote that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
      t.Null(),
    ]),
    name: t.String({ description: 'The name of the bank account.' }),
    official_name: t.Union([
      t.String({ description: 'The official name of the bank account.' }),
      t.Null(),
    ]),
    owners: t.Array(OwnerSchema),
    subtype: DepositoryAccountSubtypeSchema,
    type: CreditBankIncomeAccountTypeSchema,
  },
  { description: "The Item's bank accounts that have the selected data." },
)

export const CreditBankEmploymentItemSchema = t.Object(
  {
    bank_employment_accounts: t.Array(CreditBankIncomeAccountSchema, {
      description: "The Item's accounts that have Bank Employment data.",
    }),
    bank_employments: t.Array(CreditBankEmploymentSchema, {
      description:
        'The bank employment information for this Item. Each entry in the array is a different employer found.',
    }),
    institution_id: t.String({
      description: 'The unique identifier of the institution associated with the Item.',
    }),
    institution_name: t.String({
      description: 'The name of the institution associated with the Item.',
    }),
    item_id: t.String({ description: 'The unique identifier for the Item.' }),
    last_updated_time: t.Date({
      description:
        'The time when this Item\'s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
  },
  { description: "The details and metadata for an end user's Item." },
)

export const CreditBankIncomeErrorTypeSchema = t.UnionEnum(
  [
    'INTERNAL_SERVER_ERROR',
    'INSUFFICIENT_CREDENTIALS',
    'ITEM_LOCKED',
    'USER_SETUP_REQUIRED',
    'COUNTRY_NOT_SUPPORTED',
    'INSTITUTION_DOWN',
    'INSTITUTION_NO_LONGER_SUPPORTED',
    'INSTITUTION_NOT_RESPONDING',
    'INVALID_CREDENTIALS',
    'INVALID_MFA',
    'INVALID_SEND_METHOD',
    'ITEM_LOGIN_REQUIRED',
    'MFA_NOT_SUPPORTED',
    'NO_ACCOUNTS',
    'ITEM_NOT_SUPPORTED',
    'ACCESS_NOT_GRANTED',
  ],
  {
    description: 'A broad categorization of the error. Safe for programmatic use.',
    default: undefined,
  },
)

export const CreditBankIncomeCauseSchema = t.Object(
  {
    display_message: t.String({
      description:
        'A user-friendly representation of the error code. null if the error is not related to user action.\nThis may change over time and is not safe for programmatic use.',
    }),
    error_code: t.String({
      description:
        'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will be `null` if no error has occurred.',
    }),
    error_message: t.String({
      description:
        'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
    }),
    error_type: CreditBankIncomeErrorTypeSchema,
    item_id: t.String({ description: 'The `item_id` of the Item associated with this warning.' }),
  },
  {
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  },
)

export const CreditBankIncomeWarningCodeSchema = t.UnionEnum(
  [
    'IDENTITY_UNAVAILABLE',
    'TRANSACTIONS_UNAVAILABLE',
    'ITEM_UNAPPROVED',
    'REPORT_DELETED',
    'DATA_UNAVAILABLE',
  ],
  {
    description:
      'The warning code identifies a specific kind of warning.\n`IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item\n`TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item\n`ITEM_UNAPPROVED`: User did not grant permission to share data for the Item\n`REPORT_DELETED`: Report deleted due to customer or consumer request\n`DATA_UNAVAILABLE`: No relevant data was found for the Item',
    default: undefined,
  },
)

export const CreditBankEmploymentWarningTypeSchema = t.Literal('BANK_EMPLOYMENT_WARNING', {
  description: 'The warning type which will always be `BANK_EMPLOYMENT_WARNING`.',
})

export const CreditBankEmploymentWarningSchema = t.Object(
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

export const CreditBankEmploymentReportSchema = t.Object(
  {
    bank_employment_report_id: t.String({
      description: 'The unique identifier associated with the Bank Employment Report.',
    }),
    days_requested: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of days requested by the customer for the Bank Employment Report.',
    }),
    generated_time: t.Date({
      description:
        'The time when the Bank Employment Report was generated, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
    }),
    items: t.Array(CreditBankEmploymentItemSchema, {
      description:
        'The list of Items in the report along with the associated metadata about the Item.',
    }),
    warnings: t.Array(CreditBankEmploymentWarningSchema, {
      description:
        'If data from the Bank Employment report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
    }),
  },
  { description: 'The report of the Bank Employment data for an end user.' },
)

export const CreditBankEmploymentGetResponseSchema = t.Object(
  {
    bank_employment_reports: t.Array(CreditBankEmploymentReportSchema, {
      description:
        'Bank Employment data. Each entry in the array will be a distinct bank employment report.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'CreditBankEmploymentGetResponse',
    description:
      'CreditBankEmploymentGetResponse defines the response schema for `/beta/credit/v1/bank_employment/get`.',
  },
)

export const CreditBankIncomeTransactionSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        description:
          "The settled value of the transaction, denominated in the transactions's currency as stated in `iso_currency_code` or `unofficial_currency_code`.\nPositive values when money moves out of the account; negative values when money moves in.\nFor example, credit card purchases are positive; credit card payment, direct deposits, and refunds are negative.",
      }),
    ),
    check_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The check number of the transaction. This field is only populated for check transactions.',
        }),
        t.Null(),
      ]),
    ),
    date: t.Optional(
      t.Date({
        description:
          'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted.\nBoth dates are returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    iso_currency_code: t.Optional(CreditIsoCurrencyCodeSchema),
    name: t.Optional(t.String({ description: 'The merchant name or transaction description.' })),
    original_description: t.Optional(
      t.Union([
        t.String({
          description:
            'The string returned by the financial institution to describe the transaction.',
        }),
        t.Null(),
      ]),
    ),
    pending: t.Optional(
      t.Boolean({
        description:
          'When true, identifies the transaction as pending or unsettled.\nPending transaction details (name, type, amount, category ID) may change before they are settled.',
      }),
    ),
    transaction_id: t.Optional(
      t.String({
        description:
          'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
      }),
    ),
    unofficial_currency_code: t.Optional(CreditUnofficialCurrencyCodeSchema),
  },
  { description: "The transactions data for the end user's income source(s)." },
)

export const CreditBankIncomeHistoricalSummarySchema = t.Object(
  {
    end_date: t.Optional(
      t.Date({
        description:
          'The end date of the period included in this monthly summary.\nThis date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    start_date: t.Optional(
      t.Date({
        description:
          'The start date of the period covered in this monthly summary.\nThis date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    total_amount: t.Optional(
      t.Number({
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
        deprecated: true,
      }),
    ),
    total_amounts: t.Optional(
      t.Array(CreditAmountWithCurrencySchema, {
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis can contain multiple amounts, with each amount denominated in one unique currency.',
      }),
    ),
    transactions: t.Optional(t.Array(CreditBankIncomeTransactionSchema)),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: "The end user's monthly summary for the income source(s)." },
)

export const CreditBankIncomeSummarySchema = t.Object(
  {
    end_date: t.Optional(
      t.Date({
        description:
          "The latest date in which all income sources identified by Plaid appear in the user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    historical_summary: t.Optional(t.Array(CreditBankIncomeHistoricalSummarySchema)),
    income_categories_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of income categories per end user.',
      }),
    ),
    income_sources_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of income sources per end user.',
      }),
    ),
    income_transactions_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of income transactions per end user.',
      }),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    start_date: t.Optional(
      t.Date({
        description:
          "The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    total_amount: t.Optional(
      t.Number({
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.",
        deprecated: true,
      }),
    ),
    total_amounts: t.Optional(
      t.Array(CreditAmountWithCurrencySchema, {
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis can contain multiple amounts, with each amount denominated in one unique currency.",
      }),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Summary for bank income across all income sources and items (max history of 730 days).',
  },
)

export const CreditBankIncomeCategorySchema = t.UnionEnum(
  [
    'SALARY',
    'UNEMPLOYMENT',
    'CASH',
    'GIG_ECONOMY',
    'RENTAL',
    'CHILD_SUPPORT',
    'MILITARY',
    'RETIREMENT',
    'LONG_TERM_DISABILITY',
    'BANK_INTEREST',
    'CASH_DEPOSIT',
    'TRANSFER_FROM_APPLICATION',
    'TAX_REFUND',
    'OTHER',
  ],
  { description: 'The income category.', default: undefined },
)

export const CreditBankIncomePayFrequencySchema = t.UnionEnum(
  ['WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY', 'UNKNOWN'],
  { description: 'The income pay frequency.', default: undefined },
)

export const CreditBankIncomeSourceSchema = t.Object(
  {
    account_id: t.Optional(t.String({ description: "Plaid's unique identifier for the account." })),
    end_date: t.Optional(
      t.Date({
        description:
          'Maximum of all dates within the specific income sources in the user’s bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      }),
    ),
    historical_summary: t.Optional(t.Array(CreditBankIncomeHistoricalSummarySchema)),
    income_category: t.Optional(CreditBankIncomeCategorySchema),
    income_description: t.Optional(
      t.String({
        description:
          'The most common name or original description for the underlying income transactions.',
      }),
    ),
    income_source_id: t.Optional(
      t.String({ description: 'A unique identifier for an income source.' }),
    ),
    pay_frequency: t.Optional(CreditBankIncomePayFrequencySchema),
    start_date: t.Optional(
      t.Date({
        description:
          "Minimum of all dates within the specific income sources in the user's bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      }),
    ),
    total_amount: t.Optional(
      t.Number({
        description:
          'Total amount of earnings in the user’s bank account for the specific income source for days requested by the client.',
      }),
    ),
    transaction_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of transactions for the income source within the start and end date.',
      }),
    ),
  },
  { description: 'Detailed information for the income source.' },
)

export const CreditBankIncomeItemSchema = t.Object(
  {
    bank_income_accounts: t.Optional(
      t.Array(CreditBankIncomeAccountSchema, {
        description: "The Item's accounts that have Bank Income data.",
      }),
    ),
    bank_income_sources: t.Optional(
      t.Array(CreditBankIncomeSourceSchema, {
        description:
          'The income sources for this Item. Each entry in the array is a single income source.',
      }),
    ),
    institution_id: t.Optional(
      t.String({
        description: 'The unique identifier of the institution associated with the Item.',
      }),
    ),
    institution_name: t.Optional(
      t.String({ description: 'The name of the institution associated with the Item.' }),
    ),
    item_id: t.Optional(t.String({ description: 'The unique identifier for the Item.' })),
    last_updated_time: t.Optional(
      t.Date({
        description:
          "The time when this Item's data was last retrieved from the financial institution.",
      }),
    ),
  },
  { description: "The details and metadata for an end user's Item." },
)

export const CreditBankIncomeWarningTypeSchema = t.Literal('BANK_INCOME_WARNING', {
  description: 'The warning type which will always be `BANK_INCOME_WARNING`.',
})

export const CreditBankIncomeWarningSchema = t.Object(
  {
    cause: t.Optional(CreditBankIncomeCauseSchema),
    warning_code: t.Optional(CreditBankIncomeWarningCodeSchema),
    warning_type: t.Optional(CreditBankIncomeWarningTypeSchema),
  },
  {
    description:
      'The warning associated with the data that was unavailable for the Bank Income Report.',
  },
)

export const CreditBankIncomeSchema = t.Object(
  {
    bank_income_id: t.Optional(
      t.String({ description: 'The unique identifier associated with the Bank Income Report.' }),
    ),
    bank_income_summary: t.Optional(CreditBankIncomeSummarySchema),
    days_requested: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of days requested by the customer for the Bank Income Report.',
      }),
    ),
    generated_time: t.Optional(
      t.Date({ description: 'The time when the Bank Income Report was generated.' }),
    ),
    items: t.Optional(
      t.Array(CreditBankIncomeItemSchema, {
        description:
          'The list of Items in the report along with the associated metadata about the Item.',
      }),
    ),
    warnings: t.Optional(
      t.Array(CreditBankIncomeWarningSchema, {
        description:
          'If data from the Bank Income report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
      }),
    ),
  },
  { description: 'The report of the Bank Income data for an end user.' },
)

export const CreditBankIncomeGetRequestOptionsSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many Bank Income Reports should be fetched. Multiple reports may be available if the report has been re-created or refreshed. If more than one report is available, the most recent reports will be returned first.',
        default: 1,
      }),
    ),
  },
  { description: 'An optional object for `/credit/bank_income/get` request options.' },
)

export const CreditBankIncomeGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(CreditBankIncomeGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    title: 'CreditBankIncomeGetRequest',
    description:
      'CreditBankIncomeGetRequest defines the request schema for `/credit/bank_income/get`.',
  },
)

export const CreditBankIncomeGetResponseSchema = t.Object(
  { bank_income: t.Optional(t.Array(CreditBankIncomeSchema)), request_id: RequestIDSchema },
  {
    title: 'CreditBankIncomeGetResponse',
    description:
      'CreditBankIncomeGetResponse defines the response schema for `/credit/bank_income/get`',
  },
)

export const CreditBankIncomePDFGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    title: 'CreditBankIncomePDFGetRequest',
    description:
      'CreditBankIncomePDFGetRequest defines the request schema for `/credit/bank_income/pdf/get`',
  },
)

export const CreditBankIncomePDFGetResponseSchema = t.File({
  title: 'CreditBankIncomePDFGetResponse',
  description:
    'CreditBankIncomePDFGetResponse defines the response schema for `/credit/bank_income/pdf/get`',
})

export const CreditBankIncomeRefreshRequestOptionsSchema = t.Object(
  {
    days_requested: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many days of data to include in the refresh. If not specified, this will default to the days requested in the most recently generated bank income report for the user.',
      }),
    ),
    webhook: t.Optional(
      t.String({ description: 'The URL where Plaid will send the bank income webhook.' }),
    ),
  },
  { description: 'An optional object for `/credit/bank_income/refresh` request options.' },
)

export const CreditBankIncomeRefreshRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(CreditBankIncomeRefreshRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    title: 'CreditBankIncomeRefreshRequest',
    description:
      'CreditBankIncomeRefreshRequest defines the request schema for `/credit/bank_income/refresh`.',
  },
)

export const CreditBankIncomeRefreshResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'CreditBankIncomeRefreshResponse',
    description:
      'CreditBankIncomeRefreshResponse defines the response schema for `/credit/bank_income/refresh`.',
  },
)

export const CreditCardLiabilitySchema = t.Object(
  {
    account_id: t.Union([
      t.String({ description: 'The ID of the account that this liability belongs to.' }),
      t.Null(),
    ]),
    aprs: t.Array(APRSchema, {
      description:
        'The various interest rates that apply to the account. APR information is not provided by all card issuers; if APR data is not available, this array will be empty.',
    }),
    is_overdue: t.Union([
      t.Boolean({
        description:
          'true if a payment is currently overdue. Availability for this field is limited.',
      }),
      t.Null(),
    ]),
    last_payment_amount: t.Union([
      t.Number({ format: 'double', description: 'The amount of the last payment.' }),
      t.Null(),
    ]),
    last_payment_date: t.Union([
      t.Date({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Availability for this field is limited.',
      }),
      t.Null(),
    ]),
    last_statement_balance: t.Union([
      t.Number({
        format: 'double',
        description: 'The total amount owed as of the last statement issued',
      }),
      t.Null(),
    ]),
    last_statement_issue_date: t.Union([
      t.Date({
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    minimum_payment_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'The minimum payment due for the next billing cycle.',
      }),
      t.Null(),
    ]),
    next_payment_due_date: t.Union([
      t.Date({
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
  },
  { title: 'CreditCardLiability', description: 'An object representing a credit card account.' },
)

export const CreditEmployerVerificationSchema = t.Object(
  { name: t.Union([t.String({ description: 'Name of employer.' }), t.Null()]) },
  { title: 'CreditEmployerVerification', description: 'An object containing employer data.' },
)

export const CreditEmploymentEmployeeTypeSchema = t.Union([
  t.String({
    title: 'CreditEmploymentEmployeeType',
    description:
      'The type of employment for the individual.\n`"FULL_TIME"`: A full-time employee.\n`"PART_TIME"`: A part-time employee.\n`"CONTRACTOR"`: An employee typically hired externally through a contracting group.\n`"TEMPORARY"`: A temporary employee.\n`"OTHER"`: The employee type is not one of the above defined types.',
  }),
  t.Null(),
])

export const CreditEmploymentGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  {
    title: 'CreditEmploymentGetRequest',
    description:
      'CreditEmploymentGetRequest defines the request schema for `/credit/employment/get`.',
  },
)

export const CreditPlatformIdsSchema = t.Object(
  {
    employee_id: t.Union([
      t.String({ description: 'The ID of an employee as given by their employer.' }),
      t.Null(),
    ]),
    payroll_id: t.Union([
      t.String({ description: 'The ID of an employee as given by their payroll.' }),
      t.Null(),
    ]),
    position_id: t.Union([
      t.String({ description: 'The ID of the position of the employee.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditPlatformIds',
    description: 'The object containing a set of ids related to an employee.',
  },
)

export const CreditEmploymentVerificationStatusSchema = t.Union([
  t.String({
    title: 'CreditEmploymentVerificationStatus',
    description: 'Current employment status.',
  }),
  t.Null(),
])

export const CreditEmploymentVerificationSchema = t.Object(
  {
    account_id: t.Union([
      t.String({ description: 'ID of the payroll provider account.' }),
      t.Null(),
    ]),
    employee_type: CreditEmploymentEmployeeTypeSchema,
    employer: CreditEmployerVerificationSchema,
    end_date: t.Union([
      t.Date({
        description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
      }),
      t.Null(),
    ]),
    last_paystub_date: t.Union([
      t.Date({
        description:
          "The date of the employee's most recent paystub in ISO 8601 format (YYYY-MM-DD).",
      }),
      t.Null(),
    ]),
    platform_ids: CreditPlatformIdsSchema,
    start_date: t.Union([
      t.Date({ description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).' }),
      t.Null(),
    ]),
    status: CreditEmploymentVerificationStatusSchema,
    title: t.Union([t.String({ description: 'Current title of employee.' }), t.Null()]),
  },
  {
    title: 'CreditEmploymentVerification',
    description: 'The object containing proof of employment data for an individual.',
  },
)

export const CreditEmploymentItemSchema = t.Object(
  {
    employment_report_token: t.Optional(
      t.String({
        title: 'EmploymentReportToken',
        description: 'Token to represent the underlying Employment data',
      }),
    ),
    employments: t.Array(CreditEmploymentVerificationSchema),
    item_id: ItemIdSchema,
  },
  { title: 'CreditEmploymentItem', description: 'The object containing employment items.' },
)

export const CreditEmploymentGetResponseSchema = t.Object(
  {
    items: t.Array(CreditEmploymentItemSchema, { description: 'Array of employment items.' }),
    request_id: RequestIDSchema,
  },
  {
    title: 'CreditEmploymentGetResponse',
    description:
      'CreditEmploymentGetResponse defines the response schema for `/credit/employment/get`.',
  },
)

export const CreditFreddieMacAssetDetailVOE25Schema = t.Object(
  {
    AssetAccountIdentifier: t.String({
      description: 'A unique alphanumeric string identifying an asset.',
    }),
    AssetAsOfDate: t.String({
      description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD',
    }),
    AssetDaysRequestedCount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
    }),
    AssetDescription: t.Union([
      t.String({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
      t.Null(),
    ]),
    AssetOwnershipType: t.Union([
      t.String({ description: 'Ownership type of the asset account.' }),
      t.Null(),
    ]),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: t.Union([
      t.String({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
      t.Null(),
    ]),
    AssetUniqueIdentifier: t.String({ description: 'A vendor created unique Identifier.' }),
  },
  { title: 'CreditFreddieMacAssetDetail_VOE_2_5', description: 'Details about an asset.' },
)

export const CreditFreddieMacAssetTransactionDetailVOE25Schema = t.Object(
  {
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: t.Date({ description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: t.Union([
      t.String({ description: 'Populate with who did the transaction.' }),
      t.Null(),
    ]),
    AssetTransactionPaidToName: t.Union([
      t.String({ description: 'Populate with for whom the transaction is done.' }),
      t.Null(),
    ]),
    AssetTransactionPostDate: t.Date({ description: 'Asset Transaction Post Date.' }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: t.Union([
      t.String({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
      t.Null(),
    ]),
    AssetTransactionUniqueIdentifier: t.String({
      description: 'A vendor created unique Identifier.',
    }),
    FinancialInstitutionTransactionIdentifier: t.Union([
      t.String({ description: 'FI provided Transaction Identifier.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditFreddieMacAssetTransactionDetail_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetTransactionVOA24Schema = t.Object(
  {
    ASSET_TRANSACTION_DESCRIPTION: t.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  },
  { title: 'CreditFreddieMacAssetTransaction_VOA_2_4', description: 'An object representing...' },
)

export const CreditFreddieMacAssetTransactionVOE25Schema = t.Object(
  {
    ASSET_TRANSACTION_DESCRIPTION: t.Array(AssetTransactionDescriptionSchema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
    ASSET_TRANSACTION_DETAIL: CreditFreddieMacAssetTransactionDetailVOE25Schema,
  },
  { title: 'CreditFreddieMacAssetTransaction_VOE_2_5', description: 'An object representing...' },
)

export const CreditFreddieMacAssetTransactionsVOA24Schema = t.Object(
  { ASSET_TRANSACTION: t.Array(CreditFreddieMacAssetTransactionVOA24Schema) },
  {
    title: 'CreditFreddieMacAssetTransactions_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetTransactionsVOE25Schema = t.Object(
  { ASSET_TRANSACTION: t.Array(CreditFreddieMacAssetTransactionVOE25Schema) },
  {
    title: 'CreditFreddieMacAssetTransactions_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetVOA24Schema = t.Object(
  {
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOA24Schema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  },
  {
    title: 'CreditFreddieMacAsset_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetVOE25Schema = t.Object(
  {
    ASSET_DETAIL: CreditFreddieMacAssetDetailVOE25Schema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOE25Schema,
  },
  {
    title: 'CreditFreddieMacAsset_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetsVOA24Schema = t.Object(
  {
    ASSET: t.Array(CreditFreddieMacAssetVOA24Schema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'CreditFreddieMacAssets_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacAssetsVOE25Schema = t.Object(
  {
    ASSET: t.Array(CreditFreddieMacAssetVOE25Schema, {
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'CreditFreddieMacAssets_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacIndividualNameVOA24Schema = t.Object(
  {
    FirstName: t.String({
      description: 'The first name of the individual represented by the parent object.',
    }),
    LastName: t.String({
      description: 'The last name of the individual represented by the parent object.',
    }),
    MiddleName: t.String({
      description: 'The middle name of the individual represented by the parent object.',
    }),
  },
  {
    title: 'CreditFreddieMacIndividualName_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacLoanIdentifiersVOA24Schema = t.Object(
  { LOAN_IDENTIFIER: t.Array(LoanIdentifierSchema) },
  {
    title: 'CreditFreddieMacLoanIdentifiers_VOA_2_4',
    description: 'Collection of current and previous identifiers for this loan.',
  },
)

export const CreditFreddieMacLoanVOA24Schema = t.Object(
  {
    LOAN_IDENTIFIERS: CreditFreddieMacLoanIdentifiersVOA24Schema,
    LoanRoleType: t.String({ description: 'Type of loan. The value can only be "SubjectLoan"' }),
  },
  {
    title: 'CreditFreddieMacLoan_VOA_2_4',
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  },
)

export const CreditFreddieMacLoansVOA24Schema = t.Object(
  { LOAN: CreditFreddieMacLoanVOA24Schema },
  {
    title: 'CreditFreddieMacLoans_VOA_2_4',
    description: 'A collection of loans that are part of a single deal.',
  },
)

export const CreditFreddieMacPartyIndividualVOA24Schema = t.Object(
  { NAME: CreditFreddieMacIndividualNameVOA24Schema },
  {
    title: 'CreditFreddieMacPartyIndividual_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacPartyVOA24Schema = t.Object(
  {
    INDIVIDUAL: CreditFreddieMacPartyIndividualVOA24Schema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  },
  {
    title: 'CreditFreddieMacParty_VOA_2_4',
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  },
)

export const CreditFreddieMacPartiesVOA24Schema = t.Object(
  { PARTY: t.Array(CreditFreddieMacPartyVOA24Schema) },
  {
    title: 'CreditFreddieMacParties_VOA_2_4',
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  },
)

export const CreditFreddieMacReportingInformationVOA24Schema = t.Object(
  {
    ReportDateTime: t.Optional(
      t.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ),
    ReportIdentifierType: t.Optional(
      t.String({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac. The value can only be "ReportID"',
      }),
    ),
    ReportingInformationIdentifier: t.String({
      description:
        'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
    }),
  },
  {
    title: 'CreditFreddieMacReportingInformation_VOA_2_4',
    description: 'Information about an report identifier and a report name.',
  },
)

export const CreditFreddieMacReportsGetRequestSchema = t.Object(
  {
    audit_copy_token: t.String({
      description:
        'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'CreditFreddieMacReportsGetRequest',
    description:
      'CreditFreddieMacReportsGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  },
)

export const CreditFreddieMacVerificationOfAssetResponseVOA24Schema = t.Object(
  { ASSETS: CreditFreddieMacAssetsVOA24Schema },
  {
    title: 'VerificationOfAssetResponse',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacVerificationOfAssetVOA24Schema = t.Object(
  {
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOA24Schema,
  },
  {
    title: 'CreditFreddieMacVerificationOfAsset_VOA_2_4',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacServiceVOA24Schema = t.Object(
  {
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: t.Array(CreditFreddieMacVerificationOfAssetVOA24Schema),
  },
  {
    title: 'CreditFreddieMacService_VOA_2_4',
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export const CreditFreddieMacServicesVOA24Schema = t.Object(
  { SERVICE: CreditFreddieMacServiceVOA24Schema },
  {
    title: 'CreditFreddieMacServices_VOA_2_4',
    description: 'A collection of objects that describe requests and responses for services.',
  },
)

export const CreditFreddieMacVerificationOfAssetsDealVOA24Schema = t.Object(
  {
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOA24Schema,
  },
  {
    title: 'CreditFreddieMacVerificationOfAssetsDeal_VOA_2_4',
    description: 'An object representing an Asset Report with Freddie Mac schema.',
  },
)

export const CreditFreddieMacVerificationOfAssetsVOA24Schema = t.Object(
  {
    DEAL: CreditFreddieMacVerificationOfAssetsDealVOA24Schema,
    SchemaVersion: t.Number({ description: 'The Verification Of Assets (VOA) schema version.' }),
  },
  {
    title: 'CreditFreddieMacVerificationOfAssets_VOA_2_4',
    description: 'Verification of Assets Report',
  },
)

export const CreditFreddieMacVerificationOfAssetResponseVOE25Schema = t.Object(
  { ASSETS: CreditFreddieMacAssetsVOE25Schema },
  {
    title: 'CreditFreddieMacVerificationOfAssetResponse_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacVerificationOfAssetVOE25Schema = t.Object(
  {
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOE25Schema,
  },
  {
    title: 'CreditFreddieMacVerificationOfAsset_VOE_2_5',
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  },
)

export const CreditFreddieMacServiceVOE25Schema = t.Object(
  {
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: t.Array(CreditFreddieMacVerificationOfAssetVOE25Schema),
  },
  {
    title: 'CreditFreddieMacService_VOE_2_5',
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  },
)

export const CreditFreddieMacServicesVOE25Schema = t.Object(
  { SERVICE: CreditFreddieMacServiceVOE25Schema },
  {
    title: 'CreditFreddieMacServices_VOE_2_5',
    description: 'A collection of objects that describe requests and responses for services.',
  },
)

export const CreditFreddieVerificationOfEmploymentDealVOE25Schema = t.Object(
  {
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOE25Schema,
  },
  {
    title: 'CreditFreddieVerificationOfEmploymentDeal_VOE_2_5',
    description: 'An object representing a Verification of Employment report.',
  },
)

export const CreditFreddieVerificationOfEmploymentVOE25Schema = t.Union([
  t.Object(
    {
      DEAL: CreditFreddieVerificationOfEmploymentDealVOE25Schema,
      SchemaVersion: t.Number({
        description: 'The Verification Of Employment (VOE) schema version.',
      }),
    },
    {
      title: 'CreditFreddieVerificationOfEmployment_VOE_2_5',
      description: 'Verification of Employment Report',
    },
  ),
  t.Null(),
])

export const CreditFreddieMacReportsGetResponseSchema = t.Object(
  {
    VOA: CreditFreddieMacVerificationOfAssetsVOA24Schema,
    VOE: t.Optional(CreditFreddieVerificationOfEmploymentVOE25Schema),
    request_id: RequestIDSchema,
  },
  {
    title: 'CreditFreddieMacReportsGetResponse',
    description:
      'CreditFreddieMacReportsGetResponse defines the response schema for `/credit/freddie_mac/reports/get`',
  },
)

export const PayStubDeductionsBreakdownSchema = t.Object(
  {
    current_amount: t.Union([
      t.Number({ format: 'double', description: 'Raw amount of the deduction' }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'Description of the deduction line item' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    ytd_amount: t.Union([
      t.Number({ format: 'double', description: 'The year-to-date amount of the deduction' }),
      t.Null(),
    ]),
  },
  {
    title: 'PayStubDeductionsBreakdown',
    description: 'An object representing the deduction line items for the pay period',
  },
)

export const PayStubDeductionsTotalSchema = t.Object(
  {
    current_amount: t.Union([
      t.Number({ format: 'double', description: 'Raw amount of the deduction' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    ytd_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'The year-to-date total amount of the deductions',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'PayStubDeductionsTotal',
    description: 'An object representing the total deductions for the pay period',
  },
)

export const CreditPayStubDeductionsSchema = t.Object(
  { breakdown: t.Array(PayStubDeductionsBreakdownSchema), total: PayStubDeductionsTotalSchema },
  {
    title: 'CreditPayStubDeductions',
    description: 'An object with the deduction information found on a pay stub.',
  },
)

export const PayStubEarningsBreakdownCanonicalDescriptionSchema = t.Union([
  t.String({ description: 'Commonly used term to describe the earning line item.' }),
  t.Null(),
])

export const PayStubEarningsBreakdownSchema = t.Object(
  {
    canonical_description: PayStubEarningsBreakdownCanonicalDescriptionSchema,
    current_amount: t.Union([
      t.Number({ format: 'double', description: 'Raw amount of the earning line item.' }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({ description: 'Description of the earning line item.' }),
      t.Null(),
    ]),
    hours: t.Union([
      t.Number({ description: 'Number of hours applicable for this earning.' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    rate: t.Union([
      t.Number({ format: 'double', description: 'Hourly rate applicable for this earning.' }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    ytd_amount: t.Union([
      t.Number({ format: 'double', description: 'The year-to-date amount of the deduction.' }),
      t.Null(),
    ]),
  },
  {
    title: 'PayStubEarningsBreakdown',
    description: 'An object representing the earnings line items for the pay period.',
  },
)

export const PayStubEarningsTotalSchema = t.Object(
  {
    current_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'Total amount of the earnings for this pay period.',
      }),
      t.Null(),
    ]),
    hours: t.Union([
      t.Number({ description: 'Total number of hours worked for this pay period.' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    ytd_amount: t.Union([
      t.Number({ format: 'double', description: 'The total year-to-date amount of the earnings.' }),
      t.Null(),
    ]),
  },
  {
    title: 'PayStubEarningsTotal',
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  },
)

export const CreditPayStubEarningsSchema = t.Object(
  { breakdown: t.Array(PayStubEarningsBreakdownSchema), total: PayStubEarningsTotalSchema },
  {
    title: 'CreditPayStubEarnings',
    description:
      'An object representing both a breakdown of earnings on a pay stub and the total earnings.',
  },
)

export const PayStubTaxpayerIDSchema = t.Object(
  {
    id_mask: t.Union([
      t.String({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID.' }),
      t.Null(),
    ]),
    id_type: t.Union([t.String({ description: "Type of ID, e.g. 'SSN'." }), t.Null()]),
  },
  {
    title: 'PayStubTaxpayerID',
    description: 'Taxpayer ID of the individual receiving the paystub.',
  },
)

export const CreditPayStubEmployeeSchema = t.Object(
  {
    address: CreditPayStubAddressSchema,
    marital_status: t.Union([
      t.String({ description: 'Marital status of the employee - either `SINGLE` or `MARRIED`.' }),
      t.Null(),
    ]),
    name: t.Union([t.String({ description: 'The name of the employee.' }), t.Null()]),
    taxpayer_id: PayStubTaxpayerIDSchema,
  },
  { title: 'CreditPayStubEmployee', description: 'Data about the employee.' },
)

export const CreditPayStubEmployerSchema = t.Object(
  {
    address: CreditPayStubAddressSchema,
    name: t.Union([
      t.String({ description: 'The name of the employer on the pay stub.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditPayStubEmployer',
    description: 'Information about the employer on the pay stub.',
  },
)

export const CreditPayStubNetPaySchema = t.Object(
  {
    current_amount: t.Union([
      t.Number({ format: 'double', description: 'Raw amount of the net pay for the pay period.' }),
      t.Null(),
    ]),
    description: t.Union([t.String({ description: 'Description of the net pay.' }), t.Null()]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    ytd_amount: t.Union([
      t.Number({ format: 'double', description: 'The year-to-date amount of the net pay.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditPayStubNetPay',
    description: 'An object representing information about the net pay amount on the pay stub.',
  },
)

export const PayStubDistributionBreakdownSchema = t.Object(
  {
    account_name: t.Union([
      t.String({ description: 'Name of the account for the given distribution.' }),
      t.Null(),
    ]),
    bank_name: t.Union([
      t.String({ description: 'The name of the bank that the payment is being deposited to.' }),
      t.Null(),
    ]),
    current_amount: t.Union([
      t.Number({ format: 'double', description: 'The amount distributed to this account.' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    mask: t.Union([
      t.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.",
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.String({
        description: "Type of the account that the paystub was sent to (e.g. 'checking').",
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'PayStubDistributionBreakdown',
    description: 'Information about the accounts that the payment was distributed to.',
  },
)

export const CreditPayStubPayBasisTypeSchema = t.UnionEnum(['SALARY', 'HOURLY', 'COMMISSION'], {
  description: 'The explicit pay basis on the paystub (if present).',
  default: undefined,
})

export const PayStubPayPeriodDetailsSchema = t.Object(
  {
    distribution_breakdown: t.Array(PayStubDistributionBreakdownSchema),
    end_date: t.Union([
      t.Date({
        description:
          'The date on which the pay period ended, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      t.Null(),
    ]),
    gross_earnings: t.Union([
      t.Number({ format: 'double', description: 'Total earnings before tax/deductions.' }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
      t.Null(),
    ]),
    pay_amount: t.Union([
      t.Number({ format: 'double', description: 'The amount of the paycheck.' }),
      t.Null(),
    ]),
    pay_basis: t.Optional(CreditPayStubPayBasisTypeSchema),
    pay_date: t.Union([
      t.Date({
        description:
          'The date on which the pay stub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      t.Null(),
    ]),
    pay_frequency: t.Union([
      t.String({ description: 'The frequency at which an individual is paid.' }),
      t.Null(),
    ]),
    start_date: t.Union([
      t.Date({
        description:
          'The date on which the pay period started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
  },
  { title: 'PayStubPayPeriodDetails', description: 'Details about the pay period.' },
)

export const CreditPayStubSchema = t.Object(
  {
    deductions: CreditPayStubDeductionsSchema,
    document_id: t.Union([
      t.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
      t.Null(),
    ]),
    document_metadata: CreditDocumentMetadataSchema,
    earnings: CreditPayStubEarningsSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    net_pay: CreditPayStubNetPaySchema,
    pay_period_details: PayStubPayPeriodDetailsSchema,
  },
  { title: 'CreditPayStub', description: "An object representing an end user's pay stub." },
)

export const CreditPayrollIncomeGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    title: 'CreditPayrollIncomeGetRequest',
    description:
      'CreditPayrollIncomeGetRequest defines the request schema for `/credit/payroll_income/get`.',
  },
)

export const PayrollIncomeRateOfPaySchema = t.Object(
  {
    pay_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The amount at which an employee is paid.' }),
        t.Null(),
      ]),
    ),
    pay_rate: t.Optional(
      t.Union([t.String({ description: 'The rate at which an employee is paid.' }), t.Null()]),
    ),
  },
  {
    title: 'PayrollIncomeRateOfPay',
    description: 'An object representing the rate at which an individual is paid.',
  },
)

export const PayrollIncomeAccountDataSchema = t.Union([
  t.Object(
    {
      account_id: t.Union([
        t.String({ description: 'ID of the payroll provider account.' }),
        t.Null(),
      ]),
      pay_frequency: t.Union([
        t.String({ description: 'The frequency at which an individual is paid.' }),
        t.Null(),
      ]),
      rate_of_pay: PayrollIncomeRateOfPaySchema,
    },
    { title: 'PayrollIncomeAccountData', description: 'An object containing account level data.' },
  ),
  t.Null(),
])

export const W2Box12Schema = t.Object(
  {
    amount: t.Optional(t.Union([t.String({ description: 'W2 Box 12 amount.' }), t.Null()])),
    code: t.Optional(t.Union([t.String({ description: 'W2 Box 12 code.' }), t.Null()])),
  },
  { title: 'W2Box12', description: 'Data on the W2 Box 12' },
)

export const W2StateAndLocalWagesSchema = t.Object(
  {
    employer_state_id_number: t.Optional(
      t.Union([
        t.String({ description: 'State identification number of the employer.' }),
        t.Null(),
      ]),
    ),
    local_income_tax: t.Optional(
      t.Union([t.String({ description: 'Income tax from the locality.' }), t.Null()]),
    ),
    local_wages_tips: t.Optional(
      t.Union([t.String({ description: 'Wages and tips from the locality.' }), t.Null()]),
    ),
    locality_name: t.Optional(
      t.Union([t.String({ description: 'Name of the locality.' }), t.Null()]),
    ),
    state: t.Optional(
      t.Union([t.String({ description: 'State associated with the wage.' }), t.Null()]),
    ),
    state_income_tax: t.Optional(
      t.Union([t.String({ description: 'Income tax from the specified state.' }), t.Null()]),
    ),
    state_wages_tips: t.Optional(
      t.Union([t.String({ description: 'Wages and tips from the specified state.' }), t.Null()]),
    ),
  },
  { title: 'W2StateAndLocalWages', description: 'W2 state and local wages' },
)

export const CreditW2Schema = t.Object(
  {
    allocated_tips: t.Union([t.String({ description: 'Allocated tips.' }), t.Null()]),
    box_12: t.Array(W2Box12Schema),
    box_9: t.Union([t.String({ description: 'Contents from box 9 on the W2.' }), t.Null()]),
    dependent_care_benefits: t.Union([
      t.String({ description: 'Dependent care benefits.' }),
      t.Null(),
    ]),
    document_id: t.String({
      description: 'An identifier of the document referenced by the document metadata.',
    }),
    document_metadata: CreditDocumentMetadataSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    employer_id_number: t.Union([
      t.String({ description: 'An employee identification number or EIN.' }),
      t.Null(),
    ]),
    federal_income_tax_withheld: t.Union([
      t.String({ description: 'Federal income tax withheld for the tax year.' }),
      t.Null(),
    ]),
    medicare_tax_withheld: t.Union([
      t.String({ description: 'Medicare tax withheld for the tax year.' }),
      t.Null(),
    ]),
    medicare_wages_and_tips: t.Union([
      t.String({ description: 'Wages and tips from medicare.' }),
      t.Null(),
    ]),
    nonqualified_plans: t.Union([t.String({ description: 'Nonqualified plans.' }), t.Null()]),
    other: t.Union([t.String({ description: 'Other.' }), t.Null()]),
    retirement_plan: t.Union([t.String({ description: 'Retirement plan.' }), t.Null()]),
    social_security_tax_withheld: t.Union([
      t.String({ description: 'Social security tax withheld for the tax year.' }),
      t.Null(),
    ]),
    social_security_tips: t.Union([
      t.String({ description: 'Tips from social security.' }),
      t.Null(),
    ]),
    social_security_wages: t.Union([
      t.String({ description: 'Wages from social security.' }),
      t.Null(),
    ]),
    state_and_local_wages: t.Array(W2StateAndLocalWagesSchema),
    statutory_employee: t.Union([t.String({ description: 'Statutory employee.' }), t.Null()]),
    tax_year: t.Union([t.String({ description: 'The tax year of the W2 document.' }), t.Null()]),
    third_party_sick_pay: t.Union([t.String({ description: 'Third party sick pay.' }), t.Null()]),
    wages_tips_other_comp: t.Union([
      t.String({ description: 'Wages from tips and other compensation.' }),
      t.Null(),
    ]),
  },
  {
    title: 'CreditW2',
    description: 'W2 is an object that represents income data taken from a W2 tax document.',
  },
)

export const PayrollIncomeObjectSchema = t.Object(
  {
    account_id: t.Union([
      t.String({ description: 'ID of the payroll provider account.' }),
      t.Null(),
    ]),
    form1099s: t.Array(Credit1099Schema, { description: 'Array of tax form 1099s.' }),
    pay_stubs: t.Array(CreditPayStubSchema, { description: 'Array of pay stubs for the user.' }),
    w2s: t.Array(CreditW2Schema, { description: 'Array of tax form W-2s.' }),
  },
  { title: 'PayrollIncomeObject', description: 'An object representing payroll data.' },
)

export const PayrollItemStatusSchema = t.Union([
  t.Object(
    {
      processing_status: t.Optional(
        t.Union([
          t.String({
            title: 'PayrollItemStatusProcessingStatus',
            description:
              'Denotes the processing status for the verification.\n\n`UNKNOWN`: The processing status could not be determined.\n\n`PROCESSING_COMPLETE`: The processing has completed and the user has approved for sharing. The data is available to be retrieved.\n\n`PROCESSING`: The verification is still processing. The data is not available yet.\n\n`FAILED`: The processing failed to complete successfully.\n\n`APPROVAL_STATUS_PENDING`: The processing has completed but the user has not yet approved the sharing of the data.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'PayrollItemStatus', description: 'Details about the status of the payroll item.' },
  ),
  t.Null(),
])

export const PayrollItemSchema = t.Object(
  {
    accounts: t.Array(PayrollIncomeAccountDataSchema),
    institution_id: t.String({
      description: 'The unique identifier of the institution associated with the Item.',
    }),
    institution_name: t.String({
      description: 'The name of the institution associated with the Item.',
    }),
    item_id: ItemIdSchema,
    payroll_income: t.Array(PayrollIncomeObjectSchema),
    status: PayrollItemStatusSchema,
    updated_at: t.Union([
      t.Date({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated.',
      }),
      t.Null(),
    ]),
  },
  { title: 'PayrollItem', description: 'An object containing information about the payroll item.' },
)

export const CreditPayrollIncomeGetResponseSchema = t.Object(
  {
    error: t.Optional(PlaidErrorSchema),
    items: t.Array(PayrollItemSchema, { description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  },
  {
    title: 'CreditPayrollIncomeGetResponse',
    description: 'Defines the response body for `/credit/payroll_income/get`.',
  },
)

export const IncomeVerificationPrecheckEmployerAddressDataSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The full city name' })),
    country: t.Optional(t.String({ description: 'The ISO 3166-1 alpha-2 country code' })),
    postal_code: t.Optional(
      t.String({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      }),
    ),
    street: t.Optional(
      t.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
    ),
  },
  { title: 'AddressData', description: 'Data about the components comprising an address.' },
)

export const IncomeVerificationPrecheckEmployerAddressSchema = t.Union([
  t.Intersect([IncomeVerificationPrecheckEmployerAddressDataSchema, t.Object({})], {
    title: 'IncomeVerificationPrecheckEmployerAddress',
    description: 'The address of the employer',
  }),
  t.Null(),
])

export const IncomeVerificationPrecheckEmployerSchema = t.Union([
  t.Object(
    {
      address: t.Optional(IncomeVerificationPrecheckEmployerAddressSchema),
      name: t.Optional(t.Union([t.String({ description: "The employer's name" }), t.Null()])),
      tax_id: t.Optional(t.Union([t.String({ description: "The employer's tax id" }), t.Null()])),
      url: t.Optional(
        t.Union([t.String({ description: "The URL for the employer's public website" }), t.Null()]),
      ),
    },
    {
      title: 'IncomeVerificationPrecheckEmployer',
      description: "Information about the end user's employer",
    },
  ),
  t.Null(),
])

export const IncomeVerificationPrecheckPayrollInstitutionSchema = t.Union([
  t.Object(
    {
      name: t.Optional(
        t.Union([t.String({ description: 'The name of payroll institution' }), t.Null()]),
      ),
    },
    {
      title: 'IncomeVerificationPrecheckPayrollInstitution',
      description: "Information about the end user's payroll institution",
    },
  ),
  t.Null(),
])

export const IncomeVerificationPrecheckMilitaryInfoSchema = t.Union([
  t.Object(
    {
      branch: t.Optional(
        t.Union([
          t.String({
            description:
              "If the user is currently serving in the US military, the branch of the military in which they are serving\nValid values: 'AIR FORCE', 'ARMY', 'COAST GUARD', 'MARINES', 'NAVY', 'UNKNOWN'",
          }),
          t.Null(),
        ]),
      ),
      is_active_duty: t.Optional(
        t.Union([
          t.Boolean({ description: 'Is the user currently active duty in the US military' }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'IncomeVerificationPrecheckMilitaryInfo',
      description: 'Data about military info in the income verification precheck.',
    },
  ),
  t.Null(),
])

export const CreditPayrollIncomePrecheckRequestSchema = t.Object(
  {
    access_tokens: t.Optional(
      t.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      }),
    ),
    client_id: t.Optional(APIClientIDSchema),
    employer: t.Optional(IncomeVerificationPrecheckEmployerSchema),
    payroll_institution: t.Optional(IncomeVerificationPrecheckPayrollInstitutionSchema),
    secret: t.Optional(APISecretSchema),
    us_military_info: t.Optional(IncomeVerificationPrecheckMilitaryInfoSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    title: 'CreditPayrollIncomePrecheckRequest',
    description: 'Defines the request schema for `/credit/payroll_income/precheck`.',
  },
)

export const IncomeVerificationPrecheckConfidenceSchema = t.UnionEnum(['HIGH', 'LOW', 'UNKNOWN'], {
  description:
    'The confidence that Plaid can support the user in the digital income verification flow instead of requiring a manual paystub upload. One of the following:\n\n`"HIGH"`: It is very likely that this user can use the digital income verification flow.\n\n"`LOW`": It is unlikely that this user can use the digital income verification flow.\n\n`"UNKNOWN"`: It was not possible to determine if the user is supportable with the information passed.',
  default: undefined,
})

export const CreditPayrollIncomePrecheckResponseSchema = t.Object(
  { confidence: IncomeVerificationPrecheckConfidenceSchema, request_id: RequestIDSchema },
  {
    title: 'CreditPayrollIncomePrecheckResponse',
    description: 'Defines the response schema for `/credit/payroll_income/precheck`.',
  },
)

export const CreditPayrollIncomeRefreshRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    title: 'CreditPayrollIncomeRefreshRequest',
    description:
      'CreditPayrollIncomeRefreshRequest defines the request schema for `/credit/payroll_income/refresh`',
  },
)

export const CreditPayrollIncomeRefreshStatusSchema = t.String({
  title: 'CreditPayrollIncomeRefreshStatus',
  description:
    'The verification refresh status. One of the following:\n\n`"USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"SUCCESSFUL"` The income verification refresh was successful.\n`"NOT_FOUND"` No new data was found after the income verification refresh.',
})

export const CreditPayrollIncomeRefreshResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    verification_refresh_status: CreditPayrollIncomeRefreshStatusSchema,
  },
  {
    title: 'CreditPayrollIncomeRefreshResponse',
    description:
      'CreditPayrollIncomeRefreshResponse defines the response schema for `/credit/payroll_income/refresh`',
  },
)

export const CreditPayrollIncomeRiskSignalsGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    title: 'CreditPayrollIncomeRiskSignalsGetRequest',
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the request schema for `/beta/credit/payroll_income/risk_signals/get`',
  },
)

export const RiskSignalDocumentReferenceSchema = t.Object(
  {
    document_id: t.Optional(
      t.Union([
        t.String({
          description: 'An identifier of the document referenced by the document metadata.',
        }),
        t.Null(),
      ]),
    ),
    document_name: t.Optional(t.String({ description: 'The name of the document' })),
  },
  {
    title: 'RiskSignalDocumentReference',
    description: 'Object containing metadata for the document',
  },
)

export const DocumentRiskSignalInstitutionMetadataSchema = t.Union([
  t.Object(
    { item_id: ItemIdSchema },
    {
      title: 'DocumentRiskSignalInstitutionMetadata',
      description:
        'An object which contains additional metadata about the institution used to compute the verification attribute',
    },
  ),
  t.Null(),
])

export const DocumentRiskSignalSchema = t.Union([
  t.Object(
    {
      actual_value: t.Union([
        t.String({
          title: 'DocumentRiskSignalActualValue',
          description:
            'The derived value obtained in the risk signal calculation process for this field',
        }),
        t.Null(),
      ]),
      expected_value: t.Union([
        t.String({
          title: 'DocumentRiskSignalExpectedValue',
          description: 'The expected value of the field, as seen on the document',
        }),
        t.Null(),
      ]),
      field: t.Union([
        t.String({
          title: 'DocumentRiskSignalField',
          description: 'The field which the risk signal was computed for',
        }),
        t.Null(),
      ]),
      has_fraud_risk: t.Union([
        t.Boolean({
          title: 'DocumentRiskSignalHasFraudRisk',
          description:
            'A flag used to quickly identify if the signal indicates that this field is authentic or fraudulent',
        }),
        t.Null(),
      ]),
      institution_metadata: DocumentRiskSignalInstitutionMetadataSchema,
      page_number: t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'DocumentRiskPageNumber',
          description: 'The relevant page associated with the risk signal',
        }),
        t.Null(),
      ]),
      signal_description: t.Union([
        t.String({
          title: 'DocumentRiskSignalDescription',
          description:
            'A human-readable explanation providing more detail into the particular risk signal',
        }),
        t.Null(),
      ]),
      type: t.Union([
        t.String({
          title: 'DocumentRiskSignalResultType',
          description: 'The result from the risk signal check.',
        }),
        t.Null(),
      ]),
    },
    {
      title: 'DocumentRiskSignal',
      description:
        'Details about a certain reason as to why a document could potentially be fraudulent.',
    },
  ),
  t.Null(),
])

export const MultiDocumentRiskSignalSchema = t.Object(
  {
    document_references: t.Array(RiskSignalDocumentReferenceSchema, {
      description:
        'Array of objects containing attributes that could indicate if a document is fraudulent',
    }),
    risk_signals: t.Array(DocumentRiskSignalSchema, {
      description:
        'Array of attributes that indicate whether or not there is fraud risk with a set of documents',
    }),
  },
  {
    title: 'MultiDocumentRiskSignal',
    description:
      'Object containing risk signals and relevant metadata for a set of uploaded documents',
  },
)

export const DocumentRiskSummarySchema = t.Object(
  {
    risk_score: t.Union([
      t.Number({
        description:
          'A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'DocumentRiskSummary',
    description: 'A summary across all risk signals associated with a document',
  },
)

export const SingleDocumentRiskSignalSchema = t.Object(
  {
    document_reference: RiskSignalDocumentReferenceSchema,
    risk_signals: t.Array(DocumentRiskSignalSchema, {
      description:
        'Array of attributes that indicate whether or not there is fraud risk with a document',
    }),
    risk_summary: DocumentRiskSummarySchema,
  },
  {
    title: 'SingleDocumentRiskSignal',
    description: 'Object containing all risk signals and relevant metadata for a single document',
  },
)

export const DocumentRiskSignalsObjectSchema = t.Object(
  {
    account_id: t.Union([
      t.String({ description: 'ID of the payroll provider account.' }),
      t.Null(),
    ]),
    multi_document_risk_signals: t.Array(MultiDocumentRiskSignalSchema, {
      description:
        "Array of risk signals computed from a set of uploaded documents and the associated documents' metadata",
    }),
    single_document_risk_signals: t.Array(SingleDocumentRiskSignalSchema, {
      description: 'Array of document metadata and associated risk signals per document',
    }),
  },
  {
    title: 'DocumentRiskSignalsObject',
    description: 'Object containing fraud risk data for a set of income documents.',
  },
)

export const PayrollRiskSignalsItemSchema = t.Object(
  {
    item_id: ItemIdSchema,
    verification_risk_signals: t.Array(DocumentRiskSignalsObjectSchema, {
      description:
        "Array of payroll income document authenticity data retrieved for each of the user's accounts.",
    }),
  },
  {
    title: 'PayrollRiskSignalsItem',
    description:
      'Object containing fraud risk data pertaining to the Item linked as part of the verification.',
  },
)

export const CreditPayrollIncomeRiskSignalsGetResponseSchema = t.Object(
  {
    error: t.Optional(PlaidErrorSchema),
    items: t.Array(PayrollRiskSignalsItemSchema, { description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  },
  {
    title: 'CreditPayrollIncomeRiskSignalsGetReponse',
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the response schema for `/beta/credit/payroll_income/risk_signals/get`',
  },
)

export const CreditRelayCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    report_tokens: t.Array(
      t.String({ description: 'The report token. It can only be an asset report token token.' }),
      {
        description:
          'List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported.',
      },
    ),
    secondary_client_id: t.String({
      description:
        'The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token.',
    }),
    secret: t.Optional(APISecretSchema),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'CreditRelayCreateRequest defines the request schema for `/credit/relay/create`' },
)

export const CreditRelayCreateResponseSchema = t.Object(
  {
    relay_token: t.String({
      description:
        'A token that can be shared with a third party to allow them to access the Asset Report. This token should be stored securely.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description: 'CreditRelayCreateResponse defines the response schema for `/credit/relay/create`',
  },
)

export const ReportTypeSchema = t.UnionEnum(['assets', 'income'], {
  title: 'ReportType',
  description: 'The report type. It can be `assets` or `income`.',
  default: undefined,
})

export const CreditRelayGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    relay_token: t.String({
      description: 'The `relay_token` granting access to the report you would like to get.',
    }),
    report_type: ReportTypeSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'CreditRelayGetRequest',
    description: 'CreditRelayGetRequest defines the request schema for `/credit/relay/get`',
  },
)

export const CreditRelayRefreshRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    relay_token: t.String({
      description: 'The `relay_token` granting access to the report you would like to refresh.',
    }),
    report_type: ReportTypeSchema,
    secret: t.Optional(APISecretSchema),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL registered to receive webhooks when the report of a relay token has been refreshed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description: 'CreditRelayRefreshRequest defines the request schema for `/credit/relay/refresh`',
  },
)

export const CreditRelayRefreshResponseSchema = t.Object(
  {
    asset_report_id: t.Optional(AssetReportIdSchema),
    relay_token: t.String(),
    request_id: RequestIDSchema,
  },
  {
    description:
      'CreditRelayRefreshResponse defines the response schema for `/credit/relay/refresh`',
  },
)

export const CreditRelayRemoveRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    relay_token: t.String({ description: 'The `relay_token` you would like to revoke.' }),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'CreditRelayRemoveRequest defines the request schema for `/credit/relay/remove`' },
)

export const CreditRelayRemoveResponseSchema = t.Object(
  {
    removed: t.Boolean({ description: '`true` if the relay token was successfully removed.' }),
    request_id: RequestIDSchema,
  },
  {
    description: 'CreditRelayRemoveResponse defines the response schema for `/credit/relay/remove`',
  },
)

export const CreditSessionErrorSchema = t.Object(
  {
    display_message: t.Optional(
      t.Union([
        t.String({
          description:
            'A user-friendly representation of the error code. `null` if the error is not related to user action.',
        }),
        t.Null(),
      ]),
    ),
    error_code: t.Optional(t.String({ description: 'The particular error code.' })),
    error_message: t.Optional(
      t.String({ description: 'A developer-friendly representation of the error code.' }),
    ),
    error_type: t.Optional(t.String({ description: 'A broad categorization of the error.' })),
  },
  { description: 'The details of a Link error.' },
)

export const CreditSessionBankIncomeStatusSchema = t.UnionEnum(
  ['APPROVED', 'NO_DEPOSITS_FOUND', 'USER_REPORTED_NO_INCOME'],
  {
    description:
      "The terminal status of the bank income verification.\n\n`APPROVED`: User has approved and verified their income\n\n`NO_DEPOSITS_FOUND`: We attempted, but were unable to find any income in the connected account.\n\n`USER_REPORTED_NO_INCOME`: The user explicitly indicated that they don't receive income in the connected account.",
    default: undefined,
  },
)

export const CreditSessionBankIncomeResultSchema = t.Object(
  {
    institution_id: t.Optional(
      t.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    item_id: t.Optional(
      t.String({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      }),
    ),
    status: t.Optional(CreditSessionBankIncomeStatusSchema),
  },
  { description: 'The details of a bank income verification in Link' },
)

export const CreditSessionDocumentIncomeResultSchema = t.Union([
  t.Object(
    {
      num_paystubs_uploaded: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of paystubs uploaded by the user.',
      }),
      num_w2s_uploaded: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of w2s uploaded by the user.',
      }),
    },
    { description: 'The details of a document income verification in Link' },
  ),
  t.Null(),
])

export const CreditSessionItemAddResultSchema = t.Object(
  {
    institution_id: t.Optional(
      t.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    item_id: t.Optional(
      t.String({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      }),
    ),
    public_token: t.Optional(
      t.String({ description: 'Returned once a user has successfully linked their Item.' }),
    ),
  },
  { description: 'The details of an Item add in Link.' },
)

export const CreditSessionPayrollIncomeResultSchema = t.Object(
  {
    institution_id: t.Optional(
      t.String({ description: 'The Plaid Institution ID associated with the Item.' }),
    ),
    institution_name: t.Optional(
      t.String({ description: 'The Institution Name associated with the Item.' }),
    ),
    num_paystubs_retrieved: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of paystubs retrieved from a payroll provider.',
      }),
    ),
    num_w2s_retrieved: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of w2s retrieved from a payroll provider.',
      }),
    ),
  },
  { description: 'The details of a digital payroll income verification in Link' },
)

export const CreditSessionResultsSchema = t.Object(
  {
    bank_income_results: t.Optional(
      t.Array(CreditSessionBankIncomeResultSchema, {
        description: 'The set of bank income verifications for the Link session.',
      }),
    ),
    document_income_results: t.Optional(CreditSessionDocumentIncomeResultSchema),
    item_add_results: t.Optional(
      t.Array(CreditSessionItemAddResultSchema, {
        description: 'The set of Item adds for the Link session.',
      }),
    ),
    payroll_income_results: t.Optional(
      t.Array(CreditSessionPayrollIncomeResultSchema, {
        description: 'The set of payroll income verifications for the Link session.',
      }),
    ),
  },
  { description: 'The set of results for a Link session.' },
)

export const CreditSessionSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(CreditSessionErrorSchema, {
        description: 'The set of errors that occurred during the Link session.',
      }),
    ),
    link_session_id: t.Optional(
      t.String({
        description:
          'The unique identifier associated with the Link session. This identifier matches the `link_session_id` returned in the onSuccess/onExit callbacks.',
      }),
    ),
    results: t.Optional(CreditSessionResultsSchema),
    session_start_time: t.Optional(
      t.Date({ description: 'The time when the Link session started' }),
    ),
  },
  { description: 'Metadata and results for a Link session' },
)

export const CreditSessionsGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    user_token: UserTokenSchema,
  },
  { description: 'CreditSessionsGetRequest defines the request schema for `/credit/sessions/get`' },
)

export const CreditSessionsGetResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    sessions: t.Optional(
      t.Array(CreditSessionSchema, {
        description:
          'A list of Link sessions for the user. Sessions will be sorted in reverse chronological order.',
      }),
    ),
  },
  {
    description: 'CreditSessionsGetResponse defines the response schema for `/credit/sessions/get`',
  },
)

export const CursorSchema = t.Union([
  t.String({
    example: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
    description: 'An identifier that determines which page of results you receive.',
  }),
  t.Null(),
])

export const CustomerInitiatedRiskTierSchema = t.Integer({
  minimum: 1,
  maximum: 5,
  description:
    'A tier corresponding to the projected likelihood that the transaction, if initiated, will be subject to a return.\n\nIn the `customer_initiated_return_risk` object, there are five risk tiers corresponding to the scores:\n  1: Predicted customer-initiated return incidence rate between 0.00% - 0.02%\n  2: Predicted customer-initiated return incidence rate between 0.02% - 0.05%\n  3: Predicted customer-initiated return incidence rate between 0.05% - 0.1%\n  4: Predicted customer-initiated return incidence rate between 0.1% - 0.5%\n  5: Predicted customer-initiated return incidence rate greater than 0.5%\n',
})

export const CustomerInitiatedReturnRiskSchema = t.Object(
  { risk_tier: CustomerInitiatedRiskTierSchema, score: SignalScoreSchema },
  {
    title: 'CustomerInitiatedReturnRisk',
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk of an unauthorized debit. Common return codes in this category include: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time frame of up to 60 calendar days. During this period, the customer of financial institutions can dispute a transaction as unauthorized.',
  },
)

export const TimestampSchema = t.Date({
  example: '2020-07-24T03:26:02Z',
  title: 'Timestamp',
  description: 'An ISO8601 formatted timestamp.',
})

export const EmailAddressSchema = t.String({
  format: 'email',
  example: 'user@example.com',
  title: 'EmailAddress',
  description: 'A valid email address.',
})

export const DashboardUserIDSchema = t.String({
  example: '54350110fedcbaf01234ffee',
  title: 'DashboardUserID',
  description: 'ID of the associated user.',
})

export const DashboardUserStatusSchema = t.UnionEnum(['invited', 'active', 'deactivated'], {
  example: 'active',
  description: 'The current status of the user.',
  default: undefined,
})

export const DashboardUserSchema = t.Object(
  {
    created_at: TimestampSchema,
    email_address: EmailAddressSchema,
    id: DashboardUserIDSchema,
    status: DashboardUserStatusSchema,
  },
  {
    title: 'DashboardUser',
    description:
      'Account information associated with a team member with access to the Plaid dashboard.',
  },
)

export const DashboardUserGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    dashboard_user_id: DashboardUserIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching a dashboard user' },
)

export const DashboardUserGetResponseSchema = t.Object(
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

export const DashboardUserIDNullableSchema = t.Union([
  t.String({
    example: '54350110fedcbaf01234ffee',
    title: 'DashboardUserID',
    description: 'ID of the associated user.',
  }),
  t.Null(),
])

export const DashboardUserListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing dashboard users' },
)

export const DashboardUserListResponseSchema = t.Object(
  {
    dashboard_users: t.Array(DashboardUserSchema, { description: 'List of dashboard users' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of dashboard users' },
)

export const ISO8601DateSchema = t.Date({
  example: '1990-05-29',
  title: 'ISO8601Date',
  description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
})

export const DateRangeSchema = t.Object(
  { beginning: ISO8601DateSchema, ending: ISO8601DateSchema },
  {
    example: { beginning: '1966-06-01', ending: '1966-06-30' },
    title: 'DateRange',
    description: 'A date range with a start and end date',
  },
)

export const DeductionsBreakdownSchema = t.Object(
  {
    current_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Raw amount of the deduction' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the deduction line item' }), t.Null()]),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    ytd_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The year-to-date amount of the deduction' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'DeductionsBreakdown',
    description: 'An object representing the deduction line items for the pay period',
  },
)

export const TotalCanonicalDescriptionSchema = t.Union([
  t.Union(
    [
      t.Literal('BONUS'),
      t.Literal('COMMISSION'),
      t.Literal('OVERTIME'),
      t.Literal('PAID TIME OFF'),
      t.Literal('REGULAR PAY'),
      t.Literal('VACATION'),
      t.Literal('EMPLOYEE MEDICARE'),
      t.Literal('FICA'),
      t.Literal('SOCIAL SECURITY EMPLOYEE TAX'),
      t.Literal('MEDICAL'),
      t.Literal('VISION'),
      t.Literal('DENTAL'),
      t.Literal('NET PAY'),
      t.Literal('TAXES'),
      t.Literal('NOT_FOUND'),
      t.Literal('OTHER'),
      t.Null(),
    ],
    { description: 'Commonly used term to describe the line item.' },
  ),
  t.Null(),
])

export const PaySchema = t.Object(
  {
    amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'A numerical amount of a specific currency.' }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(t.Union([t.String({ description: 'Currency code, e.g. USD' }), t.Null()])),
  },
  { title: 'Pay', description: 'An object representing a monetary amount.', deprecated: true },
)

export const TotalSchema = t.Object(
  {
    canonical_description: t.Optional(TotalCanonicalDescriptionSchema),
    current_pay: t.Optional(PaySchema),
    description: t.Optional(
      t.Union([
        t.String({ description: 'Text of the line item as printed on the paystub.' }),
        t.Null(),
      ]),
    ),
    ytd_pay: t.Optional(PaySchema),
  },
  {
    title: 'Total',
    description:
      'An object representing both the current pay period and year to date amount for a category.',
    deprecated: true,
  },
)

export const DeductionsTotalSchema = t.Object(
  {
    current_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Raw amount of the deduction' }),
        t.Null(),
      ]),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    ytd_amount: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'The year-to-date total amount of the deductions',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'DeductionsTotal',
    description: 'An object representing the total deductions for the pay period',
  },
)

export const DeductionsSchema = t.Object(
  {
    breakdown: t.Array(DeductionsBreakdownSchema),
    subtotals: t.Optional(t.Array(TotalSchema, { deprecated: true })),
    total: DeductionsTotalSchema,
    totals: t.Optional(t.Array(TotalSchema, { deprecated: true })),
  },
  {
    title: 'Deductions',
    description: 'An object with the deduction information found on a paystub.',
  },
)

export const DefaultUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: t.String({ description: 'The `item_id` of the Item the webhook relates to.' }),
    new_transactions: t.Number({
      title: 'DefaultUpdateWebhook',
      description:
        'The number of new transactions detected since the last time this webhook was fired.',
    }),
    webhook_code: t.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'DefaultUpdateWebhook',
    description:
      'Fired when new transaction data is available for an Item. Plaid will typically check for new transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.\n',
  },
)

export const DepositSwitchAddressDataSchema = t.Object(
  {
    city: t.String({ description: 'The full city name' }),
    country: t.String({ description: 'The ISO 3166-1 alpha-2 country code' }),
    postal_code: t.String({ description: 'The postal code' }),
    region: t.String({ description: 'The region or state\nExample: `"NC"`' }),
    street: t.String({
      description: 'The full street address\nExample: `"564 Main Street, APT 15"`',
    }),
  },
  { title: 'DepositSwitchAddressData', description: "The user's address." },
)

export const DepositSwitchCreateRequestOptionsSchema = t.Object(
  {
    transaction_item_access_tokens: t.Optional(
      t.Array(AccessTokenSchema, {
        minItems: 1,
        maxItems: 99,
        description:
          'An array of access tokens corresponding to transaction items to use when attempting to match the user to their Payroll Provider. These tokens must be created by the same client id as the one creating the switch, and have access to the transactions product.',
      }),
    ),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL registered to receive webhooks when the status of a deposit switch request has changed.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'DepositSwitchCreateRequestOptions',
    description:
      'Options to configure the `/deposit_switch/create` request. If provided, cannot be `null`.',
  },
)

export const DepositSwitchTargetAccountSchema = t.Object(
  {
    account_name: t.String({
      description:
        'The name of the deposit switch destination account, as it will be displayed to the end user in the Deposit Switch interface. It is not required to match the name used in online banking.',
    }),
    account_number: t.String({ description: 'Account number for deposit switch destination' }),
    account_subtype: t.UnionEnum(['checking', 'savings'], {
      description: 'The account subtype of the account, either `checking` or `savings`.',
      default: undefined,
    }),
    routing_number: t.String({ description: 'Routing number for deposit switch destination' }),
  },
  { title: 'DepositSwitchTargetAccount', description: 'The deposit switch destination account' },
)

export const DepositSwitchTargetUserSchema = t.Object(
  {
    address: t.Optional(DepositSwitchAddressDataSchema),
    email: t.String({ description: 'The email address of the user.' }),
    family_name: t.String({ description: 'The family name (last name) of the user.' }),
    given_name: t.String({ description: 'The given name (first name) of the user.' }),
    phone: t.String({
      description:
        'The phone number of the user. The endpoint can accept a variety of phone number formats, including E.164.',
    }),
    tax_payer_id: t.Optional(
      t.String({ description: 'The taxpayer ID of the user, generally their SSN, EIN, or TIN.' }),
    ),
  },
  { title: 'DepositSwitchTargetUser', description: 'The deposit switch target user' },
)

export const DepositSwitchAltCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    country_code: t.Optional(
      t.Union([
        t.UnionEnum(['US', 'CA'], {
          title: 'CountryCode',
          description: 'ISO-3166-1 alpha-2 country code standard.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    options: t.Optional(DepositSwitchCreateRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    target_account: DepositSwitchTargetAccountSchema,
    target_user: DepositSwitchTargetUserSchema,
  },
  {
    title: 'DepositSwitchAltCreateRequest',
    description:
      'DepositSwitchAltCreateRequest defines the request schema for `/deposit_switch/alt/create`',
  },
)

export const DepositSwitchAltCreateResponseSchema = t.Object(
  {
    deposit_switch_id: t.String({
      description:
        'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'DepositSwitchAltCreateResponse',
    description:
      'DepositSwitchAltCreateResponse defines the response schema for `/deposit_switch/alt/create`',
  },
)

export const DepositSwitchCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    country_code: t.Optional(
      t.Union([
        t.UnionEnum(['US', 'CA'], {
          title: 'CountryCode',
          description: 'ISO-3166-1 alpha-2 country code standard.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    options: t.Optional(DepositSwitchCreateRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    target_access_token: t.String({
      description:
        'Access token for the target Item, typically provided in the Import Item response. ',
    }),
    target_account_id: t.String({
      description:
        "Plaid Account ID that specifies the target bank account. This account will become the recipient for a user's direct deposit.",
    }),
  },
  {
    description:
      'DepositSwitchCreateRequest defines the request schema for `/deposit_switch/create`',
  },
)

export const DepositSwitchCreateResponseSchema = t.Object(
  {
    deposit_switch_id: t.String({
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

export const DepositSwitchGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    deposit_switch_id: t.String({ description: 'The ID of the deposit switch' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'DepositSwitchGetRequest',
    description: 'DepositSwitchGetRequest defines the request schema for `/deposit_switch/get`',
  },
)

export const DepositSwitchGetResponseSchema = t.Object(
  {
    account_has_multiple_allocations: t.Union([
      t.Boolean({
        description:
          'When `true`, user’s direct deposit goes to multiple banks. When false, user’s direct deposit only goes to the target account. Always `null` if the deposit switch has not been completed.',
      }),
      t.Null(),
    ]),
    amount_allocated: t.Union([
      t.Number({
        format: 'double',
        description:
          'The dollar amount of direct deposit allocated to the target account. Always `null` if the target account is not allocated an amount or if the deposit switch has not been completed.',
      }),
      t.Null(),
    ]),
    date_completed: t.Union([
      t.Date({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was completed. Always `null` if the deposit switch has not been completed.\n',
      }),
      t.Null(),
    ]),
    date_created: t.Date({
      description:
        '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was created.\n',
    }),
    deposit_switch_id: t.String({ description: 'The ID of the deposit switch.' }),
    employer_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
        }),
        t.Null(),
      ]),
    ),
    employer_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
        }),
        t.Null(),
      ]),
    ),
    institution_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
        }),
        t.Null(),
      ]),
    ),
    institution_name: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
        }),
        t.Null(),
      ]),
    ),
    is_allocated_remainder: t.Union([
      t.Boolean({
        description:
          'When `true`, the target account is allocated the remainder of direct deposit after all other allocations have been deducted. When `false`, user’s direct deposit is allocated as a percent or amount. Always `null` if the deposit switch has not been completed.',
      }),
      t.Null(),
    ]),
    percent_allocated: t.Union([
      t.Number({
        format: 'double',
        description:
          'The percentage of direct deposit allocated to the target account. Always `null` if the target account is not allocated a percentage or if the deposit switch has not been completed or if `is_allocated_remainder` is true.',
      }),
      t.Null(),
    ]),
    request_id: RequestIDSchema,
    state: t.UnionEnum(['initialized', 'processing', 'completed', 'error'], {
      description:
        "\nThe state, or status, of the deposit switch.\n\n- `initialized` – The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n- `processing` – The deposit switch request has been submitted and is being processed.\n\n- `completed` – The user's employer has fulfilled the deposit switch request.\n\n- `error` – There was an error processing the deposit switch request.",
      default: undefined,
    }),
    switch_method: t.Optional(
      t.Union([
        t.Union([t.Literal('instant'), t.Literal('mail'), t.Literal('pdf'), t.Null()], {
          description:
            "The method used to make the deposit switch.\n\n- `instant` – User instantly switched their direct deposit to a new or existing bank account by connecting their payroll or employer account.\n\n- `mail` – User requested that Plaid contact their employer by mail to make the direct deposit switch.\n\n- `pdf` – User generated a PDF or email to be sent to their employer with the information necessary to make the deposit switch.'",
        }),
        t.Null(),
      ]),
    ),
    target_account_id: t.Union([
      t.String({ description: 'The ID of the bank account the direct deposit was switched to.' }),
      t.Null(),
    ]),
    target_item_id: t.Union([
      t.String({ description: 'The ID of the Item the direct deposit was switched to.' }),
      t.Null(),
    ]),
  },
  {
    title: 'DepositSwitchGetResponse',
    description: 'DepositSwitchGetResponse defines the response schema for `/deposit_switch/get`',
  },
)

export const DepositSwitchStateUpdateWebhookSchema = t.Object(
  {
    deposit_switch_id: t.Optional(t.String({ description: 'The ID of the deposit switch.' })),
    environment: t.Optional(WebhookEnvironmentValuesSchema),
    state: t.Optional(
      t.String({
        description:
          "\nThe state, or status, of the deposit switch.\n\n`initialized`: The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n`processing`: The deposit switch request has been submitted and is being processed.\n\n`completed`: The user's employer has fulfilled and completed the deposit switch request.\n\n`error`: There was an error processing the deposit switch request.\n\nFor more information, see the [Deposit Switch API reference](/docs/deposit-switch/reference#deposit_switchget).",
      }),
    ),
    webhook_code: t.Optional(t.String({ description: '`"SWITCH_STATE_UPDATE"`' })),
    webhook_type: t.Optional(t.String({ description: '`"DEPOSIT_SWITCH"`' })),
  },
  {
    title: 'DepositSwitchStateUpdateWebhook',
    description: 'Fired when the status of a deposit switch request has changed.',
  },
)

export const DepositSwitchTokenCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    deposit_switch_id: t.String({ description: 'The ID of the deposit switch' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'DepositSwitchTokenCreateRequest defines the request schema for `/deposit_switch/token/create`',
  },
)

export const DepositSwitchTokenCreateResponseSchema = t.Object(
  {
    deposit_switch_token: t.String({
      description: 'Deposit switch token, used to initialize Link for the Deposit Switch product',
    }),
    deposit_switch_token_expiration_time: t.String({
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

export const DepositoryAccountSchema = t.String({
  title: 'DepositoryAccount',
  description:
    'An account type holding cash, in which funds are deposited. Supported products for `depository` accounts are: Auth (`checking` and `savings` types only), Balance, Transactions, Identity, Payment Initiation, and Assets.',
})

export const TransferDiligenceStatusSchema = t.UnionEnum(['under_review', 'approved', 'denied'], {
  title: 'TransferDiligenceStatus',
  description: 'Originator’s diligence status.',
  default: undefined,
})

export const DetailedOriginatorSchema = t.Object(
  {
    client_id: t.String({ description: 'Originator’s client ID.' }),
    company_name: t.String(),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  },
  { title: 'Originator', description: 'Originator and their status.' },
)

export const DistributionBreakdownSchema = t.Object(
  {
    account_name: t.Optional(
      t.Union([
        t.String({ description: 'Name of the account for the given distribution.' }),
        t.Null(),
      ]),
    ),
    bank_name: t.Optional(
      t.Union([
        t.String({ description: 'The name of the bank that the payment is being deposited to.' }),
        t.Null(),
      ]),
    ),
    current_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The amount distributed to this account.' }),
        t.Null(),
      ]),
    ),
    current_pay: t.Optional(PaySchema),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    mask: t.Optional(
      t.Union([
        t.String({
          description:
            "The last 2-4 alphanumeric characters of an account's official account number.",
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.String({
          description: "Type of the account that the paystub was sent to (e.g. 'checking').",
        }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'DistributionBreakdown',
    description: 'Information about the accounts that the payment was distributed to.',
  },
)

export const DocTypeSchema = t.UnionEnum(
  [
    'UNKNOWN',
    'DOCUMENT_TYPE_PAYSTUB',
    'DOCUMENT_TYPE_BANK_STATEMENT',
    'DOCUMENT_TYPE_US_TAX_W2',
    'DOCUMENT_TYPE_US_MILITARY_ERAS',
    'DOCUMENT_TYPE_US_MILITARY_LES',
    'DOCUMENT_TYPE_US_MILITARY_CLES',
    'DOCUMENT_TYPE_GIG',
    'DOCUMENT_TYPE_NONE',
    'DOCUMENT_TYPE_US_TAX_1099_MISC',
    'DOCUMENT_TYPE_US_TAX_1099_K',
    'DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF',
  ],
  {
    title: 'DocType',
    description:
      'The type of document.\n\n`DOCUMENT_TYPE_PAYSTUB`: A paystub.\n\n`DOCUMENT_TYPE_BANK_STATEMENT`: A bank statement.\n\n`DOCUMENT_TYPE_US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`DOCUMENT_TYPE_US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_CLES`: A Civilian Leave and Earnings Statement (CLES) issued by the US military.\n\n`DOCUMENT_TYPE_GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`DOCUMENT_TYPE_NONE`: Used to indicate that there is no underlying document for the data.\n\n`DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`UNKNOWN`: Document type could not be determined.',
    default: undefined,
  },
)

export const DocumentAuthenticityMatchCodeSchema = t.UnionEnum(
  ['match', 'partial_match', 'no_match', 'no_data'],
  {
    example: 'match',
    description:
      "High level summary of whether the document in the provided image matches the formatting rules and security checks for the associated jurisdiction.\n\nFor example, most identity documents have formatting rules like the following:\n\n\nThe image of the person's face must have a certain contrast in order to highlight skin tone\n\n\nThe subject in the document's image must remove eye glasses and pose in a certain way\n\n\nThe informational fields (name, date of birth, ID number, etc.) must be colored and aligned according to specific rules\n\n\nSecurity features like watermarks and background patterns must be present\n\nSo a `match` status for this field indicates that the document in the provided image seems to conform to the various formatting and security rules associated with the detected document.",
    default: undefined,
  },
)

export const DocumentDateOfBirthMatchCodeSchema = t.UnionEnum(
  ['match', 'partial_match', 'no_match'],
  {
    example: 'match',
    description:
      "A match summary describing the cross comparison between the subject's date of birth, extracted from the document image, and the date of birth they separately provided to the identity verification attempt.",
    default: undefined,
  },
)

export const ExpirationDateSchema = t.UnionEnum(['not_expired', 'expired', 'no_data'], {
  example: 'not_expired',
  description:
    'A description of whether the associated document was expired when the verification was performed.\n\nNote: In the case where an expiration date is not present on the document or failed to be extracted, this value will be `no_data`.',
  default: undefined,
})

export const IssuingCountrySchema = t.UnionEnum(['match', 'no_match'], {
  description:
    'A binary match indicator specifying whether the country that issued the provided document matches the country that the user separately provided to Plaid.\n\nNote: You can configure whether a `no_match` on `issuing_country` fails the `documentary_verification` by editing your Plaid Template.',
  default: undefined,
})

export const DocumentNameMatchCodeSchema = t.UnionEnum(['match', 'partial_match', 'no_match'], {
  example: 'match',
  description:
    "A match summary describing the cross comparison between the subject's name, extracted from the document image, and the name they separately provided to identity verification attempt.",
  default: undefined,
})

export const PhysicalDocumentExtractedDataAnalysisSchema = t.Union([
  t.Object(
    {
      date_of_birth: DocumentDateOfBirthMatchCodeSchema,
      expiration_date: ExpirationDateSchema,
      issuing_country: IssuingCountrySchema,
      name: DocumentNameMatchCodeSchema,
    },
    { description: 'Analysis of the data extracted from the submitted document.' },
  ),
  t.Null(),
])

export const ImageQualitySchema = t.UnionEnum(['high', 'medium', 'low'], {
  example: 'high',
  description:
    'A high level description of the quality of the image the user submitted.\n\nFor example, an image that is blurry, distorted by glare from a nearby light source, or improperly framed might be marked as low or medium quality. Poor quality images are more likely to fail OCR and/or template conformity checks.\n\nNote: By default, Plaid will let a user recapture document images twice before failing the entire session if we attribute the failure to low image quality.',
  default: undefined,
})

export const DocumentAnalysisSchema = t.Object(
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

export const DocumentImageBackSchema = t.Union([
  t.String({
    example:
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
    description:
      'Temporary URL that expires after 60 seconds for downloading the original image of the back of the document. Might be null if the back of the document was not collected.',
  }),
  t.Null(),
])

export const DocumentImageCroppedBackSchema = t.Union([
  t.String({
    example:
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the back of the document. Might be null if the back of the document was not collected.',
  }),
  t.Null(),
])

export const DocumentImageCroppedFrontSchema = t.Union([
  t.String({
    example:
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the front of the document.',
  }),
  t.Null(),
])

export const DocumentImageFaceSchema = t.Union([
  t.String({
    example: 'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg',
    description:
      "Temporary URL that expires after 60 seconds for downloading a crop of just the user's face from the document image. Might be null if the document does not contain a face photo.",
  }),
  t.Null(),
])

export const DocumentImageFrontSchema = t.Union([
  t.String({
    example:
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
    description:
      'Temporary URL that expires after 60 seconds for downloading the uncropped original image of the front of the document.',
  }),
  t.Null(),
])

export const DocumentMetadataSchema = t.Object(
  {
    doc_id: t.Optional(
      t.String({
        description: 'An identifier of the document that is also present in the paystub response.',
      }),
    ),
    doc_type: t.Optional(DocTypeSchema),
    name: t.Optional(t.String({ description: 'The name of the document.' })),
    status: t.Optional(
      t.Union([
        t.String({
          description:
            'The processing status of the document.\n\n`PROCESSING_COMPLETE`: The document was successfully processed.\n\n`DOCUMENT_ERROR`: The document could not be processed. Possible causes include: The document was an unacceptable document type such as an offer letter or bank statement, the document image was cropped or blurry, or the document was corrupted.\n\n`UNKNOWN` or `null`: An internal error occured. If this happens repeatedly, contact support or your Plaid account manager.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'DocumentMetadata',
    description: "An object representing metadata from the end user's uploaded document.",
  },
)

export const DocumentStatusSchema = t.UnionEnum(['success', 'failed', 'manually_approved'], {
  example: 'success',
  title: 'DocumentStatus',
  description:
    'An outcome status for this specific document submission. Distinct from the overall `documentary_verification.status` that summarizes the verification outcome from one or more documents.',
  default: undefined,
})

export const PhysicalDocumentCategorySchema = t.UnionEnum(
  ['drivers_license', 'id_card', 'passport', 'residence_permit_card', 'resident_card'],
  {
    example: 'drivers_license',
    description:
      "The type of identity document detected in the images provided. Will always be one of the following values:\n\n  `drivers_license` - A driver's license for the associated country\n\n  `id_card` - A general national identification card, distinct from driver's licenses\n\n  `passport` - A passport for the associated country\n\n  `residence_permit_card` - An identity document permitting a foreign citizen to <em>temporarily</em> reside in the associated country\n\n  `resident_card` - An identity document permitting a foreign citizen to <em>permanently</em> reside in the associated country\n\nNote: This value may be different from the ID type that the user selects within Link. For example, if they select \"Driver's License\" but then submit a picture of a passport, this field will say `passport`",
    default: undefined,
  },
)

export const ISO8601DateNullableSchema = t.Union([
  t.Date({
    example: '1990-05-29',
    title: 'ISO8601Date',
    description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
  }),
  t.Null(),
])

export const PhysicalDocumentIDNumberSchema = t.Union([
  t.String({
    example: 'AB123456',
    description: "Alpha-numeric ID number extracted via OCR from the user's document image.",
  }),
  t.Null(),
])

export const GenericCountryCodeSchema = t.String({
  minLength: 2,
  example: 'US',
  title: 'GenericCountryCode',
  description:
    'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
})

export const RegionNullableSchema = t.Union([
  t.String({
    example: 'IN',
    title: 'Region',
    description:
      'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
  }),
  t.Null(),
])

export const PhysicalDocumentExtractedDataSchema = t.Union([
  t.Object(
    {
      category: PhysicalDocumentCategorySchema,
      expiration_date: ISO8601DateNullableSchema,
      id_number: PhysicalDocumentIDNumberSchema,
      issuing_country: GenericCountryCodeSchema,
      issuing_region: RegionNullableSchema,
    },
    { description: 'Data extracted from a user-submitted document.' },
  ),
  t.Null(),
])

export const PhysicalDocumentImagesSchema = t.Object(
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

export const TimestampNullableSchema = t.Union([
  t.Date({
    example: '2020-07-24T03:26:02Z',
    title: 'Timestamp',
    description: 'An ISO8601 formatted timestamp.',
  }),
  t.Null(),
])

export const DocumentaryVerificationDocumentSchema = t.Object(
  {
    analysis: DocumentAnalysisSchema,
    attempt: t.Number({
      example: 1,
      description:
        'The `attempt` field begins with 1 and increments with each subsequent document upload.',
    }),
    extracted_data: PhysicalDocumentExtractedDataSchema,
    images: PhysicalDocumentImagesSchema,
    redacted_at: TimestampNullableSchema,
    status: DocumentStatusSchema,
  },
  { description: "Images, extracted data, and analysis from a user's identity document" },
)

export const DocumentaryVerificationSchema = t.Union([
  t.Object(
    {
      documents: t.Array(DocumentaryVerificationDocumentSchema, {
        description:
          'An array of documents submitted to the `documentary_verification` step. Each entry represents one user submission, where each submission will contain both a front and back image, or just a front image, depending on the document type.\n\nNote: Plaid will automatically let a user submit a new set of document images up to three times if we detect that a previous attempt might have failed due to user error. For example, if the first set of document images are blurry or obscured by glare, the user will be asked to capture their documents again, resulting in at least two separate entries within `documents`. If the overall `documentary_verification` is `failed`, the user has exhausted their retry attempts.',
      }),
      status: t.String({
        example: 'success',
        description:
          "The outcome status for the associated Identity Verification attempt's `documentary_verification` step. This field will always have the same value as `steps.documentary_verification`.",
      }),
    },
    {
      title: 'DocumentaryVerification',
      description:
        'Data, images, analysis, and results from the `documentary_verification` step. This field will be `null` unless `steps.documentary_verification` has reached a terminal state of either `success` or `failed`.',
    },
  ),
  t.Null(),
])

export const EarningsBreakdownCanonicalDescriptionSchema = t.Union([
  t.Union(
    [
      t.Literal('BONUS'),
      t.Literal('COMMISSION'),
      t.Literal('OVERTIME'),
      t.Literal('PAID TIME OFF'),
      t.Literal('REGULAR PAY'),
      t.Literal('VACATION'),
      t.Literal('BASIC ALLOWANCE HOUSING'),
      t.Literal('BASIC ALLOWANCE SUBSISTENCE'),
      t.Literal('OTHER'),
      t.Null(),
    ],
    { description: 'Commonly used term to describe the earning line item.' },
  ),
  t.Null(),
])

export const EarningsBreakdownSchema = t.Object(
  {
    canonical_description: t.Optional(EarningsBreakdownCanonicalDescriptionSchema),
    current_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Raw amount of the earning line item.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the earning line item.' }), t.Null()]),
    ),
    hours: t.Optional(
      t.Union([
        t.Number({ description: 'Number of hours applicable for this earning.' }),
        t.Null(),
      ]),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    rate: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Hourly rate applicable for this earning.' }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    ytd_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The year-to-date amount of the deduction.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'EarningsBreakdown',
    description: 'An object representing the earnings line items for the pay period.',
  },
)

export const EarningsTotalSchema = t.Object(
  {
    current_amount: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Total amount of the earnings for this pay period',
        }),
        t.Null(),
      ]),
    ),
    current_pay: t.Optional(PaySchema),
    hours: t.Optional(
      t.Union([
        t.Number({ description: 'Total number of hours worked for this pay period' }),
        t.Null(),
      ]),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    ytd_amount: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'The total year-to-date amount of the earnings',
        }),
        t.Null(),
      ]),
    ),
    ytd_pay: t.Optional(PaySchema),
  },
  {
    title: 'EarningsTotal',
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  },
)

export const EarningsSchema = t.Object(
  {
    breakdown: t.Optional(t.Array(EarningsBreakdownSchema)),
    subtotals: t.Optional(t.Array(EarningsTotalSchema, { deprecated: true })),
    total: t.Optional(EarningsTotalSchema),
    totals: t.Optional(t.Array(EarningsTotalSchema, { deprecated: true })),
  },
  {
    title: 'Earnings',
    description:
      'An object representing both a breakdown of earnings on a paystub and the total earnings.',
  },
)

export const EmailAddressNullableSchema = t.Union([
  t.String({
    format: 'email',
    example: 'user@example.com',
    title: 'EmailAddress',
    description: 'A valid email address.',
  }),
  t.Null(),
])

export const PaystubAddressSchema = t.Object(
  {
    city: t.Optional(t.Union([t.String({ description: 'The full city name.' }), t.Null()])),
    country: t.Optional(
      t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code.' }), t.Null()]),
    ),
    line1: t.Optional(
      t.Union([t.String({ description: 'Street address line 1.', deprecated: true }), t.Null()]),
    ),
    line2: t.Optional(
      t.Union([t.String({ description: 'Street address line 2.', deprecated: true }), t.Null()]),
    ),
    postal_code: t.Optional(
      t.Union([t.String({ description: 'The postal code of the address.' }), t.Null()]),
    ),
    region: t.Optional(
      t.Union([t.String({ description: 'The region or state\nExample: `"NC"`' }), t.Null()]),
    ),
    state_code: t.Optional(
      t.Union([
        t.String({ description: 'The region or state\nExample: `"NC"`', deprecated: true }),
        t.Null(),
      ]),
    ),
    street: t.Optional(t.Union([t.String({ description: 'The full street address.' }), t.Null()])),
  },
  { title: 'Address', description: 'Address on the paystub' },
)

export const TaxpayerIDSchema = t.Object(
  {
    id_mask: t.Optional(
      t.Union([
        t.String({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID' }),
        t.Null(),
      ]),
    ),
    id_type: t.Optional(t.Union([t.String({ description: "Type of ID, e.g. 'SSN'" }), t.Null()])),
    last_4_digits: t.Optional(
      t.Union([
        t.String({
          minLength: 4,
          maxLength: 4,
          description: 'Last 4 digits of unique number of ID.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'TaxpayerID', description: 'Taxpayer ID of the individual receiving the paystub.' },
)

export const EmployeeSchema = t.Object(
  {
    address: PaystubAddressSchema,
    marital_status: t.Optional(
      t.Union([
        t.String({ description: 'Marital status of the employee - either `single` or `married`.' }),
        t.Null(),
      ]),
    ),
    name: t.Union([t.String({ description: 'The name of the employee.' }), t.Null()]),
    taxpayer_id: t.Optional(TaxpayerIDSchema),
  },
  { title: 'Employee', description: 'Data about the employee.' },
)

export const VerificationStatusSchema = t.UnionEnum(
  ['VERIFIED', 'UNVERIFIED', 'NEEDS_INFO', 'UNABLE_TO_VERIFY', 'UNKNOWN'],
  {
    title: 'VerificationStatus',
    description:
      'The verification status. One of the following:\n\n`"VERIFIED"`: The information was successfully verified.\n\n`"UNVERIFIED"`: The verification has not yet been performed.\n\n`"NEEDS_INFO"`: The verification was attempted but could not be completed due to missing information.\n\n"`UNABLE_TO_VERIFY`": The verification was performed and the information could not be verified.\n\n`"UNKNOWN"`: The verification status is unknown.',
    default: undefined,
  },
)

export const IncomeSummaryFieldStringSchema = t.Union([
  t.Object(
    {
      value: t.String({ description: 'The value of the field.' }),
      verification_status: VerificationStatusSchema,
    },
    { title: 'IncomeSummaryFieldString', description: 'Data about the income summary' },
  ),
  t.Null(),
])

export const EmployeeIncomeSummaryFieldStringSchema = t.Intersect(
  [IncomeSummaryFieldStringSchema, t.Object({})],
  { description: 'The name of the employee, as reported on the paystub.' },
)

export const EmployerSchema = t.Object(
  {
    address: AddressDataNullableSchema,
    confidence_score: t.Number({
      format: 'double',
      description:
        "A number from 0 to 1 indicating Plaid's level of confidence in the pairing between the employer and the institution (not yet implemented).",
    }),
    employer_id: t.String({ description: "Plaid's unique identifier for the employer." }),
    name: t.String({ description: 'The name of the employer' }),
  },
  { title: 'Employer', description: 'Data about the employer.' },
)

export const EmployerIncomeSummaryFieldStringSchema = t.Intersect(
  [IncomeSummaryFieldStringSchema, t.Object({})],
  { description: 'The name of the employer, as reported on the paystub.' },
)

export const EmployerVerificationSchema = t.Object(
  { name: t.Optional(t.Union([t.String({ description: 'Name of employer.' }), t.Null()])) },
  { title: 'EmployerVerification', description: 'An object containing employer data.' },
)

export const EmployersSearchRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    products: t.Array(t.String(), {
      description:
        'The Plaid products the returned employers should support. Currently, this field must be set to `"deposit_switch"`.',
    }),
    query: t.String({ description: 'The employer name to be searched for.' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'EmployersSearchRequest',
    description: 'EmployersSearchRequest defines the request schema for `/employers/search`.',
  },
)

export const EmployersSearchResponseSchema = t.Object(
  {
    employers: t.Array(EmployerSchema, {
      description: 'A list of employers matching the search criteria.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'EmployersSearchResponse',
    description: 'EmployersSearchResponse defines the response schema for `/employers/search`.',
  },
)

export const EmploymentDetailsSchema = t.Object(
  {
    annual_salary: t.Optional(PaySchema),
    hire_date: t.Optional(
      t.Union([
        t.Date({ description: 'Date on which the employee was hired, in the YYYY-MM-DD format.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'EmploymentDetails',
    description: 'An object representing employment details found on a paystub.',
    deprecated: true,
  },
)

export const EmploymentSourceTypeSchema = t.UnionEnum(['bank', 'payroll'], {
  title: 'EmploymentSourceType',
  description: 'The types of source employment data that users should be able to share',
  default: undefined,
})

export const PlatformIdsSchema = t.Object(
  {
    employee_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of an employee as given by their employer' }),
        t.Null(),
      ]),
    ),
    payroll_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of an employee as given by their payroll' }),
        t.Null(),
      ]),
    ),
    position_id: t.Optional(
      t.Union([t.String({ description: 'The ID of the position of the employee' }), t.Null()]),
    ),
  },
  { title: 'PlatformIds', description: 'An object containing a set of ids related to an employee' },
)

export const EmploymentVerificationStatusSchema = t.Union([
  t.Union(
    [t.Literal('EMPLOYMENT_STATUS_ACTIVE'), t.Literal('EMPLOYMENT_STATUS_INACTIVE'), t.Null()],
    { description: 'Current employment status.' },
  ),
  t.Null(),
])

export const EmploymentVerificationSchema = t.Object(
  {
    employer: t.Optional(EmployerVerificationSchema),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
        }),
        t.Null(),
      ]),
    ),
    platform_ids: t.Optional(PlatformIdsSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({ description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).' }),
        t.Null(),
      ]),
    ),
    status: t.Optional(EmploymentVerificationStatusSchema),
    title: t.Optional(t.Union([t.String({ description: 'Current title of employee.' }), t.Null()])),
  },
  {
    title: 'EmploymentVerification',
    description: 'An object containing proof of employment data for an individual',
  },
)

export const EmploymentVerificationGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'EmploymentVerificationGetRequest',
    description:
      'EmploymentVerificationGetRequest defines the request schema for `/employment/verification/get`.',
  },
)

export const EmploymentVerificationGetResponseSchema = t.Object(
  {
    employments: t.Array(EmploymentVerificationSchema, {
      description: 'A list of employment verification summaries.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'EmploymentVerificationGetResponse',
    description:
      'EmploymentVerificationGetResponse defines the response schema for `/employment/verification/get`.',
  },
)

export const WatchlistScreeningDocumentValueSchema = t.String({
  minLength: 4,
  example: 'C31195855',
  title: 'WatchlistScreeningDocumentValue',
  description: 'The numeric or alphanumeric identifier associated with this document.',
})

export const EntityDocumentTypeSchema = t.UnionEnum(
  ['bik', 'business_number', 'imo', 'other', 'swift', 'tax_id'],
  {
    example: 'swift',
    title: 'EntityDocumentType',
    description:
      'The kind of official document represented by this object.\n\n`bik` - Russian bank code\n\n`business_number` - A number that uniquely identifies the business within a category of businesses\n\n`imo` - Number assigned to the entity by the International Maritime Organization\n\n`other` - Any document not covered by other categories\n\n`swift` - Number identifying a bank and branch.\n\n`tax_id` - Identification issued for the purpose of collecting taxes',
    default: undefined,
  },
)

export const EntityDocumentSchema = t.Object(
  { number: WatchlistScreeningDocumentValueSchema, type: EntityDocumentTypeSchema },
  {
    title: 'EntityDocument',
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  },
)

export const MatchSummaryCodeSchema = t.UnionEnum(
  ['match', 'partial_match', 'no_match', 'no_data', 'no_input'],
  {
    example: 'match',
    title: 'MatchSummaryCode',
    description:
      'An enum indicating the match type between data provided by user and data checked against an external data source.\n\n\n`match` indicates that the provided input data was a strong match against external data.\n\n`partial_match` indicates the data approximately matched against external data. For example, "Knope" vs. "Knope-Wyatt" for last name.\n\n`no_match` indicates that Plaid was able to perform a check against an external data source and it did not match the provided input data.\n\n`no_data` indicates that Plaid was unable to find external data to compare against the provided input data.\n\n`no_input` indicates that Plaid was unable to perform a check because no information was provided for this field by the end user.',
    default: undefined,
  },
)

export const EntityScreeningHitAnalysisSchema = t.Object(
  {
    documents: t.Optional(MatchSummaryCodeSchema),
    email_addresses: t.Optional(MatchSummaryCodeSchema),
    locations: t.Optional(MatchSummaryCodeSchema),
    names: t.Optional(MatchSummaryCodeSchema),
    phone_numbers: t.Optional(MatchSummaryCodeSchema),
    search_terms_version: t.Number({
      example: 1,
      description:
        "The version of the entity screening's `search_terms` that were compared when the entity screening hit was added. entity screening hits are immutable once they have been reviewed. If changes are detected due to updates to the entity screening's `search_terms`, the associated entity program, or the list's source data prior to review, the entity screening hit will be updated to reflect those changes.",
    }),
    urls: t.Optional(MatchSummaryCodeSchema),
  },
  {
    description:
      'Analysis information describing why a screening hit matched the provided entity information',
  },
)

export const MatchSummarySchema = t.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Summary object reflecting the match result of the associated data' },
)

export const EntityScreeningHitDocumentsItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(EntityDocumentSchema) },
  { description: 'Analyzed documents for the associated hit' },
)

export const EntityScreeningHitEmailsSchema = t.Object(
  { email_address: EmailAddressSchema },
  { description: 'Email address information for the associated entity watchlist hit' },
)

export const EntityScreeningHitEmailsItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(EntityScreeningHitEmailsSchema) },
  { description: 'Analyzed emails for the associated hit' },
)

export const WatchlistScreeningHitLocationsSchema = t.Object(
  {
    country: GenericCountryCodeSchema,
    full: t.String({
      example: 'Florida, US',
      description:
        'The full location string, potentially including elements like street, city, postal codes and country codes. Note that this is not necessarily a complete or well-formatted address.',
    }),
  },
  { description: 'Location information for the associated individual watchlist hit' },
)

export const GenericScreeningHitLocationItemsSchema = t.Object(
  {
    analysis: t.Optional(MatchSummarySchema),
    data: t.Optional(WatchlistScreeningHitLocationsSchema),
  },
  { description: 'Analyzed location information for the associated hit' },
)

export const WeakAliasDeterminationSchema = t.UnionEnum(['none', 'source', 'plaid'], {
  example: 'none',
  title: 'WeakAliasDetermination',
  description:
    'Names that are explicitly marked as low quality either by their `source` list, or by `plaid` by a series of additional checks done by Plaid. Plaid does not ever surface a hit as a result of a weak name alone. If a name has no quality issues, this value will be `none`.',
  default: undefined,
})

export const EntityScreeningHitNamesSchema = t.Object(
  {
    full: t.String({ example: 'Al Qaida', description: 'The full name of the entity.' }),
    is_primary: t.Boolean({
      example: false,
      description:
        'Primary names are those most commonly used to refer to this entity. Only one name will ever be marked as primary.',
    }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  },
  { description: 'Name information for the associated entity watchlist hit' },
)

export const EntityScreeningHitNamesItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(EntityScreeningHitNamesSchema) },
  { description: 'Analyzed names for the associated hit' },
)

export const WatchlistScreeningPhoneNumberSchema = t.String({
  example: '+14025671234',
  title: 'WatchlistScreeningPhoneNumber',
  description: 'A phone number in E.164 format.',
})

export const PhoneTypeSchema = t.UnionEnum(['phone', 'fax'], {
  description: 'An enum indicating whether a phone number is a phone line or a fax line.',
  default: undefined,
})

export const EntityScreeningHitPhoneNumbersSchema = t.Object(
  { phone_number: WatchlistScreeningPhoneNumberSchema, type: PhoneTypeSchema },
  { description: 'Phone number information associated with the entity screening hit' },
)

export const EntityScreeningHitsPhoneNumberItemsSchema = t.Object(
  {
    analysis: t.Optional(MatchSummarySchema),
    data: t.Optional(EntityScreeningHitPhoneNumbersSchema),
  },
  { description: 'Analyzed phone numbers for the associated hit' },
)

export const URLSchema = t.String({
  format: 'uri',
  example: 'https://example.com',
  title: 'URL',
  description: "An 'http' or 'https' URL (must begin with either of those).",
})

export const EntityScreeningHitUrlsSchema = t.Object(
  { url: URLSchema },
  { description: 'URLs associated with the entity screening hit' },
)

export const EntityScreeningHitUrlsItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(EntityScreeningHitUrlsSchema) },
  { description: 'Analyzed URLs for the associated hit' },
)

export const EntityScreeningHitDataSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(EntityScreeningHitDocumentsItemsSchema, {
        description: 'Documents associated with the watchlist hit',
      }),
    ),
    email_addresses: t.Optional(
      t.Array(EntityScreeningHitEmailsItemsSchema, {
        description: 'Email addresses associated with the watchlist hit',
      }),
    ),
    locations: t.Optional(
      t.Array(GenericScreeningHitLocationItemsSchema, {
        description: 'Locations associated with the watchlist hit',
      }),
    ),
    names: t.Optional(
      t.Array(EntityScreeningHitNamesItemsSchema, {
        description: 'Names associated with the watchlist hit',
      }),
    ),
    phone_numbers: t.Optional(
      t.Array(EntityScreeningHitsPhoneNumberItemsSchema, {
        description: 'Phone numbers associated with the watchlist hit',
      }),
    ),
    urls: t.Optional(
      t.Array(EntityScreeningHitUrlsItemsSchema, {
        description: 'URLs associated with the watchlist hit',
      }),
    ),
  },
  { description: 'Information associated with the entity watchlist hit' },
)

export const EntityScreeningStatusUpdatedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    screening_id: t.String({ description: 'The ID of the associated screening.' }),
    webhook_code: t.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: t.String({ description: '`ENTITY_SCREENING`' }),
  },
  {
    title: 'EntityScreeningStatusUpdatedWebhook',
    description:
      'Fired when an entity screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  },
)

export const EntityWatchlistCodeSchema = t.UnionEnum(
  [
    'CA_CON',
    'EU_CON',
    'IZ_SOE',
    'IZ_UNC',
    'IZ_WBK',
    'US_CAP',
    'US_FSE',
    'US_MBS',
    'US_SDN',
    'US_SSI',
    'US_CMC',
    'US_UVL',
    'AU_CON',
    'UK_HMC',
  ],
  {
    example: 'EU_CON',
    title: 'EntityWatchlistCode',
    description: 'Shorthand identifier for a specific screening list for entities.',
    default: undefined,
  },
)

export const SourceSchema = t.UnionEnum(['dashboard', 'link', 'api', 'system'], {
  description:
    'A type indicating whether a dashboard user, an API-based user, or Plaid last touched this object.',
  default: undefined,
})

export const WatchlistScreeningAuditTrailSchema = t.Object(
  {
    dashboard_user_id: DashboardUserIDNullableSchema,
    source: SourceSchema,
    timestamp: TimestampSchema,
  },
  {
    title: 'WatchlistScreeningAuditTrail',
    description:
      'Information about the last change made to the parent object specifying what caused the change as well as when it occurred.',
  },
)

export const EntityWatchlistProgramIDSchema = t.String({
  example: 'entprg_2eRPsDnL66rZ7H',
  title: 'EntityWatchlistProgramID',
  description: 'ID of the associated entity program.',
})

export const ProgramArchivedSchema = t.Boolean({
  example: false,
  title: 'Archived',
  description:
    'Archived programs are read-only and cannot screen new customers nor participate in ongoing monitoring.',
})

export const EntityWatchlistScreeningProgramNameSchema = t.String({
  minLength: 1,
  example: 'Sample Program',
  title: 'EntityWatchlistScreeningProgramName',
  description:
    'A name for the entity program to define its purpose. For example, "High Risk Organizations" or "Applicants".',
})

export const ProgramNameSensitivitySchema = t.UnionEnum(['coarse', 'balanced', 'strict', 'exact'], {
  example: 'balanced',
  title: 'ProgramNameSensitivity',
  description:
    'The valid name matching sensitivity configurations for a screening program. Note that while certain matching techniques may be more prevalent on less strict settings, all matching algorithms are enabled for every sensitivity.\n\n`coarse` - See more potential matches. This sensitivity will see more broad phonetic matches across alphabets that make missing a potential hit very unlikely. This setting is noisier and will require more manual review.\n\n`balanced` - A good default for most companies. This sensitivity is balanced to show high quality hits with reduced noise.\n\n`strict` - Aggressive false positive reduction. This sensitivity will require names to be more similar than `coarse` and `balanced` settings, relying less on phonetics, while still accounting for character transpositions, missing tokens, and other common permutations.\n\n`exact` - Matches must be nearly exact. This sensitivity will only show hits with exact or nearly exact name matches with only basic correction such as extraneous symbols and capitalization. This setting is generally not recommended unless you have a very specific use case.',
  default: undefined,
})

export const EntityWatchlistProgramSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: t.Boolean({
      example: true,
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
    }),
    lists_enabled: t.Array(EntityWatchlistCodeSchema, {
      uniqueItems: true,
      example: ['EU_CON'],
      description: 'Watchlists enabled for the associated program',
    }),
    name: EntityWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  },
  {
    title: 'EntityWatchlistProgram',
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  },
)

export const EntityWatchlistScreeningIDSchema = t.String({
  example: 'entscr_52xR9LKo77r1Np',
  title: 'EntityWatchlistScreeningID',
  description: 'ID of the associated entity screening.',
})

export const GenericCountryCodeNullableSchema = t.Union([
  t.String({
    minLength: 2,
    example: 'US',
    title: 'GenericCountryCode',
    description:
      'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
  }),
  t.Null(),
])

export const WatchlistScreeningDocumentValueNullableSchema = t.Union([
  t.String({
    minLength: 4,
    example: 'C31195855',
    title: 'WatchlistScreeningDocumentValue',
    description: 'The numeric or alphanumeric identifier associated with this document.',
  }),
  t.Null(),
])

export const EntityWatchlistScreeningNameSchema = t.String({
  minLength: 1,
  example: 'Al-Qaida',
  title: 'EntityWatchlistScreeningName',
  description: 'The name of the organization being screened.',
})

export const WatchlistScreeningPhoneNumberNullableSchema = t.Union([
  t.String({
    example: '+14025671234',
    title: 'WatchlistScreeningPhoneNumber',
    description: 'A phone number in E.164 format.',
  }),
  t.Null(),
])

export const URLNullableSchema = t.Union([
  t.String({
    format: 'uri',
    example: 'https://example.com',
    title: 'URL',
    description: "An 'http' or 'https' URL (must begin with either of those).",
  }),
  t.Null(),
])

export const EntityWatchlistScreeningSearchTermsSchema = t.Object(
  {
    country: GenericCountryCodeNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    email_address: EmailAddressNullableSchema,
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: WatchlistScreeningPhoneNumberNullableSchema,
    url: URLNullableSchema,
    version: t.Number({
      example: 1,
      description:
        'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
    }),
  },
  { description: 'Search terms associated with an entity used for searching against watchlists' },
)

export const WatchlistScreeningStatusSchema = t.UnionEnum(
  ['rejected', 'pending_review', 'cleared'],
  {
    example: 'cleared',
    title: 'WatchlistScreeningStatus',
    description:
      'A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared.',
    default: undefined,
  },
)

export const EntityWatchlistScreeningSchema = t.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    title: 'EntityWatchlistScreening',
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  },
)

export const EntityWatchlistScreeningHitIDSchema = t.String({
  example: 'enthit_52xR9LKo77r1Np',
  title: 'EntityWatchlistScreeningHitID',
  description: 'ID of the associated entity screening hit.',
})

export const InternalUIDSchema = t.String({
  example: 'uid_3NggckTimGSJHS',
  title: 'InternalUID',
  description:
    'A universal identifier for a watchlist individual that is stable across searches and updates.',
})

export const WatchlistScreeningHitStatusSchema = t.UnionEnum(
  ['confirmed', 'pending_review', 'dismissed'],
  {
    example: 'pending_review',
    title: 'WatchlistScreeningHitStatus',
    description:
      'The current state of review. All watchlist screening hits begin in a `pending_review` state but can be changed by creating a review. When a hit is in the `pending_review` state, it will always show the latest version of the watchlist data Plaid has available and be compared against the latest customer information saved in the watchlist screening. Once a hit has been marked as `confirmed` or `dismissed` it will no longer be updated so that the state is as it was when the review was first conducted.',
    default: undefined,
  },
)

export const SourceUIDSchema = t.Union([
  t.String({
    minLength: 1,
    example: '26192ABC',
    description:
      'The identifier provided by the source sanction or watchlist. When one is not provided by the source, this is `null`.',
  }),
  t.Null(),
])

export const EntityWatchlistScreeningHitSchema = t.Object(
  {
    analysis: t.Optional(EntityScreeningHitAnalysisSchema),
    data: t.Optional(EntityScreeningHitDataSchema),
    first_active: TimestampSchema,
    historical_since: TimestampNullableSchema,
    id: EntityWatchlistScreeningHitIDSchema,
    inactive_since: TimestampNullableSchema,
    list_code: EntityWatchlistCodeSchema,
    plaid_uid: InternalUIDSchema,
    review_status: WatchlistScreeningHitStatusSchema,
    source_uid: SourceUIDSchema,
  },
  {
    title: 'EntityWatchlistScreeningHit',
    description: 'Data from a government watchlist that has been attached to the screening.',
  },
)

export const ReviewCommentSchema = t.Union([
  t.String({
    minLength: 1,
    example: 'These look like legitimate matches, rejecting the customer.',
    title: 'ReviewComment',
    description: 'A comment submitted by a team member as part of reviewing a watchlist screening.',
  }),
  t.Null(),
])

export const EntityWatchlistScreeningReviewIDSchema = t.String({
  example: 'entrev_aCLNRxK3UVzn2r',
  title: 'EntityWatchlistScreeningReviewID',
  description: 'ID of the associated entity review.',
})

export const EntityWatchlistScreeningReviewSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: EntityWatchlistScreeningReviewIDSchema,
  },
  {
    title: 'EntityWatchlistScreeningReview',
    description:
      'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export const EntityWatchlistSearchTermsSchema = t.Object(
  {
    country: t.Optional(GenericCountryCodeNullableSchema),
    document_number: t.Optional(WatchlistScreeningDocumentValueNullableSchema),
    email_address: t.Optional(EmailAddressNullableSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: t.Optional(WatchlistScreeningPhoneNumberNullableSchema),
    url: t.Optional(URLNullableSchema),
  },
  { description: 'Search inputs for creating an entity watchlist screening' },
)

export const RecipientBACSSchema = t.Union([
  t.Object(
    {
      account: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          description: 'The account number of the account. Maximum of 10 characters.',
        }),
      ),
      sort_code: t.Optional(
        t.String({
          minLength: 6,
          maxLength: 6,
          description: 'The 6-character sort code of the account.',
        }),
      ),
    },
    {
      title: 'RecipientBACS',
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if you need to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  t.Null(),
])

export const PaymentInitiationOptionalRestrictionBacsSchema = t.Union([
  t.Intersect([RecipientBACSSchema, t.Object({})], {
    description:
      'An optional object used to restrict the accounts used for payments. If provided, the end user will be able to send payments only from the specified bank account.',
  }),
  t.Null(),
])

export const ExternalPaymentInitiationConsentOptionsSchema = t.Union([
  t.Object(
    {
      bacs: t.Optional(PaymentInitiationOptionalRestrictionBacsSchema),
      iban: t.Optional(
        t.Union([
          t.String({
            minLength: 15,
            maxLength: 34,
            description:
              "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to set up payment consent using only the specified bank account.",
          }),
          t.Null(),
        ]),
      ),
      request_refund_details: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'ExternalPaymentInitiationConsentOptions',
      description: 'Additional payment consent options',
    },
  ),
  t.Null(),
])

export const PaymentSchemeSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('LOCAL_DEFAULT'),
      t.Literal('LOCAL_INSTANT'),
      t.Literal('SEPA_CREDIT_TRANSFER'),
      t.Literal('SEPA_CREDIT_TRANSFER_INSTANT'),
    ],
    {
      description:
        'Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). Using unsupported values will result in a failed payment.\n\n`LOCAL_DEFAULT`: The default payment scheme for the selected market and currency will be used.\n\n`LOCAL_INSTANT`: The instant payment scheme for the selected market and currency will be used (if applicable). Fees may be applied by the institution. If the market does not support an Instant Scheme (e.g. Denmark), the default in the region will be used.\n\n`SEPA_CREDIT_TRANSFER`: The standard payment to a beneficiary within the SEPA area.\n\n`SEPA_CREDIT_TRANSFER_INSTANT`: Instant payment within the SEPA area. May involve additional fees and may not be available at some banks.',
    },
  ),
  t.Null(),
])

export const ExternalPaymentOptionsSchema = t.Union([
  t.Object(
    {
      bacs: t.Optional(PaymentInitiationOptionalRestrictionBacsSchema),
      iban: t.Optional(
        t.Union([
          t.String({
            minLength: 15,
            maxLength: 34,
            description:
              "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to send payments only from the specified bank account.",
          }),
          t.Null(),
        ]),
      ),
      request_refund_details: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
          }),
          t.Null(),
        ]),
      ),
      scheme: t.Optional(PaymentSchemeSchema),
    },
    { title: 'PaymentOptions', description: 'Additional payment options' },
  ),
  t.Null(),
])

export const RecipientBACSNullableSchema = t.Union([
  t.Intersect(
    [
      RecipientBACSSchema,
      t.Object({}, { description: "The account number and sort code of the recipient's account." }),
    ],
    {
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  t.Null(),
])

export const ExternalPaymentRefundDetailsSchema = t.Union([
  t.Object(
    {
      bacs: RecipientBACSNullableSchema,
      iban: t.Union([
        t.String({ description: 'The International Bank Account Number (IBAN) for the account.' }),
        t.Null(),
      ]),
      name: t.String({ description: 'The name of the account holder.' }),
    },
    { title: 'ExternalPaymentRefundDetails', description: 'Details about external payment refund' },
  ),
  t.Null(),
])

export const PaymentScheduleIntervalSchema = t.UnionEnum(['WEEKLY', 'MONTHLY'], {
  title: 'PaymentScheduleInterval',
  description: 'The frequency interval of the payment.',
  default: undefined,
})

export const ExternalPaymentScheduleBaseSchema = t.Union([
  t.Object(
    {
      adjusted_start_date: t.Optional(
        t.Union([
          t.Date({
            description:
              'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`.',
          }),
          t.Null(),
        ]),
      ),
      end_date: t.Optional(
        t.Union([
          t.Date({
            description:
              'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`.\nIf the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
          }),
          t.Null(),
        ]),
      ),
      interval: t.Optional(PaymentScheduleIntervalSchema),
      interval_execution_day: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The day of the interval on which to schedule the payment.\n\nIf the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday).\n\nIf the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make the payment on. Integers from 1 to 28 can be used to make a payment on that day of the month. Negative integers from -1 to -5 can be used to make a payment relative to the end of the month. To make a payment on the last day of the month, use -1; to make the payment on the second-to-last day, use -2, and so on.',
        }),
      ),
      start_date: t.Optional(
        t.Date({
          description:
            'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
        }),
      ),
    },
    {
      title: 'ExternalPaymentScheduleBase',
      description:
        'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
    },
  ),
  t.Null(),
])

export const ExternalPaymentScheduleGetSchema = t.Union([
  t.Intersect([ExternalPaymentScheduleBaseSchema, t.Object({})], {
    title: 'ExternalPaymentScheduleGet',
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  }),
  t.Null(),
])

export const ExternalPaymentScheduleRequestSchema = t.Intersect(
  [ExternalPaymentScheduleBaseSchema, t.Object({})],
  {
    title: 'ExternalPaymentScheduleRequest',
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  },
)

export const FDXContentTypesSchema = t.UnionEnum(
  ['application/pdf', 'image/gif', 'image/jpeg', 'image/tiff', 'image/png', 'application/json'],
  {
    title: 'Content Types',
    description: 'Types of document formats. (Suggested values)',
    default: undefined,
  },
)

export const FDXFiAttributeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of attribute' })),
    value: t.Optional(t.String({ description: 'Value of attribute' })),
  },
  {
    title: 'FI Attribute entity',
    description: 'Financial Institution provider-specific attribute',
  },
)

export const FDXHateoasLinkActionSchema = t.UnionEnum(['GET', 'POST', 'PATCH', 'DELETE', 'PUT'], {
  description: 'HTTP Method to use for the request',
  default: undefined,
})

export const FDXHateoasLinkSchema = t.Object(
  {
    action: t.Optional(FDXHateoasLinkActionSchema),
    href: t.String({
      format: 'uri-reference',
      example: 'https://api.fi.com/fdx/v4/accounts/12345',
      description: 'URL to invoke the action on the resource',
    }),
    rel: t.Optional(
      t.String({
        description:
          'Relation of this link to its containing entity, as defined by and with many example relation values at [IETF RFC5988](https://datatracker.ietf.org/doc/html/rfc5988)',
      }),
    ),
    types: t.Optional(
      t.Array(FDXContentTypesSchema, {
        description: 'Content-types that can be used in the Accept header',
      }),
    ),
  },
  {
    title: 'HATEOAS Link',
    description: 'REST application constraint (Hypermedia As The Engine Of Application State)',
  },
)

export const FDXNotificationCategorySchema = t.UnionEnum(
  ['SECURITY', 'MAINTENANCE', 'FRAUD', 'CONSENT', 'NEW_DATA'],
  { title: 'Notification Category', description: 'Category of Notification', default: undefined },
)

export const FDXNotificationPayloadIdTypeSchema = t.UnionEnum(
  ['ACCOUNT', 'CUSTOMER', 'PARTY', 'MAINTENANCE', 'CONSENT'],
  {
    title: 'Notification Payload Id Type',
    description: 'Type of entity causing origination of a notification',
    default: undefined,
  },
)

export const FDXNotificationPayloadSchema = t.Object(
  {
    customFields: t.Optional(FDXFiAttributeSchema),
    id: t.Optional(
      t.String({ description: 'ID for the origination entity related to the notification' }),
    ),
    idType: t.Optional(FDXNotificationPayloadIdTypeSchema),
  },
  {
    title: 'Notification Payload entity',
    description: 'Custom key-value pairs payload for a notification',
  },
)

export const FDXNotificationPrioritySchema = t.UnionEnum(['HIGH', 'MEDIUM', 'LOW'], {
  title: 'Notification Priority',
  description: 'Priority of notification',
  default: undefined,
})

export const FDXPartyRegistrySchema = t.UnionEnum(['FDX', 'GLEIF', 'ICANN', 'PRIVATE'], {
  title: 'Party Registry',
  description: 'The registry containing the party’s registration with name and id',
  default: undefined,
})

export const FDXPartyTypeSchema = t.UnionEnum(
  ['DATA_ACCESS_PLATFORM', 'DATA_PROVIDER', 'DATA_RECIPIENT', 'INDIVIDUAL', 'MERCHANT', 'VENDOR'],
  { title: 'Party Type', description: 'Identifies the type of a party', default: undefined },
)

export const FDXPartySchema = t.Object(
  {
    homeUri: t.Optional(
      t.String({
        format: 'uri',
        description:
          'URI for party, where an end user could learn more about the company or application involved in the data sharing chain',
      }),
    ),
    logoUri: t.Optional(
      t.String({
        format: 'uri',
        description: 'URI for a logo asset to be displayed to the end user',
      }),
    ),
    name: t.String({ description: 'Human recognizable common name' }),
    registeredEntityId: t.Optional(t.String({ description: 'Registered id of party' })),
    registeredEntityName: t.Optional(t.String({ description: 'Registered name of party' })),
    registry: t.Optional(FDXPartyRegistrySchema),
    type: FDXPartyTypeSchema,
  },
  {
    title: 'Party entity',
    description: 'FDX Participant - an entity or person that is a part of a FDX API transaction',
  },
)

export const FDXTimestampSchema = t.Date({
  example: '2021-07-15T14:46:41.375Z',
  title: 'Timestamp',
  description:
    "ISO 8601 date-time in format 'YYYY-MM-DDThh:mm:ss.nnn[Z|[+|-]hh:mm]' according to [IETF RFC3339](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#anchor14)",
})

export const FDXNotificationSeveritySchema = t.UnionEnum(
  ['EMERGENCY', 'ALERT', 'WARNING', 'NOTICE', 'INFO'],
  {
    title: 'Notification Severity',
    description: 'Severity level of notification',
    default: undefined,
  },
)

export const FDXNotificationTypeSchema = t.UnionEnum(
  ['CONSENT_REVOKED', 'CONSENT_UPDATED', 'CUSTOM', 'SERVICE', 'BALANCE', 'PLANNED_OUTAGE'],
  { title: 'Notification Type', description: 'Type of Notification', default: undefined },
)

export const FDXNotificationSchema = t.Object(
  {
    category: FDXNotificationCategorySchema,
    notificationId: t.String({ description: 'Id of notification' }),
    notificationPayload: FDXNotificationPayloadSchema,
    priority: t.Optional(FDXNotificationPrioritySchema),
    publisher: FDXPartySchema,
    sentOn: FDXTimestampSchema,
    severity: t.Optional(FDXNotificationSeveritySchema),
    subscriber: t.Optional(FDXPartySchema),
    type: FDXNotificationTypeSchema,
    url: t.Optional(FDXHateoasLinkSchema),
  },
  {
    title: 'FDX Notification entity',
    description:
      'Provides the base fields of a notification. Clients will read the `type` property to determine the expected notification payload',
  },
)

export const FallbackAuthMicrodepositAutoVerifiedWebhookSchema = t.Object(
  {
    account_id: t.String({
      description: 'The external account ID associated with the micro-deposit',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(
      t.Union([t.String({ description: 'The error code associated with the webhook.' }), t.Null()]),
    ),
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: t.String({ description: '`AUTH`' }),
  },
  {
    title: 'FallbackAuthMicrodepositAutoVerifiedWebhook',
    description: 'Fires when an account is automatically verified using micro-deposits',
  },
)

export const FallbackAuthMicrodepositVerificationExpiredWebhookSchema = t.Object(
  {
    account_id: t.String({
      description: 'The external account ID associated with the micro-deposit',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(
      t.Union([t.String({ description: 'The error code associated with the webhook.' }), t.Null()]),
    ),
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: t.String({ description: '`AUTH`' }),
  },
  {
    title: 'FallbackAuthMicrodepositVerificationExpiredWebhook',
    description: 'Fires when an account has an expired verification when using micro-deposits',
  },
)

export const FamilyNameFieldSchema = t.String({
  example: 'Knope',
  title: 'FamilyName',
  description:
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
})

export const GivenNameFieldSchema = t.String({
  example: 'Leslie',
  title: 'GivenName',
  description:
    'A string with at least one non-whitespace character, with a max length of 100 characters.',
})

export const IncidentUpdateSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The content of the update.' })),
    status: t.Optional(
      t.UnionEnum(['INVESTIGATING', 'IDENTIFIED', 'SCHEDULED', 'RESOLVED', 'UNKNOWN'], {
        description: 'The status of the incident.',
        default: undefined,
      }),
    ),
    updated_date: t.Optional(
      t.Date({
        description:
          'The date when the update was published, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
      }),
    ),
  },
  { title: 'IncidentUpdate', description: 'An update on the health incident' },
)

export const HealthIncidentSchema = t.Object(
  {
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
        }),
        t.Null(),
      ]),
    ),
    incident_updates: t.Array(IncidentUpdateSchema, {
      description: 'Updates on the health incident.',
    }),
    start_date: t.Date({
      description:
        'The start date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
    }),
    title: t.String({ description: 'The title of the incident' }),
  },
  { title: 'HealthIncident', description: 'A status health incident' },
)

export const HistoricalUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_transactions: t.Number({
      description: 'The number of new, unfetched transactions available',
    }),
    webhook_code: t.String({ description: '`HISTORICAL_UPDATE`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'HistoricalUpdateWebhook',
    description:
      "Fired when an Item's historical transaction pull is completed and Plaid has prepared as much historical transaction data as possible for the Item. Once this webhook has been fired, transaction data beyond the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  },
)

export const HoldingSchema = t.Object(
  {
    account_id: t.String({ description: 'The Plaid `account_id` associated with the holding.' }),
    cost_basis: t.Union([
      t.Number({
        format: 'double',
        description:
          'The original total value of the holding. This field is calculated by Plaid as the sum of the purchase price of all of the shares in the holding.',
      }),
      t.Null(),
    ]),
    institution_price: t.Number({
      format: 'double',
      description: 'The last price given by the institution for this security.',
    }),
    institution_price_as_of: t.Optional(
      t.Union([
        t.Date({ description: 'The date at which `institution_price` was current.' }),
        t.Null(),
      ]),
    ),
    institution_price_datetime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time at which `institution_price` was current, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00).\n',
        }),
        t.Null(),
      ]),
    ),
    institution_value: t.Number({
      format: 'double',
      description: 'The value of the holding, as reported by the institution.',
    }),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      t.Null(),
    ]),
    quantity: t.Number({
      format: 'double',
      description:
        'The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts.',
    }),
    security_id: t.String({
      description:
        "The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same across different institutions, but this is not guaranteed. The `security_id` does not typically change, but may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.",
    }),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.\n',
      }),
      t.Null(),
    ]),
  },
  { title: 'Holding', description: 'A securities holding at an institution.' },
)

export const HoldingsDefaultUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_holdings: t.Number({
      description:
        'The number of new holdings reported since the last time this webhook was fired.',
    }),
    updated_holdings: t.Number({
      description:
        'The number of updated holdings reported since the last time this webhook was fired.',
    }),
    webhook_code: t.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: t.String({ description: '`HOLDINGS`' }),
  },
  {
    title: 'HoldingsDefaultUpdateWebhook',
    description:
      'Fired when new or updated holdings have been detected on an investment account. The webhook typically fires in response to any newly added holdings or price changes to existing holdings, most commonly after market close.',
  },
)

export const SecurityOverrideSchema = t.Object(
  {
    currency: t.Optional(
      t.String({ description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`' }),
    ),
    cusip: t.Optional(
      t.String({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    ),
    isin: t.Optional(
      t.String({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    ),
    name: t.Optional(
      t.String({ description: 'A descriptive name for the security, suitable for display.' }),
    ),
    sedol: t.Optional(
      t.String({
        description: '7-character SEDOL, an identifier assigned to securities in the UK.',
      }),
    ),
    ticker_symbol: t.Optional(
      t.String({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      }),
    ),
  },
  {
    title: 'SecurityOverride',
    description:
      'Specify the security associated with the holding or investment transaction. When inputting custom security data to the Sandbox, Plaid will perform post-data-retrieval normalization and enrichment. These processes may cause the data returned by the Sandbox to be slightly different from the data you input. An ISO-4217 currency code and a security identifier (`ticker_symbol`, `cusip`, `isin`, or `sedol`) are required.',
  },
)

export const HoldingsOverrideSchema = t.Object(
  {
    cost_basis: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The average original value of the holding. Multiple cost basis values for the same security purchased at different prices are not supported.',
      }),
    ),
    currency: t.String({
      description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`',
    }),
    institution_price: t.Number({
      format: 'double',
      description: 'The last price given by the institution for this security',
    }),
    institution_price_as_of: t.Optional(
      t.Date({
        description:
          'The date at which `institution_price` was current. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
      }),
    ),
    quantity: t.Number({
      format: 'double',
      description:
        'The total quantity of the asset held, as reported by the financial institution.',
    }),
    security: SecurityOverrideSchema,
  },
  { title: 'HoldingsOverride', description: 'Specify the holdings on the account.' },
)

export const IDNumberTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'us_ssn',
    title: 'IDNumberType',
    description:
      'A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Hybrid Input Validation](https://plaid.com/docs/identity-verification/hybrid-input-validation).',
    default: undefined,
  },
)

export const IDNumberValueSchema = t.String({
  example: '123456789',
  title: 'IDNumberValue',
  description:
    'Value of identity document value typed in by user. Alpha-numeric, with all formatting characters stripped.',
})

export const IPAddressSchema = t.Union([
  t.String({ example: '192.0.2.42', title: 'IPAddress', description: 'An IPv4 or IPV6 address.' }),
  t.Null(),
])

export const IdempotencyFlagSchema = t.Union([
  t.Boolean({
    example: true,
    title: 'IdempotencyFlag',
    description:
      'An optional flag specifying how you would like Plaid to handle attempts to create an Identity Verification when an Identity Verification already exists for the provided `client_user_id` and `template_id`.\nIf idempotency is enabled, Plaid will return the existing Identity Verification. If idempotency is disabled, Plaid will reject the request with a `400 Bad Request` status code if an Identity Verification already exists for the supplied `client_user_id` and `template_id`.',
  }),
  t.Null(),
])

export const IdentityDefaultUpdateWebhookSchema = t.Object(
  {
    account_ids_with_updated_identity: AccountIdsWithUpdatedIdentitySchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: t.String({ description: '`IDENTITY`' }),
  },
  {
    title: 'IdentityDefaultUpdateWebhook',
    description: 'Fired when a change to identity data has been detected on an Item.',
  },
)

export const IdentityGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
  },
  { description: 'An optional object to filter `/identity/get` results.' },
)

export const IdentityGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(IdentityGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'IdentityGetRequest defines the request schema for `/identity/get`' },
)

export const IdentityGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountIdentitySchema, {
      description: 'The accounts for which Identity data has been requested',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  },
  { description: 'IdentityGetResponse defines the response schema for `/identity/get`' },
)

export const IdentityMatchRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), { description: 'An array of `account_ids` to perform fuzzy match' }),
    ),
  },
  { description: 'An optional object to filter /identity/match results' },
)

export const IdentityMatchUserSchema = t.Object(
  {
    address: t.Optional(AddressDataNullableSchema),
    email_address: t.Optional(
      t.Union([t.String({ description: "The user's email address." }), t.Null()]),
    ),
    legal_name: t.Optional(
      t.Union([t.String({ description: "The user's full legal name." }), t.Null()]),
    ),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'IdentityMatchUser',
    description:
      "The user's legal name, phone number, email address and address used to perform fuzzy match.",
  },
)

export const IdentityMatchRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(IdentityMatchRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    user: t.Optional(IdentityMatchUserSchema),
  },
  { description: 'IdentityMatchRequest defines the request schema for `/identity/match`' },
)

export const IdentityMatchResponseSchema = t.Object(
  {
    accounts: t.Array(AccountIdentityMatchScoreSchema, {
      description: 'The accounts for which Identity match has been requested',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  },
  { description: 'IdentityMatchResponse defines the response schema for `/identity/match`' },
)

export const IdentityVerificationIDSchema = t.String({
  example: 'idv_52xR9LKo77r1Np',
  title: 'IdentityVerificationID',
  description: 'ID of the associated Identity Verification attempt.',
})

export const POBoxStatusSchema = t.UnionEnum(['yes', 'no', 'no_data'], {
  example: 'yes',
  description:
    'Field describing whether the associated address is a post office box. Will be `yes` when a P.O. box is detected, `no` when Plaid confirmed the address is not a P.O. box, and `no_data` when Plaid was not able to determine if the address is a P.O. box.',
  default: undefined,
})

export const KYCCheckAddressSummarySchema = t.Object(
  { po_box: POBoxStatusSchema, summary: MatchSummaryCodeSchema, type: AddressPurposeLabelSchema },
  { description: 'Result summary object specifying how the `address` field matched.' },
)

export const KYCCheckDateOfBirthSummarySchema = t.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `date_of_birth` field matched.' },
)

export const KYCCheckIDNumberSummarySchema = t.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `id_number` field matched.' },
)

export const KYCCheckNameSummarySchema = t.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `name` field matched.' },
)

export const KYCCheckPhoneSummarySchema = t.Object(
  { summary: MatchSummaryCodeSchema },
  { description: 'Result summary object specifying how the `phone` field matched.' },
)

export const KYCCheckDetailsSchema = t.Union([
  t.Object(
    {
      address: KYCCheckAddressSummarySchema,
      date_of_birth: KYCCheckDateOfBirthSummarySchema,
      id_number: KYCCheckIDNumberSummarySchema,
      name: KYCCheckNameSummarySchema,
      phone_number: KYCCheckPhoneSummarySchema,
      status: t.String({
        example: 'success',
        description:
          "The outcome status for the associated Identity Verification attempt's `kyc_check` step. This field will always have the same value as `steps.kyc_check`.",
      }),
    },
    {
      description:
        'Additional information for the `kyc_check` step. This field will be `null` unless `steps.kyc_check` has reached a terminal state of either `success` or `failed`.',
    },
  ),
  t.Null(),
])

export const PreviousIdentityVerificationAttemptIDSchema = t.Union([
  t.String({
    example: 'idv_42cF1MNo42r9Xj',
    description:
      'The ID for the Identity Verification preceding this session. This field will only be filled if the current Identity Verification is a retry of a previous attempt.',
  }),
  t.Null(),
])

export const ShareableURLSchema = t.Union([
  t.String({
    example:
      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
    description: 'A shareable URL that can be sent directly to the user to complete verification',
  }),
  t.Null(),
])

export const IdentityVerificationStatusSchema = t.UnionEnum(
  ['active', 'success', 'failed', 'expired', 'canceled', 'pending_review'],
  {
    example: 'success',
    title: 'IdentityVerificationStatus',
    description:
      'The status of this Identity Verification attempt.\n\n\n`active` - The Identity Verification attempt is incomplete. The user may have completed part of the session, but has neither failed or passed.\n\n`success` - The Identity Verification attempt has completed, passing all steps defined to the associated Identity Verification template\n\n`failed` - The user failed one or more steps in the session and was told to contact support.\n\n`expired` - The Identity Verification attempt was active for a long period of time without being completed and was automatically marked as expired. Note that sessions currently do not expire. Automatic expiration is expected to be enabled in the future.\n\n`canceled` - The Identity Verification attempt was canceled, either via the dashboard by a user, or via API. The user may have completed part of the session, but has neither failed or passed.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.',
    default: undefined,
  },
)

export const IdentityVerificationStepStatusSchema = t.UnionEnum(
  [
    'success',
    'active',
    'failed',
    'waiting_for_prerequisite',
    'not_applicable',
    'skipped',
    'expired',
    'canceled',
    'pending_review',
    'manually_approved',
    'manually_rejected',
  ],
  {
    example: 'success',
    title: 'IdentityVerificationStepStatus',
    description: 'The status of a step in the identity verification process.',
    default: undefined,
  },
)

export const IdentityVerificationStepSummarySchema = t.Object(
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

export const IdentityVerificationTemplateIDSchema = t.String({
  example: 'idvtmp_4FrXJvfQU3zGUR',
  title: 'IdentityVerificationTemplateID',
  description: 'ID of the associated Identity Verification template.',
})

export const IdentityVerificationTemplateVersionSchema = t.Number({
  example: 2,
  title: 'IdentityVerificationTemplateVersion',
  description: 'Version of the associated Identity Verification template.',
})

export const IdentityVerificationTemplateReferenceSchema = t.Object(
  { id: IdentityVerificationTemplateIDSchema, version: IdentityVerificationTemplateVersionSchema },
  {
    description:
      'The resource ID and version number of the template configuring the behavior of a given identity verification.',
  },
)

export const PostalCodeNullableSchema = t.Union([
  t.String({
    example: '46001',
    title: 'PostalCode',
    description:
      'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
  }),
  t.Null(),
])

export const StreetNullableSchema = t.Union([
  t.String({
    example: '123 Main St.',
    title: 'Street',
    description:
      'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
  }),
  t.Null(),
])

export const Street2Schema = t.Union([
  t.String({
    example: 'Unit 42',
    title: 'Street2',
    description: 'Extra street information, like an apartment or suite number.',
  }),
  t.Null(),
])

export const IdentityVerificationUserAddressSchema = t.Union([
  t.Object(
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
  t.Null(),
])

export const UserIDNumberSchema = t.Union([
  t.Object(
    { type: IDNumberTypeSchema, value: IDNumberValueSchema },
    {
      description:
        'ID number submitted by the user, currently used only for the Identity Verification product. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled.',
    },
  ),
  t.Null(),
])

export const UserNameSchema = t.Union([
  t.Object(
    { family_name: FamilyNameFieldSchema, given_name: GivenNameFieldSchema },
    {
      description:
        'The full name provided by the user. If the user has not submitted their name, this field will be null. Otherwise, both fields are guaranteed to be filled.',
    },
  ),
  t.Null(),
])

export const IdentityVerificationUserPhoneNumberSchema = t.Union([
  t.String({
    example: '+19876543212',
    title: 'PhoneNumber',
    description: 'A phone number in E.164 format.',
  }),
  t.Null(),
])

export const IdentityVerificationUserDataSchema = t.Object(
  {
    address: IdentityVerificationUserAddressSchema,
    date_of_birth: ISO8601DateNullableSchema,
    email_address: EmailAddressNullableSchema,
    id_number: UserIDNumberSchema,
    ip_address: IPAddressSchema,
    name: UserNameSchema,
    phone_number: t.Optional(IdentityVerificationUserPhoneNumberSchema),
  },
  {
    description:
      'The identity data that was either collected from the user or provided via API in order to perform an identity verification.',
  },
)

export const WatchlistScreeningIndividualIDNullableSchema = t.Union([
  t.String({
    example: 'scr_52xR9LKo77r1Np',
    title: 'WatchlistScreeningIndividualID',
    description: 'ID of the associated screening.',
  }),
  t.Null(),
])

export const IdentityVerificationSchema = t.Object(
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

export const IdentityVerificationConsentSchema = t.Boolean({
  example: true,
  title: 'IdentityVerificationConsent',
  description:
    "A flag specifying whether the end user has already agreed to a privacy policy specifying that their data will be shared with Plaid for verification purposes.\n\nIf `gave_consent` is set to `true`, the `accept_tos` step will be marked as `skipped` and the end user's session will start at the next step requirement.",
  default: false,
})

export const PostalCodeSchema = t.String({
  example: '46001',
  title: 'PostalCode',
  description:
    'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
})

export const RegionSchema = t.String({
  example: 'IN',
  title: 'Region',
  description:
    'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
})

export const StreetSchema = t.String({
  example: '123 Main St.',
  title: 'Street',
  description:
    'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
})

export const UserAddressSchema = t.Union([
  t.Object(
    {
      city: CitySchema,
      country: GenericCountryCodeSchema,
      postal_code: PostalCodeSchema,
      region: RegionSchema,
      street: StreetSchema,
      street2: t.Optional(Street2Schema),
    },
    { description: 'Home address for the user.' },
  ),
  t.Null(),
])

export const IdentityVerificationRequestUserSchema = t.Object(
  {
    address: t.Optional(UserAddressSchema),
    client_user_id: ClientUserIDSchema,
    date_of_birth: t.Optional(ISO8601DateSchema),
    email_address: t.Optional(EmailAddressSchema),
    id_number: t.Optional(UserIDNumberSchema),
    name: t.Optional(UserNameSchema),
    phone_number: t.Optional(IdentityVerificationUserPhoneNumberSchema),
  },
  {
    description:
      'User information collected outside of Link, most likely via your own onboarding process.\n\nEach of the following identity fields are optional:\n\n`email_address`\n\n`phone_number`\n\n`date_of_birth`\n\n`name`\n\n`address`\n\n`id_number`\n\nSpecifically, these fields are optional in that they can either be fully provided (satisfying every required field in their subschema) or omitted from the request entirely by not providing the key or value.\nProviding these fields via the API will result in Link skipping the data collection process for the associated user. All verification steps enabled in the associated Identity Verification Template will still be run. Verification steps will either be run immediately, or once the user completes the `accept_tos` step, depending on the value provided to the `gave_consent` field.',
  },
)

export const IdentityVerificationCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    gave_consent: IdentityVerificationConsentSchema,
    is_idempotent: t.Optional(IdempotencyFlagSchema),
    is_shareable: t.Boolean({
      example: true,
      title: 'EnableSharableLink',
      description:
        'A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created.',
    }),
    secret: t.Optional(APISecretSchema),
    template_id: IdentityVerificationTemplateIDSchema,
    user: IdentityVerificationRequestUserSchema,
  },
  { description: "Request schema for '/identity_verification/create'" },
)

export const IdentityVerificationCreateResponseSchema = t.Object(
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

export const IdentityVerificationGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    identity_verification_id: IdentityVerificationIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an identity verification' },
)

export const IdentityVerificationGetResponseSchema = t.Object(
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

export const IdentityVerificationListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: ClientUserIDSchema,
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
    template_id: IdentityVerificationTemplateIDSchema,
  },
  { description: 'Request input for listing identity verifications' },
)

export const IdentityVerificationListResponseSchema = t.Object(
  {
    identity_verifications: t.Array(IdentityVerificationSchema, {
      description: 'List of Plaid sessions',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of Plaid sessions.' },
)

export const IdentityVerificationRetriedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: t.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: t.String({ description: '`RETRIED`' }),
    webhook_type: t.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    title: 'IdentityVerificationRetriedWebhook',
    description:
      'Fired when identity verification has been retried, which can be triggered via the dashboard or the API.',
  },
)

export const IdentityVerificationRetryRequestStepsObjectSchema = t.Union([
  t.Object(
    {
      documentary_verification: t.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `documentary_verification` step.',
      }),
      kyc_check: t.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `kyc_check` step.',
      }),
      selfie_check: t.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `selfie_check` step.',
      }),
      verify_sms: t.Boolean({
        description:
          'A boolean field specifying whether the new session should require or skip the `verify_sms` step.',
      }),
    },
    {
      description:
        'Instructions for the `custom` retry strategy specifying which steps should be required or skipped.\n\n\nNote:\n\n\nThis field must be provided when the retry strategy is `custom` and must be omitted otherwise.\n\nCustom retries override settings in your Plaid Template. For example, if your Plaid Template has `verify_sms` disabled, a custom retry with `verify_sms` enabled will still require the step.\n\nThe `selfie_check` step is currently not supported on the sandbox server. Sandbox requests will silently disable the `selfie_check` step when provided.',
    },
  ),
  t.Null(),
])

export const StrategySchema = t.UnionEnum(['reset', 'incomplete', 'infer', 'custom'], {
  description:
    "An instruction specifying what steps the new Identity Verification attempt should require the user to complete:\n\n\n`reset` - Restart the user at the beginning of the session, regardless of whether they successfully completed part of their previous session.\n\n`incomplete` - Start the new session at the step that the user failed in the previous session, skipping steps that have already been successfully completed.\n\n`infer` - If the most recent Identity Verification attempt associated with the given `client_user_id` has a status of `failed` or `expired`, retry using the `incomplete` strategy. Otherwise, use the `reset` strategy.\n\n`custom` - Start the new session with a custom configuration, specified by the value of the `steps` field\n\nNote:\n\nThe `incomplete` strategy cannot be applied if the session's failing step is `screening` or `risk_check`.\n\nThe `infer` strategy cannot be applied if the session's status is still `active`",
  default: undefined,
})

export const IdentityVerificationRetryRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: ClientUserIDSchema,
    secret: t.Optional(APISecretSchema),
    steps: t.Optional(IdentityVerificationRetryRequestStepsObjectSchema),
    strategy: StrategySchema,
    template_id: IdentityVerificationTemplateIDSchema,
  },
  { description: 'Request input for retrying an identity verification attempt' },
)

export const IdentityVerificationRetryResponseSchema = t.Object(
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

export const IdentityVerificationStatusUpdatedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: t.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: t.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: t.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    title: 'IdentityVerificationStatusUpdatedWebhook',
    description:
      'Fired when the status of an identity verification has been updated, which can be triggered via the dashboard or the API.',
  },
)

export const IdentityVerificationStepUpdatedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: t.String({
      description: 'The ID of the associated Identity Verification attempt.',
    }),
    webhook_code: t.String({ description: '`STEP_UPDATED`' }),
    webhook_type: t.String({ description: '`IDENTITY_VERIFICATION`' }),
  },
  {
    title: 'IdentityVerificationStepUpdatedWebhook',
    description:
      'Fired when an end user has completed a step of the Identity Verification process.',
  },
)

export const IncomeBreakdownTypeSchema = t.Union([
  t.Union([t.Literal('bonus'), t.Literal('overtime'), t.Literal('regular'), t.Null()], {
    description:
      'The type of income. Possible values include:\n  `"regular"`: regular income\n  `"overtime"`: overtime income\n  `"bonus"`: bonus income',
  }),
  t.Null(),
])

export const IncomeBreakdownSchema = t.Object(
  {
    hours: t.Union([
      t.Number({ description: 'The number of hours logged for this income for this pay period.' }),
      t.Null(),
    ]),
    rate: t.Union([
      t.Number({ format: 'double', description: 'The hourly rate at which the income is paid.' }),
      t.Null(),
    ]),
    total: t.Union([
      t.Number({ format: 'double', description: 'The total pay for this pay period.' }),
      t.Null(),
    ]),
    type: IncomeBreakdownTypeSchema,
  },
  {
    title: 'IncomeBreakdown',
    description: 'An object representing a breakdown of the different income types on the paystub.',
    deprecated: true,
  },
)

export const PaystubOverrideEmployeeAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The full city name.' })),
    country: t.Optional(t.String({ description: 'The country of the address.' })),
    postal_code: t.Optional(t.String({ description: '5 digit postal code.' })),
    region: t.Optional(t.String({ description: 'The region or state\nExample: `"NC"`' })),
    street: t.Optional(
      t.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
    ),
  },
  { description: 'The address of the employee.' },
)

export const PaystubOverrideEmployeeSchema = t.Object(
  {
    address: t.Optional(PaystubOverrideEmployeeAddressSchema),
    name: t.Optional(t.String({ description: 'The name of the employee.' })),
  },
  { description: 'The employee on the paystub.' },
)

export const PaystubOverrideEmployerSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the employer.' })) },
  { description: 'The employer on the paystub.' },
)

export const PayPeriodDetailsSchema = t.Object(
  {
    check_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The amount of the paycheck.' }),
        t.Null(),
      ]),
    ),
    distribution_breakdown: t.Optional(t.Array(DistributionBreakdownSchema)),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The pay period end date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
        }),
        t.Null(),
      ]),
    ),
    gross_earnings: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Total earnings before tax/deductions.' }),
        t.Null(),
      ]),
    ),
    pay_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
        }),
        t.Null(),
      ]),
    ),
    pay_day: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    pay_frequency: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('PAY_FREQUENCY_UNKNOWN'),
            t.Literal('PAY_FREQUENCY_WEEKLY'),
            t.Literal('PAY_FREQUENCY_BIWEEKLY'),
            t.Literal('PAY_FREQUENCY_SEMIMONTHLY'),
            t.Literal('PAY_FREQUENCY_MONTHLY'),
            t.Null(),
          ],
          { description: 'The frequency at which an individual is paid.' },
        ),
        t.Null(),
      ]),
    ),
    start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The pay period start date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PayPeriodDetails', description: 'Details about the pay period.' },
)

export const PaystubOverrideSchema = t.Object(
  {
    employee: t.Optional(PaystubOverrideEmployeeSchema),
    employer: t.Optional(PaystubOverrideEmployerSchema),
    income_breakdown: t.Optional(t.Array(IncomeBreakdownSchema)),
    pay_period_details: t.Optional(PayPeriodDetailsSchema),
  },
  { title: 'PaystubOverride', description: 'An object representing data from a paystub.' },
)

export const IncomeOverrideSchema = t.Object(
  {
    paystubs: t.Optional(
      t.Array(PaystubOverrideSchema, {
        description: 'A list of paystubs associated with the account.',
      }),
    ),
  },
  { title: 'IncomeOverride', description: 'Specify payroll data on the account.' },
)

export const PayFrequencyValueSchema = t.Union(
  [
    t.Literal('monthly'),
    t.Literal('semimonthly'),
    t.Literal('weekly'),
    t.Literal('biweekly'),
    t.Literal('unknown'),
    t.Null(),
  ],
  { title: 'PayFrequencyValue', description: 'The frequency of the pay period.' },
)

export const PayFrequencySchema = t.Union([
  t.Object(
    { value: PayFrequencyValueSchema, verification_status: VerificationStatusSchema },
    { title: 'PayFrequency', description: 'The frequency of the pay period.' },
  ),
  t.Null(),
])

export const IncomeSummaryFieldNumberSchema = t.Union([
  t.Object(
    {
      value: t.Number({ format: 'double', description: 'The value of the field.' }),
      verification_status: VerificationStatusSchema,
    },
    { title: 'IncomeSummaryFieldNumber', description: 'Field number for income summary' },
  ),
  t.Null(),
])

export const ProjectedIncomeSummaryFieldNumberSchema = t.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    t.Object(
      {},
      {
        description:
          "The employee's estimated annual salary, as derived from information reported on the paystub.",
      },
    ),
  ],
  {
    description:
      "The employee's estimated annual salary, as derived from information reported on the paystub.",
  },
)

export const TransactionDataSchema = t.Union([
  t.Object(
    {
      account_id: t.String({ description: "A unique identifier for the end user's account." }),
      amount: t.Number({ format: 'double', description: 'The amount of the transaction.' }),
      date: t.Date({
        description:
          'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
      description: t.String({ description: 'The description of the transaction.' }),
      transaction_id: t.String({ description: 'A unique identifier for the transaction.' }),
    },
    {
      title: 'TransactionData',
      description:
        "Information about the matched direct deposit transaction used to verify a user's payroll information.",
    },
  ),
  t.Null(),
])

export const YTDGrossIncomeSummaryFieldNumberSchema = t.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    t.Object({}, { description: 'Year-to-date pre-tax earnings, as reported on the paystub.' }),
  ],
  { description: 'Year-to-date pre-tax earnings, as reported on the paystub.' },
)

export const YTDNetIncomeSummaryFieldNumberSchema = t.Intersect(
  [
    IncomeSummaryFieldNumberSchema,
    t.Object(
      {},
      {
        description:
          'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
      },
    ),
  ],
  {
    description:
      'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
  },
)

export const IncomeSummarySchema = t.Object(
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
    title: 'IncomeSummary',
    description:
      'The verified fields from a paystub verification. All fields are provided as reported on the paystub.',
  },
)

export const IncomeVerificationCreateRequestOptionsSchema = t.Object(
  {
    access_tokens: t.Optional(
      t.Array(AccessTokenSchema, {
        description:
          "An array of access tokens corresponding to the Items that will be cross-referenced with the product data. Plaid will attempt to correlate transaction history from these Items with data from the user's paystub, such as date and amount. The `verification` status of the paystub as returned by `/income/verification/paystubs/get` will indicate if the verification status was successful, or, if not, why it failed. If the `transactions` product was not initialized for the Items during Link, it will be initialized after this Link session.",
      }),
    ),
  },
  {
    title: 'IncomeVerificationCreateRequestOptions',
    description: 'Optional arguments for `/income/verification/create`',
  },
)

export const IncomeVerificationCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(IncomeVerificationCreateRequestOptionsSchema),
    precheck_id: t.Optional(
      t.String({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow.',
      }),
    ),
    secret: t.Optional(APISecretSchema),
    webhook: t.String({
      description:
        'The URL endpoint to which Plaid should send webhooks related to the progress of the income verification process.',
    }),
  },
  {
    title: 'IncomeVerificationCreateRequest',
    description:
      'IncomeVerificationCreateRequest defines the request schema for `/income/verification/create`',
  },
)

export const IncomeVerificationCreateResponseSchema = t.Object(
  {
    income_verification_id: t.String({
      description:
        'ID of the verification. This ID is persisted throughout the lifetime of the verification.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'IncomeVerificationCreateResponse',
    description:
      'IncomeVerificationCreateResponse defines the response schema for `/income/verification/create`.',
  },
)

export const IncomeVerificationDocumentsDownloadRequestSchema = t.Object(
  {
    access_token: t.Optional(AccessTokenNullableSchema),
    client_id: t.Optional(APIClientIDSchema),
    document_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The document ID to download. If passed, a single document will be returned in the resulting zip file, rather than all document',
        }),
        t.Null(),
      ]),
    ),
    income_verification_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the verification.', deprecated: true }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'IncomeVerificationDocumentsDownloadRequest',
    description:
      'IncomeVerificationDocumentsDownloadRequest defines the request schema for `/income/verification/documents/download`.',
  },
)

export const IncomeVerificationPayrollFlowTypeSchema = t.UnionEnum(
  ['payroll_digital_income', 'payroll_document_income'],
  {
    title: 'IncomeVerificationPayrollFlowType',
    description: 'Flow types to retrieve payroll income data',
    default: undefined,
  },
)

export const IncomeVerificationPaystubsGetRequestSchema = t.Object(
  {
    access_token: t.Optional(AccessTokenNullableSchema),
    client_id: t.Optional(APIClientIDSchema),
    income_verification_id: t.Optional(
      t.Union([
        t.String({
          description: 'The ID of the verification for which to get paystub information.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'IncomeVerificationPaystubsGetRequest',
    description:
      'IncomeVerificationPaystubsGetRequest defines the request schema for `/income/verification/paystubs/get`.',
  },
)

export const PaystubEmployerSchema = t.Object(
  {
    address: t.Optional(PaystubAddressSchema),
    name: t.Union([
      t.String({ description: 'The name of the employer on the paystub.' }),
      t.Null(),
    ]),
  },
  { title: 'Employer', description: 'Information about the employer on the paystub' },
)

export const NetPaySchema = t.Object(
  {
    current_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Raw amount of the net pay for the pay period' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the net pay' }), t.Null()]),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
        }),
        t.Null(),
      ]),
    ),
    total: t.Optional(TotalSchema),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    ytd_amount: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'The year-to-date amount of the net pay' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'NetPay',
    description: 'An object representing information about the net pay amount on the paystub.',
  },
)

export const PaystubPayFrequencySchema = t.Union([
  t.Union(
    [
      t.Literal('MONTHLY'),
      t.Literal('BI-WEEKLY'),
      t.Literal('WEEKLY'),
      t.Literal('SEMI-MONTHLY'),
      t.Null(),
    ],
    {
      description:
        'The frequency at which the employee is paid. Possible values: `MONTHLY`, `BI-WEEKLY`, `WEEKLY`, `SEMI-MONTHLY`.',
    },
  ),
  t.Null(),
])

export const PaystubDetailsSchema = t.Object(
  {
    pay_date: t.Optional(
      t.Union([
        t.Date({ description: "Pay date on the paystub in the 'YYYY-MM-DD' format." }),
        t.Null(),
      ]),
    ),
    pay_frequency: t.Optional(PaystubPayFrequencySchema),
    pay_period_end_date: t.Optional(
      t.Union([
        t.Date({
          description: "Ending date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
        }),
        t.Null(),
      ]),
    ),
    pay_period_start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            "Beginning date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
        }),
        t.Null(),
      ]),
    ),
    paystub_provider: t.Optional(
      t.Union([
        t.String({
          description: 'The name of the payroll provider that generated the paystub, e.g. ADP',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PaystubDetails',
    description: 'An object representing details that can be found on the paystub.',
    deprecated: true,
  },
)

export const PaystubYTDDetailsSchema = t.Object(
  {
    gross_earnings: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Year-to-date gross earnings.' }),
        t.Null(),
      ]),
    ),
    net_earnings: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Year-to-date net (take home) earnings.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'PaystubYTDDetails',
    description: 'The amount of income earned year to date, as based on paystub data.',
    deprecated: true,
  },
)

export const PaystubSchema = t.Object(
  {
    deductions: DeductionsSchema,
    doc_id: t.String({
      description: 'An identifier of the document referenced by the document metadata.',
    }),
    earnings: EarningsSchema,
    employee: EmployeeSchema,
    employer: PaystubEmployerSchema,
    employment_details: t.Optional(EmploymentDetailsSchema),
    income_breakdown: t.Optional(t.Array(IncomeBreakdownSchema, { deprecated: true })),
    net_pay: NetPaySchema,
    pay_period_details: PayPeriodDetailsSchema,
    paystub_details: t.Optional(PaystubDetailsSchema),
    ytd_earnings: t.Optional(PaystubYTDDetailsSchema),
  },
  {
    title: 'Paystub',
    description: "An object representing data extracted from the end user's paystub.",
  },
)

export const IncomeVerificationPaystubsGetResponseSchema = t.Object(
  {
    document_metadata: t.Optional(
      t.Array(DocumentMetadataSchema, { description: 'Metadata for an income document.' }),
    ),
    error: t.Optional(PlaidErrorSchema),
    paystubs: t.Array(PaystubSchema),
    request_id: RequestIDSchema,
  },
  {
    title: 'IncomeVerificationPaystubsGetResponse',
    description:
      'IncomeVerificationPaystubsGetResponse defines the response schema for `/income/verification/paystubs/get`.',
  },
)

export const SignalAddressDataSchema = t.Union([
  t.Object(
    {
      city: t.Optional(t.String({ description: 'The full city name' })),
      country: t.Optional(
        t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code' }), t.Null()]),
      ),
      postal_code: t.Optional(t.Union([t.String({ description: 'The postal code' }), t.Null()])),
      region: t.Optional(
        t.Union([t.String({ description: 'The region or state\nExample: `"NC"`' }), t.Null()]),
      ),
      street: t.Optional(
        t.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
      ),
    },
    { title: 'AddressData', description: 'Data about the components comprising an address.' },
  ),
  t.Null(),
])

export const IncomeVerificationPrecheckUserSchema = t.Union([
  t.Object(
    {
      email_address: t.Optional(
        t.Union([t.String({ description: "The user's email address" }), t.Null()]),
      ),
      first_name: t.Optional(
        t.Union([t.String({ description: "The user's first name" }), t.Null()]),
      ),
      home_address: t.Optional(SignalAddressDataSchema),
      last_name: t.Optional(t.Union([t.String({ description: "The user's last name" }), t.Null()])),
    },
    {
      title: 'IncomeVerificationPrecheckUser',
      description: 'Information about the user whose eligibility is being evaluated.',
    },
  ),
  t.Null(),
])

export const IncomeVerificationPrecheckRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    employer: t.Optional(IncomeVerificationPrecheckEmployerSchema),
    payroll_institution: t.Optional(IncomeVerificationPrecheckPayrollInstitutionSchema),
    secret: t.Optional(APISecretSchema),
    transactions_access_token: t.Optional(AccessTokenNullableSchema),
    transactions_access_tokens: t.Optional(
      t.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      }),
    ),
    us_military_info: t.Optional(IncomeVerificationPrecheckMilitaryInfoSchema),
    user: t.Optional(IncomeVerificationPrecheckUserSchema),
  },
  {
    title: 'IncomeVerificationPrecheckRequest',
    description:
      'IncomeVerificationPrecheckRequest defines the request schema for `/income/verification/precheck`',
  },
)

export const IncomeVerificationPrecheckResponseSchema = t.Object(
  {
    confidence: IncomeVerificationPrecheckConfidenceSchema,
    precheck_id: t.String({
      description:
        'ID of the precheck. Provide this value when calling `/link/token/create` in order to optimize Link conversion.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'IncomeVerificationPrecheckResponse',
    description:
      'IncomeVerificationPrecheckResponse defines the response schema for `/income/verification/precheck`.',
  },
)

export const IncomeVerificationSourceTypeSchema = t.UnionEnum(['bank', 'payroll'], {
  title: 'IncomeVerificationSourceType',
  description: 'The types of source income data that users should be able to share',
  default: undefined,
})

export const UserIdSchema = t.String({
  title: 'UserId',
  description: 'The Plaid `user_id` of the User associated with this webhook, warning, or error.',
})

export const IncomeVerificationStatusWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    item_id: t.String({ description: 'The Item ID associated with the verification.' }),
    user_id: t.Optional(UserIdSchema),
    verification_status: t.String({
      description:
        '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
    }),
    webhook_code: t.String({ description: '`INCOME_VERIFICATION`' }),
    webhook_type: t.String({ description: '`"INCOME"`' }),
  },
  {
    title: 'IncomeVerificationStatusWebhook',
    description:
      'Fired when the status of an income verification instance has changed. It will typically take several minutes for this webhook to fire after the end user has uploaded their documents in the Document Income flow.',
  },
)

export const IncomeVerificationTaxformsGetRequestSchema = t.Object(
  {
    access_token: t.Optional(AccessTokenNullableSchema),
    client_id: t.Optional(APIClientIDSchema),
    income_verification_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the verification.', deprecated: true }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'IncomeVerificationTaxformsGetRequest',
    description:
      'IncomeVerificationTaxformsGetRequest defines the request schema for `/income/verification/taxforms/get`',
  },
)

export const W2Schema = t.Object(
  {
    allocated_tips: t.Optional(t.Union([t.String({ description: 'Allocated tips.' }), t.Null()])),
    box_12: t.Optional(t.Array(W2Box12Schema)),
    box_9: t.Optional(
      t.Union([t.String({ description: 'Contents from box 9 on the W2.' }), t.Null()]),
    ),
    dependent_care_benefits: t.Optional(
      t.Union([t.String({ description: 'Dependent care benefits.' }), t.Null()]),
    ),
    employee: t.Optional(EmployeeSchema),
    employer: t.Optional(PaystubEmployerSchema),
    employer_id_number: t.Optional(
      t.Union([t.String({ description: 'An employee identification number or EIN.' }), t.Null()]),
    ),
    federal_income_tax_withheld: t.Optional(
      t.Union([
        t.String({ description: 'Federal income tax withheld for the tax year.' }),
        t.Null(),
      ]),
    ),
    medicare_tax_withheld: t.Optional(
      t.Union([t.String({ description: 'Medicare tax withheld for the tax year.' }), t.Null()]),
    ),
    medicare_wages_and_tips: t.Optional(
      t.Union([t.String({ description: 'Wages and tips from medicare.' }), t.Null()]),
    ),
    nonqualified_plans: t.Optional(
      t.Union([t.String({ description: 'Nonqualified plans.' }), t.Null()]),
    ),
    other: t.Optional(t.Union([t.String({ description: 'Other.' }), t.Null()])),
    retirement_plan: t.Optional(t.Union([t.String({ description: 'Retirement plan.' }), t.Null()])),
    social_security_tax_withheld: t.Optional(
      t.Union([
        t.String({ description: 'Social security tax withheld for the tax year.' }),
        t.Null(),
      ]),
    ),
    social_security_tips: t.Optional(
      t.Union([t.String({ description: 'Tips from social security.' }), t.Null()]),
    ),
    social_security_wages: t.Optional(
      t.Union([t.String({ description: 'Wages from social security.' }), t.Null()]),
    ),
    state_and_local_wages: t.Optional(t.Array(W2StateAndLocalWagesSchema)),
    statutory_employee: t.Optional(
      t.Union([t.String({ description: 'Statutory employee.' }), t.Null()]),
    ),
    tax_year: t.Optional(
      t.Union([t.String({ description: 'The tax year of the W2 document.' }), t.Null()]),
    ),
    third_party_sick_pay: t.Optional(
      t.Union([t.String({ description: 'Third party sick pay.' }), t.Null()]),
    ),
    wages_tips_other_comp: t.Optional(
      t.Union([t.String({ description: 'Wages from tips and other compensation.' }), t.Null()]),
    ),
  },
  {
    title: 'W2',
    description: 'W2 is an object that represents income data taken from a W2 tax document.',
  },
)

export const TaxformSchema = t.Object(
  {
    doc_id: t.Optional(
      t.String({
        description: 'An identifier of the document referenced by the document metadata.',
      }),
    ),
    document_type: t.String({
      description: 'The type of tax document. Currently, the only supported value is `w2`.',
    }),
    w2: t.Optional(W2Schema),
  },
  {
    title: 'Taxform',
    description: "Data about an official document used to report the user's income to the IRS.",
  },
)

export const IncomeVerificationTaxformsGetResponseSchema = t.Object(
  {
    document_metadata: t.Array(DocumentMetadataSchema),
    error: t.Optional(PlaidErrorSchema),
    request_id: t.Optional(RequestIDSchema),
    taxforms: t.Array(TaxformSchema, { description: 'A list of forms.' }),
  },
  {
    title: 'IncomeVerificationTaxformsGetResponse',
    description:
      'IncomeVerificationTaxformsGetResponse defines the response schema for `/income/verification/taxforms/get`',
  },
)

export const IncomeVerificationWebhookStatusSchema = t.Object(
  { id: t.String() },
  {
    title: 'IncomeVerificationWebhookStatus',
    description: 'Status of the income verification webhook',
  },
)

export const IndividualScreeningHitNamesSchema = t.Object(
  {
    full: t.String({
      example: 'Aleksey Potemkin',
      description: 'The full name of the individual, including all parts.',
    }),
    is_primary: t.Boolean({
      example: false,
      description:
        'Primary names are those most commonly used to refer to this person. Only one name will ever be marked as primary.',
    }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  },
  { description: 'Name information for the associated individual watchlist hit' },
)

export const IndividualWatchlistCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'US_SDN',
    title: 'IndividualWatchlistCode',
    description: 'Shorthand identifier for a specific screening list for individuals.',
    default: undefined,
  },
)

export const WatchlistProgramIDSchema = t.String({
  example: 'prg_2eRPsDnL66rZ7H',
  title: 'WatchlistProgramID',
  description: 'ID of the associated program.',
})

export const IndividualWatchlistScreeningProgramNameSchema = t.String({
  minLength: 1,
  example: 'Sample Program',
  title: 'IndividualWatchlistScreeningProgramName',
  description:
    'A name for the program to define its purpose. For example, "High Risk Individuals", "US Cardholders", or "Applicants".',
})

export const IndividualWatchlistProgramSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: t.Boolean({
      example: true,
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
    }),
    lists_enabled: t.Array(IndividualWatchlistCodeSchema, {
      uniqueItems: true,
      example: ['US_SDN'],
      description: 'Watchlists enabled for the associated program',
    }),
    name: IndividualWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  },
  {
    title: 'IndividualWatchlistProgram',
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  },
)

export const InflowModelSchema = t.Object(
  {
    income_amount: t.Number({
      format: 'double',
      description:
        'Amount of income per month. This value is required if `type` is `monthly-income`.',
    }),
    payment_day_of_month: t.Number({
      description:
        'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the income transaction will appear. The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    statement_day_of_month: t.String({
      description:
        'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the balance is calculated for the next payment. The name of the income transaction. This field is required if `type` is `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    transaction_name: t.String({
      description:
        'The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
    }),
    type: t.String({
      description:
        'Inflow model. One of the following:\n\n`none`: No income\n\n`monthly-income`: Income occurs once per month `monthly-balance-payment`: Pays off the balance on a liability account at the given statement day of month.\n\n`monthly-interest-only-payment`: Makes an interest-only payment on a liability account at the given statement day of month.\n\nNote that account types supported by Liabilities will accrue interest in the Sandbox. The types impacted are account type `credit` with subtype `credit` or `paypal`, and account type `loan` with subtype `student` or `mortgage`.',
    }),
  },
  {
    title: 'InflowModel',
    description:
      'The `inflow_model` allows you to model a test account that receives regular income or make regular payments on a loan. Any transactions generated by the `inflow_model` will appear in addition to randomly generated test data or transactions specified by `override_accounts`.',
  },
)

export const InitialUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(
      t.Union([t.String({ description: 'The error code associated with the webhook.' }), t.Null()]),
    ),
    item_id: ItemIdSchema,
    new_transactions: t.Number({
      description: 'The number of new, unfetched transactions available.',
    }),
    webhook_code: t.String({ description: '`INITIAL_UPDATE`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'InitialUpdateWebhook',
    description:
      "Fired when an Item's initial transaction pull is completed. Once this webhook has been fired, transaction data for the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  },
)

export const PaymentInitiationMaximumPaymentAmountSchema = t.Record(t.String(), t.String(), {
  description:
    'A mapping of currency to maximum payment amount (denominated in the smallest unit of currency) supported by the institution.\n\nExample: `{"GBP": "10000"}`\n',
})

export const PaymentInitiationStandingOrderMetadataSchema = t.Union([
  t.Object(
    {
      supports_standing_order_end_date: t.Boolean({
        description:
          'Indicates whether the institution supports closed-ended standing orders by providing an end date.',
      }),
      supports_standing_order_negative_execution_days: t.Boolean({
        description:
          'This is only applicable to `MONTHLY` standing orders. Indicates whether the institution supports negative integers (-1 to -5) for setting up a `MONTHLY` standing order relative to the end of the month.',
      }),
      valid_standing_order_intervals: t.Array(PaymentScheduleIntervalSchema, {
        description: 'A list of the valid standing order intervals supported by the institution.',
      }),
    },
    {
      title: 'PaymentInitiationStandingOrderMetadata',
      description:
        'Metadata specifically related to valid Payment Initiation standing order configurations for the institution.',
    },
  ),
  t.Null(),
])

export const PaymentInitiationMetadataSchema = t.Union([
  t.Object(
    {
      maximum_payment_amount: PaymentInitiationMaximumPaymentAmountSchema,
      standing_order_metadata: PaymentInitiationStandingOrderMetadataSchema,
      supports_international_payments: t.Boolean({
        description:
          'Indicates whether the institution supports payments from a different country.',
      }),
      supports_refund_details: t.Boolean({
        description:
          'Indicates whether the institution supports returning refund details when initiating a payment.',
      }),
      supports_sepa_instant: t.Boolean({
        description: 'Indicates whether the institution supports SEPA Instant payments.',
      }),
    },
    {
      title: 'PaymentInitiationMetadata',
      description:
        'Metadata that captures what specific payment configurations an institution supports when making Payment Initiation requests.',
    },
  ),
  t.Null(),
])

export const ProductStatusBreakdownSchema = t.Object(
  {
    error_institution: t.Number({
      format: 'double',
      description:
        "The percentage of logins that are failing due to an issue in the institution's system, expressed as a decimal.",
    }),
    error_plaid: t.Number({
      format: 'double',
      description:
        'The percentage of logins that are failing due to an internal Plaid issue, expressed as a decimal.\n',
    }),
    refresh_interval: t.Optional(
      t.UnionEnum(['NORMAL', 'DELAYED', 'STOPPED'], {
        description:
          'The `refresh_interval` may be `DELAYED` or `STOPPED` even when the success rate is high. This value is only returned for Transactions status breakdowns.',
        default: undefined,
      }),
    ),
    success: t.Number({
      format: 'double',
      description: 'The percentage of login attempts that are successful, expressed as a decimal.',
    }),
  },
  {
    title: 'StatusBreakdown',
    description:
      "A detailed breakdown of the institution's performance for a request type. The values for `success`, `error_plaid`, and `error_institution` sum to 1. The time range used for calculating the breakdown may range from the most recent few minutes to the past six hours. In general, smaller institutions will show status that was calculated over a longer period of time. For Investment updates, which are refreshed less frequently, the period assessed may be 24 hours or more. For more details, see [Institution status details](https://plaid.com/docs/account/activity/#institution-status-details).",
  },
)

export const ProductStatusSchema = t.Union([
  t.Object(
    {
      breakdown: ProductStatusBreakdownSchema,
      last_status_change: t.Date({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) formatted timestamp of the last status change for the institution.\n',
      }),
      status: t.UnionEnum(['HEALTHY', 'DEGRADED', 'DOWN'], {
        description:
          'This field is deprecated in favor of the `breakdown` object, which provides more granular institution health data.\n\n`HEALTHY`: the majority of requests are successful\n`DEGRADED`: only some requests are successful\n`DOWN`: all requests are failing',
        deprecated: true,
        default: undefined,
      }),
    },
    {
      title: 'ProductStatus',
      description:
        'A representation of the status health of a request type. Auth requests, Balance requests, Identity requests, Investments requests, Liabilities requests, Transactions updates, Investments updates, Liabilities updates, and Item logins each have their own status object.',
    },
  ),
  t.Null(),
])

export const InstitutionStatusSchema = t.Union([
  t.Object(
    {
      auth: t.Optional(ProductStatusSchema),
      health_incidents: t.Optional(
        t.Union([
          t.Array(HealthIncidentSchema, {
            description: 'Details of recent health incidents associated with the institution.',
          }),
          t.Null(),
        ]),
      ),
      identity: t.Optional(ProductStatusSchema),
      investments: t.Optional(ProductStatusSchema),
      investments_updates: t.Optional(ProductStatusSchema),
      item_logins: t.Optional(ProductStatusSchema),
      liabilities: t.Optional(ProductStatusSchema),
      liabilities_updates: t.Optional(ProductStatusSchema),
      transactions_updates: t.Optional(ProductStatusSchema),
    },
    {
      title: 'InstitutionStatus',
      description:
        "The status of an institution is determined by the health of its Item logins, Transactions updates, Investments updates, Liabilities updates, Auth requests, Balance requests, Identity requests, Investments requests, and Liabilities requests. A login attempt is conducted during the initial Item add in Link. If there is not enough traffic to accurately calculate an institution's status, Plaid will return null rather than potentially inaccurate data.\n\nInstitution status is accessible in the Dashboard and via the API using the `/institutions/get_by_id` endpoint with the `include_status` option set to true. Note that institution status is not available in the Sandbox environment.\n",
    },
  ),
  t.Null(),
])

export const InstitutionSchema = t.Object(
  {
    auth_metadata: t.Optional(AuthMetadataSchema),
    country_codes: t.Array(CountryCodeSchema, {
      description: 'A list of the country codes supported by the institution.',
    }),
    institution_id: t.String({ description: 'Unique identifier for the institution' }),
    logo: t.Optional(
      t.Union([
        t.String({ description: "Base64 encoded representation of the institution's logo" }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The official name of the institution' }),
    oauth: t.Boolean({
      description:
        'Indicates that the institution has a mandatory OAuth login flow. Note that `oauth` may be `false` even for institutions that support OAuth, if the institution is in the process of migrating to OAuth and some active Items still exist that do not use OAuth.',
    }),
    payment_initiation_metadata: t.Optional(PaymentInitiationMetadataSchema),
    primary_color: t.Optional(
      t.Union([
        t.String({
          description: 'Hexadecimal representation of the primary color used by the institution',
        }),
        t.Null(),
      ]),
    ),
    products: t.Array(ProductsSchema, {
      description:
        'A list of the Plaid products supported by the institution. Note that only institutions that support Instant Auth will return `auth` in the product array; institutions that do not list `auth` may still support other Auth methods such as Instant Match or Automated Micro-deposit Verification. To identify institutions that support those methods, use the `auth_metadata` object. For more details, see [Full Auth coverage](https://plaid.com/docs/auth/coverage/).',
    }),
    routing_numbers: t.Array(t.String(), {
      description:
        'A partial list of routing numbers associated with the institution. This list is provided for the purpose of looking up institutions by routing number. It is not comprehensive and should never be used as a complete list of routing numbers for an institution.',
    }),
    status: t.Optional(InstitutionStatusSchema),
    url: t.Optional(
      t.Union([t.String({ description: "The URL for the institution's website" }), t.Null()]),
    ),
  },
  { title: 'Institution', description: 'Details relating to a specific financial institution' },
)

export const TransferCapabilitiesGetRTPSchema = t.Object(
  {
    credit: t.Optional(
      t.Boolean({
        description: "When `true`, the linked Item's institution supports RTP credit transfer.",
        default: false,
      }),
    ),
  },
  {
    title: 'TransferCapabilitiesGetRTP',
    description: 'Contains the supported service types in RTP',
  },
)

export const InstitutionSupportedNetworksSchema = t.Object(
  { rtp: TransferCapabilitiesGetRTPSchema },
  {
    title: 'InstitutionSupportedNetworks',
    description: "Contains the RTP network and types supported by the linked Item's institution.",
  },
)

export const InstitutionsGetByIdRequestOptionsSchema = t.Object(
  {
    include_auth_metadata: t.Optional(
      t.Boolean({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
        default: false,
      }),
    ),
    include_optional_metadata: t.Optional(
      t.Boolean({
        description:
          "When `true`, return an institution's logo, brand color, and URL. When available, the bank's logo is returned as a base64 encoded 152x152 PNG, the brand color is in hexadecimal format. The default value is `false`.\n\nNote that Plaid does not own any of the logos shared by the API and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
        default: false,
      }),
    ),
    include_payment_initiation_metadata: t.Optional(
      t.Boolean({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
        default: false,
      }),
    ),
    include_status: t.Optional(
      t.Boolean({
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

export const InstitutionsGetByIdRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    country_codes: t.Array(CountryCodeSchema, {
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    institution_id: t.String({
      minLength: 1,
      description: 'The ID of the institution to get details about',
    }),
    options: t.Optional(InstitutionsGetByIdRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'InstitutionsGetByIdRequest defines the request schema for `/institutions/get_by_id`',
  },
)

export const InstitutionsGetByIdResponseSchema = t.Object(
  { institution: InstitutionSchema, request_id: RequestIDSchema },
  {
    description:
      'InstitutionsGetByIdResponse defines the response schema for `/institutions/get_by_id`',
  },
)

export const InstitutionsGetRequestOptionsSchema = t.Object(
  {
    include_auth_metadata: t.Optional(
      t.Boolean({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
        default: false,
      }),
    ),
    include_optional_metadata: t.Optional(
      t.Boolean({
        description:
          "When `true`, return the institution's homepage URL, logo and primary brand color.\n\nNote that Plaid does not own any of the logos shared by the API, and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
      }),
    ),
    include_payment_initiation_metadata: t.Optional(
      t.Boolean({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
        default: false,
      }),
    ),
    oauth: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
        }),
        t.Null(),
      ]),
    ),
    products: t.Optional(
      t.Union([
        t.Array(ProductsSchema, {
          minItems: 1,
          description: 'Filter the Institutions based on which products they support. ',
        }),
        t.Null(),
      ]),
    ),
    routing_numbers: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Specify an array of routing numbers to filter institutions. The response will only return institutions that match all of the routing numbers in the array. Routing number records used for this matching are not comprehensive; failure to match a given routing number to an institution does not mean that the institution is unsupported by Plaid.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An optional object to filter `/institutions/get` results.' },
)

export const InstitutionsGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Integer({
      minimum: 1,
      maximum: 500,
      description: 'The total number of Institutions to return.',
    }),
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard.\n\nIn API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The number of Institutions to skip.',
    }),
    options: t.Optional(InstitutionsGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'InstitutionsGetRequest defines the request schema for `/institutions/get`' },
)

export const InstitutionsGetResponseSchema = t.Object(
  {
    institutions: t.Array(InstitutionSchema, { description: 'A list of Plaid institutions' }),
    request_id: RequestIDSchema,
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of institutions available via this endpoint',
    }),
  },
  { description: 'InstitutionsGetResponse defines the response schema for `/institutions/get`' },
)

export const InstitutionsSearchAccountFilterSchema = t.Object(
  {
    credit: t.Optional(t.Array(AccountSubtypeSchema)),
    depository: t.Optional(t.Array(AccountSubtypeSchema)),
    investment: t.Optional(t.Array(AccountSubtypeSchema)),
    loan: t.Optional(t.Array(AccountSubtypeSchema)),
  },
  {
    title: 'InstitutionsSearchAccountFilter',
    description: 'An account filter to apply to institutions search requests',
  },
)

export const InstitutionsSearchPaymentInitiationOptionsSchema = t.Union([
  t.Object(
    {
      consent_id: t.Optional(
        t.Union([
          t.String({ description: 'A unique ID identifying the payment consent' }),
          t.Null(),
        ]),
      ),
      payment_id: t.Optional(
        t.Union([t.String({ description: 'A unique ID identifying the payment' }), t.Null()]),
      ),
    },
    {
      description:
        'Additional options that will be used to filter institutions by various Payment Initiation configurations.',
    },
  ),
  t.Null(),
])

export const InstitutionsSearchRequestOptionsSchema = t.Object(
  {
    include_auth_metadata: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    include_optional_metadata: t.Optional(
      t.Boolean({
        description:
          "When true, return the institution's homepage URL, logo and primary brand color.",
      }),
    ),
    include_payment_initiation_metadata: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    oauth: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
        }),
        t.Null(),
      ]),
    ),
    payment_initiation: t.Optional(InstitutionsSearchPaymentInitiationOptionsSchema),
  },
  { description: 'An optional object to filter `/institutions/search` results.' },
)

export const InstitutionsSearchRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    country_codes: t.Array(CountryCodeSchema, {
      description:
        'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
    }),
    options: t.Optional(InstitutionsSearchRequestOptionsSchema),
    products: t.Union([
      t.Array(ProductsSchema, {
        minItems: 1,
        description:
          'Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that support those products will be returned even if `auth` is not present in their product array.',
      }),
      t.Null(),
    ]),
    query: t.String({
      minLength: 1,
      description: 'The search query. Institutions with names matching the query are returned',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description: 'InstitutionsSearchRequest defines the request schema for `/institutions/search`',
  },
)

export const InstitutionsSearchResponseSchema = t.Object(
  {
    institutions: t.Array(InstitutionSchema, {
      description: 'An array of institutions matching the search criteria',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'InstitutionsSearchResponse defines the response schema for `/institutions/search`',
  },
)

export const InvestmentAccountSubtypeStandaloneSchema = t.String({
  title: 'InvestmentAccountSubtype',
  description:
    'An investment account. Supported products for `investment` accounts are: Balance and Investments. In API versions 2018-05-22 and earlier, this type is called `brokerage`.',
})

export const InvestmentHoldingsGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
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

export const InvestmentTransactionSubtypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
    default: undefined,
  },
)

export const InvestmentTransactionTypeSchema = t.UnionEnum(
  ['buy', 'sell', 'cancel', 'cash', 'fee', 'transfer'],
  {
    description:
      'Value is one of the following:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cancel`: A cancellation of a pending transaction\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity which modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer\n\nFor descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
    default: undefined,
  },
)

export const InvestmentTransactionSchema = t.Object(
  {
    account_id: t.String({
      description: 'The `account_id` of the account against which this transaction posted.',
    }),
    amount: t.Number({
      format: 'double',
      description:
        'The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities.',
    }),
    cancel_transaction_id: t.Optional(
      t.Union([
        t.String({
          description:
            'A legacy field formerly used internally by Plaid to identify certain canceled transactions.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    date: t.Date({
      description:
        'The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction.',
    }),
    fees: t.Union([
      t.Number({
        format: 'double',
        description: 'The combined value of all fees applied to this transaction',
      }),
      t.Null(),
    ]),
    investment_transaction_id: t.String({
      description:
        'The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive.',
    }),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      t.Null(),
    ]),
    name: t.String({ description: 'The institution’s description of the transaction.' }),
    price: t.Number({
      format: 'double',
      description: 'The price of the security at which this transaction occurred.',
    }),
    quantity: t.Number({
      format: 'double',
      description:
        'The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions.',
    }),
    security_id: t.Union([
      t.String({ description: 'The `security_id` to which this transaction is related.' }),
      t.Null(),
    ]),
    subtype: InvestmentTransactionSubtypeSchema,
    type: InvestmentTransactionTypeSchema,
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
  },
  { title: 'InvestmentTransaction', description: 'A transaction within an investment account.' },
)

export const InvestmentsDefaultUpdateWebhookSchema = t.Object(
  {
    canceled_investments_transactions: t.Number({
      description:
        'The number of canceled transactions reported since the last time this webhook was fired.',
    }),
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_investments_transactions: t.Number({
      description:
        'The number of new transactions reported since the last time this webhook was fired.',
    }),
    webhook_code: t.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: t.String({ description: '`INVESTMENTS_TRANSACTIONS`' }),
  },
  {
    title: 'InvestmentsDefaultUpdateWebhook',
    description: 'Fired when new transactions have been detected on an investment account.',
  },
)

export const InvestmentsHoldingsGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(InvestmentHoldingsGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'InvestmentsHoldingsGetRequest defines the request schema for `/investments/holdings/get`',
  },
)

export const SecuritySchema = t.Object(
  {
    close_price: t.Union([
      t.Number({
        format: 'double',
        description:
          'Price of the security at the close of the previous trading session. Null for non-public securities.\n\nIf the security is a foreign currency this field will be updated daily and will be priced in USD.\n\nIf the security is a cryptocurrency, this field will be updated multiple times a day. As crypto prices can fluctuate quickly and data may become stale sooner than other asset classes, refer to `update_datetime` with the time when the price was last updated.\n',
      }),
      t.Null(),
    ]),
    close_price_as_of: t.Union([
      t.Date({
        description:
          'Date for which `close_price` is accurate. Always `null` if `close_price` is `null`.',
      }),
      t.Null(),
    ]),
    cusip: t.Union([
      t.String({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
      t.Null(),
    ]),
    institution_id: t.Union([
      t.String({
        description:
          'If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs.',
      }),
      t.Null(),
    ]),
    institution_security_id: t.Union([
      t.String({ description: 'An identifier given to the security by the institution' }),
      t.Null(),
    ]),
    is_cash_equivalent: t.Union([
      t.Boolean({
        description:
          'Indicates that a security is a highly liquid asset and can be treated like cash.',
      }),
      t.Null(),
    ]),
    isin: t.Union([
      t.String({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
      t.Null(),
    ]),
    iso_currency_code: t.Union([
      t.String({
        description:
          'The ISO-4217 currency code of the price given. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
      t.Null(),
    ]),
    name: t.Union([
      t.String({ description: 'A descriptive name for the security, suitable for display.' }),
      t.Null(),
    ]),
    proxy_security_id: t.Union([
      t.String({
        description:
          'In certain cases, Plaid will provide the ID of another security whose performance resembles this security, typically when the original security has low volume, or when a private security can be modeled with a publicly traded security.',
      }),
      t.Null(),
    ]),
    security_id: t.String({
      description:
        'A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.',
    }),
    sedol: t.Union([
      t.String({
        description: '7-character SEDOL, an identifier assigned to securities in the UK.',
      }),
      t.Null(),
    ]),
    ticker_symbol: t.Union([
      t.String({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.String({
        description:
          'The security type of the holding. Valid security types are:\n\n`cash`: Cash, currency, and money market funds\n\n`cryptocurrency`: Digital or virtual currencies\n\n`derivative`: Options, warrants, and other derivative instruments\n\n`equity`: Domestic and foreign equities\n\n`etf`: Multi-asset exchange-traded investment funds\n\n`fixed income`: Bonds and certificates of deposit (CDs)\n\n`loan`: Loans and loan receivables\n\n`mutual fund`: Open- and closed-end vehicles pooling funds of multiple investors\n\n`other`: Unknown or other investment types',
      }),
      t.Null(),
    ]),
    unofficial_currency_code: t.Union([
      t.String({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
      t.Null(),
    ]),
    update_datetime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time at which `close_price` is accurate, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). Always `null` if `close_price` is `null`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Security', description: 'Contains details about a security' },
)

export const InvestmentsHoldingsGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, { description: 'The accounts associated with the Item' }),
    holdings: t.Array(HoldingSchema, {
      description:
        'The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. ',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: t.Array(SecuritySchema, {
      description:
        'Objects describing the securities held in the accounts associated with the Item. ',
    }),
  },
  {
    description:
      'InvestmentsHoldingsGetResponse defines the response schema for `/investments/holdings/get`',
  },
)

export const InvestmentsTransactionsGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), { description: 'An array of `account_ids` to retrieve for the Item.' }),
    ),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transactions to fetch.\n',
        default: 100,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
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

export const InvestmentsTransactionsGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    end_date: t.Date({
      description:
        'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
    }),
    options: t.Optional(InvestmentsTransactionsGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    start_date: t.Date({
      description:
        'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
    }),
  },
  {
    description:
      'InvestmentsTransactionsGetRequest defines the request schema for `/investments/transactions/get`',
  },
)

export const InvestmentsTransactionsGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, {
      description: 'The accounts for which transaction history is being fetched.',
    }),
    investment_transactions: t.Array(InvestmentTransactionSchema, {
      description: 'The transactions being fetched',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: t.Array(SecuritySchema, {
      description: 'All securities for which there is a corresponding transaction being fetched.',
    }),
    total_investment_transactions: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of transactions available within the date range specified. If `total_investment_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
    }),
  },
  {
    description:
      'InvestmentsTransactionsGetResponse defines the response schema for `/investments/transactions/get`',
  },
)

export const InvestmentsTransactionsOverrideSchema = t.Object(
  {
    currency: t.String({
      description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`',
    }),
    date: t.Date({
      description:
        'Posting date for the transaction. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
    }),
    fees: t.Optional(
      t.Number({
        format: 'double',
        description: 'The combined value of all fees applied to this transaction.',
      }),
    ),
    name: t.String({ description: "The institution's description of the transaction." }),
    price: t.Number({
      format: 'double',
      description: 'The price of the security at which this transaction occurred.',
    }),
    quantity: t.Number({
      format: 'double',
      description:
        'The number of units of the security involved in this transaction. Must be positive if the type is a buy and negative if the type is a sell.',
    }),
    security: t.Optional(SecurityOverrideSchema),
    type: t.String({
      description:
        'The type of the investment transaction. Possible values are:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
    }),
  },
  {
    title: 'Investments_TransactionsOverride',
    description: 'Specify the list of investments transactions on the account.',
  },
)

export const ItemAccessTokenInvalidateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ItemAccessTokenInvalidateRequest defines the request schema for `/item/access_token/invalidate`',
  },
)

export const ItemAccessTokenInvalidateResponseSchema = t.Object(
  { new_access_token: AccessTokenSchema, request_id: RequestIDSchema },
  {
    description:
      'ItemAccessTokenInvalidateResponse defines the response schema for `/item/access_token/invalidate`',
  },
)

export const ItemActivityListRequestSchema = t.Object(
  {
    access_token: t.Optional(AccessTokenSchema),
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 50 })),
    cursor: t.Optional(t.String({ description: 'Cursor used for pagination.' })),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request to list a historical log of user consent events.' },
)

export const ItemActivityListResponseSchema = t.Object(
  {
    activities: t.Array(ActivitySchema, { description: 'A list of activities.' }),
    cursor: t.Optional(t.String({ description: 'Cursor used for pagination.' })),
    request_id: t.Optional(RequestIDSchema),
  },
  { description: 'Describes a historical log of user consent events.' },
)

export const ItemApplicationListRequestSchema = t.Object(
  {
    access_token: t.Optional(AccessTokenNullableSchema),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request to list connected applications for a user.' },
)

export const ItemApplicationListResponseSchema = t.Object(
  {
    applications: t.Array(ConnectedApplicationSchema, {
      description: 'A list of connected applications.',
    }),
    request_id: t.Optional(RequestIDSchema),
  },
  { description: 'Describes the connected application for a particular end user.' },
)

export const ItemApplicationListUserAuthSchema = t.Union([
  t.Object(
    {
      fi_username_hash: t.Optional(
        t.Union([t.String({ description: 'Account username hashed by FI.' }), t.Null()]),
      ),
      user_id: t.Optional(t.Union([t.String({ description: 'Account username.' }), t.Null()])),
    },
    {
      description:
        'User authentication parameters, for clients making a request without an `access_token`. This is only allowed for select clients and will not be supported in the future. Most clients should call /item/import to obtain an access token before making a request.',
    },
  ),
  t.Null(),
])

export const ScopesContextSchema = t.UnionEnum(['ENROLLMENT', 'PORTAL'], {
  description:
    'An indicator for when scopes are being updated. When scopes are updated via enrollment (i.e. OAuth), the partner must send `ENROLLMENT`. When scopes are updated in a post-enrollment view, the partner must send `PORTAL`.',
  default: undefined,
})

export const ScopesStateSchema = t.String({
  description:
    'When scopes are updated during enrollment, this field must be populated with the state sent to the partner in the OAuth Login URI. This field is required when the context is `ENROLLMENT`.',
})

export const ItemApplicationScopesUpdateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    application_id: ApplicationIDSchema,
    client_id: t.Optional(APIClientIDSchema),
    context: ScopesContextSchema,
    scopes: ScopesSchema,
    secret: t.Optional(APISecretSchema),
    state: t.Optional(ScopesStateSchema),
  },
  {
    description:
      'ItemApplicationScopesUpdateRequest defines the request schema for `/item/application/scopes/update`',
  },
)

export const ItemApplicationScopesUpdateResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'ItemApplicationScopesUpdateResponse defines the response schema for `/item/application/scopes/update`',
  },
)

export const ItemErrorWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`ERROR`' }),
    webhook_type: t.String({ description: '`ITEM`' }),
  },
  {
    title: 'ItemErrorWebhook',
    description:
      'Fired when an error is encountered with an Item. The error can be resolved by having the user go through Link’s update mode.',
  },
)

export const ItemGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'ItemGetRequest defines the request schema for `/item/get`' },
)

export const ItemStatusInvestmentsSchema = t.Union([
  t.Object(
    {
      last_failed_update: t.Optional(
        t.Union([
          t.Date({
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed investments update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
          }),
          t.Null(),
        ]),
      ),
      last_successful_update: t.Optional(
        t.Union([
          t.Date({
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful investments update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'Information about the last successful and failed investments update for the Item.',
    },
  ),
  t.Null(),
])

export const ItemStatusLastWebhookSchema = t.Union([
  t.Object(
    {
      code_sent: t.Optional(
        t.Union([t.String({ description: 'The last webhook code sent.' }), t.Null()]),
      ),
      sent_at: t.Optional(
        t.Union([
          t.Date({
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of when the webhook was fired.\n',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Information about the last webhook fired for the Item.' },
  ),
  t.Null(),
])

export const ItemStatusTransactionsSchema = t.Union([
  t.Object(
    {
      last_failed_update: t.Optional(
        t.Union([
          t.Date({
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed transactions update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
          }),
          t.Null(),
        ]),
      ),
      last_successful_update: t.Optional(
        t.Union([
          t.Date({
            description:
              '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful transactions update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'Information about the last successful and failed transactions update for the Item.',
    },
  ),
  t.Null(),
])

export const ItemStatusSchema = t.Union([
  t.Object(
    {
      investments: t.Optional(ItemStatusInvestmentsSchema),
      last_webhook: t.Optional(ItemStatusLastWebhookSchema),
      transactions: t.Optional(ItemStatusTransactionsSchema),
    },
    {
      title: 'ItemStatus',
      description: 'An object with information about the status of the Item.',
    },
  ),
  t.Null(),
])

export const ItemStatusNullableSchema = t.Union([
  t.Intersect([ItemStatusSchema, t.Object({})], {
    description:
      'Information about the last successful and failed transactions update for the Item.',
  }),
  t.Null(),
])

export const ItemGetResponseSchema = t.Object(
  { item: ItemSchema, request_id: RequestIDSchema, status: t.Optional(ItemStatusNullableSchema) },
  {
    description:
      'ItemGetResponse defines the response schema for `/item/get` and `/item/webhook/update`',
  },
)

export const ItemImportRequestOptionsSchema = t.Object(
  {
    webhook: t.Optional(
      t.String({
        description:
          'Specifies a webhook URL to associate with an Item. Plaid fires a webhook if credentials fail.\n',
      }),
    ),
  },
  { description: 'An optional object to configure `/item/import` request.' },
)

export const ItemImportRequestUserAuthSchema = t.Object(
  {
    auth_token: t.String({
      description: 'Authorization token Plaid will use to aggregate this user’s accounts',
    }),
    user_id: t.String({ description: 'Opaque user identifier' }),
  },
  {
    description:
      'Object of user ID and auth token pair, permitting Plaid to aggregate a user’s accounts',
  },
)

export const ItemImportRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(ItemImportRequestOptionsSchema),
    products: t.Array(ProductsSchema, { minItems: 1, description: 'Array of product strings' }),
    secret: t.Optional(APISecretSchema),
    user_auth: ItemImportRequestUserAuthSchema,
  },
  { description: 'ItemImportRequest defines the request schema for `/item/import`' },
)

export const ItemImportResponseSchema = t.Object(
  { access_token: AccessTokenSchema, request_id: RequestIDSchema },
  { description: 'ItemImportResponse defines the response schema for `/item/import`' },
)

export const ItemProductReadyWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`PRODUCT_READY`' }),
    webhook_type: t.String({ description: '`INCOME`' }),
  },
  {
    title: 'ItemProductReadyWebhook',
    description: 'Fired once Plaid calculates income from an Item.',
  },
)

export const ItemPublicTokenCreateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ItemPublicTokenCreateRequest defines the request schema for `/item/public_token/create`',
  },
)

export const ItemPublicTokenCreateResponseSchema = t.Object(
  {
    expiration: t.Optional(t.Date()),
    public_token: t.String({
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

export const ItemPublicTokenExchangeRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    public_token: t.String({
      description:
        'Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/item/public_token/create`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ItemPublicTokenExchangeRequest defines the request schema for `/item/public_token/exchange`',
  },
)

export const ItemPublicTokenExchangeResponseSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    item_id: t.String({
      description: 'The `item_id` value of the Item associated with the returned `access_token`',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'ItemPublicTokenExchangeResponse defines the response schema for `/item/public_token/exchange`',
  },
)

export const ItemRemoveRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'ItemRemoveRequest defines the request schema for `/item/remove`' },
)

export const ItemRemoveResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  { description: 'ItemRemoveResponse defines the response schema for `/item/remove`' },
)

export const ItemWebhookUpdateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    webhook: t.Optional(
      t.Union([
        t.String({
          description:
            'The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'ItemWebhookUpdateRequest defines the request schema for `/item/webhook/update`' },
)

export const ItemWebhookUpdateResponseSchema = t.Object(
  { item: ItemSchema, request_id: RequestIDSchema },
  {
    description: 'ItemWebhookUpdateResponse defines the response schema for `/item/webhook/update`',
  },
)

export const JWKPublicKeySchema = t.Object(
  {
    alg: t.String({
      description:
        'The alg member identifies the cryptographic algorithm family used with the key.',
    }),
    created_at: t.Integer({
      maximum: 9007199254740991,
      description: 'The timestamp when the key was created, in Unix time.',
    }),
    crv: t.String({
      description: 'The crv member identifies the cryptographic curve used with the key.',
    }),
    expired_at: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The timestamp when the key expired, in Unix time.',
      }),
      t.Null(),
    ]),
    kid: t.String({
      description:
        'The kid (Key ID) member can be used to match a specific key. This can be used, for instance, to choose among a set of keys within the JWK during key rollover.',
    }),
    kty: t.String({
      description:
        'The kty (key type) parameter identifies the cryptographic algorithm family used with the key, such as RSA or EC.',
    }),
    use: t.String({
      description:
        'The use (public key use) parameter identifies the intended use of the public key.',
    }),
    x: t.String({
      description:
        "The x member contains the x coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
    }),
    y: t.String({
      description:
        "The y member contains the y coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
    }),
  },
  {
    description:
      'A JSON Web Key (JWK) that can be used in conjunction with [JWT libraries](https://jwt.io/#libraries-io) to verify Plaid webhooks',
  },
)

export const JWTHeaderSchema = t.Object(
  { id: t.String() },
  { title: 'JWTHeader', description: 'A JWT Header, used for webhook validation' },
)

export const LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema = t.Record(
  t.String(),
  t.Array(t.String()),
  {
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective liabilities fields that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["past_amount_due"] }`\n',
  },
)

export const LiabilitiesDefaultUpdateWebhookSchema = t.Object(
  {
    account_ids_with_new_liabilities: t.Array(t.String(), {
      description: "An array of `account_id`'s for accounts that contain new liabilities.'",
    }),
    account_ids_with_updated_liabilities: LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: t.String({ description: '`LIABILITIES`' }),
  },
  {
    title: 'LiabilitiesDefaultUpdateWebhook',
    description:
      'The webhook of type `LIABILITIES` and code `DEFAULT_UPDATE` will be fired when new or updated liabilities have been detected on a liabilities item.',
  },
)

export const LiabilitiesGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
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

export const LiabilitiesGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(LiabilitiesGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'LiabilitiesGetRequest defines the request schema for `/liabilities/get`' },
)

export const MortgageInterestRateSchema = t.Object(
  {
    percentage: t.Union([
      t.Number({
        format: 'double',
        description:
          'Percentage value (interest rate of current mortgage, not APR) of interest payable on a loan.',
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.String({ description: 'The type of interest charged (fixed or variable).' }),
      t.Null(),
    ]),
  },
  {
    title: 'MortgageInterestRate',
    description: 'Object containing metadata about the interest rate for the mortgage.',
  },
)

export const MortgagePropertyAddressSchema = t.Object(
  {
    city: t.Union([t.String({ description: 'The city name.' }), t.Null()]),
    country: t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code.' }), t.Null()]),
    postal_code: t.Union([
      t.String({ description: 'The five or nine digit postal code.' }),
      t.Null(),
    ]),
    region: t.Union([t.String({ description: 'The region or state (example "NC").' }), t.Null()]),
    street: t.Union([
      t.String({ description: 'The full street address (example "564 Main Street, Apt 15").' }),
      t.Null(),
    ]),
  },
  {
    title: 'MortgagePropertyAddress',
    description: 'Object containing fields describing property address.',
  },
)

export const MortgageLiabilitySchema = t.Object(
  {
    account_id: t.String({ description: 'The ID of the account that this liability belongs to.' }),
    account_number: t.String({ description: 'The account number of the loan.' }),
    current_late_fee: t.Union([
      t.Number({
        format: 'double',
        description: 'The current outstanding amount charged for late payment.',
      }),
      t.Null(),
    ]),
    escrow_balance: t.Union([
      t.Number({
        format: 'double',
        description:
          'Total amount held in escrow to pay taxes and insurance on behalf of the borrower.',
      }),
      t.Null(),
    ]),
    has_pmi: t.Union([
      t.Boolean({
        description: 'Indicates whether the borrower has private mortgage insurance in effect.',
      }),
      t.Null(),
    ]),
    has_prepayment_penalty: t.Union([
      t.Boolean({
        description:
          'Indicates whether the borrower will pay a penalty for early payoff of mortgage.',
      }),
      t.Null(),
    ]),
    interest_rate: MortgageInterestRateSchema,
    last_payment_amount: t.Union([
      t.Number({ format: 'double', description: 'The amount of the last payment.' }),
      t.Null(),
    ]),
    last_payment_date: t.Union([
      t.Date({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    loan_term: t.Union([
      t.String({ description: 'Full duration of mortgage as at origination (e.g. `10 year`).' }),
      t.Null(),
    ]),
    loan_type_description: t.Union([
      t.String({
        description:
          'Description of the type of loan, for example `conventional`, `fixed`, or `variable`. This field is provided directly from the loan servicer and does not have an enumerated set of possible values.',
      }),
      t.Null(),
    ]),
    maturity_date: t.Union([
      t.Date({
        description:
          'Original date on which mortgage is due in full. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    next_monthly_payment: t.Union([
      t.Number({ format: 'double', description: 'The amount of the next payment.' }),
      t.Null(),
    ]),
    next_payment_due_date: t.Union([
      t.Date({
        description:
          'The due date for the next payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    origination_date: t.Union([
      t.Date({
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    origination_principal_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'The original principal balance of the mortgage.',
      }),
      t.Null(),
    ]),
    past_due_amount: t.Union([
      t.Number({
        format: 'double',
        description: 'Amount of loan (principal + interest) past due for payment.',
      }),
      t.Null(),
    ]),
    property_address: MortgagePropertyAddressSchema,
    ytd_interest_paid: t.Union([
      t.Number({ format: 'double', description: 'The year to date (YTD) interest paid.' }),
      t.Null(),
    ]),
    ytd_principal_paid: t.Union([
      t.Number({ format: 'double', description: 'The YTD principal paid.' }),
      t.Null(),
    ]),
  },
  { title: 'MortgageLiability', description: 'Contains details about a mortgage account.' },
)

export const StudentLoanStatusSchema = t.Object(
  {
    end_date: t.Union([
      t.Date({
        description:
          'The date until which the loan will be in its current status. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.UnionEnum(
        [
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
        ],
        { description: 'The status type of the student loan', default: undefined },
      ),
      t.Null(),
    ]),
  },
  {
    title: 'StudentLoanStatus',
    description: 'An object representing the status of the student loan',
  },
)

export const PSLFStatusSchema = t.Object(
  {
    estimated_eligibility_date: t.Union([
      t.Date({
        description:
          'The estimated date borrower will have completed 120 qualifying monthly payments. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    payments_made: t.Union([
      t.Number({ description: 'The number of qualifying payments that have been made.' }),
      t.Null(),
    ]),
    payments_remaining: t.Union([
      t.Number({ description: 'The number of qualifying payments remaining.' }),
      t.Null(),
    ]),
  },
  {
    title: 'PSLFStatus',
    description:
      "Information about the student's eligibility in the Public Service Loan Forgiveness program. This is only returned if the institution is FedLoan (`ins_116527`). ",
  },
)

export const StudentRepaymentPlanSchema = t.Object(
  {
    description: t.Union([
      t.String({
        description: 'The description of the repayment plan as provided by the servicer.',
      }),
      t.Null(),
    ]),
    type: t.Union([
      t.Union(
        [
          t.Literal('extended graduated'),
          t.Literal('extended standard'),
          t.Literal('graduated'),
          t.Literal('income-contingent repayment'),
          t.Literal('income-based repayment'),
          t.Literal('interest-only'),
          t.Literal('other'),
          t.Literal('pay as you earn'),
          t.Literal('revised pay as you earn'),
          t.Literal('standard'),
          t.Null(),
        ],
        { description: 'The type of the repayment plan.' },
      ),
      t.Null(),
    ]),
  },
  {
    title: 'StudentRepaymentPlan',
    description: 'An object representing the repayment plan for the student loan',
  },
)

export const ServicerAddressDataSchema = t.Object(
  {
    city: t.Union([t.String({ description: 'The full city name' }), t.Null()]),
    country: t.Union([t.String({ description: 'The ISO 3166-1 alpha-2 country code' }), t.Null()]),
    postal_code: t.Union([t.String({ description: 'The postal code' }), t.Null()]),
    region: t.Union([t.String({ description: 'The region or state\nExample: `"NC"`' }), t.Null()]),
    street: t.Union([
      t.String({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
      t.Null(),
    ]),
  },
  {
    title: 'ServicerAddressData',
    description:
      'The address of the student loan servicer. This is generally the remittance address to which payments should be sent.',
  },
)

export const StudentLoanSchema = t.Object(
  {
    account_id: t.Union([
      t.String({ description: 'The ID of the account that this liability belongs to.' }),
      t.Null(),
    ]),
    account_number: t.Union([
      t.String({
        description:
          'The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number).',
      }),
      t.Null(),
    ]),
    disbursement_dates: t.Union([
      t.Array(t.Date(), {
        description:
          'The dates on which loaned funds were disbursed or will be disbursed. These are often in the past. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    expected_payoff_date: t.Union([
      t.Date({
        description:
          'The date when the student loan is expected to be paid off. Availability for this field is limited. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    guarantor: t.Union([t.String({ description: 'The guarantor of the student loan.' }), t.Null()]),
    interest_rate_percentage: t.Number({
      format: 'double',
      description: 'The interest rate on the loan as a percentage.',
    }),
    is_overdue: t.Union([
      t.Boolean({
        description:
          '`true` if a payment is currently overdue. Availability for this field is limited.',
      }),
      t.Null(),
    ]),
    last_payment_amount: t.Union([
      t.Number({ format: 'double', description: 'The amount of the last payment.' }),
      t.Null(),
    ]),
    last_payment_date: t.Union([
      t.Date({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    last_statement_issue_date: t.Union([
      t.Date({
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    loan_name: t.Union([
      t.String({ description: 'The type of loan, e.g., "Consolidation Loans".' }),
      t.Null(),
    ]),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: t.Union([
      t.Number({
        format: 'double',
        description:
          'The minimum payment due for the next billing cycle. There are some exceptions:\nSome institutions require a minimum payment across all loans associated with an account number. Our API presents that same minimum payment amount on each loan. The institutions that do this are: Great Lakes ( `ins_116861`), Firstmark (`ins_116295`), Commonbond Firstmark Services (`ins_116950`), Nelnet (`ins_116528`), EdFinancial Services (`ins_116304`), Granite State (`ins_116308`), and Oklahoma Student Loan Authority (`ins_116945`).\nFirstmark (`ins_116295` ) and Navient (`ins_116248`) will display as $0 if there is an autopay program in effect.',
      }),
      t.Null(),
    ]),
    next_payment_due_date: t.Union([
      t.Date({
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. A payment is not expected if `loan_status.type` is `deferment`, `in_school`, `consolidated`, `paid in full`, or `transferred`. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
      t.Null(),
    ]),
    origination_date: t.Union([
      t.Date({
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
      t.Null(),
    ]),
    origination_principal_amount: t.Union([
      t.Number({ format: 'double', description: 'The original principal balance of the loan.' }),
      t.Null(),
    ]),
    outstanding_interest_amount: t.Union([
      t.Number({
        format: 'double',
        description:
          'The total dollar amount of the accrued interest balance. For Sallie Mae ( `ins_116944`), this amount is included in the current balance of the loan, so this field will return as `null`.',
      }),
      t.Null(),
    ]),
    payment_reference_number: t.Union([
      t.String({
        description:
          'The relevant account number that should be used to reference this loan for payments. In the majority of cases, `payment_reference_number` will match `account_number,` but in some institutions, such as Great Lakes (`ins_116861`), it will be different.',
      }),
      t.Null(),
    ]),
    pslf_status: PSLFStatusSchema,
    repayment_plan: StudentRepaymentPlanSchema,
    sequence_number: t.Union([
      t.String({
        description:
          'The sequence number of the student loan. Heartland ECSI (`ins_116948`) does not make this field available.',
      }),
      t.Null(),
    ]),
    servicer_address: ServicerAddressDataSchema,
    ytd_interest_paid: t.Union([
      t.Number({
        format: 'double',
        description:
          'The year to date (YTD) interest paid. Availability for this field is limited.',
      }),
      t.Null(),
    ]),
    ytd_principal_paid: t.Union([
      t.Number({
        format: 'double',
        description:
          'The year to date (YTD) principal paid. Availability for this field is limited.',
      }),
      t.Null(),
    ]),
  },
  { title: 'StudentLoan', description: 'Contains details about a student loan account' },
)

export const LiabilitiesObjectSchema = t.Object(
  {
    credit: t.Union([
      t.Array(CreditCardLiabilitySchema, { description: 'The credit accounts returned.' }),
      t.Null(),
    ]),
    mortgage: t.Union([
      t.Array(MortgageLiabilitySchema, { description: 'The mortgage accounts returned.' }),
      t.Null(),
    ]),
    student: t.Union([
      t.Array(StudentLoanSchema, { description: 'The student loan accounts returned.' }),
      t.Null(),
    ]),
  },
  { title: 'LiabilitiesObject', description: 'An object containing liability accounts' },
)

export const LiabilitiesGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, {
      description: 'An array of accounts associated with the Item',
    }),
    item: ItemSchema,
    liabilities: LiabilitiesObjectSchema,
    request_id: RequestIDSchema,
  },
  { description: 'LiabilitiesGetResponse defines the response schema for `/liabilities/get`' },
)

export const StudentLoanRepaymentModelSchema = t.Object(
  {
    non_repayment_months: t.Number({
      description: 'Configures the number of months before repayment starts.',
    }),
    repayment_months: t.Number({
      description: 'Configures the number of months of repayments before the loan is paid off.',
    }),
    type: t.String({
      description: 'The only currently supported value for this field is `standard`.',
    }),
  },
  {
    title: 'StudentLoanRepaymentModel',
    description:
      'Student loan repayment information used to configure Sandbox test data for the Liabilities product',
  },
)

export const LiabilityOverrideSchema = t.Object(
  {
    balance_transfer_apr: t.Number({
      format: 'double',
      description:
        'The balance transfer APR percentage value. Can only be set if `type` is `credit`.',
    }),
    cash_apr: t.Number({
      format: 'double',
      description: 'The cash APR percentage value. Can only be set if `type` is `credit`.',
    }),
    expected_payoff_date: t.Date({
      description:
        'Override the `expected_payoff_date` field. Can only be set if `type` is `student`.',
    }),
    guarantor: t.String({
      description: 'Override the `guarantor` field. Can only be set if `type` is `student`.',
    }),
    interest_capitalization_grace_period_months: t.Number({
      description:
        'If set, interest capitalization begins at the given number of months after loan origination. By default interest is never capitalized. Can only be set if `type` is `student`.',
    }),
    is_federal: t.Boolean({
      description: 'Override the `is_federal` field. Can only be set if `type` is `student`.',
    }),
    is_overdue: t.Boolean({ description: 'Override the `is_overdue` field' }),
    last_payment_amount: t.Number({
      format: 'double',
      description:
        'Override the `last_payment_amount` field. Can only be set if `type` is `credit`.',
    }),
    loan_name: t.String({
      description: 'Override the `loan_name` field. Can only be set if `type` is `student`.',
    }),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: t.Number({
      format: 'double',
      description:
        'Override the `minimum_payment_amount` field. Can only be set if `type` is `credit` or `student`.',
    }),
    nominal_apr: t.Number({
      format: 'double',
      description:
        'The interest rate on the loan as a percentage. Can only be set if `type` is `student`.',
    }),
    origination_date: t.Date({
      description:
        'The date on which the loan was initially lent, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Can only be set if `type` is `student`.',
    }),
    payment_reference_number: t.String({
      description:
        'Override the `payment_reference_number` field. Can only be set if `type` is `student`.',
    }),
    principal: t.Number({
      format: 'double',
      description: 'The original loan principal. Can only be set if `type` is `student`.',
    }),
    pslf_status: PSLFStatusSchema,
    purchase_apr: t.Number({
      format: 'double',
      description:
        'The purchase APR percentage value. For simplicity, this is the only interest rate used to calculate interest charges. Can only be set if `type` is `credit`.',
    }),
    repayment_model: StudentLoanRepaymentModelSchema,
    repayment_plan_description: t.String({
      description:
        'Override the `repayment_plan.description` field. Can only be set if `type` is `student`.',
    }),
    repayment_plan_type: t.String({
      description:
        'Override the `repayment_plan.type` field. Can only be set if `type` is `student`. Possible values are: `"extended graduated"`, `"extended standard"`, `"graduated"`, `"income-contingent repayment"`, `"income-based repayment"`, `"interest only"`, `"other"`, `"pay as you earn"`, `"revised pay as you earn"`, or `"standard"`.',
    }),
    sequence_number: t.String({
      description: 'Override the `sequence_number` field. Can only be set if `type` is `student`.',
    }),
    servicer_address: AddressSchema,
    special_apr: t.Number({
      format: 'double',
      description: 'The special APR percentage value. Can only be set if `type` is `credit`.',
    }),
    type: t.String({
      description:
        'The type of the liability object, either `credit` or `student`. Mortgages are not currently supported in the custom Sandbox.',
    }),
  },
  {
    title: 'LiabilityOverride',
    description: 'Used to configure Sandbox test data for the Liabilities product',
  },
)

export const LinkDeliveryVerificationStatusSchema = t.UnionEnum(
  [
    'automatically_verified',
    'pending_automatic_verification',
    'pending_manual_verification',
    'manually_verified',
    'verification_expired',
    'verification_failed',
  ],
  {
    title: 'LinkDeliveryVerificationStatus',
    description: "Indicates an Item's micro-deposit-based verification status.",
    default: undefined,
  },
)

export const LinkDeliveryAccountSchema = t.Object(
  {
    class_type: t.Optional(
      t.String({
        description:
          'If micro-deposit verification is being used, indicates whether the account being verified is a `business` or `personal` account.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The Plaid `account_id`' })),
    mask: t.Optional(
      t.String({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts. It may also not match the mask that the bank displays to the user.",
      }),
    ),
    name: t.Optional(t.String({ description: 'The official account name' })),
    subtype: t.Optional(
      t.String({
        description:
          'The account subtype. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The account type. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      }),
    ),
    verification_status: t.Optional(LinkDeliveryVerificationStatusSchema),
  },
  {
    title: 'LinkDeliveryAccount',
    description: 'Information related to account attached to the connected Item',
  },
)

export const LinkDeliveryInstitutionSchema = t.Object(
  {
    institution_id: t.Optional(t.String({ description: 'The Plaid institution identifier' })),
    name: t.Optional(t.String({ description: "The full institution name, such as 'Wells Fargo'" })),
  },
  {
    title: 'LinkDeliveryInstitution',
    description: 'Information related to the financial institution.',
  },
)

export const LinkCallbackMetadataSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(LinkDeliveryAccountSchema, {
        description:
          'A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, accounts will only include selected accounts.',
      }),
    ),
    event_name: t.Optional(
      t.String({ description: 'Name of the Link callback e.g `onEvent`, `onExit`, `onSuccess`' }),
    ),
    institution: t.Optional(LinkDeliveryInstitutionSchema),
    link_session_id: t.Optional(
      t.String({
        description:
          "A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround.",
      }),
    ),
    request_id: t.Optional(
      t.String({
        description:
          'The request ID for the last request made by Link. This can be shared with Plaid Support to expedite investigation.',
      }),
    ),
    status: t.Optional(
      t.String({ description: 'Indicates where in the flow the Link user exited' }),
    ),
  },
  {
    title: 'LinkCallbackMetadata',
    description: 'Information related to the callback from the hosted Link session.',
  },
)

export const LinkDeliveryCallbackWebhookSchema = t.Object(
  {
    error: t.Optional(PlaidErrorSchema),
    link_callback_metadata: LinkCallbackMetadataSchema,
    link_delivery_session_id: t.String({ description: 'The ID of the link delivery session.' }),
    timestamp: t.String({
      description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_code: t.String({ description: '`LINK_CALLBACK`' }),
    webhook_type: t.String({ description: '`LINK_DELIVERY`' }),
  },
  {
    title: 'LinkDeliveryCallbackWebhook',
    description:
      'Webhook containing metadata proxied over from Link callback e.g `onEvent`, `onExit`, `onSuccess`.',
  },
)

export const LinkDeliveryDeliveryMethodSchema = t.UnionEnum(['SMS', 'EMAIL'], {
  description:
    'The delivery method to be used to deliver the Link Delivery URL.\n\n`SMS`: The URL will be delivered through SMS\n\n`EMAIL`: The URL will be delivered through email',
  default: undefined,
})

export const LinkDeliveryCommunicationMethodSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'The address to deliver the Link Delivery URL' })),
    method: t.Optional(LinkDeliveryDeliveryMethodSchema),
  },
  { description: 'The communication method containing both the type and address to send the URL.' },
)

export const LinkDeliveryCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    communication_methods: t.Array(LinkDeliveryCommunicationMethodSchema, {
      description: 'The list of communication methods to send the Link Delivery URL to.',
    }),
    link_token: t.String({
      description:
        'A `link_token` from a previous invocation of `/link/token/create` with Link Delivery enabled.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description: 'LinkDeliveryCreateRequest defines the request schema for `/link_delivery/create`',
  },
)

export const LinkDeliveryCreateResponseSchema = t.Object(
  {
    link_delivery_session_id: t.String({
      description:
        'The ID for the Link Delivery session. Same as the `link_token` string excluding the "link-{env}-" prefix.',
    }),
    link_delivery_url: t.String({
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

export const LinkDeliveryGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    link_delivery_session_id: t.String({
      description:
        'The ID for the Link Delivery session from a previous invocation of `/link_delivery/create`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'LinkDeliveryGetRequest defines the request schema for `/link_delivery/get`' },
)

export const LinkDeliverySessionStatusSchema = t.UnionEnum(
  ['CREATED', 'OPENED', 'COMPLETED', 'EXPIRED'],
  {
    description:
      'The status of the given Link Delivery Session.\n\n`CREATED`: The session is created but not yet accessed by the user\n\n`OPENED`: The session is opened by the user but not yet completed\n\n`COMPLETED`: The session has been completed by the user\n\n`EXPIRED`: The session has expired',
    default: undefined,
  },
)

export const LinkDeliveryGetResponseSchema = t.Object(
  {
    access_tokens: t.Optional(
      t.Union([
        t.Array(AccessTokenSchema, {
          description: 'An array of access tokens associated with the Link Delivery session.',
        }),
        t.Null(),
      ]),
    ),
    completed_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was completed at.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was created at.',
    }),
    item_ids: t.Optional(
      t.Union([
        t.Array(ItemIdSchema, {
          description: 'An array of `item_id`s associated with the Link Delivery session.',
        }),
        t.Null(),
      ]),
    ),
    request_id: RequestIDSchema,
    status: LinkDeliverySessionStatusSchema,
  },
  { description: 'LinkDeliveryGetRequest defines the response schema for `/link_delivery/get`' },
)

export const LinkDeliveryWebhookCommunicationMethodSchema = t.UnionEnum(['sms', 'email'], {
  title: 'LinkDeliveryWebhookCommunicationMethod',
  description: 'The communication method used to deliver the hosted link session',
  default: undefined,
})

export const LinkDeliveryWebhookDeliveryStatusSchema = t.UnionEnum(['succeeded', 'failed'], {
  title: 'LinkDeliveryWebhookDeliveryStatus',
  description: 'The status of the delivery of the hosted link to the user',
  default: undefined,
})

export const LinkDeliveryMetadataSchema = t.Object(
  {
    communication_method: t.Optional(LinkDeliveryWebhookCommunicationMethodSchema),
    delivery_status: t.Optional(LinkDeliveryWebhookDeliveryStatusSchema),
  },
  {
    title: 'LinkDeliveryMetadata',
    description: 'Information related to the related to the delivery of the link session to users',
  },
)

export const LinkOAuthCorrelationIdExchangeRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    link_correlation_id: t.String({
      description: 'A `link_correlation_id` from a received OAuth redirect URI callback',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'LinkOAuthCorrelationIdExchangeRequest defines the request schema for `/link/oauth/correlation_id/exchange`',
  },
)

export const LinkOAuthCorrelationIdExchangeResponseSchema = t.Object(
  {
    link_token: t.String({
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

export const LinkTokenAccountFiltersSchema = t.Object(
  {
    credit: t.Optional(CreditFilterSchema),
    depository: t.Optional(DepositoryFilterSchema),
    investment: t.Optional(InvestmentFilterSchema),
    loan: t.Optional(LoanFilterSchema),
  },
  {
    description:
      'By default, Link will provide limited account filtering: it will only display Institutions that are compatible with all products supplied in the `products` parameter of `/link/token/create`, and, if `auth` is specified in the `products` array, will also filter out accounts other than `checking` and `savings` accounts on the Account Select pane. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of accounts shown by the bank in the OAuth window.\n',
  },
)

export const LinkTokenCreateCreditFilterSchema = t.Object(
  { account_subtypes: t.Optional(CreditAccountSubtypesSchema) },
  { description: 'A filter to apply to `credit`-type accounts' },
)

export const LinkTokenCreateDepositoryFilterSchema = t.Object(
  { account_subtypes: t.Optional(DepositoryAccountSubtypesSchema) },
  { description: 'A filter to apply to `depository`-type accounts' },
)

export const LinkTokenCreateInstitutionDataSchema = t.Object(
  {
    routing_number: t.Optional(
      t.String({ description: 'The routing number of the bank to highlight.' }),
    ),
  },
  { description: 'A map containing data used to highlight institutions in Link.' },
)

export const LinkTokenCreateInvestmentFilterSchema = t.Object(
  { account_subtypes: t.Optional(InvestmentAccountSubtypesSchema) },
  {
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  },
)

export const LinkTokenCreateLoanFilterSchema = t.Object(
  { account_subtypes: t.Optional(LoanAccountSubtypesSchema) },
  { description: 'A filter to apply to `loan`-type accounts' },
)

export const LinkTokenCreateRequestAuthSchema = t.Object(
  {
    auth_type_select_enabled: t.Optional(
      t.Boolean({
        description:
          'Specifies whether Auth Type Select is enabled for the Link session, allowing the end user to choose between linking instantly or manually prior to selecting their financial institution. Note that this can only be true if `same_day_microdeposits_enabled` is set to true.',
        default: false,
      }),
    ),
    automated_microdeposits_enabled: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the Link session is enabled for the Automated Micro-deposits flow.',
      }),
    ),
    flow_type: t.Optional(
      t.Literal('FLEXIBLE_AUTH', {
        description: 'This field has been deprecated in favor of `auth_type_select_enabled`.',
        deprecated: true,
      }),
    ),
    instant_match_enabled: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the Link session is enabled for the Instant Match flow. As of November 2022, Instant Match will be enabled by default. Instant Match can be disabled by setting this field to `false`.',
      }),
    ),
    same_day_microdeposits_enabled: t.Optional(
      t.Boolean({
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

export const LinkTokenCreateRequestDepositSwitchSchema = t.Object(
  {
    deposit_switch_id: t.String({
      description: 'The `deposit_switch_id` provided by the `/deposit_switch/create` endpoint.',
    }),
  },
  {
    description:
      'Specifies options for initializing Link for use with the Deposit Switch (beta) product. This field is required if `deposit_switch` is included in the `products` array.',
  },
)

export const LinkTokenCreateRequestEmploymentBankIncomeSchema = t.Object(
  {
    days_requested: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of days of data to request for the Bank Employment product.',
    }),
  },
  {
    title: 'LinkTokenCreateRequestEmploymentBankIncome',
    description:
      'Specifies options for initializing Link for use with Bank Employment. This field is required if `employment` is included in the `products` array and `bank` is specified in `employment_source_types`.',
  },
)

export const LinkTokenCreateRequestEmploymentSchema = t.Object(
  {
    bank_employment: t.Optional(LinkTokenCreateRequestEmploymentBankIncomeSchema),
    employment_source_types: t.Optional(
      t.Array(EmploymentSourceTypeSchema, {
        description:
          'The types of source employment data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      }),
    ),
  },
  {
    title: 'LinkTokenCreateRequestEmployment',
    description:
      'Specifies options for initializing Link for use with the Employment product. This field is required if `employment` is included in the `products` array.',
  },
)

export const LinkTokenEUConfigSchema = t.Object(
  {
    headless: t.Optional(
      t.Boolean({
        description: 'If `true`, open Link without an initial UI. Defaults to `false`.',
      }),
    ),
  },
  { description: 'Configuration parameters for EU flows' },
)

export const LinkTokenCreateRequestIdentityVerificationSchema = t.Object(
  {
    consent: t.Optional(IdentityVerificationConsentSchema),
    gave_consent: t.Optional(IdentityVerificationConsentSchema),
    template_id: IdentityVerificationTemplateIDSchema,
  },
  {
    description:
      'Specifies option for initializing Link for use with the Identity Verification product.',
  },
)

export const LinkTokenCreateRequestIncomeVerificationBankIncomeSchema = t.Object(
  {
    days_requested: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of days of data to request for the Bank Income product',
    }),
    enable_multiple_items: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Whether to enable multiple Items to be added in the Link session',
          default: false,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'LinkTokenCreateRequestIncomeVerificationBankIncome',
    description:
      'Specifies options for initializing Link for use with Bank Income. This field is required if `income_verification` is included in the `products` array and `bank` is specified in `income_source_types`.',
  },
)

export const LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema = t.Object(
  {
    flow_types: t.Optional(
      t.Union([
        t.Array(IncomeVerificationPayrollFlowTypeSchema, {
          description:
            'The types of payroll income verification to enable for the Link session. If none are specified, then users will see both document and digital payroll income.',
        }),
        t.Null(),
      ]),
    ),
    is_update_mode: t.Optional(
      t.Boolean({
        description:
          'An identifier to indicate whether the income verification Link token will be used for an update or not',
        default: false,
      }),
    ),
  },
  {
    title: 'LinkTokenCreateRequestIncomeVerificationPayrollIncome',
    description: 'Specifies options for initializing Link for use with Payroll Income.',
  },
)

export const UserStatedIncomeSourceCategorySchema = t.UnionEnum(
  [
    'OTHER',
    'SALARY',
    'UNEMPLOYMENT',
    'CASH',
    'GIG_ECONOMY',
    'RENTAL',
    'CHILD_SUPPORT',
    'MILITARY',
    'RETIREMENT',
    'LONG_TERM_DISABILITY',
    'BANK_INTEREST',
  ],
  { description: 'The income category for a specified income source', default: undefined },
)

export const UserStatedIncomeSourceFrequencySchema = t.UnionEnum(
  ['UNKNOWN', 'WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY'],
  { description: 'The pay frequency of a specified income source', default: undefined },
)

export const UserStatedIncomeSourcePayTypeSchema = t.UnionEnum(['UNKNOWN', 'GROSS', 'NET'], {
  description: 'The pay type - `GROSS`, `NET`, or `UNKNOWN` for a specified income source',
  default: undefined,
})

export const LinkTokenCreateRequestUserStatedIncomeSourceSchema = t.Object(
  {
    category: t.Optional(UserStatedIncomeSourceCategorySchema),
    employer: t.Optional(
      t.String({
        description: 'The employer corresponding to an income source specified by the user',
      }),
    ),
    pay_annual: t.Optional(
      t.Number({
        format: 'double',
        description: 'The income amount paid annually for a specified income source',
      }),
    ),
    pay_frequency: t.Optional(UserStatedIncomeSourceFrequencySchema),
    pay_per_cycle: t.Optional(
      t.Number({
        format: 'double',
        description: 'The income amount paid per cycle for a specified income source',
      }),
    ),
    pay_type: t.Optional(UserStatedIncomeSourcePayTypeSchema),
  },
  { description: 'Specifies user stated income sources for the Income product' },
)

export const LinkTokenCreateRequestIncomeVerificationSchema = t.Object(
  {
    access_tokens: t.Optional(
      t.Array(AccessTokenSchema, {
        description:
          'An array of access tokens corresponding to Items that a user has previously connected with. Data from these institutions will be cross-referenced with document data received during the Document Income flow to help verify that the uploaded documents are accurate. If the `transactions` product was not initialized for these Items during link, it will be initialized after this Link session.\n\nThis field should only be used with the `payroll` income source type.',
      }),
    ),
    asset_report_id: t.Optional(
      t.String({
        description:
          'The `asset_report_id` of an asset report associated with the user, as provided by `/asset_report/create`. Providing an `asset_report_id` is optional and can be used to verify the user through a streamlined flow. If provided, the bank linking flow will be skipped.',
      }),
    ),
    bank_income: t.Optional(LinkTokenCreateRequestIncomeVerificationBankIncomeSchema),
    income_source_types: t.Optional(
      t.Array(IncomeVerificationSourceTypeSchema, {
        description:
          'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      }),
    ),
    income_verification_id: t.Optional(
      t.String({
        description:
          'The `income_verification_id` of the verification instance, as provided by `/income/verification/create`.',
        deprecated: true,
      }),
    ),
    payroll_income: t.Optional(LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema),
    precheck_id: t.Optional(
      t.String({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow by streamlining the Link interface presented to the end user.',
      }),
    ),
    stated_income_sources: t.Optional(
      t.Array(LinkTokenCreateRequestUserStatedIncomeSourceSchema, {
        description: 'A list of user stated income sources',
      }),
    ),
  },
  {
    title: 'LinkTokenCreateRequestIncomeVerification',
    description:
      'Specifies options for initializing Link for use with the Income product. This field is required if `income_verification` is included in the `products` array.',
  },
)

export const LinkTokenInvestmentsSchema = t.Object(
  {
    allow_unverified_crypto_wallets: t.Optional(
      t.Boolean({
        description:
          'If `true`, allow self-custody crypto wallets to be added without requiring signature verification. Defaults to `false`.',
      }),
    ),
  },
  { description: 'Configuration parameters for the Investments product' },
)

export const LinkTokenCreateRequestPaymentInitiationSchema = t.Object(
  {
    consent_id: t.Optional(
      t.String({
        description:
          'The `consent_id` provided by the `/payment_initiation/consent/create` endpoint.',
      }),
    ),
    payment_id: t.Optional(
      t.String({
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

export const LinkTokenCreateRequestTransferSchema = t.Object(
  {
    intent_id: t.Optional(
      t.String({ description: 'The `id` returned by the `/transfer/intent/create` endpoint.' }),
    ),
    payment_profile_token: t.Optional(
      t.String({
        description:
          'The `payment_profile_token` returned by the `/payment_profile/create` endpoint.',
      }),
    ),
  },
  { description: 'Specifies options for initializing Link for use with the Transfer product.' },
)

export const LinkTokenCreateRequestUpdateSchema = t.Object(
  {
    account_selection_enabled: t.Optional(
      t.Boolean({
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

export const LinkTokenCreateRequestUserSchema = t.Object(
  {
    address: t.Optional(UserAddressSchema),
    client_user_id: t.String({
      description:
        'A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in the Plaid Dashboard.',
    }),
    date_of_birth: t.Optional(
      t.Union([
        t.Date({
          description: 'To be provided in the format "yyyy-mm-dd". Not currently used.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    email_address: t.Optional(
      t.String({
        description:
          "The user's email address. This field is optional, but required to enable the [pre-authenticated returning user flow](https://plaid.com/docs/link/returning-user/#pre-authenticated-rux).",
      }),
    ),
    email_address_verified_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the email address was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for an email address that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    id_number: t.Optional(UserIDNumberSchema),
    legal_name: t.Optional(
      t.String({
        description:
          "The user's full legal name, used for [micro-deposit based verification flows](https://plaid.com/docs/auth/coverage/). For a small number of customers on legacy flows, providing this field is required to enable micro-deposit-based flows. For all other customers, this field is optional, but providing the user's name in this field when using micro-deposit-based verification will enable certain risk checks and can reduce micro-deposit fraud.",
      }),
    ),
    name: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    phone_number: t.Optional(
      t.String({
        description:
          "The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. This field is optional, but required to enable the [returning user experience](https://plaid.com/docs/link/returning-user).",
      }),
    ),
    phone_number_verified_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date and time the phone number was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for a phone number that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`\n',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    ssn: t.Optional(
      t.String({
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

export const LinkTokenCreateRequestSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({
        description:
          'The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-day (manual) Micro-deposit flow, or (optionally) when initializing Link for a returning user as part of the Transfer UI flow.',
      }),
    ),
    account_filters: t.Optional(LinkTokenAccountFiltersSchema),
    additional_consented_products: t.Optional(
      t.Array(ProductsSchema, {
        description:
          '(Beta) This field has no effect unless you are participating in the Product Scope Transparency beta program.\nList of additional Plaid product(s) you wish to collect consent for. These products will not be billed until you start using them by calling the relevant endpoints.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically have consent collected.\n\nInstitutions that do not support these products will still be shown in Link',
      }),
    ),
    android_package_name: t.Optional(
      t.String({
        description:
          "The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. When creating a `link_token` for initializing Link on other platforms, this field must be left blank. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). ",
      }),
    ),
    auth: t.Optional(LinkTokenCreateRequestAuthSchema),
    client_id: t.Optional(APIClientIDSchema),
    client_name: t.String({
      description:
        'The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead.',
    }),
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      description:
        "Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see https://plaid.com/global/.\n\nIf Link is launched with multiple country codes, only products that you are enabled for in all countries will be used by Link. Note that while all countries are enabled by default in Sandbox and Development, in Production only US and Canada are enabled by default. To gain access to European institutions in the Production environment, [file a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access) via the Plaid dashboard. If you initialize with a European country code, your users will see the European consent panel during the Link flow.\n\nIf using a Link customization, make sure the country codes in the customization match those specified in `country_codes`. If both `country_codes` and a Link customization are used, the value in `country_codes` may override the value in the customization.\n\nIf using the Auth features Instant Match, Same-day Micro-deposits, or Automated Micro-deposits, `country_codes` must be set to `['US']`.",
    }),
    deposit_switch: t.Optional(LinkTokenCreateRequestDepositSwitchSchema),
    employment: t.Optional(LinkTokenCreateRequestEmploymentSchema),
    eu_config: t.Optional(LinkTokenEUConfigSchema),
    identity_verification: t.Optional(LinkTokenCreateRequestIdentityVerificationSchema),
    income_verification: t.Optional(LinkTokenCreateRequestIncomeVerificationSchema),
    institution_data: t.Optional(LinkTokenCreateInstitutionDataSchema),
    institution_id: t.Optional(
      t.String({
        description:
          'Used for certain Europe-only configurations, as well as certain legacy use cases in other regions.',
      }),
    ),
    investments: t.Optional(LinkTokenInvestmentsSchema),
    language: t.String({
      description:
        "The language that Link should be displayed in.\n\nSupported languages are:\n- Danish (`'da'`)\n- Dutch (`'nl'`)\n- English (`'en'`)\n- Estonian (`'et'`)\n- French (`'fr'`)\n- German (`'de'`)\n- Italian (`'it'`)\n- Latvian (`'lv'`)\n- Lithuanian (`'lt'`)\n- Norwegian (`'no'`)\n- Polish (`'po'`)\n- Romanian (`'ro'`)\n- Spanish (`'es'`)\n- Swedish (`'se'`)\n\nWhen using a Link customization, the language configured here must match the setting in the customization, or the customization will not be applied.",
    }),
    link_customization_name: t.Optional(
      t.String({
        description:
          'The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in the customization should match the country codes selected via `country_codes`.',
      }),
    ),
    payment_initiation: t.Optional(LinkTokenCreateRequestPaymentInitiationSchema),
    products: t.Optional(
      t.Array(ProductsSchema, {
        description:
          'List of Plaid product(s) you wish to use. If launching Link in update mode, should be omitted; required otherwise.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically be initialized when any other product is initialized.\n\nThe products specified here will determine which institutions will be available to your users in Link. Only institutions that support *all* requested products can be selected; a if a user attempts to select an institution that does not support a listed product, a "Connectivity not supported" error message will appear in Link. To maximize the number of institutions available, initialize Link with the minimal product set required for your use case. Additional products can be added after Link initialization by calling the relevant endpoints. For details and exceptions, see [Choosing when to initialize products](https://plaid.com/docs/link/initializing-products/).\n\nNote that, unless you have opted to disable Instant Match support, institutions that support Instant Match will also be shown in Link if `auth` is specified as a product, even though these institutions do not contain `auth` in their product array.\n\nIn Production, you will be billed for each product that you specify when initializing Link. Note that a product cannot be removed from an Item once the Item has been initialized with that product. To stop billing on an Item for subscription-based products, such as Liabilities, Investments, and Transactions, remove the Item via `/item/remove`.',
      }),
    ),
    redirect_uri: t.Optional(
      t.String({
        description:
          'A URI indicating the destination where a user should be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. The `redirect_uri` should not contain any query parameters. When used in Production or Development, must be an https URI. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. If `android_package_name` is specified, this field should be left blank.  Note that any redirect URI must also be added to the Allowed redirect URIs list in the [developer dashboard](https://dashboard.plaid.com/team/api).',
      }),
    ),
    secret: t.Optional(APISecretSchema),
    transfer: t.Optional(LinkTokenCreateRequestTransferSchema),
    update: t.Optional(LinkTokenCreateRequestUpdateSchema),
    user: LinkTokenCreateRequestUserSchema,
    user_token: t.Optional(
      t.String({
        description:
          'A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user.',
      }),
    ),
    webhook: t.Optional(
      t.String({ description: 'The destination URL to which any webhooks should be sent.' }),
    ),
  },
  { description: 'LinkTokenCreateRequest defines the request schema for `/link/token/create`' },
)

export const LinkTokenCreateRequestAccountSubtypesSchema = t.Object(
  {
    credit: t.Optional(LinkTokenCreateCreditFilterSchema),
    depository: t.Optional(LinkTokenCreateDepositoryFilterSchema),
    investment: t.Optional(LinkTokenCreateInvestmentFilterSchema),
    loan: t.Optional(LinkTokenCreateLoanFilterSchema),
  },
  {
    description:
      'By default, Link will only display account types that are compatible with all products supplied in the `products` parameter of `/link/token/create`. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link.\n\nFor a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of institutions or accounts shown by the bank in the OAuth window.\n',
  },
)

export const LinkTokenCreateResponseSchema = t.Object(
  {
    expiration: t.Date({
      description:
        'The expiration date for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours. A `link_token` created for an existing Item (such as when updating an existing `access_token` by launching Link in update mode) expires after 30 minutes.',
    }),
    link_token: t.String({
      description:
        'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'LinkTokenCreateResponse defines the response schema for `/link/token/create`' },
)

export const LinkTokenGetMetadataResponseSchema = t.Object(
  {
    account_filters: t.Optional(AccountFiltersResponseSchema),
    client_name: t.Union([
      t.String({ description: 'The `client_name` specified in the `/link/token/create` call.' }),
      t.Null(),
    ]),
    country_codes: t.Array(CountryCodeSchema, {
      description: 'The `country_codes` specified in the `/link/token/create` call.',
    }),
    initial_products: t.Array(ProductsSchema, {
      description: 'The `products` specified in the `/link/token/create` call.',
    }),
    institution_data: t.Optional(LinkTokenCreateInstitutionDataSchema),
    language: t.Union([
      t.String({ description: 'The `language` specified in the `/link/token/create` call.' }),
      t.Null(),
    ]),
    redirect_uri: t.Union([
      t.String({ description: 'The `redirect_uri` specified in the `/link/token/create` call.' }),
      t.Null(),
    ]),
    webhook: t.Union([
      t.String({ description: 'The `webhook` specified in the `/link/token/create` call.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'An object specifying the arguments originally provided to the `/link/token/create` call.',
  },
)

export const LinkTokenGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    link_token: t.String({
      description: 'A `link_token` from a previous invocation of `/link/token/create`',
    }),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'LinkTokenGetRequest defines the request schema for `/link/token/get`' },
)

export const LinkTokenGetResponseSchema = t.Object(
  {
    created_at: t.Union([
      t.Date({
        description:
          'The creation timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
      t.Null(),
    ]),
    expiration: t.Union([
      t.Date({
        description:
          'The expiration timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
      t.Null(),
    ]),
    link_token: t.String({
      description:
        'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
    }),
    metadata: LinkTokenGetMetadataResponseSchema,
    request_id: RequestIDSchema,
  },
  { description: 'LinkTokenGetResponse defines the response schema for `/link/token/get`' },
)

export const LinkUserDeliveryStatusWebhookSchema = t.Object(
  {
    link_delivery_metadata: LinkDeliveryMetadataSchema,
    link_delivery_session_id: t.String({ description: 'The ID of the link delivery session.' }),
    timestamp: t.String({
      description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    webhook_code: t.String({ description: '`DELIVERY_STATUS`' }),
    webhook_type: t.String({ description: '`LINK_DELIVERY`' }),
  },
  {
    title: 'LinkUserDeliveryStatusWebhook',
    description:
      'Webhook indicating that the status of the delivery of the hosted link session to a user',
  },
)

export const LoanAccountSchema = t.String({
  title: 'LoanAccount',
  description:
    'A loan type account. Supported products for `loan` accounts are: Balance, Liabilities, and Transactions.',
})

export const MFASchema = t.Object(
  {
    question_rounds: t.Number({
      description: 'Number of rounds of questions. Required if value of `type` is `questions`. ',
    }),
    questions_per_round: t.Number({
      description:
        'Number of questions per round. Required if value of `type` is `questions`. If value of type is `selections`, default value is 2.',
    }),
    selection_rounds: t.Number({
      description: 'Number of rounds of selections, used if `type` is `selections`. Defaults to 1.',
    }),
    selections_per_question: t.Number({
      description:
        'Number of available answers per question, used if `type` is `selection`. Defaults to 2.\n',
    }),
    type: t.String({
      description:
        'Possible values are `device`, `selections`, or `questions`.\n\nIf value is `device`, the MFA answer is `1234`.\n\nIf value is `selections`, the MFA answer is always the first option.\n\nIf value is `questions`, the MFA answer is  `answer_<i>_<j>` for the j-th question in the i-th round, starting from 0. For example, the answer to the first question in the second round is `answer_1_0`.',
    }),
  },
  {
    title: 'MFA',
    description: 'Specifies the multi-factor authentication settings to use with this test account',
  },
)

export const MetaSchema = t.Object(
  {
    limit: t.Number({ format: 'double', description: "The account's limit" }),
    mask: t.String({
      pattern: '^[A-Za-z0-9]{2,4}$',
      minLength: 2,
      maxLength: 4,
      description:
        "The account's mask. Should be a string of 2-4 alphanumeric characters. This allows you to model a mask which does not match the account number (such as with a virtual account number).",
    }),
    name: t.String({ description: "The account's name" }),
    official_name: t.String({ description: "The account's official name" }),
  },
  { title: 'Meta', description: 'Allows specifying the metadata of the test account' },
)

export const NewAccountsAvailableWebhookSchema = t.Object(
  {
    environment: t.Optional(WebhookEnvironmentValuesSchema),
    error: t.Optional(PlaidErrorSchema),
    item_id: t.Optional(ItemIdSchema),
    webhook_code: t.Optional(t.String({ description: '`NEW_ACCOUNTS_AVAILABLE`' })),
    webhook_type: t.Optional(t.String({ description: '`ITEM`' })),
  },
  {
    title: 'NewAccountsAvailableWebhook',
    description:
      'Fired when Plaid detects a new account for Items created or updated with [Account Select v2](https://plaid.com/docs/link/customization/#account-select). Upon receiving this webhook, you can prompt your users to share new accounts with you through [Account Select v2 update mode](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
  },
)

export const NumbersSchema = t.Object(
  {
    account: t.Optional(t.String({ description: 'Will be used for the account number.' })),
    ach_routing: t.Optional(t.String({ description: 'Must be a valid ACH routing number.' })),
    ach_wire_routing: t.Optional(
      t.String({ description: 'Must be a valid wire transfer routing number.' }),
    ),
    bacs_sort_code: t.Optional(t.String({ description: 'BACS sort code' })),
    eft_branch: t.Optional(
      t.String({
        description: 'EFT branch number. Must be specified alongside `eft_institution`.',
      }),
    ),
    eft_institution: t.Optional(
      t.String({
        description: 'EFT institution number. Must be specified alongside `eft_branch`.',
      }),
    ),
    international_bic: t.Optional(
      t.String({
        description:
          'Bank identifier code (BIC). Must be specified alongside `international_iban`.',
      }),
    ),
    international_iban: t.Optional(
      t.String({
        description:
          'International bank account number (IBAN). If no account number is specified via `account`, will also be used as the account number by default. Must be specified alongside `international_bic`.',
      }),
    ),
  },
  {
    title: 'Numbers',
    description:
      'Account and bank identifier number data used to configure the test account. All values are optional.',
  },
)

export const NumbersACHNullableSchema = t.Union([
  t.Intersect([NumbersACHSchema, t.Object({})], {
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  }),
  t.Null(),
])

export const NumbersBACSNullableSchema = t.Union([
  t.Intersect([NumbersBACSSchema, t.Object({})], {
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  }),
  t.Null(),
])

export const NumbersEFTNullableSchema = t.Union([
  t.Intersect([NumbersEFTSchema, t.Object({})], {
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  }),
  t.Null(),
])

export const NumbersIBANSchema = t.String({
  minLength: 15,
  maxLength: 34,
  description: 'International Bank Account Number (IBAN).',
})

export const NumbersIBANNullableSchema = t.Union([NumbersIBANSchema, t.Null()])

export const NumbersInternationalIBANSchema = t.Union([
  t.Object(
    {
      bic: t.String({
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
  t.Null(),
])

export const NumbersInternationalNullableSchema = t.Union([
  t.Intersect([NumbersInternationalSchema, t.Object({})], {
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  }),
  t.Null(),
])

export const OriginatorSchema = t.Object(
  {
    client_id: t.String({ description: 'Originator’s client ID.' }),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  },
  { title: 'Originator', description: 'Originator and their status.' },
)

export const OverrideAccountTypeSchema = t.UnionEnum(
  ['investment', 'credit', 'depository', 'loan', 'payroll', 'other'],
  {
    title: 'OverrideAccountType',
    description:
      '`investment:` Investment account.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`payroll:` Payroll account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
    default: undefined,
  },
)

export const OwnerOverrideSchema = t.Object(
  {
    addresses: t.Array(AddressSchema, {
      description: 'Data about the various addresses associated with the account.',
    }),
    emails: t.Array(EmailSchema, {
      description: 'A list of email addresses associated with the account.',
    }),
    names: t.Array(t.String(), {
      description:
        'A list of names associated with the account by the financial institution. These should always be the names of individuals, even for business accounts. Note that the same name data will be used for all accounts associated with an Item.',
    }),
    phone_numbers: t.Array(PhoneNumberSchema, {
      description: 'A list of phone numbers associated with the account.',
    }),
  },
  {
    title: 'OwnerOverride',
    description:
      'Data about the owner or owners of an account. Any fields not specified will be filled in with default Sandbox information.',
  },
)

export const TransactionOverrideSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'The transaction amount. Can be negative.' }),
    currency: t.Optional(
      t.String({ description: 'The ISO-4217 format currency code for the transaction.' }),
    ),
    date_posted: t.Date({
      description:
        'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Posted dates in the past or present will result in posted transactions; posted dates in the future will result in pending transactions.',
    }),
    date_transacted: t.Date({
      description:
        'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Transactions in Sandbox will move from pending to posted once their transaction date has been reached. If a `date_transacted` is not provided by the institution, a transaction date may be available in the [`authorized_date`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-authorized-date) field.',
    }),
    description: t.String({ description: 'The transaction description.' }),
  },
  {
    title: 'TransactionOverride',
    description:
      'Data to populate as test transaction data. If not specified, random transactions will be generated instead.',
  },
)

export const OverrideAccountsSchema = t.Object(
  {
    currency: t.String({
      description:
        'ISO-4217 currency code. If provided, the account will be denominated in the given currency. Transactions will also be in this currency by default.',
    }),
    force_available_balance: t.Number({
      format: 'double',
      description:
        'If provided, the account will always have this amount as its  available balance, regardless of current balance or changes in transactions over time.',
    }),
    holdings: t.Optional(HoldingsOverrideSchema),
    identity: OwnerOverrideSchema,
    income: t.Optional(IncomeOverrideSchema),
    inflow_model: InflowModelSchema,
    investment_transactions: t.Optional(InvestmentsTransactionsOverrideSchema),
    liability: LiabilityOverrideSchema,
    meta: MetaSchema,
    numbers: NumbersSchema,
    starting_balance: t.Number({
      format: 'double',
      description: 'If provided, the account will start with this amount as the current balance.\n',
    }),
    subtype: AccountSubtypeSchema,
    transactions: t.Array(TransactionOverrideSchema, {
      description: 'Specify the list of transactions on the account.',
    }),
    type: OverrideAccountTypeSchema,
  },
  {
    title: 'OverrideAccounts',
    description:
      'Data to use to set values of test accounts. Some values cannot be specified in the schema and will instead will be calculated from other test data in order to achieve more consistent, realistic test data.',
  },
)

export const PartnerEndCustomerAddressSchema = t.Object(
  {
    city: t.Optional(t.String()),
    country_code: t.Optional(
      t.String({ description: 'ISO-3166-1 alpha-2 country code standard.' }),
    ),
    postal_code: t.Optional(t.String()),
    region: t.Optional(t.String()),
    street: t.Optional(t.String()),
  },
  { description: "The end customer's address." },
)

export const PartnerEndCustomerAssetsUnderManagementSchema = t.Object(
  { amount: t.Number({ format: 'double' }), iso_currency_code: t.String() },
  {
    description:
      'Assets under management for the given end customer. Required for end customers with monthly service commitments.',
  },
)

export const PartnerEndCustomerBillingContactSchema = t.Object(
  {
    email: t.Optional(t.String()),
    family_name: t.Optional(t.String()),
    given_name: t.Optional(t.String()),
  },
  {
    description:
      "The billing contact for the end customer. Defaults to partner's technical contact if omitted.",
  },
)

export const PartnerEndCustomerCustomerSupportInfoSchema = t.Object(
  {
    contact_url: t.Optional(t.String()),
    email: t.Optional(t.String()),
    link_update_url: t.Optional(t.String()),
    phone_number: t.Optional(t.String()),
  },
  {
    description:
      "This information is public. Users of your app will see this information when managing connections between your app and their bank accounts in Plaid Portal. Defaults to partner's customer support info if omitted.",
  },
)

export const PartnerEndCustomerTechnicalContactSchema = t.Object(
  {
    email: t.Optional(t.String()),
    family_name: t.Optional(t.String()),
    given_name: t.Optional(t.String()),
  },
  {
    description:
      "The technical contact for the end customer. Defaults to partner's technical contact if omitted.",
  },
)

export const PartnerCustomerCreateRequestSchema = t.Object(
  {
    address: PartnerEndCustomerAddressSchema,
    application_name: t.String({
      description:
        "The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow.",
    }),
    assets_under_management: t.Optional(PartnerEndCustomerAssetsUnderManagementSchema),
    billing_contact: t.Optional(PartnerEndCustomerBillingContactSchema),
    client_id: t.Optional(APIClientIDSchema),
    company_name: t.String({
      description:
        'The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users.',
    }),
    create_link_customization: t.Optional(
      t.Boolean({
        description:
          "If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information.",
      }),
    ),
    customer_support_info: t.Optional(PartnerEndCustomerCustomerSupportInfoSchema),
    is_bank_addendum_completed: t.Boolean({
      description:
        'Denotes whether the partner has forwarded the Plaid bank addendum to the end customer.',
    }),
    is_diligence_attested: t.Boolean({
      description:
        'Denotes whether or not the partner has completed attestation of diligence for the end customer to be created.',
    }),
    legal_entity_name: t.String({
      description:
        "The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users.",
    }),
    logo: t.Optional(
      t.String({
        description:
          "Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, a stock logo will be used.",
      }),
    ),
    products: t.Array(ProductsSchema, {
      description: 'The products to be enabled for the end customer.',
    }),
    redirect_uris: t.Optional(
      t.Array(t.String(), {
        description:
          "A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. URIs should not contain any query parameters. When used in Production or Development, URIs must use https. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard.",
      }),
    ),
    secret: t.Optional(APISecretSchema),
    technical_contact: t.Optional(PartnerEndCustomerTechnicalContactSchema),
    website: t.String({ description: "The end customer's website." }),
  },
  { description: 'Request schema for `/partner/customer/create`.' },
)

export const PartnerEndCustomerStatusSchema = t.UnionEnum(
  ['UNDER_REVIEW', 'PENDING_ENABLEMENT', 'ACTIVE', 'DENIED'],
  {
    description:
      'The status of the given end customer.\n\n`UNDER_REVIEW`: The end customer has been created and enabled in the non-Production environments. The end customer must be manually reviewed by the Plaid team before it can be enabled in production, at which point its status will automatically transition to `PENDING_ENABLEMENT` or `DENIED`.\n\n`PENDING_ENABLEMENT`: The end customer is ready to be enabled in the Production environment. Call the `/partner/customer/enable` endpoint to enable the end customer in Production.\n\n`ACTIVE`: The end customer has been enabled in all environments.\n\n`DENIED`: The end customer has been created and enabled in the non-Production environments, but it did not pass review by the Plaid team and therefore cannot be enabled in the Production environment. Talk to your Account Manager for more information.',
    default: undefined,
  },
)

export const PartnerEndCustomerSchema = t.Object(
  {
    client_id: t.Optional(t.String()),
    company_name: t.Optional(t.String()),
    status: t.Optional(PartnerEndCustomerStatusSchema),
  },
  { description: 'The details for an end customer.' },
)

export const PartnerEndCustomerSecretsSchema = t.Object(
  {
    development: t.Optional(
      t.String({ description: "The end customer's secret key for the Development environment." }),
    ),
    sandbox: t.Optional(
      t.String({ description: "The end customer's secret key for the Sandbox environment." }),
    ),
  },
  { description: 'The secrets for the newly created end customer in non-Production environments.' },
)

export const PartnerEndCustomerWithSecretsSchema = t.Intersect(
  [PartnerEndCustomerSchema, t.Object({ secrets: t.Optional(PartnerEndCustomerSecretsSchema) })],
  {
    description:
      'The details for the newly created end customer, including secrets for non-Production environments.',
  },
)

export const PartnerCustomerCreateResponseSchema = t.Object(
  {
    end_customer: t.Optional(PartnerEndCustomerWithSecretsSchema),
    request_id: t.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/create`.' },
)

export const PartnerCustomerEnableRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    end_customer_client_id: t.String(),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/enable`.' },
)

export const PartnerCustomerEnableResponseSchema = t.Object(
  {
    production_secret: t.Optional(
      t.String({ description: "The end customer's secret key for the Production environment." }),
    ),
    request_id: t.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/enable`.' },
)

export const PartnerCustomerGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    end_customer_client_id: t.String(),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/get`.' },
)

export const PartnerCustomerGetResponseSchema = t.Object(
  { end_customer: t.Optional(PartnerEndCustomerSchema), request_id: t.Optional(RequestIDSchema) },
  { description: 'Response schema for `/partner/customer/get`.' },
)

export const PartnerCustomerOAuthInstitutionsGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    end_customer_client_id: t.String(),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/oauth_institutions/get`.' },
)

export const PartnerEndCustomerFlowdownStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_REVIEW', 'NEGOTIATION', 'COMPLETE'],
  {
    description: 'The status of the addendum to the Plaid MSA ("flowdown") for the end customer.',
    default: undefined,
  },
)

export const PartnerEndCustomerOAuthInstitutionApplicationStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'PROCESSING', 'APPROVED', 'ENABLED', 'ATTENTION_REQUIRED'],
  {
    description: "The registration status for the end customer's application.",
    default: undefined,
  },
)

export const PartnerEndCustomerOAuthInstitutionEnvironmentsSchema = t.Object(
  {
    development: t.Optional(PartnerEndCustomerOAuthInstitutionApplicationStatusSchema),
    production: t.Optional(PartnerEndCustomerOAuthInstitutionApplicationStatusSchema),
  },
  { description: 'Registration statuses by environment.' },
)

export const PartnerEndCustomerOAuthInstitutionSchema = t.Object(
  {
    classic_disablement_date: t.Optional(
      t.Union([
        t.String({
          description:
            'The date on which non-OAuth Item adds will no longer be supported for this institution, or an empty string if no such date has been set by the institution.',
        }),
        t.Null(),
      ]),
    ),
    environments: t.Optional(PartnerEndCustomerOAuthInstitutionEnvironmentsSchema),
    institution_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    production_enablement_date: t.Optional(
      t.Union([
        t.String({
          description:
            "The date on which the end customer's application was approved by the institution, or an empty string if their application has not yet been approved.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The OAuth registration information for an institution.' },
)

export const PartnerEndCustomerQuestionnaireStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'RECEIVED', 'COMPLETE'],
  { description: "The status of the end customer's security questionnaire.", default: undefined },
)

export const PartnerCustomerOAuthInstitutionsGetResponseSchema = t.Object(
  {
    flowdown_status: t.Optional(PartnerEndCustomerFlowdownStatusSchema),
    institutions: t.Optional(
      t.Array(PartnerEndCustomerOAuthInstitutionSchema, {
        description:
          "The OAuth institutions with which the end customer's application is being registered.",
      }),
    ),
    questionnaire_status: t.Optional(PartnerEndCustomerQuestionnaireStatusSchema),
    request_id: t.Optional(RequestIDSchema),
  },
  { description: 'Response schema for `/partner/customer/oauth_institutions/get`.' },
)

export const PartnerCustomerRemoveRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    end_customer_client_id: t.String(),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request schema for `/partner/customer/remove`.' },
)

export const PartnerCustomerRemoveResponseSchema = t.Object(
  { request_id: t.Optional(RequestIDSchema) },
  { description: 'Response schema for `/partner/customer/remove`.' },
)

export const PartnerEndCustomerOAuthStatusUpdatedValuesSchema = t.UnionEnum(
  ['not-started', 'processing', 'approved', 'enabled', 'attention-required'],
  { description: 'The OAuth status of the update', default: undefined },
)

export const PartnerEndCustomerOAuthStatusUpdatedWebhookSchema = t.Object(
  {
    end_customer_client_id: t.String({ description: 'The client ID of the end customer' }),
    environment: WebhookEnvironmentValuesSchema,
    institution_id: t.String({ description: 'The institution ID' }),
    institution_name: t.String({ description: 'The institution name' }),
    status: PartnerEndCustomerOAuthStatusUpdatedValuesSchema,
    webhook_code: t.String({ description: '`END_CUSTOMER_OAUTH_STATUS_UPDATED`' }),
    webhook_type: t.String({ description: '`PARTNER`' }),
  },
  {
    title: 'PartnerEndCustomerOAuthStatusUpdatedWebhook',
    description:
      "The webhook of type `PARTNER` and code `END_CUSTOMER_OAUTH_STATUS_UPDATED` will be fired when a partner's end customer has an update on their OAuth registration status with an institution.",
  },
)

export const PaymentAmountCurrencySchema = t.UnionEnum(['GBP', 'EUR', 'PLN', 'SEK', 'DKK', 'NOK'], {
  description:
    'The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used.',
  default: undefined,
})

export const PaymentAmountSchema = t.Object(
  {
    currency: PaymentAmountCurrencySchema,
    value: t.Number({
      format: 'double',
      description:
        'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
    }),
  },
  { title: 'PaymentAmount', description: 'The amount and currency of a payment' },
)

export const PaymentAmountNullableSchema = t.Union([
  t.Object(
    {
      currency: PaymentAmountCurrencySchema,
      value: t.Number({
        format: 'double',
        description:
          'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
      }),
    },
    { title: 'PaymentAmount', description: 'The amount and currency of a payment' },
  ),
  t.Null(),
])

export const PaymentAmountRefundedSchema = t.Intersect(
  [
    PaymentAmountNullableSchema,
    t.Object(
      {},
      {
        description:
          'The amount that has been refunded already. Subtract this from the payment amount to calculate the amount still available to refund.',
      },
    ),
  ],
  { description: 'The amount and currency of a payment' },
)

export const PaymentAmountToRefundSchema = t.Intersect(
  [
    PaymentAmountNullableSchema,
    t.Object(
      {},
      {
        description:
          'An amount to refund the payment partially. If this amount is not specified, the payment is refunded fully for the remaining amount.',
      },
    ),
  ],
  { description: 'The amount and currency of a payment' },
)

export const PaymentConsentMaxPaymentAmountSchema = PaymentAmountSchema

export const PaymentConsentPeriodicAlignmentSchema = t.UnionEnum(['CALENDAR', 'CONSENT'], {
  description:
    'Where the payment consent period should start.\n\n`CALENDAR`: line up with a calendar.\n\n`CONSENT`: on the date of consent creation.',
  default: undefined,
})

export const PaymentConsentPeriodicAmountAmountSchema = PaymentAmountSchema

export const PaymentConsentPeriodicIntervalSchema = t.UnionEnum(['DAY', 'WEEK', 'MONTH', 'YEAR'], {
  description: 'Payment consent periodic interval.',
  default: undefined,
})

export const PaymentConsentPeriodicAmountSchema = t.Object(
  {
    alignment: PaymentConsentPeriodicAlignmentSchema,
    amount: PaymentConsentPeriodicAmountAmountSchema,
    interval: PaymentConsentPeriodicIntervalSchema,
  },
  {
    title: 'PaymentConsentPeriodicAmount',
    description: 'Defines consent payments limitations per period.',
  },
)

export const PaymentConsentValidDateTimeSchema = t.Union([
  t.Object(
    {
      from: t.Optional(
        t.Union([
          t.Date({
            description:
              'The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
          }),
          t.Null(),
        ]),
      ),
      to: t.Optional(
        t.Union([
          t.Date({
            description:
              'The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'PaymentConsentValidDateTime',
      description:
        'Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation.',
    },
  ),
  t.Null(),
])

export const PaymentInitiationAddressSchema = t.Union([
  t.Object(
    {
      city: t.String({
        minLength: 1,
        maxLength: 35,
        description: 'The city where the recipient is located. Maximum of 35 characters.',
      }),
      country: t.String({
        minLength: 2,
        maxLength: 2,
        description: 'The ISO 3166-1 alpha-2 country code where the recipient is located.',
      }),
      postal_code: t.String({
        minLength: 1,
        maxLength: 16,
        description: 'The postal code where the recipient is located. Maximum of 16 characters.',
      }),
      street: t.Array(t.String({ minLength: 1 }), {
        minItems: 1,
        description:
          'An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters.',
      }),
    },
    {
      title: 'PaymentInitiationAddress',
      description: 'The optional address of the payment recipient.',
    },
  ),
  t.Null(),
])

export const PaymentInitiationConsentConstraintsSchema = t.Object(
  {
    max_payment_amount: PaymentConsentMaxPaymentAmountSchema,
    periodic_amounts: t.Array(PaymentConsentPeriodicAmountSchema, {
      minItems: 1,
      description: 'A list of amount limitations per period of time.',
    }),
    valid_date_time: t.Optional(PaymentConsentValidDateTimeSchema),
  },
  {
    title: 'PaymentInitiationConsentConstraints',
    description:
      'Limitations that will be applied to payments initiated using the payment consent.',
  },
)

export const PaymentInitiationConsentScopeSchema = t.UnionEnum(['ME_TO_ME', 'EXTERNAL'], {
  title: 'PaymentInitiationConsentScope',
  description:
    "Payment consent scope. Defines possible directions for payments made with the given consent.\n\n`ME_TO_ME`: Allows moving money between accounts owned by the same user.\n\n`EXTERNAL`: Allows initiating payments from the user's account to third parties.",
  default: undefined,
})

export const PaymentInitiationConsentStatusSchema = t.UnionEnum(
  ['UNAUTHORISED', 'AUTHORISED', 'REVOKED', 'REJECTED', 'EXPIRED'],
  {
    description:
      'The status of the payment consent.\n\n`UNAUTHORISED`: Consent created, but requires user authorisation.\n\n`REJECTED`: Consent authorisation was rejected by the user and/or the bank.\n\n`AUTHORISED`: Consent is active and ready to be used.\n\n`REVOKED`: Consent has been revoked and can no longer be used.\n\n`EXPIRED`: Consent is no longer valid.',
    default: undefined,
  },
)

export const PaymentInitiationConsentSchema = t.Object(
  {
    consent_id: t.String({ minLength: 1, description: 'The consent ID.' }),
    constraints: PaymentInitiationConsentConstraintsSchema,
    created_at: t.Date({
      description:
        'Consent creation timestamp, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    recipient_id: t.String({
      minLength: 1,
      description: 'The ID of the recipient the payment consent is for.',
    }),
    reference: t.String({ description: 'A reference for the payment consent.' }),
    scopes: t.Array(PaymentInitiationConsentScopeSchema, {
      description: 'An array of payment consent scopes.',
    }),
    status: PaymentInitiationConsentStatusSchema,
  },
  { description: 'PaymentInitiationConsent defines a payment initiation consent.' },
)

export const PaymentInitiationConsentCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    constraints: PaymentInitiationConsentConstraintsSchema,
    options: t.Optional(ExternalPaymentInitiationConsentOptionsSchema),
    recipient_id: t.String({
      description:
        'The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only.',
    }),
    reference: t.String({
      minLength: 1,
      maxLength: 18,
      description:
        'A reference for the payment consent. This must be an alphanumeric string with at most 18 characters and must not contain any special characters.',
    }),
    scopes: t.Array(PaymentInitiationConsentScopeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'An array of payment consent scopes.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentCreateRequest defines the request schema for `/payment_initiation/consent/create`',
  },
)

export const PaymentInitiationConsentCreateResponseSchema = t.Object(
  {
    consent_id: t.String({ description: 'A unique ID identifying the payment consent.' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationConsentStatusSchema,
  },
  {
    description:
      'PaymentInitiationConsentCreateResponse defines the response schema for `/payment_initiation/consent/create`',
  },
)

export const PaymentInitiationConsentGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    consent_id: t.String({
      description: 'The `consent_id` returned from `/payment_initiation/consent/create`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentGetRequest defines the request schema for `/payment_initiation/consent/get`',
  },
)

export const PaymentInitiationConsentGetResponseSchema = t.Intersect(
  [PaymentInitiationConsentSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationConsentGetResponse defines the response schema for `/payment_initation/consent/get`',
  },
)

export const PaymentInitiationConsentPaymentExecuteRequestSchema = t.Object(
  {
    amount: PaymentAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    consent_id: t.String({ description: 'The consent ID.' }),
    idempotency_key: ConsentPaymentIdempotencyKeySchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentPaymentExecuteRequest defines the request schema for `/payment_initiation/consent/payment/execute`',
  },
)

export const PaymentInitiationPaymentStatusSchema = t.UnionEnum(
  [
    'PAYMENT_STATUS_INPUT_NEEDED',
    'PAYMENT_STATUS_PROCESSING',
    'PAYMENT_STATUS_INITIATED',
    'PAYMENT_STATUS_COMPLETED',
    'PAYMENT_STATUS_INSUFFICIENT_FUNDS',
    'PAYMENT_STATUS_FAILED',
    'PAYMENT_STATUS_BLOCKED',
    'PAYMENT_STATUS_UNKNOWN',
    'PAYMENT_STATUS_EXECUTED',
    'PAYMENT_STATUS_SETTLED',
    'PAYMENT_STATUS_AUTHORISING',
    'PAYMENT_STATUS_CANCELLED',
    'PAYMENT_STATUS_ESTABLISHED',
    'PAYMENT_STATUS_REJECTED',
  ],
  {
    description:
      'The status of the payment.\n\n`PAYMENT_STATUS_INPUT_NEEDED`: This is the initial state of all payments. It indicates that the payment is waiting on user input to continue processing. A payment may re-enter this state later on if further input is needed.\n\n`PAYMENT_STATUS_INITIATED`: The payment has been successfully authorised and accepted by the financial institution but has not been executed.\n\n`PAYMENT_STATUS_INSUFFICIENT_FUNDS`: The payment has failed due to insufficient funds.\n\n`PAYMENT_STATUS_FAILED`: The payment has failed to be initiated. This error is retryable once the root cause is resolved.\n\n`PAYMENT_STATUS_BLOCKED`: The payment has been blocked. This is a retryable error.\n\n`PAYMENT_STATUS_AUTHORISING`: The payment is currently being processed. The payment will automatically exit this state when the financial institution has authorised the transaction.\n\n`PAYMENT_STATUS_CANCELLED`: The payment was cancelled during authorisation.\n\n`PAYMENT_STATUS_EXECUTED`: The payment has been successfully executed and is considered complete.\n\n`PAYMENT_STATUS_SETTLED`: The payment has settled and funds are available for use. Payment settlement can only be guaranteed by using Plaid virtual accounts. A payment will typically settle within seconds to several days, depending on which payment rail is used.\n\n`PAYMENT_STATUS_ESTABLISHED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.\n\n`PAYMENT_STATUS_REJECTED`: The payment was rejected by the financial institution.\n\nDeprecated:\nThese statuses will be removed in a future release.\n\n`PAYMENT_STATUS_UNKNOWN`: The payment status is unknown.\n\n`PAYMENT_STATUS_PROCESSING`: The payment is currently being processed. The payment will automatically exit this state when processing is complete.\n\n`PAYMENT_STATUS_COMPLETED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.',
    default: undefined,
  },
)

export const PaymentInitiationConsentPaymentExecuteResponseSchema = t.Object(
  {
    payment_id: t.String({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentStatusSchema,
  },
  {
    description:
      'PaymentInitiationConsentPaymentExecuteResponse defines the response schema for `/payment_initiation/consent/payment/execute`',
  },
)

export const PaymentInitiationConsentRevokeRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    consent_id: t.String({ description: 'The consent ID.' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationConsentRevokeRequest defines the request schema for `/payment_initiation/consent/revoke`',
  },
)

export const PaymentInitiationConsentRevokeResponseSchema = t.Object(
  { request_id: t.Optional(RequestIDSchema) },
  {
    description:
      'PaymentInitiationConsentRevokeResponse defines the response schema for `/payment_initation/consent/revoke`',
  },
)

export const SenderBACSNullableSchema = t.Union([
  t.Intersect(
    [
      RecipientBACSSchema,
      t.Object(
        {},
        {
          description:
            "The account number and sort code of the sender's account, if specified in the `/payment_initiation/payment/create` call.",
        },
      ),
    ],
    {
      description:
        'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
    },
  ),
  t.Null(),
])

export const PaymentInitiationPaymentSchema = t.Object(
  {
    adjusted_reference: t.Optional(
      t.Union([
        t.String({
          description:
            'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
        }),
        t.Null(),
      ]),
    ),
    adjusted_scheme: t.Optional(PaymentSchemeSchema),
    amount: PaymentAmountSchema,
    amount_refunded: t.Optional(PaymentAmountRefundedSchema),
    bacs: SenderBACSNullableSchema,
    consent_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The payment consent ID that this payment was initiated with. Is present only when payment was initiated using the payment consent.',
        }),
        t.Null(),
      ]),
    ),
    iban: t.Union([
      t.String({
        description:
          'The International Bank Account Number (IBAN) for the sender, if specified in the `/payment_initiation/payment/create` call.',
      }),
      t.Null(),
    ]),
    last_status_update: t.Date({
      description:
        'The date and time of the last time the `status` was updated, in IS0 8601 format',
    }),
    payment_id: t.String({
      description:
        'The ID of the payment. Like all Plaid identifiers, the `payment_id` is case sensitive.',
    }),
    recipient_id: t.String({ description: 'The ID of the recipient' }),
    reference: t.String({ description: 'A reference for the payment.' }),
    refund_details: t.Optional(ExternalPaymentRefundDetailsSchema),
    refund_ids: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Refund IDs associated with the payment.' }),
        t.Null(),
      ]),
    ),
    schedule: t.Optional(ExternalPaymentScheduleGetSchema),
    scheme: t.Optional(PaymentSchemeSchema),
    status: PaymentInitiationPaymentStatusSchema,
    transaction_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The transaction ID that this payment is associated with, if any. This is present only when a payment was initiated using virtual accounts.',
        }),
        t.Null(),
      ]),
    ),
    wallet_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'PaymentInitiationPayment defines a payment initiation payment' },
)

export const PaymentInitiationPaymentCreateRequestSchema = t.Object(
  {
    amount: PaymentAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(ExternalPaymentOptionsSchema),
    recipient_id: t.String({ description: 'The ID of the recipient the payment is for.' }),
    reference: t.String({
      minLength: 1,
      maxLength: 18,
      description:
        'A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them).\nIn order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it.\nBoth the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively.',
    }),
    schedule: t.Optional(ExternalPaymentScheduleRequestSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentCreateRequest defines the request schema for `/payment_initiation/payment/create`',
  },
)

export const PaymentInitiationPaymentCreateStatusSchema = t.Literal('PAYMENT_STATUS_INPUT_NEEDED', {
  description:
    'For a payment returned by this endpoint, there is only one possible value:\n\n`PAYMENT_STATUS_INPUT_NEEDED`: The initial phase of the payment',
})

export const PaymentInitiationPaymentCreateResponseSchema = t.Object(
  {
    payment_id: t.String({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentCreateStatusSchema,
  },
  {
    description:
      'PaymentInitiationPaymentCreateResponse defines the response schema for `/payment_initiation/payment/create`',
  },
)

export const PaymentInitiationPaymentGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    payment_id: t.String({
      description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentGetRequest defines the request schema for `/payment_initiation/payment/get`',
  },
)

export const PaymentInitiationPaymentGetResponseSchema = t.Intersect(
  [PaymentInitiationPaymentSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationPaymentGetResponse defines the response schema for `/payment_initation/payment/get`',
  },
)

export const PaymentInitiationPaymentListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    consent_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The consent ID. If specified, only payments, executed using this consent, will be returned.',
        }),
        t.Null(),
      ]),
    ),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 200,
          description:
            'The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified).',
          default: 10,
        }),
        t.Null(),
      ]),
    ),
    cursor: t.Optional(
      t.Union([
        t.Date({
          description:
            'A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentListRequest defines the request schema for `/payment_initiation/payment/list`',
  },
)

export const PaymentInitiationPaymentListResponseSchema = t.Object(
  {
    next_cursor: t.Union([
      t.Date({
        description:
          'The value that, when used as the optional `cursor` parameter to `/payment_initiation/payment/list`, will return the next unreturned payment as its first payment.',
      }),
      t.Null(),
    ]),
    payments: t.Array(PaymentInitiationPaymentSchema, {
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

export const WalletTransactionIdempotencyKeySchema = t.String({
  minLength: 1,
  maxLength: 128,
  title: 'WalletTransactionIdempotencyKey',
  description:
    'A random key provided by the client, per unique wallet transaction. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a wallet transaction fails due to a network connection error, then after a minimum delay of one minute, you can retry the request with the same idempotency key to guarantee that only a single wallet transaction is created. If the request was successfully processed, it will prevent any transaction that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
})

export const PaymentInitiationPaymentReverseRequestSchema = t.Object(
  {
    amount: t.Optional(PaymentAmountToRefundSchema),
    client_id: t.Optional(APIClientIDSchema),
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    payment_id: t.String({ description: 'The ID of the payment to reverse' }),
    reference: t.String({
      minLength: 6,
      maxLength: 18,
      description:
        'A reference for the refund. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentReverseRequest defines the request schema for `/payment_initiation/payment/reverse`',
  },
)

export const WalletTransactionStatusSchema = t.UnionEnum(
  ['AUTHORISING', 'INITIATED', 'EXECUTED', 'SETTLED', 'BLOCKED', 'FAILED'],
  {
    description:
      'The status of the transaction.\n\n`AUTHORISING`: The transaction is being processed for validation and compliance.\n\n`INITIATED`: The transaction has been initiated and is currently being processed.\n\n`EXECUTED`: The transaction has been successfully executed and is considered complete. This is only applicable for debit transactions.\n\n`SETTLED`: The transaction has settled and funds are available for use. This is only applicable for credit transactions. A transaction will typically settle within seconds to several days, depending on which payment rail is used.\n\n`FAILED`: The transaction failed to process successfully. This is a terminal status.\n\n`BLOCKED`: The transaction has been blocked for violating compliance rules. This is a terminal status.',
    default: undefined,
  },
)

export const PaymentInitiationPaymentReverseResponseSchema = t.Object(
  {
    refund_id: t.String({ description: 'A unique ID identifying the refund' }),
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
  },
  {
    description:
      'PaymentInitiationPaymentReverseResponse defines the response schema for `/payment_initation/payment/reverse`',
  },
)

export const PaymentInitiationPaymentTokenCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    payment_id: t.String({
      description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationPaymentTokenCreateRequest defines the request schema for `/payment_initiation/payment/token/create`',
  },
)

export const PaymentInitiationPaymentTokenCreateResponseSchema = t.Object(
  {
    payment_token: t.String({
      description:
        'A `payment_token` that can be provided to Link initialization to enter the payment initiation flow',
    }),
    payment_token_expiration_time: t.Date({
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

export const PaymentInitiationRecipientSchema = t.Object(
  {
    address: t.Optional(PaymentInitiationAddressSchema),
    bacs: t.Optional(RecipientBACSNullableSchema),
    iban: t.Optional(
      t.Union([
        t.String({
          description: 'The International Bank Account Number (IBAN) for the recipient.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The name of the recipient.' }),
    recipient_id: t.String({ description: 'The ID of the recipient.' }),
  },
  {
    title: 'PaymentInitiationRecipient',
    description: 'PaymentInitiationRecipient defines a payment initiation recipient',
  },
)

export const PaymentInitiationRecipientCreateRequestSchema = t.Object(
  {
    address: t.Optional(PaymentInitiationAddressSchema),
    bacs: t.Optional(RecipientBACSNullableSchema),
    client_id: t.Optional(APIClientIDSchema),
    iban: t.Optional(
      t.Union([
        t.String({
          minLength: 15,
          maxLength: 34,
          description:
            'The International Bank Account Number (IBAN) for the recipient. If BACS data is not provided, an IBAN is required.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      minLength: 1,
      description:
        'The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationRecipientCreateRequest defines the request schema for `/payment_initiation/recipient/create`',
  },
)

export const PaymentInitiationRecipientCreateResponseSchema = t.Object(
  {
    recipient_id: t.String({ description: 'A unique ID identifying the recipient' }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationRecipientCreateResponse defines the response schema for `/payment_initation/recipient/create`',
  },
)

export const PaymentInitiationRecipientGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    recipient_id: t.String({ description: 'The ID of the recipient' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentInitiationRecipientGetRequest defines the request schema for `/payment_initiation/recipient/get`',
  },
)

export const PaymentInitiationRecipientGetResponseSchema = t.Intersect(
  [PaymentInitiationRecipientSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  {
    description:
      'PaymentInitiationRecipientGetResponse defines the response schema for `/payment_initiation/recipient/get`',
  },
)

export const PaymentInitiationRecipientListRequestSchema = t.Object(
  { client_id: t.Optional(APIClientIDSchema), secret: t.Optional(APISecretSchema) },
  {
    description:
      'PaymentInitiationRecipientListRequest defines the request schema for `/payment_initiation/recipient/list`',
  },
)

export const PaymentInitiationRecipientListResponseSchema = t.Object(
  {
    recipients: t.Array(PaymentInitiationRecipientSchema, {
      description: 'An array of payment recipients created for Payment Initiation',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'PaymentInitiationRecipientListResponse defines the response schema for `/payment_initiation/recipient/list`',
  },
)

export const PaymentProfileCreateRequestSchema = t.Object(
  { client_id: t.Optional(APIClientIDSchema), secret: t.Optional(APISecretSchema) },
  {
    description:
      'PaymentProfileCreateRequest defines the request schema for `/payment_profile/create`',
  },
)

export const PaymentProfileTokenSchema = t.String({
  title: 'PaymentProfileToken',
  description:
    'A payment profile token associated with the Payment Profile data that is being requested.',
})

export const PaymentProfileCreateResponseSchema = t.Object(
  { payment_profile_token: PaymentProfileTokenSchema, request_id: RequestIDSchema },
  {
    description:
      'PaymentProfileCreateResponse defines the response schema for `/payment_profile/create`',
  },
)

export const PaymentProfileGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'PaymentProfileGetRequest defines the request schema for `/payment_profile/get`' },
)

export const PaymentProfileStatusSchema = t.UnionEnum(['PENDING', 'READY', 'REMOVED'], {
  description:
    'The status of the given Payment Profile.\n\n`READY`: This Payment Profile is ready to be used to create transfers using `/transfer/authorization/create` and `/transfer/create`.\n\n`PENDING`: This Payment Profile is not ready to be used. You’ll need to call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field to initiate the account linking experience.\n\n`REMOVED`: This Payment Profile has been removed.',
  default: undefined,
})

export const PaymentProfileGetResponseSchema = t.Object(
  {
    created_at: t.Date({
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was created at',
    }),
    deleted_at: t.Union([
      t.Date({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was deleted at. Always `null` if the Payment Profile has not been deleted',
      }),
      t.Null(),
    ]),
    request_id: RequestIDSchema,
    status: PaymentProfileStatusSchema,
    updated_at: t.Date({
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time the given Payment Profile was updated at',
    }),
  },
  {
    description: 'PaymentProfileGetResponse defines the response schema for `/payment_profile/get`',
  },
)

export const PaymentProfileRemoveRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'PaymentProfileRemoveRequest defines the request schema for `/payment_profile/remove`',
  },
)

export const PaymentProfileRemoveResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'PaymentProfileRemoveResponse defines the response schema for `/payment_profile/remove`',
  },
)

export const PaymentStatusUpdateWebhookSchema = t.Object(
  {
    adjusted_reference: t.Optional(
      t.Union([
        t.String({
          description:
            'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
        }),
        t.Null(),
      ]),
    ),
    adjusted_start_date: t.Union([
      t.Date({
        description:
          'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, or if the payment is not a standing order, this field will be `null`.',
      }),
      t.Null(),
    ]),
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    new_payment_status: PaymentInitiationPaymentStatusSchema,
    old_payment_status: PaymentInitiationPaymentStatusSchema,
    original_reference: t.Union([
      t.String({ description: 'The original value of the reference when creating the payment.' }),
      t.Null(),
    ]),
    original_start_date: t.Union([
      t.Date({
        description:
          'The original value of the `start_date` provided during the creation of a standing order. If the payment is not a standing order, this field will be `null`.',
      }),
      t.Null(),
    ]),
    payment_id: t.String({ description: 'The `payment_id` for the payment being updated' }),
    timestamp: t.Date({
      description:
        'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
    }),
    webhook_code: t.String({ description: '`PAYMENT_STATUS_UPDATE`' }),
    webhook_type: t.String({ description: '`PAYMENT_INITIATION`' }),
  },
  {
    title: 'PaymentStatusUpdateWebhook',
    description: 'Fired when the status of a payment has changed.',
  },
)

export const PaystubDeductionSchema = t.Object(
  {
    is_pretax: t.Union([
      t.Boolean({ description: '`true` if the deduction is pre-tax; `false` otherwise.' }),
      t.Null(),
    ]),
    total: t.Union([
      t.Number({ format: 'double', description: 'The amount of the deduction.' }),
      t.Null(),
    ]),
    type: t.Union([
      t.String({
        description:
          'The description of the deduction, as provided on the paystub. For example: `"401(k)"`, `"FICA MED TAX"`.',
      }),
      t.Null(),
    ]),
  },
  { title: 'PaystubDeduction', description: 'Deduction on the paystub' },
)

export const PendingExpirationWebhookSchema = t.Object(
  {
    consent_expiration_time: t.Date({
      description:
        "The date and time at which the Item's access consent will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format",
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`PENDING_EXPIRATION`' }),
    webhook_type: t.String({ description: '`ITEM`' }),
  },
  {
    title: 'PendingExpirationWebhook',
    description:
      'Fired when an Item’s access consent is expiring in 7 days. Some Items have explicit expiration times and we try to relay this when possible to reduce service disruption. This can be resolved by having the user go through Link’s update mode.',
  },
)

export const ProcessorApexProcessorTokenCreateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_id: t.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorApexProcessorTokenCreateRequest defines the request schema for `/processor/apex/processor_token/create`',
  },
)

export const ProcessorTokenSchema = t.String({
  title: 'ProcessorToken',
  description:
    'The processor token obtained from the Plaid integration partner. Processor tokens are in the format: `processor-<environment>-<identifier>`',
})

export const ProcessorAuthGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'ProcessorAuthGetRequest defines the request schema for `/processor/auth/get`' },
)

export const ProcessorNumberSchema = t.Object(
  {
    ach: t.Optional(NumbersACHNullableSchema),
    bacs: t.Optional(NumbersBACSNullableSchema),
    eft: t.Optional(NumbersEFTNullableSchema),
    international: t.Optional(NumbersInternationalNullableSchema),
  },
  {
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `account`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by the `account` for which auth data has been requested, a null value will be returned.',
  },
)

export const ProcessorAuthGetResponseSchema = t.Object(
  { account: AccountBaseSchema, numbers: ProcessorNumberSchema, request_id: RequestIDSchema },
  { description: 'ProcessorAuthGetResponse defines the response schema for `/processor/auth/get`' },
)

export const ProcessorBalanceGetRequestOptionsSchema = t.Object(
  { min_last_updated_datetime: t.Optional(MinLastUpdatedDatetimeSchema) },
  { description: 'An optional object to filter `/processor/balance/get` results.' },
)

export const ProcessorBalanceGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(ProcessorBalanceGetRequestOptionsSchema),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorBalanceGetRequest defines the request schema for `/processor/balance/get`',
  },
)

export const ProcessorBalanceGetResponseSchema = t.Object(
  { account: AccountBaseSchema, request_id: RequestIDSchema },
  {
    description:
      'ProcessorBalanceGetResponse defines the response schema for `/processor/balance/get`',
  },
)

export const ProcessorBankTransferCreateRequestSchema = t.Object(
  {
    ach_class: t.Optional(ACHClassSchema),
    amount: BankTransferAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    custom_tag: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    description: t.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: t.String({
      description: 'The currency of the transfer amount – should be set to "USD".',
    }),
    metadata: t.Optional(BankTransferMetadataSchema),
    network: BankTransferNetworkSchema,
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified.',
        }),
        t.Null(),
      ]),
    ),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  },
  {
    title: 'ProcessorBankTransferCreateRequest',
    description: 'Defines the request schema for `/processor/bank_transfer/create`',
  },
)

export const ProcessorBankTransferCreateResponseSchema = t.Object(
  { bank_transfer: BankTransferSchema, request_id: RequestIDSchema },
  {
    title: 'ProcessorBankTransferCreateResponse',
    description: 'Defines the response schema for `/processor/bank_transfer/create`',
  },
)

export const ProcessorIdentityGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorIdentityGetRequest defines the request schema for `/processor/identity/get`',
  },
)

export const ProcessorIdentityGetResponseSchema = t.Object(
  { account: AccountIdentitySchema, request_id: RequestIDSchema },
  {
    description:
      'ProcessorIdentityGetResponse defines the response schema for `/processor/identity/get`',
  },
)

export const SignalDecisionOutcomeSchema = t.Union([
  t.UnionEnum(['APPROVE', 'REVIEW', 'REJECT', 'TAKE_OTHER_RISK_MEASURES', 'NOT_EVALUATED'], {
    description:
      'The payment decision from the risk assessment.\n\n`APPROVE`: approve the transaction without requiring further actions from your customers. For example, use this field if you are placing a standard hold for all the approved transactions before making funds available to your customers. You should also use this field if you decide to accelerate the fund availability for your customers.\n\n`REVIEW`: the transaction requires manual review\n\n`REJECT`: reject the transaction\n\n`TAKE_OTHER_RISK_MEASURES`: for example, placing a longer hold on funds than those approved transactions or introducing customer frictions such as step-up verification/authentication\n\n`NOT_EVALUATED`: if only logging the Signal results without using them\n\nPossible values:  `APPROVE`, `REVIEW`, `REJECT`, `TAKE_OTHER_RISK_MEASURES`, `NOT_EVALUATED`\n',
    default: undefined,
  }),
  t.Null(),
])

export const SignalPaymentMethodSchema = t.Union([
  t.UnionEnum(
    [
      'SAME_DAY_ACH',
      'NEXT_DAY_ACH',
      'STANDARD_ACH',
      'REAL_TIME_PAYMENTS',
      'DEBIT_CARD',
      'MULTIPLE_PAYMENT_METHODS',
    ],
    {
      description:
        'The payment method to complete the transaction after the risk assessment. It may be different from the default payment method.\n\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n\n`STANDARD_ACH`: standard ACH by NACHA\n\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n\n`DEBIT_CARD`: if the default payment is over debit card networks\n\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\n\nPossible values: `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`\n',
      default: undefined,
    },
  ),
  t.Null(),
])

export const ProcessorSignalDecisionReportRequestSchema = t.Object(
  {
    amount_instantly_available: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
        }),
        t.Null(),
      ]),
    ),
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    days_funds_on_hold: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
        }),
        t.Null(),
      ]),
    ),
    decision_outcome: t.Optional(SignalDecisionOutcomeSchema),
    initiated: t.Boolean({
      description:
        '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    payment_method: t.Optional(SignalPaymentMethodSchema),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'ProcessorSignalDecisionReportRequest',
    description:
      'ProcessorSignalDecisionReportRequest defines the request schema for `/processor/signal/decision/report`',
  },
)

export const ProcessorSignalDecisionReportResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'ProcessorSignalDecisionReportResponse',
    description:
      'ProcessorSignalDecisionReportResponse defines the response schema for `/processor/signal/decision/report`',
  },
)

export const SignalDeviceSchema = t.Object(
  {
    ip_address: t.Optional(
      t.Union([
        t.String({ description: 'The IP address of the device that initiated the transaction' }),
        t.Null(),
      ]),
    ),
    user_agent: t.Optional(
      t.Union([
        t.String({
          description:
            'The user agent of the device that initiated the transaction (e.g. "Mozilla/5.0")',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'SignalEvaluateDevice', description: "Details about the end user's device" },
)

export const SignalPersonNameSchema = t.Union([
  t.Object(
    {
      family_name: t.Optional(
        t.Union([t.String({ description: "The user's family name / surname" }), t.Null()]),
      ),
      given_name: t.Optional(
        t.Union([
          t.String({
            description:
              "The user's given name. If the user has a one-word name, it should be provided in this field.",
          }),
          t.Null(),
        ]),
      ),
      middle_name: t.Optional(
        t.Union([t.String({ description: "The user's middle name" }), t.Null()]),
      ),
      prefix: t.Optional(
        t.Union([t.String({ description: 'The user\'s name prefix (e.g. "Mr.")' }), t.Null()]),
      ),
      suffix: t.Optional(
        t.Union([t.String({ description: 'The user\'s name suffix (e.g. "II")' }), t.Null()]),
      ),
    },
    { title: 'SignalPersonName', description: "The user's legal name" },
  ),
  t.Null(),
])

export const SignalUserSchema = t.Object(
  {
    address: t.Optional(SignalAddressDataSchema),
    email_address: t.Optional(
      t.Union([t.String({ description: "The user's email address." }), t.Null()]),
    ),
    name: t.Optional(SignalPersonNameSchema),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567"',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'SignalUser',
    description:
      'Details about the end user initiating the transaction (i.e., the account holder).',
  },
)

export const ProcessorSignalEvaluateRequestSchema = t.Object(
  {
    amount: t.Number({
      format: 'double',
      description: 'The transaction amount, in USD (e.g. `102.05`)',
    }),
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    }),
    client_user_id: t.Optional(
      t.String({
        maxLength: 36,
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      }),
    ),
    default_payment_method: t.Optional(
      t.Union([
        t.String({
          description:
            'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
        }),
        t.Null(),
      ]),
    ),
    device: t.Optional(SignalDeviceSchema),
    is_recurring: t.Optional(
      t.Union([
        t.Boolean({
          description:
            '**true** if the ACH transaction is a recurring transaction; **false** otherwise ',
        }),
        t.Null(),
      ]),
    ),
    processor_token: ProcessorTokenSchema,
    secret: t.Optional(APISecretSchema),
    user: t.Optional(SignalUserSchema),
    user_present: t.Optional(
      t.Union([
        t.Boolean({
          description:
            '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'ProcessorSignalEvaluateRequest',
    description:
      'ProcessorSignalEvaluateRequest defines the request schema for `/processor/signal/evaluate`',
  },
)

export const SignalEvaluateCoreAttributesSchema = t.Object(
  {
    address_change_count_28d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's addresses on file have changed over the past 28 days",
        }),
        t.Null(),
      ]),
    ),
    address_change_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's addresses on file have changed over the past 90 days",
        }),
        t.Null(),
      ]),
    ),
    available_balance: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Available balance, as of the `balance_last_updated` time. The available balance is the current balance less any outstanding holds or debits that have not yet posted to the account.',
        }),
        t.Null(),
      ]),
    ),
    balance_last_updated: t.Optional(
      t.Union([
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the balance for the given account has been updated.',
        }),
        t.Null(),
      ]),
    ),
    credit_transactions_count_10d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of credit (inflow) transactions over the past 10 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    credit_transactions_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of credit (inflow) transactions over the past 30 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    credit_transactions_count_60d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of credit (inflow) transactions over the past 60 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    credit_transactions_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of credit (inflow) transactions over the past 90 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    current_balance: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Current balance, as of the `balance_last_updated` time. The current balance is the total amount of funds in the account.',
        }),
        t.Null(),
      ]),
    ),
    days_since_first_plaid_connection: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of days since the first time the Item was connected to an application via Plaid',
        }),
        t.Null(),
      ]),
    ),
    days_with_negative_balance_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of days within the past 90 days when the account that will be debited had a negative end-of-day available balance',
        }),
        t.Null(),
      ]),
    ),
    debit_transactions_count_10d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of debit (outflow) transactions over the past 10 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    debit_transactions_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of debit (outflow) transactions over the past 30 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    debit_transactions_count_60d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of debit (outflow) transactions over the past 60 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    debit_transactions_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of debit (outflow) transactions over the past 90 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    email_change_count_28d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's email addresses on file have changed over the past 28 days",
        }),
        t.Null(),
      ]),
    ),
    email_change_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's email addresses on file have changed over the past 90 days",
        }),
        t.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
        }),
        t.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_3d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
        }),
        t.Null(),
      ]),
    ),
    failed_plaid_non_oauth_authentication_attempts_count_7d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
        }),
        t.Null(),
      ]),
    ),
    is_savings_or_money_market_account: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Indicates if the ACH transaction funding account is a savings/money market account',
        }),
        t.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 30 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_60d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 60 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_7d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 7 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    nsf_overdraft_transactions_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 90 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    p10_eod_balance_30d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 10th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p10_eod_balance_31d_to_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 10th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p10_eod_balance_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 10th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p10_eod_balance_61d_to_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 10th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p10_eod_balance_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 10th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_credit_transactions_amount_28d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_debit_transactions_amount_28d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_eod_balance_30d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_eod_balance_31d_to_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_eod_balance_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_eod_balance_61d_to_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p50_eod_balance_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 50th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p90_eod_balance_30d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 90th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p90_eod_balance_31d_to_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 90th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p90_eod_balance_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 90th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p90_eod_balance_61d_to_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 90th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p90_eod_balance_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 90th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p95_credit_transactions_amount_28d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 95th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    p95_debit_transactions_amount_28d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The 95th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    phone_change_count_28d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's phone numbers on file have changed over the past 28 days",
        }),
        t.Null(),
      ]),
    ),
    phone_change_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of times the account's phone numbers on file have changed over the past 90 days",
        }),
        t.Null(),
      ]),
    ),
    plaid_connections_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of times the Item has been connected to applications via Plaid over the past 30 days',
        }),
        t.Null(),
      ]),
    ),
    plaid_connections_count_7d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of times the Item has been connected to applications via Plaid over the past 7 days',
        }),
        t.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
        }),
        t.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_3d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
        }),
        t.Null(),
      ]),
    ),
    plaid_non_oauth_authentication_attempts_count_7d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
        }),
        t.Null(),
      ]),
    ),
    total_credit_transactions_amount_10d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total credit (inflow) transaction amount over the past 10 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_credit_transactions_amount_30d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total credit (inflow) transaction amount over the past 30 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_credit_transactions_amount_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total credit (inflow) transaction amount over the past 60 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_credit_transactions_amount_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total credit (inflow) transaction amount over the past 90 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_debit_transactions_amount_10d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total debit (outflow) transaction amount over the past 10 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_debit_transactions_amount_30d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total debit (outflow) transaction amount over the past 30 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_debit_transactions_amount_60d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total debit (outflow) transaction amount over the past 60 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_debit_transactions_amount_90d: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The total debit (outflow) transaction amount over the past 90 days from the account that will be debited',
        }),
        t.Null(),
      ]),
    ),
    total_plaid_connections_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The total number of times the Item has been connected to applications via Plaid',
        }),
        t.Null(),
      ]),
    ),
    transactions_last_updated: t.Optional(
      t.Union([
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the transactions for the given account have been updated.',
        }),
        t.Null(),
      ]),
    ),
    unauthorized_transactions_count_30d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 30 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    unauthorized_transactions_count_60d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 60 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    unauthorized_transactions_count_7d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 7 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
    unauthorized_transactions_count_90d: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 90 days from the account that will be debited.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'SignalEvaluateCoreAttributes',
    description:
      'The core attributes object contains additional data that can be used to assess the ACH return risk. Examples of data include:\n\n`days_since_first_plaid_connection`: The number of days since the first time the Item was connected to an application via Plaid\n`plaid_connections_count_7d`: The number of times the Item has been connected to applications via Plaid over the past 7 days\n`plaid_connections_count_30d`: The number of times the Item has been connected to applications via Plaid over the past 30 days\n`total_plaid_connections_count`: The number of times the Item has been connected to applications via Plaid\n`is_savings_or_money_market_account`: Indicates whether the ACH transaction funding account is a savings/money market account\n\nFor the full list and detailed documentation of core attributes available, or to request that core attributes not be returned, contact Sales or your Plaid account manager',
  },
)

export const SignalScoresSchema = t.Object(
  {
    bank_initiated_return_risk: t.Optional(BankInitiatedReturnRiskSchema),
    customer_initiated_return_risk: t.Optional(CustomerInitiatedReturnRiskSchema),
  },
  {
    title: 'SignalEvaluateScores',
    description: 'Risk scoring details broken down by risk category.',
  },
)

export const ProcessorSignalEvaluateResponseSchema = t.Object(
  {
    core_attributes: t.Optional(SignalEvaluateCoreAttributesSchema),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  },
  {
    title: 'ProcessorSignalEvaluateResponse',
    description:
      'ProcessorSignalEvaluateResponse defines the response schema for `/processor/signal/evaluate`',
  },
)

export const ProcessorSignalReturnReportRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate`',
    }),
    processor_token: ProcessorTokenSchema,
    return_code: t.String({
      description:
        'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    returned_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'ProcessorSignalReturnReportRequest',
    description:
      'ProcessorSignalReturnReportRequest defines the request schema for `/processor/signal/return/report`',
  },
)

export const ProcessorSignalReturnReportResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'ProcessorSignalReturnReportResponse',
    description:
      'ProcessorSignalReturnReportResponse defines the response schema for `/processor/signal/return/report`',
  },
)

export const ProcessorStripeBankAccountTokenCreateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_id: t.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorStripeBankAccountTokenCreateRequest defines the request schema for `/processor/stripe/bank_account/create`',
  },
)

export const ProcessorStripeBankAccountTokenCreateResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    stripe_bank_account_token: t.String({
      description: 'A token that can be sent to Stripe for use in making API calls to Plaid',
    }),
  },
  {
    description:
      'ProcessorStripeBankAccountTokenCreateResponse defines the response schema for `/processor/stripe/bank_account/create`',
  },
)

export const ProcessorTokenCreateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_id: t.String({
      description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
    }),
    client_id: t.Optional(APIClientIDSchema),
    processor: t.UnionEnum(
      [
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
      ],
      { description: 'The processor you are integrating with.', default: undefined },
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'ProcessorTokenCreateRequest defines the request schema for `/processor/token/create`',
  },
)

export const ProcessorTokenCreateResponseSchema = t.Object(
  {
    processor_token: t.String({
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

export const RecaptchaRequiredErrorSchema = t.Object(
  {
    common_causes: t.String({
      description:
        "Plaid's fraud system detects abusive traffic and considers a variety of parameters throughout Item creation requests. When a request is considered risky or possibly fraudulent, Link presents a reCAPTCHA for the user to solve.",
    }),
    display_message: t.String(),
    error_code: t.String({ description: 'RECAPTCHA_REQUIRED' }),
    error_type: t.String({ description: 'RECAPTCHA_ERROR' }),
    http_code: t.String({ description: '400' }),
    link_user_experience: t.String({
      description:
        "Your user will be prompted to solve a Google reCAPTCHA challenge in the Link Recaptcha pane. If they solve the challenge successfully, the user's request is resubmitted and they are directed to the next Item creation step.",
    }),
    troubleshooting_steps: t.String({
      description:
        'Link will automatically guide your user through reCAPTCHA verification. As a general rule, we recommend instrumenting basic fraud monitoring to detect and protect your website from spam and abuse.\n\nIf your user cannot verify their session, please submit a Support ticket with the following identifiers: `link_session_id` or `request_id`',
    }),
  },
  {
    title: 'Recaptcha_RequiredError',
    description:
      "The request was flagged by Plaid's fraud system, and requires additional verification to ensure they are not a bot.",
  },
)

export const RecurringTransferIDSchema = t.String({
  title: 'RecurringTransferID',
  description: 'Plaid’s unique identifier for a recurring transfer.',
})

export const RecurringCancelledWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    webhook_code: t.String({ description: '`RECURRING_CANCELLED`' }),
    webhook_type: t.String({ description: '`TRANSFER`' }),
  },
  {
    title: 'RecurringCancelledWebhook',
    description: 'Fired when a recurring transfer is cancelled by Plaid.',
  },
)

export const TransferIDSchema = t.String({
  title: 'TransferID',
  description: 'Plaid’s unique identifier for a transfer.',
})

export const RecurringNewTransferWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    transfer_id: TransferIDSchema,
    webhook_code: t.String({ description: '`RECURRING_NEW_TRANSFER`' }),
    webhook_type: t.String({ description: '`TRANSFER`' }),
  },
  {
    title: 'RecurringNewTransferWebhook',
    description: 'Fired when a new transfer of a recurring transfer is originated.',
  },
)

export const RecurringTransactionFrequencySchema = t.UnionEnum(
  ['UNKNOWN', 'WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY'],
  {
    title: 'RecurringTransactionFrequency',
    description:
      'Describes the frequency of the transaction stream.\n\n`WEEKLY`: Assigned to a transaction stream that occurs approximately every week.\n\n`BIWEEKLY`: Assigned to a transaction stream that occurs approximately every 2 weeks.\n\n`SEMI_MONTHLY`: Assigned to a transaction stream that occurs approximately twice per month. This frequency is typically seen for inflow transaction streams.\n\n`MONTHLY`: Assigned to a transaction stream that occurs approximately every month.\n\n`UNKNOWN`: Assigned to a transaction stream that does not fit any of the pre-defined frequencies.',
    default: undefined,
  },
)

export const RecurringTransactionsUpdateWebhookSchema = t.Object(
  {
    account_ids: t.Array(t.String(), {
      description:
        'A list of `account_ids` for accounts that have new or updated recurring transactions data.',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`RECURRING_TRANSACTIONS_UPDATE`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'RecurringTransactionsUpdateWebhook',
    description:
      'Fired when recurring transactions data is updated. This includes when a new recurring stream is detected or when a new transaction is added to an existing recurring stream. The `RECURRING_TRANSACTIONS_UPDATE` webhook will also fire when one or more attributes of the recurring stream changes, which is usually a result of the addition, update, or removal of transactions to the stream.\n\nAfter receipt of this webhook, the updated data can be fetched from `/transactions/recurring/get`.',
  },
)

export const TransferAmountSchema = t.String({
  title: 'TransferAmount',
  description:
    'The amount of the transfer (decimal string with two digits of precision e.g. "10.00").',
})

export const TransferFundingAccountIDResponseSchema = t.String({
  description:
    'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited.',
})

export const TransferNetworkSchema = t.UnionEnum(['ach', 'same-day-ach', 'rtp'], {
  title: 'TransferNetwork',
  description:
    'The network or rails used for the transfer.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  default: undefined,
})

export const TransferScheduleIntervalCountSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'TransferScheduleIntervalCount',
  description:
    'The number of recurring `interval_units` between originations. The recurring interval(before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`.\nFor instance, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week` and `interval_count` = 2.',
})

export const TransferScheduleIntervalUnitSchema = t.UnionEnum(['week', 'month'], {
  title: 'TransferScheduleIntervalUnit',
  description: 'The unit of the recurring interval.',
  default: undefined,
})

export const TransferRecurringScheduleSchema = t.Object(
  {
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`.\nIf the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/transfer/recurring/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
        }),
        t.Null(),
      ]),
    ),
    interval_count: TransferScheduleIntervalCountSchema,
    interval_execution_day: t.Integer({
      maximum: 9007199254740991,
      description:
        'The day of the interval on which to schedule the transfer.\n\nIf the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday).\n\nIf the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the transfer on. Integers from 1 to 28 can be used to make a transfer on that day of the month. Negative integers from -1 to -5 can be used to make a transfer relative to the end of the month. To make a transfer on the last day of the month, use -1; to make the transfer on the second-to-last day, use -2, and so on.\n\nThe transfer will be originated on next available banking day if the designated day is a non banking day.',
    }),
    interval_unit: TransferScheduleIntervalUnitSchema,
    start_date: t.Date({
      description:
        'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/transfer/recurring/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
    }),
  },
  {
    title: 'TransferRecurringSchedule',
    description: 'The schedule that the recurring transfer will be executed on.',
  },
)

export const TransferRecurringStatusSchema = t.UnionEnum(['active', 'cancelled', 'expired'], {
  title: 'TransferRecurringStatus',
  description:
    'The status of the recurring transfer.\n\n`active`: The recurring transfer is currently active.\n`cancelled`: The recurring transfer was cancelled by the client or Plaid.\n`expired`: The recurring transfer has completed all originations according to its recurring schedule.',
  default: undefined,
})

export const TransferTypeSchema = t.UnionEnum(['debit', 'credit'], {
  title: 'TransferType',
  description:
    'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  default: undefined,
})

export const TransferUserAddressInResponseSchema = t.Union([
  t.Object(
    {
      city: t.Union([t.String({ description: 'Ex. "San Francisco"' }), t.Null()]),
      country: t.Union([
        t.String({ description: 'A two-letter country code (e.g., "US").' }),
        t.Null(),
      ]),
      postal_code: t.Union([
        t.String({ description: 'The postal code (e.g., "94103").' }),
        t.Null(),
      ]),
      region: t.Union([t.String({ description: 'The state or province (e.g., "CA").' }), t.Null()]),
      street: t.Union([
        t.String({ description: 'The street number and name (i.e., "100 Market St.").' }),
        t.Null(),
      ]),
    },
    {
      title: 'TransferUserAddressInResponse',
      description: 'The address associated with the account holder.',
    },
  ),
  t.Null(),
])

export const TransferUserInResponseSchema = t.Object(
  {
    address: TransferUserAddressInResponseSchema,
    email_address: t.Union([t.String({ description: "The user's email address." }), t.Null()]),
    legal_name: t.String({ description: "The user's legal name." }),
    phone_number: t.Union([t.String({ description: "The user's phone number." }), t.Null()]),
  },
  {
    title: 'TransferUserInResponse',
    description: 'The legal name and other information for the account holder.',
  },
)

export const RecurringTransferSchema = t.Object(
  {
    account_id: t.String({
      description:
        'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
    }),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    created: t.Date({
      description:
        'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    description: t.String({ description: 'The description of the recurring transfer.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    network: TransferNetworkSchema,
    next_origination_date: t.Date({
      description:
        'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n\nThe next transfer origination date after bank holiday adjustment.',
    }),
    origination_account_id: t.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
      deprecated: true,
    }),
    recurring_transfer_id: RecurringTransferIDSchema,
    schedule: TransferRecurringScheduleSchema,
    status: TransferRecurringStatusSchema,
    test_clock_id: t.Optional(
      t.Union([t.String({ description: 'Plaid’s unique identifier for a test clock.' }), t.Null()]),
    ),
    transfer_ids: t.Array(TransferIDSchema),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  },
  {
    title: 'RecurringTransfer',
    description: 'Represents a recurring transfer within the Transfers API.',
  },
)

export const RecurringTransferNullableSchema = t.Intersect(
  [RecurringTransferSchema, t.Union([t.Object({}), t.Null()])],
  {
    title: 'RecurringTransferNullable',
    description: 'Represents a recurring transfer within the Transfers API.',
  },
)

export const TransferAuthorizationDecisionSchema = t.UnionEnum(['approved', 'declined'], {
  description:
    "\nA decision regarding the proposed transfer.\n\n`approved` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`declined` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  default: undefined,
})

export const TransferAuthorizationDecisionRationaleCodeSchema = t.UnionEnum(
  [
    'NSF',
    'RISK',
    'TRANSFER_LIMIT_REACHED',
    'MANUALLY_VERIFIED_ITEM',
    'ITEM_LOGIN_REQUIRED',
    'PAYMENT_PROFILE_LOGIN_REQUIRED',
    'ERROR',
    'MIGRATED_ACCOUNT_ITEM',
  ],
  {
    description:
      'A code representing the rationale for approving or declining the proposed transfer. Possible values are:\n\n`MANUALLY_VERIFIED_ITEM` – Item created via same-day micro deposits, limited information available. Plaid will offer `approved` as a transaction decision.\n\n`ITEM_LOGIN_REQUIRED` – Unable to collect the account information due to Item staleness. Can be rectified using Link in update mode. Plaid will offer `approved` as a transaction decision.\n\n`PAYMENT_PROFILE_LOGIN_REQUIRED` - Unable to collect the account information due to invalid login when using Payment Profiles. Can be rectified using update mode for Payment Profile. Plaid will offer `approved` as a transaction decision.\n\n`ERROR` – Unable to collect the account information due to an error. Plaid will offer `approved` as a transaction decision.\n\n`NSF` – Transaction likely to result in a return due to insufficient funds. Plaid will offer `declined` as a transaction decision.\n\n`RISK` - Transaction is high-risk. Plaid will offer `declined` as a transaction decision.\n\n`TRANSFER_LIMIT_REACHED` - One or several transfer limits are reached, e.g. monthly transfer limit. Plaid will offer `declined` as a transaction decision.\n\n`MIGRATED_ACCOUNT_ITEM` - Item created via `/transfer/account_migration` endpoint, limited information available. Plaid will offer `approved` as a transaction decision.',
    default: undefined,
  },
)

export const RecurringTransferSkippedWebhookSchema = t.Object(
  {
    authorization_decision: TransferAuthorizationDecisionSchema,
    authorization_decision_rationale_code: t.Optional(
      TransferAuthorizationDecisionRationaleCodeSchema,
    ),
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    skipped_origination_date: t.Date({
      description:
        'The planned date on which Plaid is unable to originate a new ACH transaction of the recurring transfer. This will be of the form YYYY-MM-DD.',
    }),
    webhook_code: t.String({ description: '`RECURRING_TRANSFER_SKIPPED`' }),
    webhook_type: t.String({ description: '`TRANSFER`' }),
  },
  {
    title: 'RecurringTransferSkippedWebhook',
    description:
      'Fired when Plaid is unable to originate a new ACH transaction of the recurring transfer on the planned date.',
  },
)

export const RemovedTransactionSchema = t.Object(
  { transaction_id: t.Optional(t.String({ description: 'The ID of the removed transaction.' })) },
  { title: 'RemovedTransaction', description: 'A representation of a removed transaction' },
)

export const SandboxBankTransferFireWebhookRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    webhook: t.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  {
    title: 'SandboxBankTransferFireWebhookRequest',
    description: 'Defines the request schema for `/sandbox/bank_transfer/fire_webhook`',
  },
)

export const SandboxBankTransferFireWebhookResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxBankTransferFireWebhookResponse',
    description: 'Defines the response schema for `/sandbox/bank_transfer/fire_webhook`',
  },
)

export const SandboxBankTransferSimulateRequestSchema = t.Object(
  {
    bank_transfer_id: BankTransferIDSchema,
    client_id: t.Optional(APIClientIDSchema),
    event_type: t.String({
      description:
        'The asynchronous event to be simulated. May be: `posted`, `failed`, or `reversed`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `reversed`\n',
    }),
    failure_reason: t.Optional(BankTransferFailureSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'SandboxBankTransferSimulateRequest',
    description: 'Defines the request schema for `/sandbox/bank_transfer/simulate`',
  },
)

export const SandboxBankTransferSimulateResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxBankTransferSimulateResponse',
    description: 'Defines the response schema for `/sandbox/bank_transfer/simulate`',
  },
)

export const SandboxIncomeFireWebhookRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    item_id: t.String({ description: 'The Item ID associated with the verification.' }),
    secret: t.Optional(APISecretSchema),
    user_id: t.Optional(UserIdSchema),
    verification_status: t.UnionEnum(
      [
        'VERIFICATION_STATUS_PROCESSING_COMPLETE',
        'VERIFICATION_STATUS_PROCESSING_FAILED',
        'VERIFICATION_STATUS_PENDING_APPROVAL',
      ],
      {
        description:
          '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
        default: undefined,
      },
    ),
    webhook: t.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  {
    title: 'SandboxIncomeFireWebhookRequest',
    description:
      'SandboxIncomeFireWebhookRequest defines the request schema for `/sandbox/income/fire_webhook`',
  },
)

export const SandboxIncomeFireWebhookResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxIncomeFireWebhookResponse',
    description:
      'SandboxIncomeFireWebhookResponse defines the response schema for `/sandbox/income/fire_webhook`',
  },
)

export const WebhookTypeSchema = t.UnionEnum(
  ['AUTH', 'HOLDINGS', 'INVESTMENTS_TRANSACTIONS', 'ITEM', 'LIABILITIES', 'TRANSACTIONS'],
  { description: 'The webhook types that can be fired by this test endpoint.', default: undefined },
)

export const SandboxItemFireWebhookRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    webhook_code: t.UnionEnum(
      [
        'DEFAULT_UPDATE',
        'NEW_ACCOUNTS_AVAILABLE',
        'AUTH_DATA_UPDATE',
        'RECURRING_TRANSACTIONS_UPDATE',
        'SYNC_UPDATES_AVAILABLE',
      ],
      {
        description: 'The webhook codes that can be fired by this test endpoint.',
        default: undefined,
      },
    ),
    webhook_type: t.Optional(WebhookTypeSchema),
  },
  {
    description:
      'SandboxItemFireWebhookRequest defines the request schema for `/sandbox/item/fire_webhook`',
  },
)

export const SandboxItemFireWebhookResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    webhook_fired: t.Boolean({
      description: 'Value is `true`  if the test` webhook_code`  was successfully fired.',
    }),
  },
  {
    description:
      'SandboxItemFireWebhookResponse defines the response schema for `/sandbox/item/fire_webhook`',
  },
)

export const SandboxItemResetLoginRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxItemResetLoginRequest defines the request schema for `/sandbox/item/reset_login`',
  },
)

export const SandboxItemResetLoginResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    reset_login: t.Boolean({ description: '`true` if the call succeeded' }),
  },
  {
    description:
      'SandboxItemResetLoginResponse defines the response schema for `/sandbox/item/reset_login`',
  },
)

export const SandboxItemSetVerificationStatusRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_id: t.String({
      description: 'The `account_id` of the account whose verification status is to be modified',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    verification_status: t.UnionEnum(['automatically_verified', 'verification_expired'], {
      description: 'The verification status to set the account to.',
      default: undefined,
    }),
  },
  {
    description:
      'SandboxItemSetVerificationStatusRequest defines the request schema for `/sandbox/item/set_verification_status`',
  },
)

export const SandboxItemSetVerificationStatusResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'SandboxItemSetVerificationStatusResponse defines the response schema for `/sandbox/item/set_verification_status`',
  },
)

export const SandboxOauthSelectAccountsRequestSchema = t.Object(
  { accounts: t.Array(t.String()), oauth_state_id: t.String() },
  {
    title: 'SandboxOauthSelectAccountsRequest',
    description: 'Defines the request schema for `sandbox/oauth/select_accounts`',
  },
)

export const SandboxOauthSelectAccountsResponseSchema = t.Object(
  {},
  {
    title: 'SandboxOauthSelectAccountsResponse',
    description: 'Defines the response schema for `/sandbox/oauth/select_accounts`',
  },
)

export const SandboxOverridePasswordSchema = t.Union([
  t.String({
    description:
      'Test password to use for the creation of the Sandbox Item. Default value is `pass_good`.',
    default: 'pass_good',
  }),
  t.Null(),
])

export const SandboxOverrideUsernameSchema = t.Union([
  t.String({
    description:
      'Test username to use for the creation of the Sandbox Item. Default value is `user_good`.',
    default: 'user_good',
  }),
  t.Null(),
])

export const SandboxPaymentProfileResetLoginRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxPaymentProfileResetLoginRequest defines the request schema for `/sandbox/payment_profile/reset_login`',
  },
)

export const SandboxPaymentProfileResetLoginResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    reset_login: t.Boolean({ description: '`true` if the call succeeded' }),
  },
  {
    description:
      'SandboxPaymentProfileResetLoginResponse defines the response schema for `/sandbox/payment_profile/reset_login`',
  },
)

export const SandboxProcessorTokenCreateRequestOptionsSchema = t.Object(
  {
    override_password: t.Optional(SandboxOverridePasswordSchema),
    override_username: t.Optional(SandboxOverrideUsernameSchema),
  },
  {
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  },
)

export const SandboxProcessorTokenCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    institution_id: t.String({
      description: 'The ID of the institution the Item will be associated with',
    }),
    options: t.Optional(SandboxProcessorTokenCreateRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'SandboxProcessorTokenCreateRequest defines the request schema for `/sandbox/processor_token/create`',
  },
)

export const SandboxProcessorTokenCreateResponseSchema = t.Object(
  {
    processor_token: t.String({
      description: 'A processor token that can be used to call the `/processor/` endpoints.',
    }),
    request_id: RequestIDSchema,
  },
  {
    description:
      'SandboxProcessorTokenCreateResponse defines the response schema for `/sandbox/processor_token/create`',
  },
)

export const SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema = t.Object(
  {
    days_requested: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of days of data to request for the Bank Income product',
      }),
    ),
  },
  {
    description:
      'Specifies options for Bank Income. This field is required if `income_verification` is included in the `initial_products` array and `bank` is specified in `income_source_types`.',
  },
)

export const SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema = t.Object(
  {
    bank_income: t.Optional(SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema),
    income_source_types: t.Optional(
      t.Array(IncomeVerificationSourceTypeSchema, {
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

export const SandboxPublicTokenCreateRequestOptionsTransactionsSchema = t.Object(
  {
    end_date: t.Optional(
      t.Date({
        description:
          'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
    ),
    start_date: t.Optional(
      t.Date({
        description:
          'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
    ),
  },
  {
    title: 'SandboxPublicTokenCreateRequestOptionsTransactions',
    description: 'An optional set of parameters corresponding to transactions options.',
  },
)

export const SandboxPublicTokenCreateRequestOptionsSchema = t.Object(
  {
    income_verification: t.Optional(SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema),
    override_password: t.Optional(SandboxOverridePasswordSchema),
    override_username: t.Optional(SandboxOverrideUsernameSchema),
    transactions: t.Optional(SandboxPublicTokenCreateRequestOptionsTransactionsSchema),
    webhook: t.Optional(
      t.String({ description: 'Specify a webhook to associate with the new Item.' }),
    ),
  },
  {
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  },
)

export const SandboxPublicTokenCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    initial_products: t.Array(ProductsSchema, {
      minItems: 1,
      description:
        'The products to initially pull for the Item. May be any products that the specified `institution_id`  supports. This array may not be empty.',
    }),
    institution_id: t.String({
      description: 'The ID of the institution the Item will be associated with',
    }),
    options: t.Optional(SandboxPublicTokenCreateRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    user_token: t.Optional(UserTokenSchema),
  },
  {
    description:
      'SandboxPublicTokenCreateRequest defines the request schema for `/sandbox/public_token/create`',
  },
)

export const SandboxPublicTokenCreateResponseSchema = t.Object(
  {
    public_token: t.String({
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

export const SandboxTransferFireWebhookRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    webhook: t.String({ description: 'The URL to which the webhook should be sent.' }),
  },
  {
    title: 'SandboxTransferFireWebhookRequest',
    description: 'Defines the request schema for `/sandbox/transfer/fire_webhook`',
  },
)

export const SandboxTransferFireWebhookResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxTransferFireWebhookResponse',
    description: 'Defines the response schema for `/sandbox/transfer/fire_webhook`',
  },
)

export const SandboxTransferRepaymentSimulateRequestSchema = t.Object(
  { client_id: t.Optional(APIClientIDSchema), secret: t.Optional(APISecretSchema) },
  {
    title: 'SandboxTransferRepaymentSimulateRequest',
    description: 'Defines the request schema for `/sandbox/transfer/repayment/simulate`',
  },
)

export const SandboxTransferRepaymentSimulateResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxTransferSimulateResponse',
    description: 'Defines the response schema for `/sandbox/transfer/repayment/simulate`',
  },
)

export const TransferFailureSchema = t.Union([
  t.Object(
    {
      ach_return_code: t.Optional(
        t.Union([
          t.String({
            description:
              'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `returned`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes).',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.String({
          description: 'A human-readable description of the reason for the failure or reversal.',
        }),
      ),
    },
    {
      title: 'TransferFailure',
      description:
        'The failure reason if the event type for a transfer is `"failed"` or `"returned"`. Null value otherwise.',
    },
  ),
  t.Null(),
])

export const SandboxTransferSimulateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    event_type: t.String({
      description:
        'The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, or `returned`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `returned`\n\n`posted` --> `settled`\n',
    }),
    failure_reason: t.Optional(TransferFailureSchema),
    secret: t.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  {
    title: 'SandboxTransferSimulateRequest',
    description: 'Defines the request schema for `/sandbox/transfer/simulate`',
  },
)

export const SandboxTransferSimulateResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxTransferSimulateResponse',
    description: 'Defines the response schema for `/sandbox/transfer/simulate`',
  },
)

export const SandboxTransferSweepSimulateRequestSchema = t.Object(
  { client_id: t.Optional(APIClientIDSchema), secret: t.Optional(APISecretSchema) },
  {
    title: 'SandboxTransferSweepSimulateRequest',
    description: 'Defines the request schema for `/sandbox/transfer/sweep/simulate`',
  },
)

export const TransferSweepSchema = t.Object(
  {
    amount: t.String({
      description:
        'Signed decimal amount of the sweep as it appears on your sweep account ledger (e.g. "-10.00")\n\nIf amount is not present, the sweep was net-settled to zero and outstanding debits and credits between the sweep account and Plaid are balanced.',
    }),
    created: t.Date({ description: 'The datetime when the sweep occurred, in RFC 3339 format.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: t.String({ description: 'Identifier of the sweep.' }),
    iso_currency_code: t.String({ description: 'The currency of the sweep, e.g. "USD".' }),
    settled: t.Union([
      t.Date({ description: 'The date when the sweep settled, in the YYYY-MM-DD format.' }),
      t.Null(),
    ]),
  },
  {
    title: 'TransferSweep',
    description:
      'Describes a sweep of funds to / from the sweep account.\n\nA sweep is associated with many sweep events (events of type `swept` or `return_swept`) which can be retrieved by invoking the `/transfer/event/list` endpoint with the corresponding `sweep_id`.\n\n`swept` events occur when the transfer amount is credited or debited from your sweep account, depending on the `type` of the transfer. `return_swept` events occur when a transfer is returned and Plaid undoes the credit or debit.\n\nThe total sum of the `swept` and `return_swept` events is equal to the `amount` of the sweep Plaid creates and matches the amount of the entry on your sweep account ledger.',
  },
)

export const SimulatedTransferSweepSchema = t.Intersect(
  [TransferSweepSchema, t.Union([t.Object({}), t.Null()])],
  {
    title: 'SimulatedTransferSweep',
    description:
      'A sweep returned from the `/sandbox/transfer/sweep/simulate` endpoint.\nCan be null if there are no transfers to include in a sweep.',
  },
)

export const SandboxTransferSweepSimulateResponseSchema = t.Object(
  { request_id: RequestIDSchema, sweep: t.Optional(SimulatedTransferSweepSchema) },
  {
    title: 'SandboxTransferSweepSimulateResponse',
    description: 'Defines the response schema for `/sandbox/transfer/sweep/simulate`',
  },
)

export const VirtualTimeSchema = t.Date({
  title: 'VirtualTime',
  description:
    'The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`.',
})

export const TransferTestClockIDSchema = t.String({
  title: 'TransferTestClockID',
  description: 'Plaid’s unique identifier for a test clock.',
})

export const SandboxTransferTestClockAdvanceRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    new_virtual_time: VirtualTimeSchema,
    secret: t.Optional(APISecretSchema),
    test_clock_id: TransferTestClockIDSchema,
  },
  {
    title: 'SandboxTransferTestClockAdvanceRequest',
    description: 'Defines the request schema for `/sandbox/transfer/test_clock/advance`',
  },
)

export const SandboxTransferTestClockAdvanceResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SandboxTransferTestClockAdvanceResponse',
    description: 'Defines the response schema for `/sandbox/transfer/test_clock/advance`',
  },
)

export const SandboxTransferTestClockCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    virtual_time: VirtualTimeSchema,
  },
  {
    title: 'SandboxTransferTestClockCreateRequest',
    description: 'Defines the request schema for `/sandbox/transfer/test_clock/create`',
  },
)

export const TransferTestClockSchema = t.Object(
  { test_clock_id: TransferTestClockIDSchema, virtual_time: VirtualTimeSchema },
  { title: 'TransferTestClock', description: 'Defines the test clock for a transfer.' },
)

export const SandboxTransferTestClockCreateResponseSchema = t.Object(
  { request_id: RequestIDSchema, test_clock: TransferTestClockSchema },
  {
    title: 'SandboxTransferTestClockCreateResponse',
    description: 'Defines the response schema for `/sandbox/transfer/test_clock/create`',
  },
)

export const SandboxTransferTestClockGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    test_clock_id: TransferTestClockIDSchema,
  },
  {
    title: 'SandboxTransferTestClockGetRequest',
    description: 'Defines the request schema for `/sandbox/transfer/test_clock/get`',
  },
)

export const SandboxTransferTestClockGetResponseSchema = t.Object(
  { request_id: RequestIDSchema, test_clock: TransferTestClockSchema },
  {
    title: 'SandboxTransferTestClockGetResponse',
    description: 'Defines the response schema for `/sandbox/transfer/test_clock/get`',
  },
)

export const SandboxTransferTestClockListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of test clocks to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    end_virtual_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of test clocks to skip before returning results.',
        default: 0,
      }),
    ),
    secret: t.Optional(APISecretSchema),
    start_virtual_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'SandboxTransferTestClockListRequest',
    description: 'Defines the request schema for `/sandbox/transfer/test_clock/list`',
  },
)

export const SandboxTransferTestClockListResponseSchema = t.Object(
  { request_id: RequestIDSchema, test_clocks: t.Array(TransferTestClockSchema) },
  {
    title: 'SandboxTransferTestClockListResponse',
    description: 'Defines the response schema for `/sandbox/transfer/test_clock/list`',
  },
)

export const ScreeningHitAnalysisSchema = t.Object(
  {
    dates_of_birth: t.Optional(MatchSummaryCodeSchema),
    documents: t.Optional(MatchSummaryCodeSchema),
    locations: t.Optional(MatchSummaryCodeSchema),
    names: t.Optional(MatchSummaryCodeSchema),
    search_terms_version: t.Number({
      example: 1,
      description:
        "The version of the screening's `search_terms` that were compared when the screening hit was added. screening hits are immutable once they have been reviewed. If changes are detected due to updates to the screening's `search_terms`, the associated program, or the list's source data prior to review, the screening hit will be updated to reflect those changes.",
    }),
  },
  {
    description:
      'Analysis information describing why a screening hit matched the provided user information',
  },
)

export const ScreeningHitDateOfBirthItemSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(DateRangeSchema) },
  { description: 'Analyzed date of birth for the associated hit' },
)

export const WatchlistScreeningDocumentTypeSchema = t.UnionEnum(
  [
    'birth_certificate',
    'drivers_license',
    'immigration_number',
    'military_id',
    'other',
    'passport',
    'personal_identification',
    'ration_card',
    'ssn',
    'student_id',
    'tax_id',
    'travel_document',
    'voter_id',
  ],
  {
    example: 'passport',
    title: 'WatchlistScreeningDocumentType',
    description:
      'The kind of official document represented by this object.\n\n`birth_certificate` - A certificate of birth\n\n`drivers_license` - A license to operate a motor vehicle\n\n`immigration_number` - Immigration or residence documents\n\n`military_id` - Identification issued by a military group\n\n`other` - Any document not covered by other categories\n\n`passport` - An official passport issue by a government\n\n`personal_identification` - Any generic personal identification that is not covered by other categories\n\n`ration_card` - Identification that entitles the holder to rations\n\n`ssn` - United States Social Security Number\n\n`student_id` - Identification issued by an educational institution\n\n`tax_id` - Identification issued for the purpose of collecting taxes\n\n`travel_document` - Visas, entry permits, refugee documents, etc.\n\n`voter_id` - Identification issued for the purpose of voting',
    default: undefined,
  },
)

export const WatchlistScreeningDocumentSchema = t.Object(
  { number: WatchlistScreeningDocumentValueSchema, type: WatchlistScreeningDocumentTypeSchema },
  {
    title: 'WatchlistScreeningDocument',
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  },
)

export const ScreeningHitDocumentsItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(WatchlistScreeningDocumentSchema) },
  { description: 'Analyzed document information for the associated hit' },
)

export const ScreeningHitNamesItemsSchema = t.Object(
  { analysis: t.Optional(MatchSummarySchema), data: t.Optional(IndividualScreeningHitNamesSchema) },
  { description: 'Analyzed name information for the associated hit' },
)

export const ScreeningHitDataSchema = t.Object(
  {
    dates_of_birth: t.Optional(
      t.Array(ScreeningHitDateOfBirthItemSchema, {
        description: 'Dates of birth associated with the watchlist hit',
      }),
    ),
    documents: t.Optional(
      t.Array(ScreeningHitDocumentsItemsSchema, {
        description: 'Documents associated with the watchlist hit',
      }),
    ),
    locations: t.Optional(
      t.Array(GenericScreeningHitLocationItemsSchema, {
        description: 'Locations associated with the watchlist hit',
      }),
    ),
    names: t.Optional(
      t.Array(ScreeningHitNamesItemsSchema, {
        description: 'Names associated with the watchlist hit',
      }),
    ),
  },
  { description: 'Information associated with the watchlist hit' },
)

export const ScreeningStatusUpdatedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    screening_id: t.String({ description: 'The ID of the associated screening.' }),
    webhook_code: t.String({ description: '`STATUS_UPDATED`' }),
    webhook_type: t.String({ description: '`SCREENING`' }),
  },
  {
    title: 'ScreeningStatusUpdatedWebhook',
    description:
      'Fired when an individual screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  },
)

export const SignalDecisionReportRequestSchema = t.Object(
  {
    amount_instantly_available: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
        }),
        t.Null(),
      ]),
    ),
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    days_funds_on_hold: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
        }),
        t.Null(),
      ]),
    ),
    decision_outcome: t.Optional(SignalDecisionOutcomeSchema),
    initiated: t.Boolean({
      description:
        '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    payment_method: t.Optional(SignalPaymentMethodSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'SignalDecisionReportRequest',
    description:
      'SignalDecisionReportRequest defines the request schema for `/signal/decision/report`',
  },
)

export const SignalDecisionReportResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SignalDecisionReportResponse',
    description:
      'SignalDecisionReportResponse defines the response schema for `/signal/decision/report`',
  },
)

export const SignalEvaluateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_id: t.String({
      description:
        'The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.\n\nThis will return an [`INVALID_ACCOUNT_ID`](/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid.',
    }),
    amount: t.Number({
      format: 'double',
      description: 'The transaction amount, in USD (e.g. `102.05`)',
    }),
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
    }),
    client_user_id: t.Optional(
      t.String({
        maxLength: 36,
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      }),
    ),
    default_payment_method: t.Optional(
      t.Union([
        t.String({
          description:
            'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
        }),
        t.Null(),
      ]),
    ),
    device: t.Optional(SignalDeviceSchema),
    is_recurring: t.Optional(
      t.Union([
        t.Boolean({
          description:
            '`true` if the ACH transaction is a recurring transaction; `false` otherwise ',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    user: t.Optional(SignalUserSchema),
    user_present: t.Optional(
      t.Union([
        t.Boolean({
          description:
            '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'SignalEvaluateRequest',
    description: 'SignalEvaluateRequest defines the request schema for `/signal/evaluate`',
  },
)

export const SignalEvaluateResponseSchema = t.Object(
  {
    core_attributes: t.Optional(SignalEvaluateCoreAttributesSchema),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  },
  {
    title: 'SignalEvaluateResponse',
    description: 'SignalEvaluateResponse defines the response schema for `/signal/income/evaluate`',
  },
)

export const SignalPrepareRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'SignalPrepareRequest',
    description: 'SignalPrepareRequest defines the request schema for `/signal/prepare`',
  },
)

export const SignalPrepareResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SignalPrepareResponse',
    description: 'SignalPrepareResponse defines the response schema for `/signal/prepare`',
  },
)

export const SignalReturnReportRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_transaction_id: t.String({
      minLength: 1,
      maxLength: 36,
      description:
        'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
    }),
    return_code: t.String({
      description:
        'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
    }),
    returned_at: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'SignalReturnReportRequest',
    description: 'SignalReturnReportRequest defines the request schema for `/signal/return/report`',
  },
)

export const SignalReturnReportResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'SignalReturnReportResponse',
    description:
      'SignalReturnReportResponse defines the response schema for `/signal/return/report`',
  },
)

export const StandaloneAccountTypeSchema = t.Object(
  {
    credit: CreditAccountSchema,
    depository: DepositoryAccountSchema,
    investment: InvestmentAccountSubtypeStandaloneSchema,
    loan: LoanAccountSchema,
    other: t.String({
      description:
        'Other or unknown account type. Supported products for `other` accounts are: Balance, Transactions, Identity, and Assets.',
    }),
  },
  {
    title: 'StandaloneAccountType',
    description:
      'The schema below describes the various `types` and corresponding `subtypes` that Plaid recognizes and reports for financial institution accounts.',
  },
)

export const UnofficialCurrencyCodeListSchema = t.String({
  title: 'UnofficialCurrencyCodeList',
  description: 'List of unofficial currency codes',
})

export const StandaloneCurrencyCodeListSchema = t.Object(
  {
    iso_currency_code: t.String({ description: 'Plaid supports all ISO 4217 currency codes.' }),
    unofficial_currency_code: UnofficialCurrencyCodeListSchema,
  },
  {
    title: 'StandaloneCurrencyCodeList',
    description: 'The following currency codes are supported by Plaid.',
  },
)

export const StandaloneInvestmentTransactionBuyTypeSchema = t.String({
  title: 'BuyType',
  description: 'Buying an investment',
})

export const StandaloneInvestmentTransactionCashTypeSchema = t.String({
  title: 'CashType',
  description: 'Activity that modifies a cash position',
})

export const StandaloneInvestmentTransactionFeeTypeSchema = t.String({
  title: 'FeeType',
  description: 'Fees on the account, e.g. commission, bookkeeping, options-related.',
})

export const StandaloneInvestmentTransactionSellTypeSchema = t.String({
  title: 'SellType',
  description: 'Selling an investment',
})

export const StandaloneInvestmentTransactionTransferTypeSchema = t.String({
  title: 'TransferType',
  description:
    'Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
})

export const StandaloneInvestmentTransactionTypeSchema = t.Object(
  {
    buy: StandaloneInvestmentTransactionBuyTypeSchema,
    cancel: t.String({ description: 'A cancellation of a pending transaction' }),
    cash: StandaloneInvestmentTransactionCashTypeSchema,
    fee: StandaloneInvestmentTransactionFeeTypeSchema,
    sell: StandaloneInvestmentTransactionSellTypeSchema,
    transfer: StandaloneInvestmentTransactionTransferTypeSchema,
  },
  {
    title: 'StandaloneInvestmentTransactionType',
    description:
      'Valid values for investment transaction types and subtypes. Note that transactions representing inflow of cash will appear as negative amounts, outflow of cash will appear as positive amounts.',
  },
)

export const SyncUpdatesAvailableWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    historical_update_complete: t.Boolean({
      description: 'Indicates if historical pull information is available.',
    }),
    initial_update_complete: t.Boolean({
      description: 'Indicates if initial pull information is available.',
    }),
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`SYNC_UPDATES_AVAILABLE`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'SyncUpdatesAvailableWebhook',
    description:
      "Fired when an Item's transactions change. This can be due to any event resulting in new changes, such as an initial 30-day transactions fetch upon the initialization of an Item with transactions, the backfill of historical transactions that occurs shortly after, or when changes are populated from a regularly-scheduled transactions update job. It is recommended to listen for the `SYNC_UPDATES_AVAILABLE` webhook when using the `/transactions/sync` endpoint. Note that when using `/transactions/sync` the older webhooks `INITIAL_UPDATE`, `HISTORICAL_UPDATE`, `DEFAULT_UPDATE`, and `TRANSACTIONS_REMOVED`, which are intended for use with `/transactions/get`, will also continue to be sent in order to maintain backwards compatibility. It is not necessary to listen for and respond to those webhooks when using `/transactions/sync`.\n\nAfter receipt of this webhook, the new changes can be fetched for the Item from `/transactions/sync`.\n\nNote that to receive this webhook for an Item, `/transactions/sync` must have been called at least once on that Item. This means that, unlike the `INITIAL_UPDATE` and `HISTORICAL_UPDATE` webhooks, it will not fire immediately upon Item creation. If `/transactions/sync` is called on an Item that was *not* initialized with Transactions, the webhook will fire twice: once the first 30 days of transactions data has been fetched, and a second time when all available historical transactions data has been fetched.\n\nThis webhook will typically not fire in the Sandbox environment, due to the lack of dynamic transactions data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`.",
  },
)

export const TransactionCounterpartySchema = t.Object(
  {
    logo_url: t.Union([
      t.String({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG filepath.',
      }),
      t.Null(),
    ]),
    name: t.String({
      description:
        'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
    }),
    type: CounterpartyTypeSchema,
    website: t.Union([
      t.String({ description: 'The website associated with the counterparty.' }),
      t.Null(),
    ]),
  },
  {
    title: 'Counterparty',
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  },
)

export const TransactionCodeSchema = t.Union([
  t.Union(
    [
      t.Literal('adjustment'),
      t.Literal('atm'),
      t.Literal('bank charge'),
      t.Literal('bill payment'),
      t.Literal('cash'),
      t.Literal('cashback'),
      t.Literal('cheque'),
      t.Literal('direct debit'),
      t.Literal('interest'),
      t.Literal('purchase'),
      t.Literal('standing order'),
      t.Literal('transfer'),
      t.Null(),
    ],
    {
      title: 'transaction_code',
      description:
        'An identifier classifying the transaction type.\n\nThis field is only populated for European institutions. For institutions in the US and Canada, this field is set to `null`.\n\n`adjustment:` Bank adjustment\n\n`atm:` Cash deposit or withdrawal via an automated teller machine\n\n`bank charge:` Charge or fee levied by the institution\n\n`bill payment`: Payment of a bill\n\n`cash:` Cash deposit or withdrawal\n\n`cashback:` Cash withdrawal while making a debit card purchase\n\n`cheque:` Document ordering the payment of money to another person or organization\n\n`direct debit:` Automatic withdrawal of funds initiated by a third party at a regular interval\n\n`interest:` Interest earned or incurred\n\n`purchase:` Purchase made with a debit or credit card\n\n`standing order:` Payment instructed by the account holder to a third party at a regular interval\n\n`transfer:` Transfer of money between accounts',
    },
  ),
  t.Null(),
])

export const TransactionSchema = t.Intersect(
  [
    TransactionBaseSchema,
    t.Object({
      authorized_date: t.Union([
        t.Date({
          description:
            'The date that the transaction was authorized. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
        }),
        t.Null(),
      ]),
      authorized_datetime: t.Union([
        t.Date({
          description:
            'Date and time when a transaction was authorized in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        }),
        t.Null(),
      ]),
      counterparties: t.Optional(
        t.Array(TransactionCounterpartySchema, {
          description:
            'The counterparties present in the transaction. Counterparties, such as the financial institutions, are extracted by Plaid from the raw description.',
        }),
      ),
      datetime: t.Union([
        t.Date({
          description:
            'Date and time when a transaction was posted in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
        }),
        t.Null(),
      ]),
      payment_channel: t.UnionEnum(['online', 'in store', 'other'], {
        description:
          'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.\n\nThis field replaces the `transaction_type` field.\n',
        default: undefined,
      }),
      personal_finance_category: t.Optional(PersonalFinanceCategorySchema),
      personal_finance_category_icon_url: t.Optional(
        t.String({
          description:
            'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
        }),
      ),
      transaction_code: TransactionCodeSchema,
    }),
  ],
  { title: 'Transaction', description: 'A representation of a transaction' },
)

export const TransactionStreamAmountSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'double', description: 'Represents the numerical value of an amount.' }),
    ),
    iso_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
        }),
        t.Null(),
      ]),
    ),
    unofficial_currency_code: t.Optional(
      t.Union([
        t.String({
          description:
            'The unofficial currency code of the amount. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'TransactionStreamAmount',
    description: 'Object with data pertaining to an amount on the transaction stream.',
  },
)

export const TransactionStreamStatusSchema = t.UnionEnum(
  ['UNKNOWN', 'MATURE', 'EARLY_DETECTION', 'TOMBSTONED'],
  {
    title: 'TransactionStreamStatus',
    description:
      'The current status of the transaction stream.\n\n`MATURE`: A `MATURE` recurring stream should have at least 3 transactions and happen on a regular cadence.\n\n`EARLY_DETECTION`: When a recurring transaction first appears in the transaction history and before it fulfills the requirement of a mature stream, the status will be `EARLY_DETECTION`.\n\n`TOMBSTONED`: A stream that was previously in the `EARLY_DETECTION` status will move to the `TOMBSTONED` status when no further transactions were found at the next expected date.\n\n`UNKNOWN`: A stream is assigned an `UNKNOWN` status when none of the other statuses are applicable.',
    default: undefined,
  },
)

export const TransactionStreamSchema = t.Object(
  {
    account_id: t.String({ description: 'The ID of the account to which the stream belongs' }),
    average_amount: TransactionStreamAmountSchema,
    category: t.Array(t.String(), {
      description:
        'A hierarchical array of the categories to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    category_id: t.String({
      description:
        'The ID of the category to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
    }),
    description: t.String({ description: 'A description of the transaction stream.' }),
    first_date: t.Date({
      description: 'The posted date of the earliest transaction in the stream.',
    }),
    frequency: RecurringTransactionFrequencySchema,
    is_active: t.Boolean({
      description: 'Indicates whether the transaction stream is still live.',
    }),
    last_amount: TransactionStreamAmountSchema,
    last_date: t.Date({ description: 'The posted date of the latest transaction in the stream.' }),
    merchant_name: t.Union([
      t.String({ description: 'The merchant associated with the transaction stream.' }),
      t.Null(),
    ]),
    personal_finance_category: t.Optional(PersonalFinanceCategorySchema),
    status: TransactionStreamStatusSchema,
    stream_id: t.String({ description: 'A unique id for the stream' }),
    transaction_ids: t.Array(t.String(), {
      description:
        'An array of Plaid transaction IDs belonging to the stream, sorted by posted date.',
    }),
  },
  { title: 'TransactionStream', description: 'A grouping of related transactions' },
)

export const TransactionsRuleFieldSchema = t.UnionEnum(['TRANSACTION_ID', 'NAME'], {
  title: 'TransactionsRuleField',
  description: 'Transaction field for which the rule is defined.',
  default: undefined,
})

export const TransactionsRuleTypeSchema = t.UnionEnum(['EXACT_MATCH', 'SUBSTRING_MATCH'], {
  title: 'TransactionsRuleType',
  description:
    "Transaction rule's match type. For TRANSACTION_ID field, EXACT_MATCH is available.\nMatches are case sensitive.\n",
  default: undefined,
})

export const TransactionsRuleDetailsSchema = t.Object(
  {
    field: TransactionsRuleFieldSchema,
    query: t.String({
      description:
        'For TRANSACTION_ID field, provide transaction_id. For NAME field, provide a string pattern.\n',
    }),
    type: TransactionsRuleTypeSchema,
  },
  {
    title: 'TransactionsRuleDetails',
    description: 'A representation of transactions rule details.',
  },
)

export const TransactionsCategoryRuleSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        description:
          'Date and time when a rule was created in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n',
      }),
    ),
    id: t.Optional(t.String({ description: 'A unique identifier of the rule created' })),
    item_id: t.Optional(
      t.String({ description: 'A unique identifier of the Item the rule was created for.' }),
    ),
    personal_finance_category: t.Optional(
      t.String({
        description:
          'Personal finance category unique identifier.\n\nIn the personal finance category taxonomy, this field is represented by the detailed category field.\n',
      }),
    ),
    rule_details: t.Optional(TransactionsRuleDetailsSchema),
  },
  {
    title: 'TransactionsCategoryRule',
    description: 'A representation of a transactions category rule.',
  },
)

export const TransactionsEnhanceGetRequestSchema = t.Object(
  {
    account_type: t.String({
      description: 'The type of account for the requested transactions (`depository` or `credit`).',
    }),
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    transactions: t.Array(ClientProvidedRawTransactionSchema, {
      description: 'An array of raw transactions to be enhanced.',
    }),
  },
  {
    description:
      'TransactionsEnhanceGetRequest defines the request schema for `/transactions/enhance`.',
  },
)

export const TransactionsEnhanceGetResponseSchema = t.Object(
  {
    enhanced_transactions: t.Array(ClientProvidedEnhancedTransactionSchema, {
      description: 'An array of enhanced transactions.',
    }),
  },
  {
    description:
      'TransactionsEnhanceGetResponse defines the response schema for `/beta/transactions/v1/enhance`.',
  },
)

export const TransactionsEnrichRequestOptionsSchema = t.Object(
  {
    include_legacy_category: t.Optional(
      t.Boolean({
        description:
          "Include `legacy_category` and `legacy_category_id` in the response (in addition to the default `personal_finance_category`).\n\nCategories are based on Plaid's legacy taxonomy. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).",
        default: false,
      }),
    ),
  },
  { description: 'An optional object to be used with the request.' },
)

export const TransactionsEnrichGetRequestSchema = t.Object(
  {
    account_type: t.String({
      description:
        'The account type for the requested transactions (either `depository` or `credit`).',
    }),
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(TransactionsEnrichRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    transactions: t.Array(ClientProvidedTransactionSchema, {
      description:
        'An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request.',
    }),
  },
  {
    description:
      'TransactionsEnrichGetRequest defines the request schema for `/transactions/enrich`.',
  },
)

export const TransactionsEnrichGetResponseSchema = t.Object(
  {
    enriched_transactions: t.Array(ClientProvidedEnrichedTransactionSchema, {
      description: 'A list of enriched transactions.',
    }),
    request_id: t.Optional(RequestIDSchema),
  },
  {
    description:
      'TransactionsEnrichGetResponse defines the response schema for `/transactions/enrich`.',
  },
)

export const TransactionsGetRequestOptionsSchema = t.Object(
  {
    account_ids: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    ),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transactions to fetch.',
        default: 100,
      }),
    ),
    include_logo_and_counterparty_beta: t.Optional(
      t.Boolean({
        description:
          'Include counterparties and extran merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
        default: false,
      }),
    ),
    include_original_description: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    include_personal_finance_category: t.Optional(
      t.Boolean({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
        default: false,
      }),
    ),
    include_personal_finance_category_beta: t.Optional(
      t.Boolean({
        description:
          'Please use [`include_personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-request-options-include-personal-finance-category) instead.',
        default: false,
        deprecated: true,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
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

export const TransactionsGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    end_date: t.Date({
      description:
        'The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
    }),
    options: t.Optional(TransactionsGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    start_date: t.Date({
      description:
        'The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
    }),
  },
  { description: 'TransactionsGetRequest defines the request schema for `/transactions/get`' },
)

export const TransactionsGetResponseSchema = t.Object(
  {
    accounts: t.Array(AccountBaseSchema, {
      description:
        'An array containing the `accounts` associated with the Item for which transactions are being returned. Each transaction can be mapped to its corresponding account via the `account_id` field.',
    }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    total_transactions: t.Integer({
      maximum: 9007199254740991,
      description:
        'The total number of transactions available within the date range specified. If `total_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
    }),
    transactions: t.Array(TransactionSchema, {
      description:
        'An array containing transactions from the account. Transactions are returned in reverse chronological order, with the most recent at the beginning of the array. The maximum number of transactions returned is determined by the `count` parameter.',
    }),
  },
  { description: 'TransactionsGetResponse defines the response schema for `/transactions/get`' },
)

export const TransactionsRecurringGetRequestOptionsSchema = t.Object(
  {
    include_personal_finance_category: t.Optional(
      t.Boolean({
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

export const TransactionsRecurringGetRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    account_ids: t.Array(t.String(), {
      description:
        'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    options: t.Optional(TransactionsRecurringGetRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRecurringGetRequest defines the request schema for `/transactions/recurring/get`',
  },
)

export const TransactionsRecurringGetResponseSchema = t.Object(
  {
    inflow_streams: t.Array(TransactionStreamSchema, {
      description: 'An array of depository transaction streams.',
    }),
    outflow_streams: t.Array(TransactionStreamSchema, {
      description: 'An array of expense transaction streams.',
    }),
    request_id: RequestIDSchema,
    updated_datetime: t.Date({
      description:
        'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time transaction streams for the given account were updated on',
    }),
  },
  {
    description:
      'TransactionsRecurringGetResponse defines the response schema for `/transactions/recurring/get`',
  },
)

export const TransactionsRefreshRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRefreshRequest defines the request schema for `/transactions/refresh`',
  },
)

export const TransactionsRefreshResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'TransactionsRefreshResponse defines the response schema for `/transactions/refresh`',
  },
)

export const TransactionsRemovedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    removed_transactions: t.Array(t.String(), {
      description: 'An array of `transaction_ids` corresponding to the removed transactions',
    }),
    webhook_code: t.String({ description: '`TRANSACTIONS_REMOVED`' }),
    webhook_type: t.String({ description: '`TRANSACTIONS`' }),
  },
  {
    title: 'TransactionsRemovedWebhook',
    description:
      'Fired when transaction(s) for an Item are deleted. The deleted transaction IDs are included in the webhook payload. Plaid will typically check for deleted transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.',
  },
)

export const TransactionsRulesCreateRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    personal_finance_category: t.String({
      description:
        'Personal finance detailed category.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n',
    }),
    rule_details: TransactionsRuleDetailsSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesCreateRequest defines the request schema for `beta/transactions/rules/v1/create`',
  },
)

export const TransactionsRulesCreateResponseSchema = t.Object(
  { request_id: RequestIDSchema, rule: TransactionsCategoryRuleSchema },
  {
    description:
      'TransactionsRulesCreateResponse defines the response schema for `/beta/transactions/rules/v1/create`',
  },
)

export const TransactionsRulesListRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesListRequest defines the request schema for `/beta/transactions/rules/v1/list`',
  },
)

export const TransactionsRulesListResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    rules: t.Array(TransactionsCategoryRuleSchema, {
      description: "A list of the Item's transaction rules",
    }),
  },
  {
    description:
      'TransactionsRulesListResponse defines the response schema for `/beta/transactions/rules/v1/list`',
  },
)

export const TransactionsRulesRemoveRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    rule_id: t.String({ description: "A rule's unique identifier" }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'TransactionsRulesRemoveRequest defines the request schema for `/beta/transactions/rules/v1/remove`',
  },
)

export const TransactionsRulesRemoveResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    description:
      'TransactionsRulesRemoveResponse defines the response schema for `/beta/transactions/rules/v1/remove`',
  },
)

export const TransactionsSyncRequestOptionsSchema = t.Object(
  {
    include_logo_and_counterparty_beta: t.Optional(
      t.Boolean({
        description:
          'Include counterparties and extra merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
        default: false,
      }),
    ),
    include_original_description: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    include_personal_finance_category: t.Optional(
      t.Boolean({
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

export const TransactionsSyncRequestSchema = t.Object(
  {
    access_token: AccessTokenSchema,
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description: 'The number of transaction updates to fetch.',
        default: 100,
      }),
    ),
    cursor: t.Optional(
      t.String({
        description:
          'The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update.\nIf omitted, the entire history of updates will be returned, starting with the first-added transactions on the item.\nNote: The upper-bound length of this cursor is 256 characters of base64.',
      }),
    ),
    options: t.Optional(TransactionsSyncRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'TransactionsSyncRequest defines the request schema for `/transactions/sync`' },
)

export const TransactionsSyncResponseSchema = t.Object(
  {
    added: t.Array(TransactionSchema, {
      description:
        'Transactions that have been added to the Item since `cursor` ordered by ascending last modified time.',
    }),
    has_more: t.Boolean({
      description:
        'Represents if more than requested count of transaction updates exist. If true, the additional updates can be fetched by making an additional request with `cursor` set to `next_cursor`. If `has_more` is true, it’s important to pull all available pages, to make it less likely for underlying data changes to conflict with pagination.',
    }),
    modified: t.Array(TransactionSchema, {
      description:
        'Transactions that have been modified on the Item since `cursor` ordered by ascending last modified time.',
    }),
    next_cursor: t.String({
      description:
        'Cursor used for fetching any future updates after the latest update provided in this response. The cursor obtained after all pages have been pulled (indicated by `has_more` being `false`) will be valid for at least 1 year. This cursor should be persisted for later calls. If transactions are not yet available, this will be an empty string.',
    }),
    removed: t.Array(RemovedTransactionSchema, {
      description:
        'Transactions that have been removed from the Item since `cursor` ordered by ascending last modified time.',
    }),
    request_id: RequestIDSchema,
  },
  { description: 'TransactionsSyncResponse defines the response schema for `/transactions/sync`' },
)

export const TransferAuthorizationGuaranteeDecisionSchema = t.Union([
  t.Union([t.Literal('GUARANTEED'), t.Literal('NOT_GUARANTEED'), t.Null()], {
    description:
      'Indicates whether the transfer is guaranteed by Plaid (Guarantee customers only). This field will contain either `GUARANTEED` or `NOT_GUARANTEED` indicating whether Plaid will guarantee the transfer. If the transfer is not guaranteed, additional information will be provided in the `guarantee_decision_rationale` field. Refer to the `code` field in `guarantee_decision_rationale` for details.',
  }),
  t.Null(),
])

export const TransferAuthorizationGuaranteeDecisionRationaleCodeSchema = t.UnionEnum(
  [
    'RETURN_BANK',
    'RETURN_CUSTOMER',
    'GUARANTEE_LIMIT_REACHED',
    'RISK_ESTIMATE_UNAVAILABLE',
    'REQUIRED_PARAM_MISSING',
  ],
  {
    description:
      'A code representing the reason Plaid declined to guarantee this transfer:\n\n`RETURN_BANK`: The risk of a bank-initiated return (for example, an R01/NSF) is too high to guarantee this transfer.\n\n`RETURN_CUSTOMER`: The risk of a customer-initiated return (for example, a R10/Unauthorized) is too high to guarantee this transfer.\n\n`GUARANTEE_LIMIT_REACHED`: This transfer is low-risk, but Guarantee has exhausted an internal limit on the number or rate of guarantees that applies to this transfer.\n\n`RISK_ESTIMATE_UNAVAILABLE`: A risk estimate is unavailable for this Item.\n\n`REQUIRED_PARAM_MISSING`: Required fields are missing.',
    default: undefined,
  },
)

export const TransferAuthorizationGuaranteeDecisionRationaleSchema = t.Union([
  t.Object(
    {
      code: TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
      description: t.String({
        description: 'A human-readable description of why the transfer cannot be guaranteed.',
      }),
    },
    {
      title: 'TransferAuthorizationGuaranteeDecisionRationale',
      description:
        "The rationale for Plaid's decision to not guarantee a transfer. Will be `null` unless `guarantee_decision` is `NOT_GUARANTEED`.",
    },
  ),
  t.Null(),
])

export const TransferMetadataSchema = t.Union([
  t.Record(t.String(), t.String(), {
    maxProperties: 50,
    title: 'TransferMetadata',
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  }),
  t.Null(),
])

export const TransferRefundAmountSchema = t.String({
  title: 'TransferRefundAmount',
  description:
    'The amount of the refund (decimal string with two digits of precision e.g. "10.00").',
})

export const TransferRefundIDSchema = t.String({
  title: 'TransferRefundID',
  description: 'Plaid’s unique identifier for a refund.',
})

export const TransferRefundStatusSchema = t.UnionEnum(
  ['pending', 'posted', 'cancelled', 'failed'],
  {
    title: 'TransferRefundStatus',
    description:
      'The status of the refund.\n\n`pending`: A new refund was created; it is in the pending state.\n`posted`: The refund has been successfully submitted to the payment network.\n`cancelled`: The refund was cancelled by the client.\n`failed`: The refund failed or was returned.',
    default: undefined,
  },
)

export const TransferIDForRefundSchema = t.String({
  title: 'TransferID',
  description: 'The ID of the transfer to refund.',
})

export const TransferRefundSchema = t.Object(
  {
    amount: TransferRefundAmountSchema,
    created: t.Date({
      description:
        'The datetime when this refund was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    id: TransferRefundIDSchema,
    status: TransferRefundStatusSchema,
    transfer_id: TransferIDForRefundSchema,
  },
  { title: 'TransferRefund', description: 'Represents a refund within the Transfers API.' },
)

export const TransferStatusSchema = t.UnionEnum(
  ['pending', 'posted', 'settled', 'cancelled', 'failed', 'returned'],
  {
    title: 'TransferStatus',
    description:
      'The status of the transfer.\n\n`pending`: A new transfer was created; it is in the pending state.\n`posted`: The transfer has been successfully submitted to the payment network.\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n`cancelled`: The transfer was cancelled by the client.\n`failed`: The transfer failed, no funds were moved.\n`returned`: A posted transfer was returned.',
    default: undefined,
  },
)

export const TransferSweepStatusSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('unswept'),
      t.Literal('swept'),
      t.Literal('swept_settled'),
      t.Literal('return_swept'),
    ],
    {
      title: 'TransferSweepStatus',
      description:
        "The status of the sweep for the transfer.\n\n`unswept`: The transfer hasn't been swept yet.\n`swept`: The transfer was swept to the sweep account.\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n`return_swept`: The transfer was returned, funds were pulled back or pushed back to the sweep account.\n`null`: The transfer will never be swept (e.g. if the transfer is cancelled or returned before being swept)",
    },
  ),
  t.Null(),
])

export const TransferSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
      }),
    ),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    cancellable: t.Boolean({ description: 'When `true`, you can still cancel this transfer.' }),
    created: t.Date({
      description:
        'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
    }),
    description: t.String({ description: 'The description of the transfer.' }),
    expected_settlement_date: t.Union([
      t.Date({
        description:
          'An estimation of the settlement date which can be useful when the transfer is `pending`. Only set for ACH transfers and is `null` for non-ACH transfers. This will be of the form YYYY-MM-DD.',
      }),
      t.Null(),
    ]),
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: TransferIDSchema,
    iso_currency_code: t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: TransferMetadataSchema,
    network: TransferNetworkSchema,
    origination_account_id: t.String({
      description:
        'Plaid’s unique identifier for the origination account that was used for this transfer.',
      deprecated: true,
    }),
    originator_client_id: t.Union([
      t.String({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
      t.Null(),
    ]),
    recurring_transfer_id: t.Union([
      t.String({
        description:
          'The id of the recurring transfer if this transfer belongs to a recurring transfer.',
      }),
      t.Null(),
    ]),
    refunds: t.Array(TransferRefundSchema, {
      description: 'A list of refunds associated with this transfer.',
    }),
    standard_return_window: t.Union([
      t.Date({
        description:
          'The date 3 business days from settlement date indicating the following ACH returns can no longer happen: R01, R02, R03, R29. This will be of the form YYYY-MM-DD.',
      }),
      t.Null(),
    ]),
    status: TransferStatusSchema,
    sweep_status: t.Optional(TransferSweepStatusSchema),
    type: TransferTypeSchema,
    unauthorized_return_window: t.Union([
      t.Date({
        description:
          'The date 61 business days from settlement date indicating the following ACH returns can no longer happen: R05, R07, R10, R11, R51, R33, R37, R38, R51, R52, R53. This will be of the form YYYY-MM-DD.',
      }),
      t.Null(),
    ]),
    user: TransferUserInResponseSchema,
  },
  { title: 'Transfer', description: 'Represents a transfer within the Transfers API.' },
)

export const TransferAccessTokenSchema = t.String({
  description:
    'The Plaid `access_token` for the account that will be debited or credited. Required if not using `payment_profile_token`.',
})

export const TransferAccountIDSchema = t.String({
  description:
    'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
})

export const TransferAuthorizationDecisionRationaleSchema = t.Union([
  t.Object(
    {
      code: TransferAuthorizationDecisionRationaleCodeSchema,
      description: t.String({
        description:
          'A human-readable description of the code associated with a transfer approval or transfer decline.',
      }),
    },
    {
      title: 'TransferAuthorizationDecisionRationale',
      description:
        "The rationale for Plaid's decision regarding a proposed transfer. It is always set for `declined` decisions, and may or may not be null for `approved` decisions.",
    },
  ),
  t.Null(),
])

export const TransferAuthorizationIDSchema = t.String({
  title: 'TransferAuthorizationID',
  description: 'Plaid’s unique identifier for a transfer authorization.',
})

export const TransferAuthorizationProposedTransferSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({
        description: 'The Plaid `account_id` for the account that will be debited or credited.',
      }),
    ),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: t.String({
      description: 'The currency of the transfer amount. The default value is "USD".',
    }),
    network: t.String({ description: 'The network or rails used for the transfer.' }),
    origination_account_id: t.String({
      description:
        "Plaid's unique identifier for the origination account that was used for this transfer.",
      deprecated: true,
    }),
    originator_client_id: t.Union([
      t.String({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
      t.Null(),
    ]),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  },
  {
    title: 'TransferAuthorizationProposedTransfer',
    description: 'Details regarding the proposed transfer.',
  },
)

export const TransferAuthorizationSchema = t.Object(
  {
    created: t.Date({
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
  {
    title: 'TransferAuthorization',
    description: 'Contains the authorization decision for a proposed transfer.',
  },
)

export const TransferAuthorizationDeviceSchema = t.Object(
  {
    ip_address: t.Optional(
      t.String({
        description:
          'The IP address of the device being used to initiate the authorization. Required for Guarantee.',
      }),
    ),
    user_agent: t.Optional(
      t.String({
        description:
          'The user agent of the device being used to initiate the authorization. Required for Guarantee.',
      }),
    ),
  },
  {
    title: 'TransferAuthorizationDevice',
    description: 'Information about the device being used to initiate the authorization.',
  },
)

export const TransferFundingAccountIDRequestSchema = t.Union([
  t.String({
    description:
      'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited. Defaults to the account configured during onboarding.',
  }),
  t.Null(),
])

export const TransferAuthorizationIdempotencyKeySchema = t.Union([
  t.String({
    maxLength: 50,
    title: 'TransferAuthorizationIdempotencyKey',
    description:
      'A random key provided by the client, per unique authorization. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create an authorization fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single authorization is created.\n\nFailure to provide this key may result in duplicate charges.\n\nRequired for guaranteed ACH customers.',
  }),
  t.Null(),
])

export const TransferPaymentProfileTokenSchema = t.String({
  description:
    'The payment profile token associated with the Payment Profile that will be debited or credited. Required if not using `access_token`.',
})

export const TransferUserAddressInRequestSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'Ex. "San Francisco"' })),
    country: t.Optional(t.String({ description: 'A two-letter country code (e.g., "US").' })),
    postal_code: t.Optional(t.String({ description: 'The postal code (e.g., "94103").' })),
    region: t.Optional(t.String({ description: 'The state or province (e.g., "CA").' })),
    street: t.Optional(
      t.String({ description: 'The street number and name (i.e., "100 Market St.").' }),
    ),
  },
  {
    title: 'TransferUserAddressInRequest',
    description:
      'The address associated with the account holder. Providing this data will improve the likelihood that Plaid will be able to guarantee the transfer, if applicable.',
  },
)

export const TransferAuthorizationUserInRequestSchema = t.Object(
  {
    address: t.Optional(TransferUserAddressInRequestSchema),
    email_address: t.Optional(
      t.String({
        description:
          "The user's email address. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      }),
    ),
    legal_name: t.String({ description: "The user's legal name." }),
    phone_number: t.Optional(
      t.String({
        description:
          "The user's phone number. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      }),
    ),
  },
  {
    title: 'TransferAuthorizationUserInRequest',
    description: 'The legal name and other information for the account holder.',
  },
)

export const TransferAuthorizationCreateRequestSchema = t.Object(
  {
    access_token: t.Optional(TransferAccessTokenSchema),
    account_id: t.Optional(TransferAccountIDSchema),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    beacon_session_id: t.Optional(
      t.Union([
        t.String({
          description:
            "The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. Required for Guarantee customers who are not using [Transfer UI](https://plaid.com/docs/transfer/using-transfer-ui/) and have a web checkout experience.",
        }),
        t.Null(),
      ]),
    ),
    client_id: t.Optional(APIClientIDSchema),
    device: t.Optional(TransferAuthorizationDeviceSchema),
    funding_account_id: t.Optional(TransferFundingAccountIDRequestSchema),
    idempotency_key: t.Optional(TransferAuthorizationIdempotencyKeySchema),
    iso_currency_code: t.Optional(
      t.String({ description: 'The currency of the transfer amount. The default value is "USD".' }),
    ),
    network: TransferNetworkSchema,
    origination_account_id: t.Optional(
      t.String({
        description:
          "Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used.",
        deprecated: true,
      }),
    ),
    originator_client_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a third-party sender (TPS).',
        }),
        t.Null(),
      ]),
    ),
    payment_profile_token: t.Optional(TransferPaymentProfileTokenSchema),
    secret: t.Optional(APISecretSchema),
    type: TransferTypeSchema,
    user: TransferAuthorizationUserInRequestSchema,
    user_present: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Required for Guarantee. If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
        }),
        t.Null(),
      ]),
    ),
    with_guarantee: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If set to `false`, Plaid will not offer a `guarantee_decision` for this request(Guarantee customers only).',
          default: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'TransferAuthorizationCreateRequest',
    description: 'Defines the request schema for `/transfer/authorization/create`',
  },
)

export const TransferAuthorizationCreateResponseSchema = t.Object(
  { authorization: TransferAuthorizationSchema, request_id: RequestIDSchema },
  {
    title: 'TransferAuthorizationCreateResponse',
    description: 'Defines the response schema for `/transfer/authorization/create`',
  },
)

export const TransferCancelRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  {
    title: 'TransferCancelRequest',
    description: 'Defines the request schema for `/transfer/cancel`',
  },
)

export const TransferCancelResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'TransferCancelResponse',
    description: 'Defines the response schema for `/transfer/cancel`',
  },
)

export const TransferCapabilitiesGetRequestSchema = t.Object(
  {
    access_token: t.Optional(TransferAccessTokenSchema),
    account_id: t.Optional(TransferAccountIDSchema),
    client_id: t.Optional(APIClientIDSchema),
    payment_profile_token: t.Optional(PaymentProfileTokenSchema),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferCapabilitiesGetRequest',
    description: 'Defines the request schema for `/transfer/capabilities/get`',
  },
)

export const TransferCapabilitiesGetResponseSchema = t.Object(
  {
    institution_supported_networks: InstitutionSupportedNetworksSchema,
    request_id: RequestIDSchema,
  },
  {
    title: 'TransferCapabilitiesGetResponse',
    description: 'Defines the response schema for `/transfer/capabilities/get`',
  },
)

export const TransferCreateIdempotencyKeySchema = t.String({
  maxLength: 50,
  title: 'TransferCreateIdempotencyKey',
  description:
    'Deprecated. `authorization_id` is now used as idempotency instead.\n\nA random key provided by the client, per unique transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single transfer is created.',
  deprecated: true,
})

export const TransferUserInRequestDeprecatedSchema = t.Union([
  t.Object(
    {
      address: t.Optional(TransferUserAddressInRequestSchema),
      email_address: t.Optional(t.String({ description: "The user's email address." })),
      legal_name: t.Optional(t.String({ description: "The user's legal name." })),
      phone_number: t.Optional(t.String({ description: "The user's phone number." })),
    },
    {
      title: 'TransferUserInRequestDeprecated',
      description: 'The legal name and other information for the account holder.',
      deprecated: true,
    },
  ),
  t.Null(),
])

export const TransferCreateRequestSchema = t.Object(
  {
    access_token: t.Optional(TransferAccessTokenSchema),
    account_id: t.Optional(TransferAccountIDSchema),
    ach_class: t.Optional(ACHClassSchema),
    amount: t.Optional(TransferAmountSchema),
    authorization_id: t.String({
      description:
        'Plaid’s unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    description: t.String({
      maxLength: 10,
      description: 'The transfer description. Maximum of 10 characters.',
    }),
    idempotency_key: t.Optional(TransferCreateIdempotencyKeySchema),
    iso_currency_code: t.Optional(
      t.String({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      }),
    ),
    metadata: t.Optional(TransferMetadataSchema),
    network: t.Optional(TransferNetworkSchema),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    payment_profile_token: t.Optional(TransferPaymentProfileTokenSchema),
    secret: t.Optional(APISecretSchema),
    type: t.Optional(TransferTypeSchema),
    user: t.Optional(TransferUserInRequestDeprecatedSchema),
  },
  {
    title: 'TransferCreateRequest',
    description: 'Defines the request schema for `/transfer/create`',
  },
)

export const TransferCreateResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer: TransferSchema },
  {
    title: 'TransferCreateResponse',
    description: 'Defines the response schema for `/transfer/create`',
  },
)

export const TransferDeviceSchema = t.Object(
  {
    ip_address: t.String({
      description: 'The IP address of the device being used to initiate the authorization.',
    }),
    user_agent: t.String({
      description: 'The user agent of the device being used to initiate the authorization.',
    }),
  },
  {
    title: 'TransferDevice',
    description: 'Information about the device being used to initiate the authorization.',
  },
)

export const TransferEventTypeSchema = t.UnionEnum(
  [
    'pending',
    'cancelled',
    'failed',
    'posted',
    'settled',
    'returned',
    'swept',
    'swept_settled',
    'return_swept',
  ],
  {
    title: 'TransferEventType',
    description:
      'The type of event that this transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n\n`returned`: A posted transfer was returned.\n\n`swept`: The transfer was swept to / from the sweep account.\n\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n\n`return_swept`: Due to the transfer being returned, funds were pulled from or pushed back to the sweep account.',
    default: undefined,
  },
)

export const TransferSweepAmountSchema = t.Union([
  t.String({
    title: 'TransferSweepAmount',
    description:
      'A signed amount of how much was `swept` or `return_swept` (decimal string with two digits of precision e.g. "-5.50").',
  }),
  t.Null(),
])

export const TransferSweepIDSchema = t.Union([
  t.String({ title: 'TransferSweepID', description: 'Plaid’s unique identifier for a sweep.' }),
  t.Null(),
])

export const TransferEventSchema = t.Object(
  {
    account_id: t.String({ description: 'The account ID associated with the transfer.' }),
    event_id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
    }),
    event_type: TransferEventTypeSchema,
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    origination_account_id: t.Union([
      t.String({
        description: 'The ID of the origination account that this balance belongs to.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    originator_client_id: t.Union([
      t.String({
        description:
          'The Plaid client ID that is the originator of the transfer that this event applies to. Only present if the transfer was created on behalf of another client as a third-party sender (TPS).',
      }),
      t.Null(),
    ]),
    refund_id: t.Union([
      t.String({
        description:
          'Plaid’s unique identifier for a refund. A non-null value indicates the event is for the associated refund of the transfer.',
      }),
      t.Null(),
    ]),
    sweep_amount: TransferSweepAmountSchema,
    sweep_id: TransferSweepIDSchema,
    timestamp: t.Date({
      description:
        'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    transfer_amount: TransferAmountSchema,
    transfer_id: TransferIDSchema,
    transfer_type: TransferTypeSchema,
  },
  { title: 'TransferEvent', description: 'Represents an event in the Transfers API.' },
)

export const TransferEventListTransferTypeSchema = t.Union([
  t.Union([t.Literal('debit'), t.Literal('credit'), t.Null()], {
    title: 'TransferType',
    description:
      'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  }),
  t.Null(),
])

export const TransferEventListRequestSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          description: 'The account ID to get events for all transactions to/from an account.',
        }),
        t.Null(),
      ]),
    ),
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description:
            'The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    event_types: t.Optional(
      t.Array(TransferEventTypeSchema, { description: 'Filter events by event type.' }),
    ),
    funding_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter transfer events to only those with the specified `funding_account_id`.',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned.',
          default: 0,
        }),
        t.Null(),
      ]),
    ),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The origination account ID to get events for transfers from a specific origination account.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    originator_client_id: t.Optional(
      t.Union([
        t.String({
          description: 'Filter transfer events to only those with the specified originator client.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    sweep_id: t.Optional(t.String({ description: 'Plaid’s unique identifier for a sweep.' })),
    transfer_id: t.Optional(
      t.Union([
        t.String({ title: 'TransferID', description: 'Plaid’s unique identifier for a transfer.' }),
        t.Null(),
      ]),
    ),
    transfer_type: t.Optional(TransferEventListTransferTypeSchema),
  },
  {
    title: 'TransferEventListRequest',
    description: 'Defines the request schema for `/transfer/event/list`',
  },
)

export const TransferEventListResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer_events: t.Array(TransferEventSchema) },
  {
    title: 'TransferEventListResponse',
    description: 'Defines the response schema for `/transfer/event/list`',
  },
)

export const TransferEventSyncRequestSchema = t.Object(
  {
    after_id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
    }),
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of transfer events to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferEventSyncRequest',
    description: 'Defines the request schema for `/transfer/event/sync`',
  },
)

export const TransferEventSyncResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer_events: t.Array(TransferEventSchema) },
  {
    title: 'TransferEventSyncResponse',
    description: 'Defines the response schema for `/transfer/event/sync`',
  },
)

export const TransferEventsUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: t.String({ description: '`TRANSFER_EVENTS_UPDATE`' }),
    webhook_type: t.String({ description: '`TRANSFER`' }),
  },
  {
    title: 'TransferEventsUpdateWebhook',
    description:
      'Fired when new transfer events are available. Receiving this webhook indicates you should fetch the new events from `/transfer/event/sync`.',
  },
)

export const TransferGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    transfer_id: TransferIDSchema,
  },
  { title: 'TransferGetRequest', description: 'Defines the request schema for `/transfer/get`' },
)

export const TransferGetResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer: TransferSchema },
  { title: 'TransferGetResponse', description: 'Defines the response schema for `/transfer/get`' },
)

export const TransferIntentAuthorizationDecisionSchema = t.Union([
  t.UnionEnum(['APPROVED', 'DECLINED'], {
    description:
      "\nA decision regarding the proposed transfer.\n\n`APPROVED` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`DECLINED` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
    default: undefined,
  }),
  t.Null(),
])

export const TransferIntentCreateModeSchema = t.UnionEnum(['PAYMENT', 'DISBURSEMENT'], {
  title: 'TransferIntentCreateMode',
  description:
    "The direction of the flow of transfer funds.\n\n`PAYMENT`: Transfers funds from an end user's account to your business account.\n\n`DISBURSEMENT`: Transfers funds from your business account to an end user's account.",
  default: undefined,
})

export const TransferIntentCreateNetworkSchema = t.UnionEnum(['ach', 'same-day-ach'], {
  title: 'TransferIntentCreateNetwork',
  description:
    'The network or rails used for the transfer. Defaults to `same-day-ach`.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  default: 'same-day-ach',
})

export const TransferIntentStatusSchema = t.UnionEnum(['PENDING', 'SUCCEEDED', 'FAILED'], {
  description:
    'The status of the transfer intent.\n\n`PENDING`: The transfer intent is pending.\n`SUCCEEDED`: The transfer intent was successfully created.\n`FAILED`: The transfer intent was unable to be created.',
  default: undefined,
})

export const TransferIntentCreateSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
        }),
        t.Null(),
      ]),
    ),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    created: t.Date({
      description:
        'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    description: t.String({
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: t.String({ description: "Plaid's unique identifier for the transfer intent object." }),
    iso_currency_code: t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: t.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: t.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: t.String({
      description:
        'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
      deprecated: true,
    }),
    require_guarantee: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
        }),
        t.Null(),
      ]),
    ),
    status: TransferIntentStatusSchema,
    user: TransferUserInResponseSchema,
  },
  {
    title: 'TransferIntentCreate',
    description: 'Represents a transfer intent within Transfer UI.',
  },
)

export const TransferUserInRequestSchema = t.Object(
  {
    address: t.Optional(TransferUserAddressInRequestSchema),
    email_address: t.Optional(t.String({ description: "The user's email address." })),
    legal_name: t.String({ description: "The user's legal name." }),
    phone_number: t.Optional(t.String({ description: "The user's phone number." })),
  },
  {
    title: 'TransferUserInRequest',
    description: 'The legal name and other information for the account holder.',
  },
)

export const TransferIntentCreateRequestSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
        }),
        t.Null(),
      ]),
    ),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    description: t.String({
      minLength: 1,
      maxLength: 8,
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    funding_account_id: t.Optional(TransferFundingAccountIDRequestSchema),
    iso_currency_code: t.Optional(
      t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    ),
    metadata: t.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: t.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    require_guarantee: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    user: TransferUserInRequestSchema,
  },
  {
    title: 'TransferIntentCreateRequest',
    description: 'Defines the request schema for `/transfer/intent/create`',
  },
)

export const TransferIntentCreateResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer_intent: TransferIntentCreateSchema },
  {
    title: 'TransferIntentCreateResponse',
    description: 'Defines the response schema for `/transfer/intent/create`',
  },
)

export const TransferIntentGetFailureReasonSchema = t.Union([
  t.Object(
    {
      error_code: t.Optional(
        t.String({
          description:
            'A code representing the reason for a failed transfer intent (i.e., an API error or the authorization being declined).',
        }),
      ),
      error_message: t.Optional(
        t.String({
          description:
            'A human-readable description of the code associated with a failed transfer intent.',
        }),
      ),
      error_type: t.Optional(t.String({ description: 'A broad categorization of the error.' })),
    },
    {
      title: 'TransferIntentGetFailureReason',
      description:
        'The reason for a failed transfer intent. Returned only if the transfer intent status is `failed`. Null otherwise.',
    },
  ),
  t.Null(),
])

export const TransferIntentGetSchema = t.Object(
  {
    account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The Plaid `account_id` for the account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
        }),
        t.Null(),
      ]),
    ),
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    authorization_decision: TransferIntentAuthorizationDecisionSchema,
    authorization_decision_rationale: TransferAuthorizationDecisionRationaleSchema,
    created: t.Date({
      description:
        'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
    }),
    description: t.String({
      description: 'A description for the underlying transfer. Maximum of 8 characters.',
    }),
    failure_reason: TransferIntentGetFailureReasonSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: t.String({ description: "Plaid's unique identifier for a transfer intent object." }),
    iso_currency_code: t.String({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: t.Optional(TransferMetadataSchema),
    mode: TransferIntentCreateModeSchema,
    network: t.Optional(TransferIntentCreateNetworkSchema),
    origination_account_id: t.String({
      description: 'Plaid’s unique identifier for the origination account used for the transfer.',
      deprecated: true,
    }),
    require_guarantee: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
        }),
        t.Null(),
      ]),
    ),
    status: TransferIntentStatusSchema,
    transfer_id: t.Union([
      t.String({
        description:
          "Plaid's unique identifier for the transfer created through the UI. Returned only if the transfer was successfully created. Null value otherwise.",
      }),
      t.Null(),
    ]),
    user: TransferUserInResponseSchema,
  },
  { title: 'TransferIntentGet', description: 'Represents a transfer intent within Transfer UI.' },
)

export const TransferIntentGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    transfer_intent_id: t.String({
      description: "Plaid's unique identifier for a transfer intent object.",
    }),
  },
  {
    title: 'TransferIntentGetRequest',
    description: 'Defines the request schema for `/transfer/intent/get`',
  },
)

export const TransferIntentGetResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfer_intent: TransferIntentGetSchema },
  {
    title: 'TransferIntentGetResponse',
    description: 'Defines the response schema for `/transfer/intent/get`',
  },
)

export const TransferListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of transfers to return.',
        default: 25,
      }),
    ),
    end_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    funding_account_id: t.Optional(
      t.Union([
        t.String({
          description: 'Filter transfers to only those with the specified `funding_account_id`.',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of transfers to skip before returning results.',
        default: 0,
      }),
    ),
    origination_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter transfers to only those originated through the specified origination account.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    originator_client_id: t.Optional(
      t.Union([
        t.String({
          description: 'Filter transfers to only those with the specified originator client.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'TransferListRequest', description: 'Defines the request schema for `/transfer/list`' },
)

export const TransferListResponseSchema = t.Object(
  { request_id: RequestIDSchema, transfers: t.Array(TransferSchema) },
  {
    title: 'TransferListResponse',
    description: 'Defines the response schema for `/transfer/list`',
  },
)

export const TransferMigrateAccountRequestSchema = t.Object(
  {
    account_number: t.String({ description: "The user's account number." }),
    account_type: t.String({
      description: 'The type of the bank account (`checking` or `savings`).',
    }),
    client_id: t.Optional(APIClientIDSchema),
    routing_number: t.String({ description: "The user's routing number." }),
    secret: t.Optional(APISecretSchema),
    wire_routing_number: t.Optional(
      t.String({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      }),
    ),
  },
  {
    title: 'TransferMigrateAccountRequest',
    description: 'Defines the request schema for `/transfer/migrate_account`',
  },
)

export const TransferMigrateAccountResponseSchema = t.Object(
  {
    access_token: t.String({ description: 'The Plaid `access_token` for the newly created Item.' }),
    account_id: t.String({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  },
  {
    title: 'TransferMigrateAccountResponse',
    description: 'Defines the response schema for `/transfer/migrate_account`',
  },
)

export const TransferOriginatorCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    company_name: t.String({
      minLength: 1,
      description:
        'The company name of the end customer being created. This will be displayed in public-facing surfaces, e.g. Plaid Dashboard.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferOriginatorCreateRequest',
    description: 'Defines the request schema for `/transfer/originator/create`',
  },
)

export const TransferOriginatorCreateResponseSchema = t.Object(
  {
    company_name: t.String({ description: 'The company name of the end customer.' }),
    originator_client_id: t.String({
      description:
        'Client ID of the originator. This identifier will be used when creating transfers and should be stored associated with end user information.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'TransferOriginatorCreateResponse',
    description: 'Defines the response schema for `/transfer/originator/create`',
  },
)

export const TransferOriginatorGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    originator_client_id: t.String({
      description: 'Client ID of the end customer (i.e. the originator).',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferOriginatorGetRequest',
    description: 'Defines the request schema for `/transfer/originator/get`',
  },
)

export const TransferOriginatorGetResponseSchema = t.Object(
  { originator: DetailedOriginatorSchema, request_id: RequestIDSchema },
  {
    title: 'TransferOriginatorGetResponse',
    description: 'Defines the response schema for `/transfer/originator/get`',
  },
)

export const TransferOriginatorListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of originators to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of originators to skip before returning results.',
          default: 0,
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferOriginatorListRequest',
    description: 'Defines the request schema for `/transfer/originator/list`',
  },
)

export const TransferOriginatorListResponseSchema = t.Object(
  { originators: t.Array(OriginatorSchema), request_id: RequestIDSchema },
  {
    title: 'TransferOriginatorListResponse',
    description: 'Defines the response schema for `/transfer/originator/list`',
  },
)

export const TransferQuestionnaireCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    originator_client_id: t.String({ description: 'Client ID of the end customer.' }),
    redirect_uri: t.String({
      description:
        'URL the end customer will be redirected to after completing questions in Plaid-hosted onboarding flow.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferQuestionnaireCreateRequest',
    description: 'Defines the request schema for `/transfer/questionnaire/create`',
  },
)

export const TransferQuestionnaireCreateResponseSchema = t.Object(
  {
    onboarding_url: t.String({
      description: 'Plaid-hosted onboarding URL that you will redirect the end customer to.',
    }),
    request_id: RequestIDSchema,
  },
  {
    title: 'TransferQuestionnaireCreateResponse',
    description: 'Defines the response schema for `/transfer/questionnaire/create`',
  },
)

export const TransferRecurringCancelRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferRecurringCancelRequest',
    description: 'Defines the request schema for `/transfer/recurring/cancel`',
  },
)

export const TransferRecurringCancelResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'TransferRecurringCancelResponse',
    description: 'Defines the response schema for `/transfer/recurring/cancel`',
  },
)

export const TransferRecurringIdempotencyKeySchema = t.String({
  maxLength: 50,
  title: 'TransferRecurringIdempotencyKey',
  description:
    'A random key provided by the client, per unique recurring transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a recurring fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single recurring transfer is created.',
})

export const TransferRecurringCreateRequestSchema = t.Object(
  {
    access_token: TransferAccessTokenSchema,
    account_id: TransferAccountIDSchema,
    ach_class: t.Optional(ACHClassSchema),
    amount: TransferAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    description: t.String({ description: 'The description of the recurring transfer.' }),
    device: TransferDeviceSchema,
    funding_account_id: t.Optional(TransferFundingAccountIDRequestSchema),
    idempotency_key: TransferRecurringIdempotencyKeySchema,
    iso_currency_code: t.Optional(
      t.String({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      }),
    ),
    network: TransferNetworkSchema,
    schedule: TransferRecurringScheduleSchema,
    secret: t.Optional(APISecretSchema),
    test_clock_id: t.Optional(
      t.Union([t.String({ description: 'Plaid’s unique identifier for a test clock.' }), t.Null()]),
    ),
    type: TransferTypeSchema,
    user: TransferUserInRequestSchema,
    user_present: t.Union([
      t.Boolean({
        description:
          'If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'TransferRecurringCreateRequest',
    description: 'Defines the request schema for `/transfer/recurring/create`',
  },
)

export const TransferRecurringCreateResponseSchema = t.Object(
  {
    decision: TransferAuthorizationDecisionSchema,
    decision_rationale: t.Optional(TransferAuthorizationDecisionRationaleSchema),
    recurring_transfer: t.Optional(RecurringTransferNullableSchema),
    request_id: RequestIDSchema,
  },
  {
    title: 'TransferRecurringCreateResponse',
    description: 'Defines the response schema for `/transfer/recurring/create`',
  },
)

export const TransferRecurringGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferRecurringGetRequest',
    description: 'Defines the request schema for `/transfer/recurring/get`',
  },
)

export const TransferRecurringGetResponseSchema = t.Object(
  { recurring_transfer: RecurringTransferSchema, request_id: RequestIDSchema },
  {
    title: 'TransferRecurringGetResponse',
    description: 'Defines the response schema for `/transfer/recurring/get`',
  },
)

export const TransferRecurringListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum number of recurring transfers to return.',
        default: 25,
      }),
    ),
    end_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The end datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
    funding_account_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter recurring transfers to only those with the specified `funding_account_id`.',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of recurring transfers to skip before returning results.',
        default: 0,
      }),
    ),
    secret: t.Optional(APISecretSchema),
    start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'The start datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'TransferRecurringListRequest',
    description: 'Defines the request schema for `/transfer/recurring/list`',
  },
)

export const TransferRecurringListResponseSchema = t.Object(
  { recurring_transfers: t.Array(RecurringTransferSchema), request_id: RequestIDSchema },
  {
    title: 'TransferRecurringListResponse',
    description: 'Defines the response schema for `/transfer/recurring/list`',
  },
)

export const TransferRefundCancelRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    refund_id: TransferRefundIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferRefundCancelRequest',
    description: 'Defines the request schema for `/transfer/refund/cancel`',
  },
)

export const TransferRefundCancelResponseSchema = t.Object(
  { request_id: RequestIDSchema },
  {
    title: 'TransferRefundCancelResponse',
    description: 'Defines the response schema for `/transfer/refund/cancel`',
  },
)

export const TransferRefundIdempotencyKeySchema = t.String({
  maxLength: 50,
  title: 'TransferRefundIdempotencyKey',
  description:
    'A random key provided by the client, per unique refund. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a refund fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single refund is created.',
})

export const TransferRefundCreateRequestSchema = t.Object(
  {
    amount: TransferRefundAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    idempotency_key: TransferRefundIdempotencyKeySchema,
    secret: t.Optional(APISecretSchema),
    transfer_id: TransferIDForRefundSchema,
  },
  {
    title: 'TransferRefundCreateRequest',
    description: 'Defines the request schema for `/transfer/refund/create`',
  },
)

export const TransferRefundCreateResponseSchema = t.Object(
  { refund: TransferRefundSchema, request_id: RequestIDSchema },
  {
    title: 'TransferRefundCreateResponse',
    description: 'Defines the response schema for `/transfer/refund/create`',
  },
)

export const TransferRefundGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    refund_id: TransferRefundIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferRefundGetRequest',
    description: 'Defines the request schema for `/transfer/refund/get`',
  },
)

export const TransferRefundGetResponseSchema = t.Object(
  { refund: TransferRefundSchema, request_id: RequestIDSchema },
  {
    title: 'TransferRefundCreateResponse',
    description: 'Defines the response schema for `/transfer/refund/get`',
  },
)

export const TransferRepaymentSchema = t.Object(
  {
    amount: t.String({
      description: 'Decimal amount of the repayment as it appears on your account ledger.',
    }),
    created: t.Date({
      description: 'The datetime when the repayment occurred, in RFC 3339 format.',
    }),
    iso_currency_code: t.String({ description: 'The currency of the repayment, e.g. "USD".' }),
    repayment_id: t.String({ description: 'Identifier of the repayment.' }),
  },
  {
    title: 'TransferRepayment',
    description:
      'A repayment is created automatically after one or more guaranteed transactions receive a return. If there are multiple eligible returns in a day, they are batched together into a single repayment.\n\nRepayments are sent over ACH, with funds typically available on the next banking day.',
  },
)

export const TransferRepaymentListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of repayments to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    end_date: t.Optional(
      t.Union([
        t.Date({ description: 'The end datetime of repayments to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of repayments to skip before returning results.',
        default: 0,
      }),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({ description: 'The start datetime of repayments to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'TransferRepaymentListRequest',
    description: 'Defines the request schema for `/transfer/repayment/list`',
  },
)

export const TransferRepaymentListResponseSchema = t.Object(
  { repayments: t.Array(TransferRepaymentSchema), request_id: RequestIDSchema },
  {
    title: 'TransferRepaymentListResponse',
    description: 'Defines the response schema for `/transfer/repayments/list`',
  },
)

export const TransferRepaymentReturnSchema = t.Object(
  {
    amount: t.String({ description: 'The value of the returned transfer.' }),
    event_id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The unique identifier of the corresponding `returned` transfer event.',
    }),
    iso_currency_code: t.String({ description: 'The currency of the repayment, e.g. "USD".' }),
    transfer_id: t.String({
      description: 'The unique identifier of the guaranteed transfer that was returned.',
    }),
  },
  {
    title: 'TransferRepaymentReturn',
    description:
      'Represents a return on a Guaranteed ACH transfer that is included in the specified repayment.',
  },
)

export const TransferRepaymentReturnListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of repayments to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of repayments to skip before returning results.',
        default: 0,
      }),
    ),
    repayment_id: t.String({ description: 'Identifier of the repayment to query.' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    title: 'TransferRepaymentReturnListRequest',
    description: 'Defines the request schema for `/transfer/repayment/return/list`',
  },
)

export const TransferRepaymentReturnListResponseSchema = t.Object(
  { repayment_returns: t.Array(TransferRepaymentReturnSchema), request_id: RequestIDSchema },
  {
    title: 'TransferRepaymentReturnListResponse',
    description: 'Defines the response schema for `/transfer/repayments/return/list`',
  },
)

export const TransferSweepGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    sweep_id: t.String({ description: 'Plaid’s unique identifier for a sweep.' }),
  },
  {
    title: 'TransferSweepGetRequest',
    description: 'Defines the request schema for `/transfer/sweep/get`',
  },
)

export const TransferSweepGetResponseSchema = t.Object(
  { request_id: RequestIDSchema, sweep: TransferSweepSchema },
  {
    title: 'TransferSweepGetResponse',
    description: 'Defines the response schema for `/transfer/sweep/get`',
  },
)

export const TransferSweepListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum number of sweeps to return.',
          default: 25,
        }),
        t.Null(),
      ]),
    ),
    end_date: t.Optional(
      t.Union([
        t.Date({ description: 'The end datetime of sweeps to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
    funding_account_id: t.Optional(
      t.Union([
        t.String({
          description: 'Filter sweeps to only those with the specified `funding_account_id`.',
        }),
        t.Null(),
      ]),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The number of sweeps to skip before returning results.',
        default: 0,
      }),
    ),
    originator_client_id: t.Optional(
      t.Union([
        t.String({
          description: 'Filter sweeps to only those with the specified originator client.',
        }),
        t.Null(),
      ]),
    ),
    secret: t.Optional(APISecretSchema),
    start_date: t.Optional(
      t.Union([
        t.Date({ description: 'The start datetime of sweeps to return (RFC 3339 format).' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'TransferSweepListRequest',
    description: 'Defines the request schema for `/transfer/sweep/list`',
  },
)

export const TransferSweepListResponseSchema = t.Object(
  { request_id: RequestIDSchema, sweeps: t.Array(TransferSweepSchema) },
  {
    title: 'TransferSweepListResponse',
    description: 'Defines the response schema for `/transfer/sweep/list`',
  },
)

export const UpdateEntityScreeningRequestSearchTermsSchema = t.Union([
  t.Object(
    {
      client_id: APIClientIDSchema,
      country: t.Optional(GenericCountryCodeSchema),
      document_number: t.Optional(WatchlistScreeningDocumentValueSchema),
      email_address: t.Optional(EmailAddressSchema),
      entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
      legal_name: t.Optional(EntityWatchlistScreeningNameSchema),
      phone_number: t.Optional(WatchlistScreeningPhoneNumberSchema),
      secret: APISecretSchema,
      url: t.Optional(URLSchema),
    },
    { description: 'Search terms for editing an entity watchlist screening' },
  ),
  t.Null(),
])

export const WatchlistScreeningIndividualNameSchema = t.String({
  minLength: 1,
  example: 'Aleksey Potemkin',
  title: 'WatchlistScreeningIndividualName',
  description: 'The legal name of the individual being screened.',
})

export const UpdateIndividualScreeningRequestSearchTermsSchema = t.Union([
  t.Object(
    {
      country: t.Optional(GenericCountryCodeSchema),
      date_of_birth: t.Optional(ISO8601DateSchema),
      document_number: t.Optional(WatchlistScreeningDocumentValueSchema),
      legal_name: t.Optional(WatchlistScreeningIndividualNameSchema),
      watchlist_program_id: t.Optional(WatchlistProgramIDSchema),
    },
    { description: 'Search terms for editing an individual watchlist screening' },
  ),
  t.Null(),
])

export const UserCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        'A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
    }),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'UserCreateRequest defines the request schema for `/user/create`' },
)

export const UserCreateResponseSchema = t.Object(
  { request_id: RequestIDSchema, user_id: UserIdSchema, user_token: UserTokenSchema },
  { description: 'UserCreateResponse defines the response schema for `/user/create`' },
)

export const UserCustomPasswordSchema = t.Object(
  {
    force_error: t.String({
      description:
        'An error code to force on Item creation. Possible values are:\n\n`"INSTITUTION_NOT_RESPONDING"`\n`"INSTITUTION_NO_LONGER_SUPPORTED"`\n`"INVALID_CREDENTIALS"`\n`"INVALID_MFA"`\n`"ITEM_LOCKED"`\n`"ITEM_LOGIN_REQUIRED"`\n`"ITEM_NOT_SUPPORTED"`\n`"INVALID_LINK_TOKEN"`\n`"MFA_NOT_SUPPORTED"`\n`"NO_ACCOUNTS"`\n`"PLAID_ERROR"`\n`"USER_INPUT_TIMEOUT"`\n`"USER_SETUP_REQUIRED"`',
    }),
    mfa: MFASchema,
    override_accounts: t.Array(OverrideAccountsSchema, {
      description:
        'An array of account overrides to configure the accounts for the Item. By default, if no override is specified, transactions and account data will be randomly generated based on the account type and subtype, and other products will have fixed or empty data.',
    }),
    recaptcha: t.String({
      description:
        'You may trigger a reCAPTCHA in Plaid Link in the Sandbox environment by using the recaptcha field. Possible values are `good` or `bad`. A value of `good` will result in successful Item creation and `bad` will result in a `RECAPTCHA_BAD` error to simulate a failed reCAPTCHA. Both values require the reCAPTCHA to be manually solved within Plaid Link.',
    }),
    seed: t.String({
      description:
        "A seed, in the form of a string, that will be used to randomly generate account and transaction data, if this data is not specified using the `override_accounts` argument. If no seed is specified, the randomly generated data will be different each time.\n\nNote that transactions data is generated relative to the Item's creation date. Different Items created on different dates with the same seed for transactions data will have different dates for the transactions. The number of days between each transaction and the Item creation will remain constant. For example, an Item created on December 15 might show a transaction on December 14. An Item created on December 20, using the same seed, would show that same transaction occurring on December 19.",
    }),
    version: t.Optional(
      t.Union([
        t.String({
          description:
            'The version of the password schema to use, possible values are 1 or 2. The default value is 2. You should only specify 1 if you know it is necessary for your test suite.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'UserCustomPassword',
    description:
      'Custom test accounts are configured with a JSON configuration object formulated according to the schema below. All top level fields are optional. Sending an empty object as a configuration will result in an account configured with random balances and transaction history.',
  },
)

export const UserPermissionRevokedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`USER_PERMISSION_REVOKED`' }),
    webhook_type: t.String({ description: '`ITEM`' }),
  },
  {
    title: 'UserPermissionRevokedWebhook',
    description:
      'The `USER_PERMISSION_REVOKED` webhook is fired when an end user has used either the [my.plaid.com portal](https://my.plaid.com) or the financial institution’s consent portal to revoke the permission that they previously granted to access an Item. Once access to an Item has been revoked, it cannot be restored. If the user subsequently returns to your application, a new Item must be created for the user.',
  },
)

export const VerificationExpiredWebhookSchema = t.Object(
  {
    account_id: t.String({
      description: 'The `account_id` of the account associated with the webhook',
    }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: t.String({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: t.String({ description: '`AUTH`' }),
  },
  {
    title: 'VerificationExpiredWebhook',
    description:
      'Fired when an Item was not verified via automated micro-deposits after seven days since the automated micro-deposit was made.',
  },
)

export const VerificationRefreshStatusSchema = t.UnionEnum(
  [
    'VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED',
    'VERIFICATION_REFRESH_SUCCESSFUL',
    'VERIFICATION_REFRESH_NOT_FOUND',
  ],
  {
    title: 'VerificationRefreshStatus',
    description:
      'The verification refresh status. One of the following:\n\n`"VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"VERIFICATION_REFRESH_SUCCESSFUL"` The income verification refresh was successful.\n`"VERIFICATION_REFRESH_NOT_FOUND"` No new data was found after the income verification refresh.',
    default: undefined,
  },
)

export const WalletBalanceSchema = t.Object(
  {
    current: t.Number({
      format: 'double',
      description: 'The total amount of funds in the account',
    }),
    iso_currency_code: t.String({ description: 'The ISO-4217 currency code of the balance' }),
  },
  { title: 'WalletBalance', description: 'An object representing the e-wallet balance' },
)

export const WalletNumbersSchema = t.Object(
  {
    bacs: t.Optional(RecipientBACSSchema),
    international: t.Optional(NumbersInternationalIBANSchema),
  },
  { title: 'WalletNumbers', description: 'An object representing the e-wallet account numbers' },
)

export const WalletStatusSchema = t.UnionEnum(['UNKNOWN', 'ACTIVE', 'CLOSED'], {
  description:
    'The status of the wallet.\n\n`UNKNOWN`: The wallet status is unknown.\n\n`ACTIVE`: The wallet is active and ready to send money to and receive money from.\n\n`CLOSED`: The wallet is closed. Any transactions made to or from this wallet will error.',
  default: undefined,
})

export const WalletSchema = t.Object(
  {
    balance: WalletBalanceSchema,
    numbers: WalletNumbersSchema,
    recipient_id: t.Optional(
      t.String({
        description: 'The ID of the recipient that corresponds to the e-wallet account numbers',
      }),
    ),
    status: WalletStatusSchema,
    wallet_id: t.String({ description: 'A unique ID identifying the e-wallet' }),
  },
  { title: 'Wallet', description: 'An object representing the e-wallet' },
)

export const WalletISOCurrencyCodeSchema = t.UnionEnum(['GBP', 'EUR'], {
  title: 'ISO Currency Code',
  description: 'An ISO-4217 currency code, used with e-wallets and transactions.',
  default: undefined,
})

export const WalletCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    iso_currency_code: WalletISOCurrencyCodeSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'WalletCreateRequest defines the request schema for `/wallet/create`' },
)

export const WalletCreateResponseSchema = t.Intersect(
  [WalletSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  { description: 'WalletCreateResponse defines the response schema for `/wallet/create`' },
)

export const WalletGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    wallet_id: t.String({ minLength: 1, description: 'The ID of the e-wallet' }),
  },
  { description: 'WalletGetRequest defines the request schema for `/wallet/get`' },
)

export const WalletGetResponseSchema = t.Intersect(
  [WalletSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  { description: 'WalletGetResponse defines the response schema for `/wallet/get`' },
)

export const WalletListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 20,
        description: 'The number of e-wallets to fetch',
        default: 10,
      }),
    ),
    cursor: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets starting from the most recent, and in descending order.',
      }),
    ),
    iso_currency_code: t.Optional(WalletISOCurrencyCodeSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'WalletListRequest defines the request schema for `/wallet/list`' },
)

export const WalletListResponseSchema = t.Object(
  {
    next_cursor: t.Optional(
      t.String({
        description:
          'Cursor used for fetching e-wallets created before the latest e-wallet provided in this response',
      }),
    ),
    request_id: RequestIDSchema,
    wallets: t.Array(WalletSchema, { description: 'An array of e-wallets' }),
  },
  { description: 'WalletListResponse defines the response schema for `/wallet/list`' },
)

export const WalletTransactionAmountSchema = t.Object(
  {
    iso_currency_code: WalletISOCurrencyCodeSchema,
    value: t.Number({
      format: 'double',
      minimum: 1,
      description:
        'The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`.',
    }),
  },
  { title: 'WalletTransactionAmount', description: 'The amount and currency of a transaction' },
)

export const WalletTransactionCounterpartyBACSSchema = t.Intersect(
  [RecipientBACSSchema, t.Object({})],
  { description: "The account number and sort code of the counterparty's account" },
)

export const WalletTransactionCounterpartyInternationalSchema = t.Union([
  t.Object(
    { iban: t.Optional(NumbersIBANSchema) },
    { description: 'International Bank Account Number for a Wallet Transaction' },
  ),
  t.Null(),
])

export const WalletTransactionCounterpartyNumbersSchema = t.Object(
  {
    bacs: t.Optional(WalletTransactionCounterpartyBACSSchema),
    international: t.Optional(WalletTransactionCounterpartyInternationalSchema),
  },
  {
    title: 'WalletTransactionCounterpartyNumbers',
    description:
      "The counterparty's bank account numbers. Exactly one of IBAN or BACS data is required.",
  },
)

export const WalletTransactionCounterpartySchema = t.Object(
  {
    name: t.String({ minLength: 1, description: 'The name of the counterparty' }),
    numbers: WalletTransactionCounterpartyNumbersSchema,
  },
  {
    title: 'WalletTransactionCounterparty',
    description: "An object representing the e-wallet transaction's counterparty",
  },
)

export const WalletTransactionSchema = t.Object(
  {
    amount: WalletTransactionAmountSchema,
    counterparty: WalletTransactionCounterpartySchema,
    created_at: t.Date({
      description:
        'Timestamp when the transaction was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
    }),
    last_status_update: t.Date({
      description:
        'The date and time of the last time the `status` was updated, in IS0 8601 format',
    }),
    payment_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The payment id that this transaction is associated with, if any. This is present only for transaction types `PIS_PAY_IN` and `REFUND`.',
        }),
        t.Null(),
      ]),
    ),
    reference: t.String({ description: 'A reference for the transaction' }),
    status: WalletTransactionStatusSchema,
    transaction_id: t.String({ description: 'A unique ID identifying the transaction' }),
    type: t.UnionEnum(['BANK_TRANSFER', 'PAYOUT', 'PIS_PAY_IN', 'REFUND', 'FUNDS_SWEEP'], {
      description:
        "The type of the transaction. The supported transaction types that are returned are:\n`BANK_TRANSFER:` a transaction which credits an e-wallet through an external bank transfer.\n\n`PAYOUT:` a transaction which debits an e-wallet by disbursing funds to a counterparty.\n\n`PIS_PAY_IN:` a payment which credits an e-wallet through Plaid's Payment Initiation Services (PIS) APIs. For more information see the [Payment Initiation endpoints](https://plaid.com/docs/api/products/payment-initiation/).\n\n`REFUND:` a transaction which debits an e-wallet by refunding a previously initiated payment made through Plaid's [PIS APIs](https://plaid.com/docs/api/products/payment-initiation/).\n\n`FUNDS_SWEEP`: an automated transaction which debits funds from an e-wallet to a designated client-owned account.",
      default: undefined,
    }),
    wallet_id: t.String({
      description:
        'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
    }),
  },
  { title: 'WalletTransaction', description: 'The transaction details' },
)

export const WalletTransactionExecuteRequestSchema = t.Object(
  {
    amount: WalletTransactionAmountSchema,
    client_id: t.Optional(APIClientIDSchema),
    counterparty: WalletTransactionCounterpartySchema,
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    reference: t.String({
      minLength: 6,
      maxLength: 18,
      description:
        'A reference for the transaction. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.\nEnsure that the `reference` field is unique for each transaction.',
    }),
    secret: t.Optional(APISecretSchema),
    wallet_id: t.String({ minLength: 1, description: 'The ID of the e-wallet to debit from' }),
  },
  {
    description:
      'WalletTransactionExecuteRequest defines the request schema for `/wallet/transaction/execute`',
  },
)

export const WalletTransactionExecuteResponseSchema = t.Object(
  {
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
    transaction_id: t.String({ description: 'A unique ID identifying the transaction' }),
  },
  {
    description:
      'WalletTransactionExecuteResponse defines the response schema for `/wallet/transaction/execute`',
  },
)

export const WalletTransactionGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    transaction_id: t.String({ minLength: 1, description: 'The ID of the transaction to fetch' }),
  },
  {
    description:
      'WalletTransactionGetRequest defines the request schema for `/wallet/transaction/get`',
  },
)

export const WalletTransactionGetResponseSchema = t.Intersect(
  [WalletTransactionSchema, t.Object({ request_id: t.Optional(RequestIDSchema) })],
  {
    title: 'WalletTransactionGetResponse',
    description:
      'WalletTransactionGetResponse defines the response schema for `/wallet/transaction/get`',
  },
)

export const WalletTransactionListRequestOptionsSchema = t.Union([
  t.Object(
    {
      end_time: t.Optional(
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
        }),
      ),
      start_time: t.Optional(
        t.Date({
          description:
            'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
        }),
      ),
    },
    { description: 'Additional wallet transaction options' },
  ),
  t.Null(),
])

export const WalletTransactionListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description: 'The number of transactions to fetch',
        default: 10,
      }),
    ),
    cursor: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      }),
    ),
    options: t.Optional(WalletTransactionListRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    wallet_id: t.String({
      minLength: 1,
      description: 'The ID of the e-wallet to fetch transactions from',
    }),
  },
  {
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  },
)

export const WalletTransactionListResponseSchema = t.Object(
  {
    next_cursor: t.Optional(
      t.String({
        description:
          'Cursor used for fetching transactions created before the latest transaction provided in this response',
      }),
    ),
    request_id: RequestIDSchema,
    transactions: t.Array(WalletTransactionSchema, {
      description: 'An array of transactions of an e-wallet, associated with the given `wallet_id`',
    }),
  },
  {
    description:
      'WalletTransactionListResponse defines the response schema for `/wallet/transaction/list`',
  },
)

export const WalletTransactionStatusUpdateWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    new_status: WalletTransactionStatusSchema,
    old_status: WalletTransactionStatusSchema,
    timestamp: t.Date({
      description:
        'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
    }),
    transaction_id: t.String({
      description: 'The `transaction_id` for the wallet transaction being updated',
    }),
    webhook_code: t.String({ description: '`WALLET_TRANSACTION_STATUS_UPDATE`' }),
    webhook_type: t.String({ description: '`WALLET`' }),
  },
  {
    title: 'WalletTransactionStatusUpdateWebhook',
    description: 'Fired when the status of a wallet transaction has changed.',
  },
)

export const WalletTransactionsListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 200,
        description: 'The number of transactions to fetch',
        default: 10,
      }),
    ),
    cursor: t.Optional(
      t.String({
        maxLength: 256,
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      }),
    ),
    options: t.Optional(WalletTransactionListRequestOptionsSchema),
    secret: t.Optional(APISecretSchema),
    wallet_id: t.String({
      minLength: 1,
      description: 'The ID of the e-wallet to fetch transactions from',
    }),
  },
  {
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  },
)

export const WatchlistScreeningEntityCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    search_terms: EntityWatchlistSearchTermsSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for creating an entity screening review' },
)

export const WatchlistScreeningEntityCreateResponseSchema = t.Object(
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

export const WatchlistScreeningEntityGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an entity watchlist screening' },
)

export const WatchlistScreeningEntityGetResponseSchema = t.Object(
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

export const WatchlistScreeningEntityHistoryListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing changes to entity watchlist screenings' },
)

export const WatchlistScreeningEntityHistoryListResponseSchema = t.Object(
  {
    entity_watchlist_screenings: t.Array(EntityWatchlistScreeningSchema, {
      description: 'List of entity watchlist screening',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screenings' },
)

export const WatchlistScreeningEntityHitListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing hits for an entity watchlist screening' },
)

export const WatchlistScreeningEntityHitListResponseSchema = t.Object(
  {
    entity_watchlist_screening_hits: t.Array(EntityWatchlistScreeningHitSchema, {
      description: 'List of entity watchlist screening hits',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening hits' },
)

export const WatchlistScreeningEntityListRequestSchema = t.Object(
  {
    assignee: t.Optional(DashboardUserIDSchema),
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    cursor: t.Optional(CursorSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: t.Optional(APISecretSchema),
    status: t.Optional(WatchlistScreeningStatusSchema),
  },
  { description: 'Request input for listing entity watchlist screenings' },
)

export const WatchlistScreeningEntityListResponseSchema = t.Object(
  {
    entity_watchlist_screenings: t.Array(EntityWatchlistScreeningSchema, {
      description: 'List of entity watchlist screening',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screenings' },
)

export const WatchlistScreeningEntityProgramGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for fetching an entity watchlist program' },
)

export const WatchlistScreeningEntityProgramGetResponseSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: t.Boolean({
      example: true,
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
    }),
    lists_enabled: t.Array(EntityWatchlistCodeSchema, {
      uniqueItems: true,
      example: ['EU_CON'],
      description: 'Watchlists enabled for the associated program',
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

export const WatchlistScreeningEntityProgramListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing entity watchlist screening programs' },
)

export const WatchlistScreeningEntityProgramListResponseSchema = t.Object(
  {
    entity_watchlist_programs: t.Array(EntityWatchlistProgramSchema, {
      description: 'List of entity watchlist screening programs',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening programs' },
)

export const WatchlistScreeningEntityReviewCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    comment: t.Optional(ReviewCommentSchema),
    confirmed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for creating a review for an entity screening' },
)

export const WatchlistScreeningEntityReviewCreateResponseSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(EntityWatchlistScreeningHitIDSchema, {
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

export const WatchlistScreeningEntityReviewListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing reviews for an entity watchlist screening' },
)

export const WatchlistScreeningEntityReviewListResponseSchema = t.Object(
  {
    entity_watchlist_screening_reviews: t.Array(EntityWatchlistScreeningReviewSchema, {
      description: 'List of entity watchlist screening reviews',
    }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  },
  { description: 'Paginated list of entity watchlist screening reviews' },
)

export const WatchlistScreeningEntityUpdateRequestResettableFieldSchema = t.Literal('assignee', {
  description: 'The name of a field that can be reset back to null',
})

export const WatchlistScreeningEntityUpdateRequestResettableFieldListSchema = t.Union([
  t.Array(WatchlistScreeningEntityUpdateRequestResettableFieldSchema, {
    description: 'A list of fields to reset back to null',
  }),
  t.Null(),
])

export const WatchlistScreeningEntityUpdateRequestSchema = t.Object(
  {
    assignee: t.Optional(DashboardUserIDSchema),
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    reset_fields: t.Optional(WatchlistScreeningEntityUpdateRequestResettableFieldListSchema),
    search_terms: t.Optional(UpdateEntityScreeningRequestSearchTermsSchema),
    secret: t.Optional(APISecretSchema),
    status: t.Optional(WatchlistScreeningStatusSchema),
  },
  { description: 'Request input for editing an entity watchlist screening' },
)

export const WatchlistScreeningEntityUpdateResponseSchema = t.Object(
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

export const WatchlistScreeningHitIDSchema = t.String({
  example: 'scrhit_52xR9LKo77r1Np',
  title: 'WatchlistScreeningHitID',
  description: 'ID of the associated screening hit.',
})

export const WatchlistScreeningHitSchema = t.Object(
  {
    analysis: t.Optional(ScreeningHitAnalysisSchema),
    data: t.Optional(ScreeningHitDataSchema),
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
    title: 'WatchlistScreeningHit',
    description:
      'Data from a government watchlist or PEP list that has been attached to the screening.',
  },
)

export const WatchlistScreeningIndividualIDSchema = t.String({
  example: 'scr_52xR9LKo77r1Np',
  title: 'WatchlistScreeningIndividualID',
  description: 'ID of the associated screening.',
})

export const WatchlistScreeningSearchTermsSchema = t.Object(
  {
    country: GenericCountryCodeNullableSchema,
    date_of_birth: ISO8601DateNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    legal_name: WatchlistScreeningIndividualNameSchema,
    version: t.Number({
      example: 1,
      description:
        'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
    }),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Search terms for creating an individual watchlist screening' },
)

export const WatchlistScreeningIndividualSchema = t.Object(
  {
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  },
  {
    title: 'WatchlistScreeningIndividual',
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  },
)

export const WatchlistScreeningRequestSearchTermsSchema = t.Object(
  {
    country: t.Optional(GenericCountryCodeSchema),
    date_of_birth: t.Optional(ISO8601DateSchema),
    document_number: t.Optional(WatchlistScreeningDocumentValueSchema),
    legal_name: WatchlistScreeningIndividualNameSchema,
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Search inputs for creating a watchlist screening' },
)

export const WatchlistScreeningIndividualCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    search_terms: WatchlistScreeningRequestSearchTermsSchema,
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for creating an individual watchlist screening' },
)

export const WatchlistScreeningIndividualCreateResponseSchema = t.Object(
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

export const WatchlistScreeningIndividualGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for fetching an individual watchlist screening' },
)

export const WatchlistScreeningIndividualGetResponseSchema = t.Object(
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

export const WatchlistScreeningIndividualHistoryListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing changes to watchlist screenings for individuals' },
)

export const WatchlistScreeningIndividualHistoryListResponseSchema = t.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: t.Array(WatchlistScreeningIndividualSchema, {
      description: 'List of individual watchlist screenings',
    }),
  },
  { description: 'Paginated list of individual watchlist screenings.' },
)

export const WatchlistScreeningIndividualHitListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing hits for an individual watchlist screening' },
)

export const WatchlistScreeningIndividualHitListResponseSchema = t.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_hits: t.Array(WatchlistScreeningHitSchema, {
      description: 'List of individual watchlist screening hits',
    }),
  },
  { description: 'Paginated list of individual watchlist screening hits' },
)

export const WatchlistScreeningIndividualListRequestSchema = t.Object(
  {
    assignee: t.Optional(DashboardUserIDSchema),
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
    status: t.Optional(WatchlistScreeningStatusSchema),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Request input for listinging watchlist screenings for individuals' },
)

export const WatchlistScreeningIndividualListResponseSchema = t.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: t.Array(WatchlistScreeningIndividualSchema, {
      description: 'List of individual watchlist screenings',
    }),
  },
  { description: 'Paginated list of individual watchlist screenings.' },
)

export const WatchlistScreeningIndividualProgramGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    secret: t.Optional(APISecretSchema),
    watchlist_program_id: WatchlistProgramIDSchema,
  },
  { description: 'Request input for fetching an individual watchlist program' },
)

export const WatchlistScreeningIndividualProgramGetResponseSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: t.Boolean({
      example: true,
      description:
        'Indicator specifying whether the program is enabled and will perform daily rescans.',
    }),
    lists_enabled: t.Array(IndividualWatchlistCodeSchema, {
      uniqueItems: true,
      example: ['US_SDN'],
      description: 'Watchlists enabled for the associated program',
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

export const WatchlistScreeningIndividualProgramListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
  },
  { description: 'Request input for listing watchlist screening programs for individuals' },
)

export const WatchlistScreeningIndividualProgramListResponseSchema = t.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_programs: t.Array(IndividualWatchlistProgramSchema, {
      description: 'List of individual watchlist screening programs',
    }),
  },
  { description: 'Paginated list of individual watchlist screening programs' },
)

export const WatchlistScreeningIndividualReviewCreateRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    comment: t.Optional(ReviewCommentSchema),
    confirmed_hits: t.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    secret: t.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for creating a screening review' },
)

export const WatchlistScreeningReviewIDSchema = t.String({
  example: 'rev_aCLNRxK3UVzn2r',
  title: 'WatchlistScreeningReviewID',
  description: 'ID of the associated review.',
})

export const WatchlistScreeningIndividualReviewCreateResponseSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: t.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(WatchlistScreeningHitIDSchema, {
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

export const WatchlistScreeningIndividualReviewListRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    cursor: t.Optional(CursorSchema),
    secret: t.Optional(APISecretSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for listing reviews for an individual watchlist screening' },
)

export const WatchlistScreeningReviewSchema = t.Object(
  {
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: t.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
    }),
    dismissed_hits: t.Array(WatchlistScreeningHitIDSchema, {
      description:
        'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
    }),
    id: WatchlistScreeningReviewIDSchema,
  },
  {
    title: 'WatchlistScreeningReview',
    description:
      'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  },
)

export const WatchlistScreeningIndividualReviewListResponseSchema = t.Object(
  {
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_reviews: t.Array(WatchlistScreeningReviewSchema, {
      description: 'List of screening reviews',
    }),
  },
  { description: 'Paginated list of screening reviews' },
)

export const WatchlistScreeningIndividualUpdateRequestResettableFieldSchema = t.Literal(
  'assignee',
  { description: 'The name of a field that can be reset back to null' },
)

export const WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema = t.Union([
  t.Array(WatchlistScreeningIndividualUpdateRequestResettableFieldSchema, {
    description: 'A list of fields to reset back to null',
  }),
  t.Null(),
])

export const WatchlistScreeningIndividualUpdateRequestSchema = t.Object(
  {
    assignee: t.Optional(DashboardUserIDSchema),
    client_id: t.Optional(APIClientIDSchema),
    client_user_id: t.Optional(ClientUserIDSchema),
    reset_fields: t.Optional(WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema),
    search_terms: t.Optional(UpdateIndividualScreeningRequestSearchTermsSchema),
    secret: t.Optional(APISecretSchema),
    status: t.Optional(WatchlistScreeningStatusSchema),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  },
  { description: 'Request input for editing an individual watchlist screening' },
)

export const WatchlistScreeningIndividualUpdateResponseSchema = t.Object(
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

export const WebhookUpdateAcknowledgedWebhookSchema = t.Object(
  {
    environment: WebhookEnvironmentValuesSchema,
    error: t.Optional(PlaidErrorSchema),
    item_id: ItemIdSchema,
    new_webhook_url: t.String({ description: 'The new webhook URL' }),
    webhook_code: t.String({ description: '`WEBHOOK_UPDATE_ACKNOWLEDGED`' }),
    webhook_type: t.String({ description: '`ITEM`' }),
  },
  {
    title: 'WebhookUpdateAcknowledgedWebhook',
    description:
      "Fired when an Item's webhook is updated. This will be sent to the newly specified webhook.",
  },
)

export const WebhookVerificationKeyGetRequestSchema = t.Object(
  {
    client_id: t.Optional(APIClientIDSchema),
    key_id: t.String({ description: 'The key ID ( `kid` ) from the JWT header.' }),
    secret: t.Optional(APISecretSchema),
  },
  {
    description:
      'WebhookVerificationKeyGetRequest defines the request schema for `/webhook_verification_key/get`',
  },
)

export const WebhookVerificationKeyGetResponseSchema = t.Object(
  { key: JWKPublicKeySchema, request_id: RequestIDSchema },
  {
    description:
      'WebhookVerificationKeyGetResponse defines the response schema for `/webhook_verification_key/get`',
  },
)
