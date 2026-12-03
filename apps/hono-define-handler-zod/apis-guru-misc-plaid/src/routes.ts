import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ACHClassSchema = z
  .enum(['ccd', 'ppd', 'tel', 'web'])
  .meta({
    description:
      'Specifies the use case of the transfer. Required for transfers on an ACH network.\n\n`"ccd"` - Corporate Credit or Debit - fund transfer between two corporate bank accounts\n\n`"ppd"` - Prearranged Payment or Deposit - the transfer is part of a pre-existing relationship with a consumer, eg. bill payment\n\n`"tel"` - Telephone-Initiated Entry\n\n`"web"` - Internet-Initiated Entry - debits from a consumer’s account where their authorization is obtained over the Internet',
  })

export type ACHClass = z.infer<typeof ACHClassSchema>

export const APIClientIDSchema = z
  .string()
  .meta({
    description:
      'Your Plaid API `client_id`. The `client_id` is required and may be provided either in the `PLAID-CLIENT-ID` header or as part of a request body.',
  })

export type APIClientID = z.infer<typeof APIClientIDSchema>

export const APISecretSchema = z
  .string()
  .meta({
    description:
      'Your Plaid API `secret`. The `secret` is required and may be provided either in the `PLAID-SECRET` header or as part of a request body.',
  })

export type APISecret = z.infer<typeof APISecretSchema>

export const APRSchema = z
  .looseObject({
    apr_percentage: z.number().meta({ description: 'Annual Percentage Rate applied.\n' }),
    apr_type: z
      .enum(['balance_transfer_apr', 'cash_apr', 'purchase_apr', 'special'])
      .meta({ description: 'The type of balance to which the APR applies.' }),
    balance_subject_to_apr: z
      .number()
      .nullable()
      .meta({
        description:
          'Amount of money that is subjected to the APR if a balance was carried beyond payment due date. How it is calculated can vary by card issuer. It is often calculated as an average daily balance.',
      }),
    interest_charge_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount of money charged due to interest from last statement.' }),
  })
  .meta({ description: 'Information about the APR on the account.' })

export type APR = z.infer<typeof APRSchema>

export const AccessTokenSchema = z
  .string()
  .meta({ description: 'The access token associated with the Item data is being requested for.' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AccessTokenNullableSchema = z
  .string()
  .nullable()
  .meta({ description: 'The access token associated with the Item data is being requested for.' })

export type AccessTokenNullable = z.infer<typeof AccessTokenNullableSchema>

export const AccountProductAccessSchema = z
  .object({
    account_data: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow the application to access account data. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    statements: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow the application to access bank statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    tax_documents: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow the application to access tax documents. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Allow the application to access specific products on this account' })

export type AccountProductAccess = z.infer<typeof AccountProductAccessSchema>

export const AccountProductAccessNullableSchema = z
  .intersection(AccountProductAccessSchema, z.any())
  .nullable()
  .meta({ description: 'Allow the application to access specific products on this account' })

export type AccountProductAccessNullable = z.infer<typeof AccountProductAccessNullableSchema>

export const AccountAccessSchema = z
  .object({
    account_product_access: AccountProductAccessNullableSchema.exactOptional(),
    authorized: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow the application to see this account (and associated details, including balance) in the list of accounts  If unset, defaults to `true`.',
      })
      .exactOptional(),
    unique_id: z
      .string()
      .meta({
        description:
          'The unique account identifier for this account. This value must match that returned by the data access API for this account.',
      }),
  })
  .meta({
    description:
      'Allow or disallow product access by account. Unlisted (e.g. missing) accounts will be considered `new_accounts`.',
  })

export type AccountAccess = z.infer<typeof AccountAccessSchema>

export const AccountBalanceSchema = z
  .looseObject({
    available: z
      .number()
      .nullable()
      .meta({
        description:
          'The amount of funds available to be withdrawn from the account, as determined by the financial institution.\n\nFor `credit`-type accounts, the `available` balance typically equals the `limit` less the `current` balance, less any pending outflows plus any pending inflows.\n\nFor `depository`-type accounts, the `available` balance typically equals the `current` balance less any pending outflows plus any pending inflows. For `depository`-type accounts, the `available` balance does not include the overdraft limit.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the `available` balance is the total cash available to withdraw as presented by the institution.\n\nNote that not all institutions calculate the `available`  balance. In the event that `available` balance is unavailable, Plaid will return an `available` balance value of `null`.\n\nAvailable balance may be cached and is not guaranteed to be up-to-date in realtime unless the value was returned by `/accounts/balance/get`.\n\nIf `current` is `null` this field is guaranteed not to be `null`.',
      }),
    current: z
      .number()
      .nullable()
      .meta({
        description:
          "The total amount of funds in or owed by the account.\n\nFor `credit`-type accounts, a positive balance indicates the amount owed; a negative amount indicates the lender owing the account holder.\n\nFor `loan`-type accounts, the current balance is the principal remaining on the loan, except in the case of student loan accounts at Sallie Mae (`ins_116944`). For Sallie Mae student loans, the account's balance includes both principal and any outstanding interest.\n\nFor `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier), the current balance is the total value of assets as presented by the institution.\n\nNote that balance information may be cached unless the value was returned by `/accounts/balance/get`; if the Item is enabled for Transactions, the balance will be at least as recent as the most recent Transaction update. If you require realtime balance information, use the `available` balance as provided by `/accounts/balance/get`.\n\nWhen returned by `/accounts/balance/get`, this field may be `null`. When this happens, `available` is guaranteed not to be `null`.",
      }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the balance. Always null if `unofficial_currency_code` is non-null.',
      }),
    last_updated_datetime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time that the balance for the given account has been updated\n\nThis is currently only provided when the `min_last_updated_datetime` is passed when calling `/accounts/balance/get` for `ins_128026` (Capital One).',
      })
      .exactOptional(),
    limit: z
      .number()
      .nullable()
      .meta({
        description:
          'For `credit`-type accounts, this represents the credit limit.\n\nFor `depository`-type accounts, this represents the pre-arranged overdraft limit, which is common for current (checking) accounts in Europe.\n\nIn North America, this field is typically only available for `credit`-type accounts.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the balance. Always null if `iso_currency_code` is non-null. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `unofficial_currency_code`s.',
      }),
  })
  .meta({
    description:
      'A set of fields describing the balance for an account. Balance information may be cached unless the balance object was returned by `/accounts/balance/get`.',
  })

export type AccountBalance = z.infer<typeof AccountBalanceSchema>

export const AccountSubtypeSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'See the [Account type schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full listing of account types and corresponding subtypes.',
  })

export type AccountSubtype = z.infer<typeof AccountSubtypeSchema>

export const AccountTypeSchema = z
  .enum(['investment', 'credit', 'depository', 'loan', 'brokerage', 'other'])
  .meta({
    description:
      '`investment:` Investment account. In API versions 2018-05-22 and earlier, this type is called `brokerage` instead.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountBaseSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description:
          "Plaid’s unique identifier for the account. This value will not change unless Plaid can't reconcile the account with the data returned by the financial institution. This may occur, for example, when the name of the account changes. If this happens a new `account_id` will be assigned to the account.\n\nThe `account_id` can also change if the `access_token` is deleted and the same credentials that were used to generate that `access_token` are used to generate a new `access_token` on a later date. In that case, the new `account_id` will be different from the old `account_id`.\n\nIf an account with a specific `account_id` disappears instead of changing, the account is likely closed. Closed accounts are not returned by the Plaid API.\n\nLike all Plaid identifiers, the `account_id` is case sensitive.",
      }),
    balances: AccountBalanceSchema,
    mask: z
      .string()
      .nullable()
      .meta({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the account, either assigned by the user or by the financial institution itself',
      }),
    official_name: z
      .string()
      .nullable()
      .meta({
        description: 'The official name of the account as given by the financial institution',
      }),
    persistent_account_id: z
      .string()
      .meta({
        description:
          'A unique and persistent identifier for accounts that can be used to trace multiple instances of the same account across different Items for depository accounts. This is currently an opt-in field and only supported for Chase Items.',
      })
      .exactOptional(),
    subtype: AccountSubtypeSchema,
    type: AccountTypeSchema,
    verification_status: z
      .enum([
        'automatically_verified',
        'pending_automatic_verification',
        'pending_manual_verification',
        'manually_verified',
        'verification_expired',
        'verification_failed',
      ])
      .meta({
        description:
          'The current verification status of an Auth Item initiated through Automated or Manual micro-deposits.  Returned for Auth Items only.\n\n`pending_automatic_verification`: The Item is pending automatic verification\n\n`pending_manual_verification`: The Item is pending manual micro-deposit verification. Items remain in this state until the user successfully verifies the two amounts.\n\n`automatically_verified`: The Item has successfully been automatically verified\t\n\n`manually_verified`: The Item has successfully been manually verified\n\n`verification_expired`: Plaid was unable to automatically verify the deposit within 7 calendar days and will no longer attempt to validate the Item. Users may retry by submitting their information again through Link.\n\n`verification_failed`: The Item failed manual micro-deposit verification because the user exhausted all 3 verification attempts. Users may retry by submitting their information again through Link.\t\n\t',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single account at a financial institution.' })

export type AccountBase = z.infer<typeof AccountBaseSchema>

export const HistoricalBalanceSchema = z
  .looseObject({
    current: z
      .number()
      .meta({
        description:
          'The total amount of funds in the account, calculated from the `current` balance in the `balance` object by subtracting inflows and adding back outflows according to the posted date of each transaction.\n\nIf the account has any pending transactions, historical balance amounts on or after the date of the earliest pending transaction may differ if retrieved in subsequent Asset Reports as a result of those pending transactions posting.',
      }),
    date: z.iso
      .date()
      .meta({
        description:
          'The date of the calculated historical balance, in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD)',
      }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the balance. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the balance. Always `null` if `iso_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
  })
  .meta({ description: 'An object representing a balance held by an account in the past' })

export type HistoricalBalance = z.infer<typeof HistoricalBalanceSchema>

export const AddressDataSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'The full city name' }),
    country: z.string().nullable().meta({ description: 'The ISO 3166-1 alpha-2 country code' }),
    postal_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
    region: z
      .string()
      .nullable()
      .meta({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      }),
    street: z
      .string()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
  })
  .meta({ description: 'Data about the components comprising an address.' })

export type AddressData = z.infer<typeof AddressDataSchema>

export const AddressSchema = z
  .looseObject({
    data: AddressDataSchema,
    primary: z
      .boolean()
      .meta({
        description: 'When `true`, identifies the address as the primary address on an account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A physical mailing address.' })

export type Address = z.infer<typeof AddressSchema>

export const EmailSchema = z
  .looseObject({
    data: z.string().meta({ description: 'The email address.' }),
    primary: z
      .boolean()
      .meta({
        description:
          'When `true`, identifies the email address as the primary email on an account.',
      }),
    type: z
      .enum(['primary', 'secondary', 'other'])
      .meta({
        description: 'The type of email account as described by the financial institution.',
      }),
  })
  .meta({ description: 'An object representing an email address' })

export type Email = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z
  .looseObject({
    data: z.string().meta({ description: 'The phone number.' }),
    primary: z
      .boolean()
      .meta({
        description:
          'When `true`, identifies the phone number as the primary number on an account.',
      }),
    type: z
      .enum(['home', 'work', 'office', 'mobile', 'mobile1', 'other'])
      .meta({ description: 'The type of phone number.' }),
  })
  .meta({ description: 'A phone number' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const OwnerSchema = z
  .looseObject({
    addresses: z
      .array(AddressSchema)
      .meta({
        description:
          'Data about the various addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
      }),
    emails: z
      .array(EmailSchema)
      .meta({
        description:
          'A list of email addresses associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
      }),
    names: z
      .array(z.string())
      .meta({
        description:
          "A list of names associated with the account by the financial institution. In the case of a joint account, Plaid will make a best effort to report the names of all account holders.\n\nIf an Item contains multiple accounts with different owner names, some institutions will report all names associated with the Item in each account's `names` array.",
      }),
    phone_numbers: z
      .array(PhoneNumberSchema)
      .meta({
        description:
          'A list of phone numbers associated with the account by the financial institution. May be an empty array if no relevant information is returned from the financial institution.',
      }),
  })
  .meta({
    description:
      'Data returned from the financial institution about the owner or owners of an account. Only the `names` array must be non-empty.',
  })

export type Owner = z.infer<typeof OwnerSchema>

export const OwnershipTypeSchema = z
  .enum(['individual', 'joint', 'association', 'trust'])
  .nullable()
  .meta({
    description:
      'How an asset is owned.\n\n`association`: Ownership by a corporation, partnership, or unincorporated association, including for-profit and not-for-profit organizations.\n`individual`: Ownership by an individual.\n`joint`: Joint ownership by multiple parties.\n`trust`: Ownership by a revocable or irrevocable trust.',
  })

export type OwnershipType = z.infer<typeof OwnershipTypeSchema>

export const LocationSchema = z
  .looseObject({
    address: z
      .string()
      .nullable()
      .meta({ description: 'The street address where the transaction occurred.' }),
    city: z.string().nullable().meta({ description: 'The city where the transaction occurred.' }),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The ISO 3166-1 alpha-2 country code where the transaction occurred.' }),
    lat: z
      .number()
      .nullable()
      .meta({ description: 'The latitude where the transaction occurred.' }),
    lon: z
      .number()
      .nullable()
      .meta({ description: 'The longitude where the transaction occurred.' }),
    postal_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The postal code where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      }),
    region: z
      .string()
      .nullable()
      .meta({
        description:
          'The region or state where the transaction occurred. In API versions 2018-05-22 and earlier, this field is called `state`.',
      }),
    store_number: z
      .string()
      .nullable()
      .meta({ description: 'The merchant defined store number where the transaction occurred.' }),
  })
  .meta({ description: 'A representation of where a transaction took place' })

export type Location = z.infer<typeof LocationSchema>

export const PaymentMetaSchema = z
  .looseObject({
    by_order_of: z
      .string()
      .nullable()
      .meta({
        description:
          'The party initiating a wire transfer. Will be `null` if the transaction is not a wire transfer.',
      }),
    payee: z
      .string()
      .nullable()
      .meta({ description: 'For transfers, the party that is receiving the transaction.' }),
    payer: z
      .string()
      .nullable()
      .meta({ description: 'For transfers, the party that is paying the transaction.' }),
    payment_method: z.string().nullable().meta({ description: "The type of transfer, e.g. 'ACH'" }),
    payment_processor: z
      .string()
      .nullable()
      .meta({ description: 'The name of the payment processor' }),
    ppd_id: z.string().nullable().meta({ description: 'The ACH PPD ID for the payer.' }),
    reason: z
      .string()
      .nullable()
      .meta({ description: 'The payer-supplied description of the transfer.' }),
    reference_number: z
      .string()
      .nullable()
      .meta({
        description: 'The transaction reference number supplied by the financial institution.',
      }),
  })
  .meta({
    description:
      'Transaction information specific to inter-bank transfers. If the transaction was not an inter-bank transfer, all fields will be `null`.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, the `payment_meta` key will always appear, but no data elements are guaranteed. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
  })

export type PaymentMeta = z.infer<typeof PaymentMetaSchema>

export const TransactionBaseSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The ID of the account in which this transaction occurred.' }),
    account_owner: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the account owner. This field is not typically populated and only relevant when dealing with sub-accounts.',
      })
      .exactOptional(),
    amount: z
      .number()
      .meta({
        description:
          "The settled value of the transaction, denominated in the transactions's currency, as stated in `iso_currency_code` or `unofficial_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
      }),
    category: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
      })
      .exactOptional(),
    category_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nIf the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
      })
      .exactOptional(),
    check_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The check number of the transaction. This field is only populated for check transactions.',
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted. Both dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
      }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    location: LocationSchema.exactOptional(),
    logo_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The logo associated with the merchant, if available. Formatted as a 100x100 pixels PNG file path.',
      })
      .exactOptional(),
    merchant_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The merchant name, as enriched by Plaid from the `name` field. This is typically a more human-readable version of the merchant counterparty in the transaction. For some bank transactions (such as checks or account transfers) where there is no meaningful merchant name, this value will be `null`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The merchant name or transaction description.\n\nIf the `transactions` object was returned by a Transactions endpoint such as `/transactions/get`, this field will always appear. If the `transactions` object was returned by an Assets endpoint such as `/asset_report/get/` or `/asset_report/pdf/get`, this field will only appear in an Asset Report with Insights.',
      })
      .exactOptional(),
    original_description: z
      .string()
      .nullable()
      .meta({
        description:
          'The string returned by the financial institution to describe the transaction. For transactions returned by `/transactions/get`, this field is in beta and will be omitted unless the client is both enrolled in the closed beta program and has set `options.include_original_description` to `true`.',
      })
      .exactOptional(),
    payment_meta: PaymentMetaSchema.exactOptional(),
    pending: z
      .boolean()
      .meta({
        description:
          'When `true`, identifies the transaction as pending or unsettled. Pending transaction details (name, type, amount, category ID) may change before they are settled.',
      }),
    pending_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The ID of a posted transaction's associated pending transaction, where applicable.",
      })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({
        description:
          'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
      }),
    transaction_type: z
      .enum(['digital', 'place', 'special', 'unresolved'])
      .meta({
        description:
          'Please use the `payment_channel` field, `transaction_type` will be deprecated in the future.\n\n`digital:` transactions that took place online.\n\n`place:` transactions that were made at a physical location.\n\n`special:` transactions that relate to banks, e.g. fees or deposits.\n\n`unresolved:` transactions that do not fit into the other three types.\n',
        deprecated: true,
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the transaction. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    website: z
      .string()
      .nullable()
      .meta({ description: 'The website associated with the merchant, if available.' })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a transaction' })

export type TransactionBase = z.infer<typeof TransactionBaseSchema>

export const CreditCategorySchema = z
  .looseObject({
    detailed: z
      .string()
      .meta({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
    primary: z
      .string()
      .meta({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
  })
  .nullable()
  .meta({
    description:
      'Information describing the intent of the transaction. Most relevant for credit use cases, but not limited to such use cases.',
  })

export type CreditCategory = z.infer<typeof CreditCategorySchema>

export const AssetReportTransactionSchema = z
  .intersection(
    TransactionBaseSchema,
    z.looseObject({
      credit_category: CreditCategorySchema.exactOptional(),
      date_transacted: z
        .string()
        .nullable()
        .meta({ description: 'The date on which the transaction took place, in IS0 8601 format.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A transaction on the asset report' })

export type AssetReportTransaction = z.infer<typeof AssetReportTransactionSchema>

export const AccountAssetsSchema = z
  .intersection(
    AccountBaseSchema,
    z.looseObject({
      days_available: z
        .number()
        .meta({
          description:
            'The duration of transaction history available for this Item, typically defined as the time since the date of the earliest transaction in that account. Only returned by Assets endpoints.',
        })
        .exactOptional(),
      historical_balances: z
        .array(HistoricalBalanceSchema)
        .meta({
          description:
            'Calculated data about the historical balances on the account. Only returned by Assets endpoints and currently not supported by `brokerage` or `investment` accounts.',
        })
        .exactOptional(),
      owners: z
        .array(OwnerSchema)
        .meta({
          description:
            'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        })
        .exactOptional(),
      ownership_type: OwnershipTypeSchema.exactOptional(),
      transactions: z
        .array(AssetReportTransactionSchema)
        .meta({
          description:
            'Transaction history associated with the account. Only returned by Assets endpoints. Transaction history returned by endpoints such as `/transactions/get` or `/investments/transactions/get` will be returned in the top-level `transactions` field instead.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Asset information about an account' })

export type AccountAssets = z.infer<typeof AccountAssetsSchema>

export const AccountFilterSubtypesSchema = z
  .array(z.string().meta({ description: 'List of account subtypes.' }))
  .meta({ description: 'A list of account subtypes to be filtered.' })

export type AccountFilterSubtypes = z.infer<typeof AccountFilterSubtypesSchema>

export const AccountFilterSchema = z
  .object({
    credit: AccountFilterSubtypesSchema.exactOptional(),
    depository: AccountFilterSubtypesSchema.exactOptional(),
    investment: AccountFilterSubtypesSchema.exactOptional(),
    loan: AccountFilterSubtypesSchema.exactOptional(),
  })
  .meta({
    description:
      'Enumerates the account subtypes that the application wishes for the user to be able to select from. For more details refer to Plaid documentation on account filters.',
  })

export type AccountFilter = z.infer<typeof AccountFilterSchema>

export const CreditAccountSubtypeSchema = z
  .enum(['credit card', 'paypal', 'all'])
  .meta({
    description:
      'Valid account subtypes for credit accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-credit).',
  })

export type CreditAccountSubtype = z.infer<typeof CreditAccountSubtypeSchema>

export const CreditAccountSubtypesSchema = z
  .array(CreditAccountSubtypeSchema)
  .meta({
    description:
      'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  })

export type CreditAccountSubtypes = z.infer<typeof CreditAccountSubtypesSchema>

export const CreditFilterSchema = z
  .looseObject({ account_subtypes: CreditAccountSubtypesSchema })
  .meta({ description: 'A filter to apply to `credit`-type accounts' })

export type CreditFilter = z.infer<typeof CreditFilterSchema>

export const DepositoryAccountSubtypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Valid account subtypes for depository accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-depository).',
  })

export type DepositoryAccountSubtype = z.infer<typeof DepositoryAccountSubtypeSchema>

export const DepositoryAccountSubtypesSchema = z
  .array(DepositoryAccountSubtypeSchema)
  .meta({
    description:
      'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  })

export type DepositoryAccountSubtypes = z.infer<typeof DepositoryAccountSubtypesSchema>

export const DepositoryFilterSchema = z
  .looseObject({ account_subtypes: DepositoryAccountSubtypesSchema })
  .meta({ description: 'A filter to apply to `depository`-type accounts' })

export type DepositoryFilter = z.infer<typeof DepositoryFilterSchema>

export const InvestmentAccountSubtypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Valid account subtypes for investment accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-investment).',
  })

export type InvestmentAccountSubtype = z.infer<typeof InvestmentAccountSubtypeSchema>

export const InvestmentAccountSubtypesSchema = z
  .array(InvestmentAccountSubtypeSchema)
  .meta({
    description:
      'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  })

export type InvestmentAccountSubtypes = z.infer<typeof InvestmentAccountSubtypesSchema>

export const InvestmentFilterSchema = z
  .looseObject({ account_subtypes: InvestmentAccountSubtypesSchema })
  .meta({
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  })

export type InvestmentFilter = z.infer<typeof InvestmentFilterSchema>

export const LoanAccountSubtypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Valid account subtypes for loan accounts. For a list containing descriptions of each subtype, see [Account schemas](https://plaid.com/docs/api/accounts/#StandaloneAccountType-loan).',
  })

export type LoanAccountSubtype = z.infer<typeof LoanAccountSubtypeSchema>

export const LoanAccountSubtypesSchema = z
  .array(LoanAccountSubtypeSchema)
  .meta({
    description:
      'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  })

export type LoanAccountSubtypes = z.infer<typeof LoanAccountSubtypesSchema>

export const LoanFilterSchema = z
  .looseObject({ account_subtypes: LoanAccountSubtypesSchema })
  .meta({ description: 'A filter to apply to `loan`-type accounts' })

export type LoanFilter = z.infer<typeof LoanFilterSchema>

export const AccountFiltersResponseSchema = z
  .looseObject({
    credit: CreditFilterSchema.exactOptional(),
    depository: DepositoryFilterSchema.exactOptional(),
    investment: InvestmentFilterSchema.exactOptional(),
    loan: LoanFilterSchema.exactOptional(),
  })
  .meta({
    description: 'The `account_filters` specified in the original call to `/link/token/create`.\n',
  })

export type AccountFiltersResponse = z.infer<typeof AccountFiltersResponseSchema>

export const AccountIdentitySchema = z
  .intersection(
    AccountBaseSchema,
    z.looseObject({
      owners: z
        .array(OwnerSchema)
        .meta({
          description:
            'Data returned by the financial institution about the account owner or owners. Only returned by Identity or Assets endpoints. For business accounts, the name reported may be either the name of the individual or the name of the business, depending on the institution. Multiple owners on a single account will be represented in the same `owner` object, not in multiple owner objects within the array. In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29)',
        }),
    }),
  )
  .meta({ description: 'Identity information about an account' })

export type AccountIdentity = z.infer<typeof AccountIdentitySchema>

export const AddressMatchScoreSchema = z
  .looseObject({
    is_postal_code_match: z
      .boolean()
      .nullable()
      .meta({ description: 'postal code was provided for both and was a match' })
      .exactOptional(),
    score: z
      .int()
      .nullable()
      .meta({
        description:
          'Match score for address. 100 is a perfect match and 0 is a no match. If the address is missing from either the API or financial institution, this is empty.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Score found by matching address provided by the API with the address on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  })

export type AddressMatchScore = z.infer<typeof AddressMatchScoreSchema>

export const EmailAddressMatchScoreSchema = z
  .looseObject({
    score: z
      .int()
      .nullable()
      .meta({
        description:
          'Match score for normalized email. 100 is a perfect match and 0 is a no match. If the email is missing from either the API or financial institution, this is empty.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Score found by matching email provided by the API with the email on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  })

export type EmailAddressMatchScore = z.infer<typeof EmailAddressMatchScoreSchema>

export const NameMatchScoreSchema = z
  .looseObject({
    is_business_name_detected: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If the name on either of the names that was matched for the score was a business name, with corp, llc, ltd etc in the name. While this being true confirms business name, false means it was either not a business name or Plaid could not detect it as such, since a lot of business names match owner names and are hard to detect.',
      })
      .exactOptional(),
    is_first_name_or_last_name_match: z
      .boolean()
      .nullable()
      .meta({ description: 'first or last name completely matched' })
      .exactOptional(),
    is_nickname_match: z
      .boolean()
      .nullable()
      .meta({ description: 'nickname matched, example Jennifer and Jenn.' })
      .exactOptional(),
    score: z
      .int()
      .nullable()
      .meta({
        description:
          'Represents the match score for name. 100 is a perfect score, 85-99 means a strong match, 50-84 is a partial match, less than 50 is a weak match and 0 is a complete mismatch. If the name is missing from either the API or financial institution, this is empty.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Score found by matching name provided by the API with the name on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  })

export type NameMatchScore = z.infer<typeof NameMatchScoreSchema>

export const PhoneNumberMatchScoreSchema = z
  .looseObject({
    score: z
      .int()
      .nullable()
      .meta({
        description:
          'Match score for normalized phone number. 100 is a perfect match and 0 is a no match. If the phone number is missing from either the API or financial institution, this is empty.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Score found by matching phone number provided by the API with the phone number on the account at the financial institution. If the account contains multiple owners, the maximum match score is filled.',
  })

export type PhoneNumberMatchScore = z.infer<typeof PhoneNumberMatchScoreSchema>

export const AccountIdentityMatchScoreSchema = z
  .intersection(
    AccountBaseSchema,
    z.looseObject({
      address: AddressMatchScoreSchema.exactOptional(),
      email_address: EmailAddressMatchScoreSchema.exactOptional(),
      legal_name: NameMatchScoreSchema.exactOptional(),
      phone_number: PhoneNumberMatchScoreSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Identity match scores for an account' })

export type AccountIdentityMatchScore = z.infer<typeof AccountIdentityMatchScoreSchema>

export const IdentityUpdateTypesSchema = z
  .enum(['PHONES', 'ADDRESSES', 'EMAILS', 'NAMES'])
  .meta({ description: 'The possible types of identity data that may have changed.' })

export type IdentityUpdateTypes = z.infer<typeof IdentityUpdateTypesSchema>

export const AccountIdsWithUpdatedIdentitySchema = z
  .record(z.string(), z.array(IdentityUpdateTypesSchema))
  .meta({
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective identity attributes that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["PHONES"] }`\n',
  })

export type AccountIdsWithUpdatedIdentity = z.infer<typeof AccountIdsWithUpdatedIdentitySchema>

export const AccountSelectionCardinalitySchema = z
  .enum(['SINGLE_SELECT', 'MULTI_SELECT', 'ALL'])
  .meta({
    description:
      'The application requires that accounts be limited to a specific cardinality.\n`MULTI_SELECT`: indicates that the user should be allowed to pick multiple accounts.\n`SINGLE_SELECT`: indicates that the user should be allowed to pick only a single account.\n`ALL`: indicates that the user must share all of their accounts and should not be given the opportunity to de-select',
  })

export type AccountSelectionCardinality = z.infer<typeof AccountSelectionCardinalitySchema>

export const AccountSubtypesSchema = z
  .array(AccountSubtypeSchema)
  .meta({
    description:
      'An array of account subtypes to display in Link. If not specified, all account subtypes will be shown. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema). ',
  })

export type AccountSubtypes = z.infer<typeof AccountSubtypesSchema>

export const MinLastUpdatedDatetimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the oldest acceptable balance when making a request to `/accounts/balance/get`.\n\nIf the balance that is pulled for `ins_128026` (Capital One) is older than the given timestamp, an `INVALID_REQUEST` error with the code of `LAST_UPDATED_DATETIME_OUT_OF_RANGE` will be returned with the most recent timestamp for the requested account contained in the response.\n\nThis field is only used when the institution is `ins_128026` (Capital One), in which case a value must be provided or an `INVALID_REQUEST` error with the code of `INVALID_FIELD` will be returned. For all other institutions, this field is ignored.',
  })

export type MinLastUpdatedDatetime = z.infer<typeof MinLastUpdatedDatetimeSchema>

export const AccountsBalanceGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` to retrieve for the Item. The default value is `null`.\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      })
      .exactOptional(),
    min_last_updated_datetime: MinLastUpdatedDatetimeSchema.exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/accounts/balance/get` results.' })

export type AccountsBalanceGetRequestOptions = z.infer<
  typeof AccountsBalanceGetRequestOptionsSchema
>

export const AccountsBalanceGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: AccountsBalanceGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AccountsBalanceGetRequest defines the request schema for `/accounts/balance/get`',
  })

export type AccountsBalanceGetRequest = z.infer<typeof AccountsBalanceGetRequestSchema>

export const AccountsGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({ description: 'An array of `account_ids` to retrieve for the Account.' })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/accounts/get` results.' })

export type AccountsGetRequestOptions = z.infer<typeof AccountsGetRequestOptionsSchema>

export const AccountsGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: AccountsGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'AccountsGetRequest defines the request schema for `/accounts/get`' })

export type AccountsGetRequest = z.infer<typeof AccountsGetRequestSchema>

export const ProductsSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'A list of products that an institution can support. All Items must be initialized with at least one product. The Balance product is always available and does not need to be specified during initialization.',
  })

export type Products = z.infer<typeof ProductsSchema>

export const PlaidErrorTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'A broad categorization of the error. Safe for programmatic use.' })

export type PlaidErrorType = z.infer<typeof PlaidErrorTypeSchema>

export const PlaidErrorSchema = z
  .looseObject({
    causes: z
      .array(z.any())
      .meta({
        description:
          'In the Assets product, a request can pertain to more than one Item. If an error is returned for such a request, `causes` will return an array of errors containing a breakdown of these errors on the individual Item level, if any can be identified.\n\n`causes` will only be provided for the `error_type` `ASSET_REPORT_ERROR`. `causes` will also not be populated inside an error nested within a `warning` object.',
      })
      .exactOptional(),
    display_message: z
      .string()
      .nullable()
      .meta({
        description:
          'A user-friendly representation of the error code. `null` if the error is not related to user action.\n\nThis may change over time and is not safe for programmatic use.',
      }),
    documentation_url: z
      .string()
      .meta({
        description: 'The URL of a Plaid documentation page with more information about the error',
      })
      .exactOptional(),
    error_code: z
      .string()
      .meta({ description: 'The particular error code. Safe for programmatic use.' }),
    error_message: z
      .string()
      .meta({
        description:
          'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
      }),
    error_type: PlaidErrorTypeSchema,
    request_id: z
      .string()
      .meta({
        description:
          'A unique ID identifying the request, to be used for troubleshooting purposes. This field will be omitted in errors provided by webhooks.',
      })
      .exactOptional(),
    status: z
      .number()
      .nullable()
      .meta({
        description:
          'The HTTP status code associated with the error. This will only be returned in the response body when the error information is provided via a webhook.',
      })
      .exactOptional(),
    suggested_action: z
      .string()
      .nullable()
      .meta({ description: 'Suggested steps for resolving the error' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. An Item with a non-`null` error object will only be part of an API response when calling `/item/get` to view Item status. Otherwise, error fields will be `null` if no error has occurred; if an error has occurred, an error code will be returned instead.',
  })

export type PlaidError = z.infer<typeof PlaidErrorSchema>

export const ItemSchema = z
  .looseObject({
    available_products: z
      .array(ProductsSchema)
      .meta({
        description:
          'A list of products available for the Item that have not yet been accessed. The contents of this array will be mutually exclusive with `billed_products`.',
      }),
    billed_products: z
      .array(ProductsSchema)
      .meta({
        description:
          'A list of products that have been billed for the Item. The contents of this array will be mutually exclusive with `available_products`. Note - `billed_products` is populated in all environments but only requests in Production are billed. Also note that products that are billed on a pay-per-call basis rather than a pay-per-Item basis, such as `balance`, will not appear here.\n',
      }),
    consent_expiration_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The RFC 3339 timestamp after which the consent provided by the end user will expire. Upon consent expiration, the item will enter the `ITEM_LOGIN_REQUIRED` error state. To circumvent the `ITEM_LOGIN_REQUIRED` error and maintain continuous consent, the end user can reauthenticate via Link’s update mode in advance of the consent expiration time.\n\nNote - This is only relevant for certain OAuth-based institutions. For all other institutions, this field will be null.\n',
      }),
    consented_products: z
      .array(ProductsSchema)
      .meta({
        description:
          'Beta: A list of products that have gone through consent collection for the Item. Only present for those enabled in the beta.\n',
      })
      .exactOptional(),
    error: PlaidErrorSchema,
    institution_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid Institution ID associated with the Item. Field is `null` for Items created via Same Day Micro-deposits.',
      })
      .exactOptional(),
    item_id: z
      .string()
      .meta({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      }),
    products: z
      .array(ProductsSchema)
      .meta({ description: 'A list of authorized products for the Item.\n' })
      .exactOptional(),
    update_type: z
      .enum(['background', 'user_present_required'])
      .meta({
        description:
          'Indicates whether an Item requires user interaction to be updated, which can be the case for Items with some forms of two-factor authentication.\n\n`background` - Item can be updated in the background\n\n`user_present_required` - Item requires user interaction to be updated',
      }),
    webhook: z
      .string()
      .nullable()
      .meta({ description: 'The URL registered to receive webhooks for the Item.' }),
  })
  .meta({ description: 'Metadata about the Item.' })

export type Item = z.infer<typeof ItemSchema>

export const RequestIDSchema = z
  .string()
  .meta({
    description:
      'A unique identifier for the request, which can be used for troubleshooting. This identifier, like all Plaid identifiers, is case sensitive.',
  })

export type RequestID = z.infer<typeof RequestIDSchema>

export const AccountsGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({
        description:
          'An array of financial institution accounts associated with the Item.\nIf `/accounts/balance/get` was called, each account will include real-time balance information.',
      }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'AccountsGetResponse defines the response schema for `/accounts/get` and `/accounts/balance/get`.',
  })

export type AccountsGetResponse = z.infer<typeof AccountsGetResponseSchema>

export const ActionStateSchema = z
  .enum(['UNKNOWN', 'ATTEMPT', 'SUCCESS', 'FAILURE', 'SKIPPED'])
  .meta({ description: 'Enum representing the state of the action/activity.' })

export type ActionState = z.infer<typeof ActionStateSchema>

export const ActivityTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Types of consent activities' })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const ProductAccessSchema = z
  .looseObject({
    accounts_details_transactions: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to "accounts_details_transactions". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    accounts_routing_number: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to "accounts_routing_number". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    accounts_statements: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to "accounts_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    accounts_tax_statements: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to "accounts_tax_statements". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    auth: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to account number details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    customers_profiles: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to "customers_profiles". Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    identity: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to the Identity product (name, email, phone, address). Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    statements: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to statements. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
    transactions: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to transaction details. Only used by certain partners. If relevant to the partner and unset, defaults to `true`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The product access being requested. Used to or disallow product access across all accounts. If unset, defaults to all products allowed.',
  })

export type ProductAccess = z.infer<typeof ProductAccessSchema>

export const ScopesSchema = z
  .object({
    accounts: z.array(AccountAccessSchema).exactOptional(),
    new_accounts: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'Allow access to newly opened accounts as they are opened. If unset, defaults to `true`.',
      })
      .exactOptional(),
    product_access: ProductAccessSchema.exactOptional(),
  })
  .meta({ description: 'The scopes object' })

export type Scopes = z.infer<typeof ScopesSchema>

export const ScopesNullableSchema = z
  .intersection(ScopesSchema, z.any())
  .nullable()
  .meta({ description: 'The scopes object' })

export type ScopesNullable = z.infer<typeof ScopesNullableSchema>

export const ApplicationIDSchema = z
  .string()
  .meta({
    description:
      'This field will map to the application ID that is returned from /item/applications/list, or provided to the institution in an oauth redirect.',
  })

export type ApplicationID = z.infer<typeof ApplicationIDSchema>

export const ActivitySchema = z
  .object({
    activity: ActivityTypeSchema,
    id: z.string().meta({ description: 'A unique identifier for the activity' }),
    initiated_date: z
      .string()
      .meta({
        description:
          'The date and time this activity was initiated [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
        examples: ['2020-01-01'],
      }),
    initiator: z
      .string()
      .meta({ description: 'Application ID of the client who initiated the activity.' }),
    scopes: ScopesNullableSchema.exactOptional(),
    state: ActionStateSchema,
    target_application_id: ApplicationIDSchema.exactOptional(),
  })
  .meta({ description: 'Describes a consent activity.' })

export type Activity = z.infer<typeof ActivitySchema>

export const AddressDataNullableSchema = z
  .intersection(AddressDataSchema, z.any())
  .nullable()
  .meta({ description: 'Data about the components comprising an address.' })

export type AddressDataNullable = z.infer<typeof AddressDataNullableSchema>

export const AddressNullableSchema = z
  .intersection(AddressSchema, z.any())
  .nullable()
  .meta({ description: 'A physical mailing address.' })

export type AddressNullable = z.infer<typeof AddressNullableSchema>

export const AddressPurposeLabelSchema = z
  .enum(['residential', 'commercial', 'no_data'])
  .meta({
    description:
      "Field describing whether the associated address is being used for commercial or residential purposes.\n\nNote: This value will be `no_data` when Plaid does not have sufficient data to determine the address's use.",
    examples: ['residential'],
  })

export type AddressPurposeLabel = z.infer<typeof AddressPurposeLabelSchema>

export const ApplicationSchema = z
  .object({
    application_id: ApplicationIDSchema,
    application_url: z
      .string()
      .nullable()
      .meta({ description: "The URL for the application's website" }),
    city: z
      .string()
      .nullable()
      .meta({ description: 'A string representing the city of the client’s headquarters.' }),
    company_legal_name: z
      .string()
      .nullable()
      .meta({ description: 'A string representing the name of client’s legal entity.' }),
    country_code: z
      .string()
      .nullable()
      .meta({
        description: 'A string representing the country code of the client’s headquarters.',
      }),
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'A human-readable name of the application for display purposes' }),
    join_date: z.iso
      .date()
      .meta({
        description:
          'The date this application was granted production access at Plaid in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
      }),
    logo_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL that links to the application logo image.' }),
    name: z.string().meta({ description: 'The name of the application' }),
    postal_code: z
      .string()
      .nullable()
      .meta({ description: 'A string representing the postal code of the client’s headquarters.' }),
    reason_for_access: z
      .string()
      .nullable()
      .meta({
        description:
          'A string provided by the connected app stating why they use their respective enabled products.',
      }),
    region: z
      .string()
      .nullable()
      .meta({ description: 'A string representing the region of the client’s headquarters.' }),
    use_case: z
      .string()
      .nullable()
      .meta({ description: 'A string representing client’s broad use case as assessed by Plaid.' }),
  })
  .meta({ description: 'Metadata about the application' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationGetRequestSchema = z
  .object({
    application_id: ApplicationIDSchema,
    client_id: APIClientIDSchema,
    secret: APISecretSchema,
  })
  .meta({ description: 'ApplicationGetRequest defines the schema for `/application/get`' })

export type ApplicationGetRequest = z.infer<typeof ApplicationGetRequestSchema>

export const ApplicationGetResponseSchema = z
  .looseObject({ application: ApplicationSchema, request_id: RequestIDSchema })
  .meta({
    description: 'ApplicationGetResponse defines the response schema for `/application/get`',
  })

export type ApplicationGetResponse = z.infer<typeof ApplicationGetResponseSchema>

export const AssetTypeSchema = z
  .enum(['CheckingAccount', 'SavingsAccount', 'Investment', 'MoneyMarketFund', 'Other'])
  .meta({
    description:
      'A value from a MISMO prescribed list that specifies financial assets in a mortgage loan transaction. Assets may be either liquid or fixed and are associated with a corresponding asset amount.',
  })

export type AssetType = z.infer<typeof AssetTypeSchema>

export const AssetDetailSchema = z
  .looseObject({
    AssetAccountIdentifier: z
      .string()
      .meta({ description: 'A unique alphanumeric string identifying an asset.' }),
    AssetAsOfDate: z
      .string()
      .meta({ description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD' }),
    AssetAvailableBalanceAmount: z
      .number()
      .meta({ description: 'Asset Account Available Balance.' }),
    AssetCurrentBalanceAmount: z
      .number()
      .meta({ description: 'A vendor created unique Identifier' }),
    AssetDaysRequestedCount: z
      .int()
      .meta({
        description:
          'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
      }),
    AssetDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
    AssetOwnershipType: z
      .string()
      .nullable()
      .meta({ description: 'Ownership type of the asset account.' }),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
    AssetUniqueIdentifier: z.string().meta({ description: 'A vendor created unique Identifier.' }),
  })
  .meta({ description: 'Details about an asset.' })

export type AssetDetail = z.infer<typeof AssetDetailSchema>

export const AssetHolderNameSchema = z
  .looseObject({
    FullName: z
      .string()
      .meta({ description: 'The unparsed name of either an individual or a legal entity.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetHolderName = z.infer<typeof AssetHolderNameSchema>

export const AssetHolderSchema = z
  .looseObject({ NAME: AssetHolderNameSchema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetHolder = z.infer<typeof AssetHolderSchema>

export const AssetOwnerSchema = z
  .looseObject({
    AssetOwnerText: z.string().nullable().meta({ description: 'Account Owner Full Name.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetOwner = z.infer<typeof AssetOwnerSchema>

export const AssetOwnersSchema = z
  .looseObject({
    ASSET_OWNER: z
      .array(AssetOwnerSchema)
      .meta({ description: 'Multiple Occurances of Account Owners Full Name up to 4.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetOwners = z.infer<typeof AssetOwnersSchema>

export const AssetTransactionDescriptionSchema = z
  .looseObject({
    AssetTransactionDescription: z
      .string()
      .meta({ description: 'Asset Transaction Description String up to 3 occurances 1 required.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetTransactionDescription = z.infer<typeof AssetTransactionDescriptionSchema>

export const AssetTransactionCategoryTypeSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ description: 'Asset Transaction Category Type Enumerated derived by Vendor.' })

export type AssetTransactionCategoryType = z.infer<typeof AssetTransactionCategoryTypeSchema>

export const AssetTransactionTypeSchema = z
  .enum(['Credit', 'Debit'])
  .meta({ description: 'Asset Transaction Type.' })

export type AssetTransactionType = z.infer<typeof AssetTransactionTypeSchema>

export const AssetTransactionDetailSchema = z
  .looseObject({
    AssetTransactionAmount: z.number().meta({ description: 'Asset Transaction Amount.' }),
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: z.iso.date().meta({ description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: z
      .string()
      .nullable()
      .meta({ description: 'Populate with who did the transaction.' }),
    AssetTransactionPostDate: z.iso.date().meta({ description: 'Asset Transaction Post Date.' }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
    AssetTransactionUniqueIdentifier: z
      .string()
      .meta({ description: 'A vendor created unique Identifier.' }),
    FinancialInstitutionTransactionIdentifier: z
      .string()
      .nullable()
      .meta({ description: 'FI provided Transaction Identifier.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetTransactionDetail = z.infer<typeof AssetTransactionDetailSchema>

export const AssetTransactionSchema = z
  .looseObject({
    ASSET_TRANSACTION_DESCRIPTON: z
      .array(AssetTransactionDescriptionSchema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  })
  .meta({ description: 'An object representing...' })

export type AssetTransaction = z.infer<typeof AssetTransactionSchema>

export const AssetTransactionsSchema = z
  .looseObject({ ASSET_TRANSACTION: z.array(AssetTransactionSchema) })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type AssetTransactions = z.infer<typeof AssetTransactionsSchema>

export const ValidationSourceSchema = z
  .looseObject({
    ValidationSourceName: z
      .string()
      .nullable()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ValidationSourceReferenceIdentifier: z
      .string()
      .nullable()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type ValidationSource = z.infer<typeof ValidationSourceSchema>

export const ValidationSourcesSchema = z
  .looseObject({
    VALIDATION_SOURCE: z
      .array(ValidationSourceSchema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type ValidationSources = z.infer<typeof ValidationSourcesSchema>

export const AssetSchema = z
  .looseObject({
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: AssetTransactionsSchema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type Asset = z.infer<typeof AssetSchema>

export const AssetReportIdSchema = z
  .string()
  .meta({
    description:
      'A unique ID identifying an Asset Report. Like all Plaid identifiers, this ID is case sensitive.',
  })

export type AssetReportId = z.infer<typeof AssetReportIdSchema>

export const ItemIdSchema = z
  .string()
  .meta({
    description: 'The `item_id` of the Item associated with this webhook, warning, or error',
  })

export type ItemId = z.infer<typeof ItemIdSchema>

export const AssetReportItemSchema = z
  .looseObject({
    accounts: z
      .array(AccountAssetsSchema)
      .meta({ description: 'Data about each of the accounts open on the Item.' }),
    date_last_updated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this Item’s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    institution_id: z
      .string()
      .meta({ description: 'The id of the financial institution associated with the Item.' }),
    institution_name: z
      .string()
      .meta({ description: 'The full financial institution name associated with the Item.' }),
    item_id: ItemIdSchema,
  })
  .meta({ description: 'A representation of an Item within an Asset Report.' })

export type AssetReportItem = z.infer<typeof AssetReportItemSchema>

export const AssetReportUserSchema = z
  .looseObject({
    client_user_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier you determine and submit for the user.' })
      .exactOptional(),
    email: z.string().nullable().meta({ description: "The user's email address." }).exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({
        description: "The user's first name. Required for the Fannie Mae Day 1 Certainty™ program.",
      })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({
        description: "The user's last name.  Required for the Fannie Mae Day 1 Certainty™ program.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ description: "The user's middle name" })
      .exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
      })
      .exactOptional(),
    ssn: z
      .string()
      .nullable()
      .meta({
        description:
          'The user\'s Social Security Number. Required for the Fannie Mae Day 1 Certainty™ program.\n\nFormat: "ddd-dd-dddd"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The user object allows you to provide additional information about the user to be appended to the Asset Report. All fields are optional. The `first_name`, `last_name`, and `ssn` fields are required if you would like the Report to be eligible for Fannie Mae’s Day 1 Certainty™ program.',
  })

export type AssetReportUser = z.infer<typeof AssetReportUserSchema>

export const AssetReportSchema = z
  .looseObject({
    asset_report_id: AssetReportIdSchema,
    client_report_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier you determine and submit for the Asset Report.' }),
    date_generated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the Asset Report was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
      }),
    days_requested: z
      .number()
      .meta({ description: 'The duration of transaction history you requested' }),
    items: z
      .array(AssetReportItemSchema)
      .meta({
        description: 'Data returned by Plaid about each of the Items included in the Asset Report.',
      }),
    user: AssetReportUserSchema,
  })
  .meta({ description: 'An object representing an Asset Report' })

export type AssetReport = z.infer<typeof AssetReportSchema>

export const AssetReportAddOnsSchema = z
  .enum(['investments', 'fast_assets'])
  .meta({ description: 'A list of add-ons that should be included in the Asset Report' })

export type AssetReportAddOns = z.infer<typeof AssetReportAddOnsSchema>

export const AssetReportTokenSchema = z
  .string()
  .meta({
    description:
      'A token that can be provided to endpoints such as `/asset_report/get` or `/asset_report/pdf/get` to fetch or update an Asset Report.',
  })

export type AssetReportToken = z.infer<typeof AssetReportTokenSchema>

export const AssetReportAuditCopyCreateRequestSchema = z
  .object({
    asset_report_token: AssetReportTokenSchema,
    auditor_id: z
      .string()
      .meta({
        description:
          'The `auditor_id` of the third party with whom you would like to share the Asset Report.',
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'AssetReportAuditCopyCreateRequest defines the request schema for `/asset_report/audit_copy/get`',
  })

export type AssetReportAuditCopyCreateRequest = z.infer<
  typeof AssetReportAuditCopyCreateRequestSchema
>

export const AssetReportAuditCopyCreateResponseSchema = z
  .looseObject({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'AssetReportAuditCopyCreateResponse defines the response schema for `/asset_report/audit_copy/get`',
  })

export type AssetReportAuditCopyCreateResponse = z.infer<
  typeof AssetReportAuditCopyCreateResponseSchema
>

export const AssetReportAuditCopyGetRequestSchema = z
  .object({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'The `audit_copy_token` granting access to the Audit Copy you would like to get.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'AssetReportAuditCopyGetRequest defines the request schema for `/asset_report/audit_copy/get`',
  })

export type AssetReportAuditCopyGetRequest = z.infer<typeof AssetReportAuditCopyGetRequestSchema>

export const AssetReportAuditCopyRemoveRequestSchema = z
  .object({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'AssetReportAuditCopyRemoveRequest defines the request schema for `/asset_report/audit_copy/remove`',
  })

export type AssetReportAuditCopyRemoveRequest = z.infer<
  typeof AssetReportAuditCopyRemoveRequestSchema
>

export const AssetReportAuditCopyRemoveResponseSchema = z
  .looseObject({
    removed: z
      .boolean()
      .meta({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'AssetReportAuditCopyRemoveResponse defines the response schema for `/asset_report/audit_copy/remove`',
  })

export type AssetReportAuditCopyRemoveResponse = z.infer<
  typeof AssetReportAuditCopyRemoveResponseSchema
>

export const AssetReportCreateRequestOptionsSchema = z
  .object({
    add_ons: z
      .array(AssetReportAddOnsSchema)
      .meta({
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`, `"fast_assets"`',
      })
      .exactOptional(),
    client_report_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Client-generated identifier, which can be used by lenders to track loan applications.',
      })
      .exactOptional(),
    include_fast_report: z
      .boolean()
      .nullable()
      .meta({
        description:
          'true to return balance and identity earlier as a fast report. Defaults to false if omitted.',
        deprecated: true,
      })
      .exactOptional(),
    products: z
      .array(z.string())
      .meta({
        description:
          'Additional information that can be included in the asset report. Possible values: `"investments"`',
        deprecated: true,
      })
      .exactOptional(),
    user: AssetReportUserSchema.exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An optional object to filter `/asset_report/create` results. If provided, must be non-`null`. The optional `user` object is required for the report to be eligible for Fannie Mae's Day 1 Certainty program.",
  })

export type AssetReportCreateRequestOptions = z.infer<typeof AssetReportCreateRequestOptionsSchema>

export const FreddieReportTypeSchema = z
  .literal('VERIFICATION_OF_EMPLOYMENT')
  .meta({
    description:
      'When set to `VERIFICATION_OF_EMPLOYMENT` and the Asset Report is added to an Audit Copy Token, the Asset Report will be retrieved by Freddie Mac in the Verification Of Employment (VOE) version instead of the default Verification Of Assets (VOA) version.',
  })

export type FreddieReportType = z.infer<typeof FreddieReportTypeSchema>

export const AssetReportCreateRequestSchema = z
  .object({
    access_tokens: z
      .array(AccessTokenSchema)
      .min(1)
      .max(99)
      .meta({
        description:
          'An array of access tokens corresponding to the Items that will be included in the report. The `assets` product must have been initialized for the Items during link; the Assets product cannot be added after initialization.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    days_requested: z
      .int()
      .min(0)
      .max(731)
      .meta({
        description:
          'The maximum integer number of days of history to include in the Asset Report. If using Fannie Mae Day 1 Certainty, `days_requested` must be at least 61 for new originations or at least 31 for refinancings.\n\nAn Asset Report requested with "Additional History" (that is, with more than 61 days of transaction history) will incur an Additional History fee.',
      }),
    options: AssetReportCreateRequestOptionsSchema.exactOptional(),
    report_type: FreddieReportTypeSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AssetReportCreateRequest defines the request schema for `/asset_report/create`',
  })

export type AssetReportCreateRequest = z.infer<typeof AssetReportCreateRequestSchema>

export const AssetReportCreateResponseSchema = z
  .looseObject({
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'AssetReportCreateResponse defines the response schema for `/asset_report/create`',
  })

export type AssetReportCreateResponse = z.infer<typeof AssetReportCreateResponseSchema>

export const AssetReportFilterRequestSchema = z
  .object({
    account_ids_to_exclude: z
      .array(z.string())
      .meta({
        description: 'The accounts to exclude from the Asset Report, identified by `account_id`.',
      }),
    asset_report_token: AssetReportTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AssetReportFilterRequest defines the request schema for `/asset_report/filter`',
  })

export type AssetReportFilterRequest = z.infer<typeof AssetReportFilterRequestSchema>

export const AssetReportFilterResponseSchema = z
  .looseObject({
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'AssetReportFilterResponse defines the response schema for `/asset_report/filter`',
  })

export type AssetReportFilterResponse = z.infer<typeof AssetReportFilterResponseSchema>

export const LoanIdentifierTypeSchema = z
  .enum(['LenderLoan', 'UniversalLoan'])
  .nullable()
  .meta({
    description: 'A value from a MISMO prescribed list that specifies the type of loan identifier.',
  })

export type LoanIdentifierType = z.infer<typeof LoanIdentifierTypeSchema>

export const LoanIdentifierSchema = z
  .looseObject({
    LoanIdentifier: z
      .string()
      .nullable()
      .meta({ description: 'The value of the identifier for the specified type.' }),
    LoanIdentifierType: LoanIdentifierTypeSchema,
  })
  .meta({
    description:
      'The information used to identify this loan by various parties to the transaction or other organizations.',
  })

export type LoanIdentifier = z.infer<typeof LoanIdentifierSchema>

export const LoanIdentifiersSchema = z
  .looseObject({ LOAN_IDENTIFIER: LoanIdentifierSchema })
  .meta({ description: 'Collection of current and previous identifiers for this loan.' })

export type LoanIdentifiers = z.infer<typeof LoanIdentifiersSchema>

export const LoanSchema = z
  .looseObject({ LOAN_IDENTIFIERS: LoanIdentifiersSchema })
  .meta({
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  })

export type Loan = z.infer<typeof LoanSchema>

export const LoansSchema = z
  .looseObject({ LOAN: LoanSchema })
  .meta({ description: 'A collection of loans that are part of a single deal.' })

export type Loans = z.infer<typeof LoansSchema>

export const IndividualNameSchema = z
  .looseObject({
    FirstName: z
      .string()
      .meta({ description: 'The first name of the individual represented by the parent object.' }),
    LastName: z
      .string()
      .meta({ description: 'The last name of the individual represented by the parent object.' }),
  })
  .meta({
    description:
      'Parent container for name that allows for choice group between parsed and unparsed containers.Parent container for name that allows for choice group between parsed and unparsed containers.',
  })

export type IndividualName = z.infer<typeof IndividualNameSchema>

export const PartyIndividualSchema = z
  .looseObject({ NAME: IndividualNameSchema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type PartyIndividual = z.infer<typeof PartyIndividualSchema>

export const PartyRoleTypeSchema = z
  .literal('Borrower')
  .meta({
    description:
      'A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.A value from a MISMO defined list that identifies the role that the party plays in the transaction. Parties may be either a person or legal entity. A party may play multiple roles in a transaction.',
  })

export type PartyRoleType = z.infer<typeof PartyRoleTypeSchema>

export const RoleDetailSchema = z
  .looseObject({ PartyRoleType: PartyRoleTypeSchema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type RoleDetail = z.infer<typeof RoleDetailSchema>

export const RoleSchema = z
  .looseObject({ ROLE_DETAIL: RoleDetailSchema })
  .meta({
    description:
      'ADocumentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type Role = z.infer<typeof RoleSchema>

export const RolesSchema = z
  .looseObject({ ROLE: RoleSchema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type Roles = z.infer<typeof RolesSchema>

export const TaxpayerIdentifierTypeSchema = z
  .enum(['IndividualTaxpayerIdentificationNumber', 'SocialSecurityNumber'])
  .nullable()
  .meta({
    description:
      'A value from a MISMO prescribed list that classifies identification numbers used by the Internal Revenue Service (IRS) in the administration of tax laws. A Social Security number (SSN) is issued by the SSA; all other taxpayer identification numbers are issued by the IRS.',
  })

export type TaxpayerIdentifierType = z.infer<typeof TaxpayerIdentifierTypeSchema>

export const TaxpayerIdentifierSchema = z
  .looseObject({
    TaxpayerIdentifierType: TaxpayerIdentifierTypeSchema,
    TaxpayerIdentifierValue: z
      .string()
      .nullable()
      .meta({
        description:
          'The value of the taxpayer identifier as assigned by the IRS to the individual or legal entity.',
      }),
  })
  .meta({
    description:
      'Information about the Taxpayer identification values assigned to the individual or legal entity.Information about the Taxpayer identification values assigned to the individual or legal entity.',
  })

export type TaxpayerIdentifier = z.infer<typeof TaxpayerIdentifierSchema>

export const TaxpayerIdentifiersSchema = z
  .looseObject({ TAXPAYER_IDENTIFIER: TaxpayerIdentifierSchema })
  .meta({ description: 'The collection of TAXPAYER_IDENTIFICATION elements' })

export type TaxpayerIdentifiers = z.infer<typeof TaxpayerIdentifiersSchema>

export const PartySchema = z
  .looseObject({
    INDIVIDUAL: PartyIndividualSchema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  })
  .meta({
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  })

export type Party = z.infer<typeof PartySchema>

export const PartiesSchema = z
  .looseObject({ PARTY: z.array(PartySchema) })
  .meta({
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  })

export type Parties = z.infer<typeof PartiesSchema>

export const StatusSchema = z
  .looseObject({
    StatusCode: z.string().nullable().meta({ description: 'Satus Code.' }),
    StatusDescription: z.string().nullable().meta({ description: 'Status Description.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type Status = z.infer<typeof StatusSchema>

export const StatusesSchema = z
  .looseObject({ STATUS: StatusSchema })
  .meta({ description: 'A collection of STATUS containers.' })

export type Statuses = z.infer<typeof StatusesSchema>

export const ReportingInformationSchema = z
  .looseObject({
    ReportingInformationIdentifier: z
      .string()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({ description: 'Information about an report identifier and a report name.' })

export type ReportingInformation = z.infer<typeof ReportingInformationSchema>

export const ServiceProductFulfillmentIdentifierSchema = z
  .enum(['VOA', 'VOETRANSACTIONS'])
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type ServiceProductFulfillmentIdentifier = z.infer<
  typeof ServiceProductFulfillmentIdentifierSchema
>

export const ServiceProductFulfillmentDetailSchema = z
  .looseObject({
    ServiceProductFulfillmentIdentifier: ServiceProductFulfillmentIdentifierSchema,
    VendorOrderIdentifier: z
      .string()
      .nullable()
      .meta({
        description: 'A string that uniquely identifies a type of order Verification of Asset.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type ServiceProductFulfillmentDetail = z.infer<typeof ServiceProductFulfillmentDetailSchema>

export const ServiceProductFulfillmentSchema = z
  .looseObject({ SERVICE_PRODUCT_FULFILLMENT_DETAIL: ServiceProductFulfillmentDetailSchema })
  .meta({
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  })

export type ServiceProductFulfillment = z.infer<typeof ServiceProductFulfillmentSchema>

export const AssetsSchema = z
  .looseObject({
    ASSET: z
      .array(AssetSchema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type Assets = z.infer<typeof AssetsSchema>

export const VerificationOfAssetResponseSchema = z
  .looseObject({ ASSETS: AssetsSchema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type VerificationOfAssetResponse = z.infer<typeof VerificationOfAssetResponseSchema>

export const VerificationOfAssetSchema = z
  .looseObject({
    REPORTING_INFORMATION: ReportingInformationSchema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: VerificationOfAssetResponseSchema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type VerificationOfAsset = z.infer<typeof VerificationOfAssetSchema>

export const ServiceSchema = z
  .looseObject({ STATUSES: StatusesSchema, VERIFICATION_OF_ASSET: VerificationOfAssetSchema })
  .meta({
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  })

export type Service = z.infer<typeof ServiceSchema>

export const ServicesSchema = z
  .looseObject({ SERVICE: ServiceSchema })
  .meta({
    description: 'A collection of objects that describe requests and responses for services.',
  })

export type Services = z.infer<typeof ServicesSchema>

export const AssetReportFreddieSchema = z
  .looseObject({ LOANS: LoansSchema, PARTIES: PartiesSchema, SERVICES: ServicesSchema })
  .meta({ description: 'An object representing an Asset Report with Freddie Mac schema.' })

export type AssetReportFreddie = z.infer<typeof AssetReportFreddieSchema>

export const AssetReportFreddieGetRequestSchema = z
  .looseObject({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'AssetReportFreddieGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  })

export type AssetReportFreddieGetRequest = z.infer<typeof AssetReportFreddieGetRequestSchema>

export const AssetReportFreddieGetResponseSchema = z
  .looseObject({
    DEAL: AssetReportFreddieSchema,
    SchemaVersion: z
      .number()
      .meta({
        description: 'The Verification Of Assets (aka VOA or Freddie Mac Schema) schema version.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'AssetReportFreddieGetResponse defines the response schema for `/asset_report/get`',
  })

export type AssetReportFreddieGetResponse = z.infer<typeof AssetReportFreddieGetResponseSchema>

export const AssetReportGetRequestOptionsSchema = z
  .object({
    days_to_include: z
      .int()
      .min(0)
      .max(731)
      .nullable()
      .meta({
        description:
          'The maximum integer number of days of history to include in the Asset Report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  })

export type AssetReportGetRequestOptions = z.infer<typeof AssetReportGetRequestOptionsSchema>

export const AssetReportGetRequestSchema = z
  .object({
    asset_report_token: AssetReportTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    fast_report: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`true` to fetch "fast" version of asset report. Defaults to false if omitted.',
      })
      .exactOptional(),
    include_insights: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`true` if you would like to retrieve the Asset Report with Insights, `false` otherwise. This field defaults to `false` if omitted.',
      })
      .exactOptional(),
    options: AssetReportGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'AssetReportGetRequest defines the request schema for `/asset_report/get`' })

export type AssetReportGetRequest = z.infer<typeof AssetReportGetRequestSchema>

export const CauseSchema = z
  .intersection(PlaidErrorSchema, z.object({ item_id: ItemIdSchema.exactOptional() }))
  .meta({
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  })

export type Cause = z.infer<typeof CauseSchema>

export const WarningSchema = z
  .looseObject({
    cause: CauseSchema,
    warning_code: z
      .literal('OWNERS_UNAVAILABLE')
      .meta({
        description:
          'The warning code identifies a specific kind of warning. Currently, the only possible warning code is `OWNERS_UNAVAILABLE`, which indicates that account-owner information is not available.',
      }),
    warning_type: z
      .string()
      .meta({ description: 'The warning type, which will always be `ASSET_REPORT_WARNING`' }),
  })
  .meta({
    description:
      'It is possible for an Asset Report to be returned with missing account owner information. In such cases, the Asset Report will contain warning data in the response, indicating why obtaining the owner information failed.',
  })

export type Warning = z.infer<typeof WarningSchema>

export const AssetReportGetResponseSchema = z
  .looseObject({
    report: AssetReportSchema,
    request_id: RequestIDSchema,
    warnings: z
      .array(WarningSchema)
      .meta({
        description:
          'If the Asset Report generation was successful but identity information cannot be returned, this array will contain information about the errors causing identity information to be missing',
      }),
  })
  .meta({
    description: 'AssetReportGetResponse defines the response schema for `/asset_report/get`',
  })

export type AssetReportGetResponse = z.infer<typeof AssetReportGetResponseSchema>

export const AssetReportPDFGetRequestOptionsSchema = z
  .object({
    days_to_include: z
      .int()
      .min(0)
      .max(731)
      .nullable()
      .meta({
        description:
          'The maximum integer number of days of history to include in the Asset Report.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter or add data to `/asset_report/get` results. If provided, must be non-`null`.',
  })

export type AssetReportPDFGetRequestOptions = z.infer<typeof AssetReportPDFGetRequestOptionsSchema>

export const AssetReportPDFGetRequestSchema = z
  .object({
    asset_report_token: AssetReportTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: AssetReportPDFGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AssetReportPDFGetRequest defines the request schema for `/asset_report/pdf/get`',
  })

export type AssetReportPDFGetRequest = z.infer<typeof AssetReportPDFGetRequestSchema>

export const AssetReportPDFGetResponseSchema = z
  .file()
  .meta({
    description:
      'AssetReportPDFGetResponse defines the response schema for `/asset_report/pdf/get`',
  })

export type AssetReportPDFGetResponse = z.infer<typeof AssetReportPDFGetResponseSchema>

export const AssetReportRefreshAssetReportTokenSchema = z
  .string()
  .meta({
    description: 'The `asset_report_token` returned by the original call to `/asset_report/create`',
  })

export type AssetReportRefreshAssetReportToken = z.infer<
  typeof AssetReportRefreshAssetReportTokenSchema
>

export const AssetReportRefreshRequestOptionsSchema = z
  .object({
    client_report_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Client-generated identifier, which can be used by lenders to track loan applications.',
      })
      .exactOptional(),
    user: AssetReportUserSchema.exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'URL to which Plaid will send Assets webhooks, for example when the requested Asset Report is ready.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter `/asset_report/refresh` results. If provided, cannot be `null`. If not specified, the `options` from the original call to `/asset_report/create` will be used.',
  })

export type AssetReportRefreshRequestOptions = z.infer<
  typeof AssetReportRefreshRequestOptionsSchema
>

export const AssetReportRefreshRequestSchema = z
  .object({
    asset_report_token: AssetReportRefreshAssetReportTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    days_requested: z
      .int()
      .min(0)
      .max(731)
      .nullable()
      .meta({
        description:
          'The maximum number of days of history to include in the Asset Report. Must be an integer. If not specified, the value from the original call to `/asset_report/create` will be used.',
      })
      .exactOptional(),
    options: AssetReportRefreshRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AssetReportRefreshRequest defines the request schema for `/asset_report/refresh`',
  })

export type AssetReportRefreshRequest = z.infer<typeof AssetReportRefreshRequestSchema>

export const AssetReportRefreshResponseSchema = z
  .looseObject({
    asset_report_id: AssetReportIdSchema,
    asset_report_token: AssetReportTokenSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'AssetReportRefreshResponse defines the response schema for `/asset_report/refresh`',
  })

export type AssetReportRefreshResponse = z.infer<typeof AssetReportRefreshResponseSchema>

export const AssetReportRemoveRequestSchema = z
  .object({
    asset_report_token: AssetReportTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'AssetReportRemoveRequest defines the request schema for `/asset_report/remove`',
  })

export type AssetReportRemoveRequest = z.infer<typeof AssetReportRemoveRequestSchema>

export const AssetReportRemoveResponseSchema = z
  .looseObject({
    removed: z
      .boolean()
      .meta({ description: '`true` if the Asset Report was successfully removed.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'AssetReportRemoveResponse defines the response schema for `/asset_report/remove`',
  })

export type AssetReportRemoveResponse = z.infer<typeof AssetReportRemoveResponseSchema>

export const AssetsErrorWebhookSchema = z
  .looseObject({
    asset_report_id: z.string().meta({ description: 'The ID associated with the Asset Report.' }),
    error: PlaidErrorSchema,
    webhook_code: z.string().meta({ description: '`ERROR`' }),
    webhook_type: z.string().meta({ description: '`ASSETS`' }),
  })
  .meta({
    description:
      'Fired when Asset Report generation has failed. The resulting `error` will have an `error_type` of `ASSET_REPORT_ERROR`.',
  })

export type AssetsErrorWebhook = z.infer<typeof AssetsErrorWebhookSchema>

export const AssetsProductReadyWebhookSchema = z
  .looseObject({
    asset_report_id: z
      .string()
      .meta({
        description:
          'The `asset_report_id` corresponding to the Asset Report the webhook has fired for.',
      }),
    webhook_code: z.string().meta({ description: '`PRODUCT_READY`' }),
    webhook_type: z.string().meta({ description: '`ASSETS`' }),
  })
  .meta({
    description:
      'Fired when the Asset Report has been generated and `/asset_report/get` is ready to be called.  If you attempt to retrieve an Asset Report before this webhook has fired, you’ll receive a response with the HTTP status code 400 and a Plaid error code of `PRODUCT_NOT_READY`.',
  })

export type AssetsProductReadyWebhook = z.infer<typeof AssetsProductReadyWebhookSchema>

export const NumbersACHSchema = z
  .looseObject({
    account: z
      .string()
      .meta({
        description:
          'The ACH account number for the account.\n\nNote that when using OAuth with Chase Bank (`ins_56`), Chase will issue "tokenized" routing and account numbers, which are not the user\'s actual account and routing numbers. These tokenized numbers should work identically to normal account and routing numbers. The digits returned in the `mask` field will continue to reflect the actual account number, rather than the tokenized account number; for this reason, when displaying account numbers to the user to help them identify their account in your UI, always use the `mask` rather than truncating the `account` number. If a user revokes their permissions to your app, the tokenized numbers will continue to work for ACH deposits, but not withdrawals.',
      }),
    account_id: z
      .string()
      .meta({ description: 'The Plaid account ID associated with the account numbers' }),
    can_transfer_in: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the account supports ACH transfers into the account' })
      .exactOptional(),
    can_transfer_out: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the account supports ACH transfers out of the account' })
      .exactOptional(),
    routing: z
      .string()
      .meta({
        description:
          'The ACH routing number for the account. If the institution is `ins_56`, this may be a tokenized routing number. For more information, see the description of the `account` field.',
      }),
    wire_routing: z
      .string()
      .nullable()
      .meta({ description: 'The wire transfer routing number for the account, if available' }),
  })
  .meta({
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  })

export type NumbersACH = z.infer<typeof NumbersACHSchema>

export const NumbersBACSSchema = z
  .looseObject({
    account: z.string().meta({ description: 'The BACS account number for the account' }),
    account_id: z
      .string()
      .meta({ description: 'The Plaid account ID associated with the account numbers' }),
    sort_code: z.string().meta({ description: 'The BACS sort code for the account' }),
  })
  .meta({
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  })

export type NumbersBACS = z.infer<typeof NumbersBACSSchema>

export const NumbersEFTSchema = z
  .looseObject({
    account: z.string().meta({ description: 'The EFT account number for the account' }),
    account_id: z
      .string()
      .meta({ description: 'The Plaid account ID associated with the account numbers' }),
    branch: z.string().meta({ description: 'The EFT branch number for the account' }),
    institution: z.string().meta({ description: 'The EFT institution number for the account' }),
  })
  .meta({
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  })

export type NumbersEFT = z.infer<typeof NumbersEFTSchema>

export const NumbersInternationalSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The Plaid account ID associated with the account numbers' }),
    bic: z.string().meta({ description: 'The Bank Identifier Code (BIC) for the account' }),
    iban: z
      .string()
      .meta({ description: 'The International Bank Account Number (IBAN) for the account' }),
  })
  .meta({
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  })

export type NumbersInternational = z.infer<typeof NumbersInternationalSchema>

export const AuthGetNumbersSchema = z
  .looseObject({
    ach: z
      .array(NumbersACHSchema)
      .meta({ description: 'An array of ACH numbers identifying accounts.' }),
    bacs: z
      .array(NumbersBACSSchema)
      .meta({ description: 'An array of BACS numbers identifying accounts.' }),
    eft: z
      .array(NumbersEFTSchema)
      .meta({ description: 'An array of EFT numbers identifying accounts.' }),
    international: z
      .array(NumbersInternationalSchema)
      .meta({ description: 'An array of IBAN numbers identifying accounts.' }),
  })
  .meta({
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `accounts`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by any `accounts` for which data has been requested, the array for that type will be empty.',
  })

export type AuthGetNumbers = z.infer<typeof AuthGetNumbersSchema>

export const AuthGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/auth/get` results.' })

export type AuthGetRequestOptions = z.infer<typeof AuthGetRequestOptionsSchema>

export const AuthGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: AuthGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'AuthGetRequest defines the request schema for `/auth/get`' })

export type AuthGetRequest = z.infer<typeof AuthGetRequestSchema>

export const AuthGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({ description: 'The `accounts` for which numbers are being retrieved.' }),
    item: ItemSchema,
    numbers: AuthGetNumbersSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'AuthGetResponse defines the response schema for `/auth/get`' })

export type AuthGetResponse = z.infer<typeof AuthGetResponseSchema>

export const AuthSupportedMethodsSchema = z
  .looseObject({
    automated_micro_deposits: z
      .boolean()
      .meta({ description: 'Indicates if automated microdeposits are supported.' }),
    instant_auth: z.boolean().meta({ description: 'Indicates if instant auth is supported.' }),
    instant_match: z.boolean().meta({ description: 'Indicates if instant match is supported.' }),
  })
  .nullable()
  .meta({
    description: 'Metadata specifically related to which auth methods an institution supports.',
  })

export type AuthSupportedMethods = z.infer<typeof AuthSupportedMethodsSchema>

export const AuthMetadataSchema = z
  .looseObject({ supported_methods: AuthSupportedMethodsSchema })
  .nullable()
  .meta({
    description: 'Metadata that captures information about the Auth features of an institution.',
  })

export type AuthMetadata = z.infer<typeof AuthMetadataSchema>

export const WebhookEnvironmentValuesSchema = z
  .enum(['development', 'sandbox', 'production'])
  .meta({ description: 'The Plaid environment the webhook was sent from' })

export type WebhookEnvironmentValues = z.infer<typeof WebhookEnvironmentValuesSchema>

export const AutomaticallyVerifiedWebhookSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The `account_id` of the account associated with the webhook' }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: z.string().meta({ description: '`AUTH`' }),
  })
  .meta({
    description:
      'Fired when an Item is verified via automated micro-deposits. We recommend communicating to your users when this event is received to notify them that their account is verified and ready for use.',
  })

export type AutomaticallyVerifiedWebhook = z.infer<typeof AutomaticallyVerifiedWebhookSchema>

export const BankInitiatedRiskTierSchema = z
  .int()
  .min(1)
  .max(8)
  .meta({
    description:
      'In the `bank_initiated_return_risk` object, there are eight risk tiers corresponding to the scores:\n  1: Predicted bank-initiated return incidence rate between 0.0% - 0.5%\n  2: Predicted bank-initiated return incidence rate between 0.5% - 1.5%\n  3: Predicted bank-initiated return incidence rate between 1.5% - 3%\n  4: Predicted bank-initiated return incidence rate between 3% - 5%\n  5: Predicted bank-initiated return incidence rate between 5% - 10%\n  6: Predicted bank-initiated return incidence rate between 10% - 15%\n  7: Predicted bank-initiated return incidence rate between 15% and 50%\n  8: Predicted bank-initiated return incidence rate greater than 50%\n',
  })

export type BankInitiatedRiskTier = z.infer<typeof BankInitiatedRiskTierSchema>

export const SignalScoreSchema = z
  .int()
  .min(1)
  .max(99)
  .meta({
    description:
      'A score from 1-99 that indicates the transaction return risk: a higher risk score suggests a higher return likelihood.',
  })

export type SignalScore = z.infer<typeof SignalScoreSchema>

export const BankInitiatedReturnRiskSchema = z
  .object({ risk_tier: BankInitiatedRiskTierSchema, score: SignalScoreSchema })
  .meta({
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk because an account is overdrawn or because an ineligible account is used. Common return codes in this category include: "R01", "R02", "R03", "R04", "R06", "R08",  "R09", "R13", "R16", "R17", "R20", "R23". These returns have a turnaround time of 2 banking days.',
  })

export type BankInitiatedReturnRisk = z.infer<typeof BankInitiatedReturnRiskSchema>

export const BankTransferAmountSchema = z
  .string()
  .meta({
    description:
      'The amount of the bank transfer (decimal string with two digits of precision e.g. "10.00").',
  })

export type BankTransferAmount = z.infer<typeof BankTransferAmountSchema>

export const BankTransferDirectionSchema = z
  .enum(['outbound', 'inbound'])
  .nullable()
  .meta({
    description:
      'Indicates the direction of the transfer: `outbound` for API-initiated transfers, or `inbound` for payments received by the FBO account.',
  })

export type BankTransferDirection = z.infer<typeof BankTransferDirectionSchema>

export const BankTransferFailureSchema = z
  .looseObject({
    ach_return_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `reversed`. For a full listing of ACH return codes, see [Bank Transfers errors](https://plaid.com/docs/errors/bank-transfers/#ach-return-codes).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the reason for the failure or reversal.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The failure reason if the type of this transfer is `"failed"` or `"reversed"`. Null value otherwise.',
  })

export type BankTransferFailure = z.infer<typeof BankTransferFailureSchema>

export const BankTransferIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a bank transfer.' })

export type BankTransferID = z.infer<typeof BankTransferIDSchema>

export const BankTransferMetadataSchema = z
  .record(z.string(), z.string())
  .nullable()
  .meta({
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  })

export type BankTransferMetadata = z.infer<typeof BankTransferMetadataSchema>

export const BankTransferNetworkSchema = z
  .enum(['ach', 'same-day-ach', 'wire'])
  .meta({
    description:
      'The network or rails used for the transfer. Valid options are `ach`, `same-day-ach`, or `wire`.',
  })

export type BankTransferNetwork = z.infer<typeof BankTransferNetworkSchema>

export const BankTransferStatusSchema = z
  .enum(['pending', 'posted', 'cancelled', 'failed', 'reversed'])
  .meta({ description: 'The status of the transfer.' })

export type BankTransferStatus = z.infer<typeof BankTransferStatusSchema>

export const BankTransferTypeSchema = z
  .enum(['debit', 'credit'])
  .meta({
    description:
      'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  })

export type BankTransferType = z.infer<typeof BankTransferTypeSchema>

export const BankTransferUserSchema = z
  .looseObject({
    email_address: z
      .string()
      .nullable()
      .meta({ description: 'The account holder’s email.' })
      .exactOptional(),
    legal_name: z
      .string()
      .meta({
        description:
          'The account holder’s full legal name. If the transfer `ach_class` is `ccd`, this should be the business name of the account holder.',
      }),
    routing_number: z
      .string()
      .meta({
        description:
          "The account holder's routing number. This field is only used in response data. Do not provide this field when making requests.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The legal name and other information for the account holder.' })

export type BankTransferUser = z.infer<typeof BankTransferUserSchema>

export const BankTransferSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description: 'The account ID that should be credited/debited for this bank transfer.',
      }),
    ach_class: ACHClassSchema,
    amount: BankTransferAmountSchema,
    cancellable: z
      .boolean()
      .meta({ description: 'When `true`, you can still cancel this bank transfer.' }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this bank transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
      }),
    custom_tag: z
      .string()
      .nullable()
      .meta({
        description:
          'A string containing the custom tag provided by the client in the create request. Will be null if not provided.',
      }),
    description: z.string().meta({ description: 'The description of the transfer.' }),
    direction: BankTransferDirectionSchema,
    failure_reason: BankTransferFailureSchema,
    id: BankTransferIDSchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: BankTransferMetadataSchema,
    network: BankTransferNetworkSchema,
    origination_account_id: z
      .string()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account that was used for this transfer.',
      }),
    status: BankTransferStatusSchema,
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  })
  .meta({ description: 'Represents a bank transfer within the Bank Transfers API.' })

export type BankTransfer = z.infer<typeof BankTransferSchema>

export const BankTransferAccessTokenSchema = z
  .string()
  .meta({
    description: 'The Plaid `access_token` for the account that will be debited or credited.',
  })

export type BankTransferAccessToken = z.infer<typeof BankTransferAccessTokenSchema>

export const BankTransferBalanceSchema = z
  .looseObject({
    available: z
      .string()
      .meta({
        description:
          'The total available balance - the sum of all successful debit transfer amounts minus all credit transfer amounts.',
      }),
    transactable: z
      .string()
      .meta({
        description:
          'The transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.',
      }),
  })
  .meta({ description: 'Information about the balance of a bank transfer' })

export type BankTransferBalance = z.infer<typeof BankTransferBalanceSchema>

export const BankTransferBalanceGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If multiple origination accounts are available, `origination_account_id` must be used to specify the account for which balance will be returned.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/balance/get`' })

export type BankTransferBalanceGetRequest = z.infer<typeof BankTransferBalanceGetRequestSchema>

export const BankTransferBalanceGetResponseSchema = z
  .looseObject({
    balance: BankTransferBalanceSchema,
    origination_account_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the origination account that this balance belongs to.' }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/bank_transfer/balance/get`' })

export type BankTransferBalanceGetResponse = z.infer<typeof BankTransferBalanceGetResponseSchema>

export const BankTransferCancelRequestSchema = z
  .object({
    bank_transfer_id: BankTransferIDSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/cancel`' })

export type BankTransferCancelRequest = z.infer<typeof BankTransferCancelRequestSchema>

export const BankTransferCancelResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/bank_transfer/cancel`' })

export type BankTransferCancelResponse = z.infer<typeof BankTransferCancelResponseSchema>

export const BankTransferIdempotencyKeySchema = z
  .string()
  .max(50)
  .meta({
    description:
      'A random key provided by the client, per unique bank transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a bank transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single bank transfer is created.',
  })

export type BankTransferIdempotencyKey = z.infer<typeof BankTransferIdempotencyKeySchema>

export const BankTransferCreateRequestSchema = z
  .object({
    access_token: BankTransferAccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description: 'The Plaid `account_id` for the account that will be debited or credited.',
      }),
    ach_class: ACHClassSchema.exactOptional(),
    amount: BankTransferAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    custom_tag: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(10)
      .meta({ description: 'The transfer description. Maximum of 10 characters.' }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount – should be set to "USD".' }),
    metadata: BankTransferMetadataSchema.exactOptional(),
    network: BankTransferNetworkSchema,
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/create`' })

export type BankTransferCreateRequest = z.infer<typeof BankTransferCreateRequestSchema>

export const BankTransferCreateResponseSchema = z
  .looseObject({ bank_transfer: BankTransferSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/bank_transfer/create`' })

export type BankTransferCreateResponse = z.infer<typeof BankTransferCreateResponseSchema>

export const BankTransferEventTypeSchema = z
  .enum(['pending', 'cancelled', 'failed', 'posted', 'reversed'])
  .meta({
    description:
      'The type of event that this bank transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`reversed`: A posted transfer was reversed.',
  })

export type BankTransferEventType = z.infer<typeof BankTransferEventTypeSchema>

export const BankTransferEventSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The account ID associated with the bank transfer.' }),
    bank_transfer_amount: z.string().meta({ description: 'The bank transfer amount.' }),
    bank_transfer_id: BankTransferIDSchema,
    bank_transfer_iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the bank transfer amount.' }),
    bank_transfer_type: BankTransferTypeSchema,
    direction: BankTransferDirectionSchema,
    event_id: z
      .int()
      .min(0)
      .meta({
        description:
          'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
      }),
    event_type: BankTransferEventTypeSchema,
    failure_reason: BankTransferFailureSchema,
    origination_account_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the origination account that this balance belongs to.' }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
      }),
  })
  .meta({ description: 'Represents an event in the Bank Transfers API.' })

export type BankTransferEvent = z.infer<typeof BankTransferEventSchema>

export const BankTransferEventListBankTransferTypeSchema = z
  .enum(['debit', 'credit'])
  .nullable()
  .meta({
    description:
      'The type of bank transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  })

export type BankTransferEventListBankTransferType = z.infer<
  typeof BankTransferEventListBankTransferTypeSchema
>

export const BankTransferEventListDirectionSchema = z
  .enum(['inbound', 'outbound'])
  .nullable()
  .meta({
    description:
      'Indicates the direction of the transfer: `outbound`: for API-initiated transfers\n`inbound`: for payments received by the FBO account.',
  })

export type BankTransferEventListDirection = z.infer<typeof BankTransferEventListDirectionSchema>

export const BankTransferEventListRequestSchema = z
  .object({
    account_id: z
      .string()
      .nullable()
      .meta({
        description: 'The account ID to get events for all transactions to/from an account.',
      })
      .exactOptional(),
    bank_transfer_id: z
      .string()
      .nullable()
      .meta({ description: 'Plaid’s unique identifier for a bank transfer.' })
      .exactOptional(),
    bank_transfer_type: BankTransferEventListBankTransferTypeSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({
        description:
          'The maximum number of bank transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
      })
      .exactOptional(),
    direction: BankTransferEventListDirectionSchema.exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    event_types: z
      .array(BankTransferEventTypeSchema)
      .meta({ description: 'Filter events by event type.' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .nullable()
      .default(0)
      .meta({
        description:
          'The offset into the list of bank transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 bank transfer events will be returned.',
      })
      .exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The origination account ID to get events for transfers from a specific origination account.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/event/list`' })

export type BankTransferEventListRequest = z.infer<typeof BankTransferEventListRequestSchema>

export const BankTransferEventListResponseSchema = z
  .looseObject({
    bank_transfer_events: z.array(BankTransferEventSchema),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/bank_transfer/event/list`' })

export type BankTransferEventListResponse = z.infer<typeof BankTransferEventListResponseSchema>

export const BankTransferEventSyncRequestSchema = z
  .object({
    after_id: z
      .int()
      .min(0)
      .meta({
        description:
          'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of bank transfer events to return.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/event/sync`' })

export type BankTransferEventSyncRequest = z.infer<typeof BankTransferEventSyncRequestSchema>

export const BankTransferEventSyncResponseSchema = z
  .looseObject({
    bank_transfer_events: z.array(BankTransferEventSchema),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/bank_transfer/event/sync`' })

export type BankTransferEventSyncResponse = z.infer<typeof BankTransferEventSyncResponseSchema>

export const BankTransferGetRequestSchema = z
  .object({
    bank_transfer_id: BankTransferIDSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/get`' })

export type BankTransferGetRequest = z.infer<typeof BankTransferGetRequestSchema>

export const BankTransferGetResponseSchema = z
  .looseObject({ bank_transfer: BankTransferSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/bank_transfer/get`' })

export type BankTransferGetResponse = z.infer<typeof BankTransferGetResponseSchema>

export const BankTransferListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .default(25)
      .meta({ description: 'The maximum number of bank transfers to return.' })
      .exactOptional(),
    direction: BankTransferDirectionSchema.exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of bank transfers to skip before returning results.' })
      .exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter bank transfers to only those originated through the specified origination account.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start datetime of bank transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/list`' })

export type BankTransferListRequest = z.infer<typeof BankTransferListRequestSchema>

export const BankTransferListResponseSchema = z
  .looseObject({ bank_transfers: z.array(BankTransferSchema), request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/bank_transfer/list`' })

export type BankTransferListResponse = z.infer<typeof BankTransferListResponseSchema>

export const BankTransferMigrateAccountRequestSchema = z
  .object({
    account_number: z.string().meta({ description: "The user's account number." }),
    account_type: z
      .string()
      .meta({ description: 'The type of the bank account (`checking` or `savings`).' }),
    client_id: APIClientIDSchema.exactOptional(),
    routing_number: z.string().meta({ description: "The user's routing number." }),
    secret: APISecretSchema.exactOptional(),
    wire_routing_number: z
      .string()
      .meta({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/migrate_account`' })

export type BankTransferMigrateAccountRequest = z.infer<
  typeof BankTransferMigrateAccountRequestSchema
>

export const BankTransferMigrateAccountResponseSchema = z
  .looseObject({
    access_token: z
      .string()
      .meta({ description: 'The Plaid `access_token` for the newly created Item.' }),
    account_id: z
      .string()
      .meta({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/bank_transfer/migrate_account`' })

export type BankTransferMigrateAccountResponse = z.infer<
  typeof BankTransferMigrateAccountResponseSchema
>

export const BankTransferSweepSchema = z
  .looseObject({
    amount: z.string().meta({ description: 'The amount of the sweep.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime when the sweep occurred, in RFC 3339 format.' }),
    id: z.string().meta({ description: 'Identifier of the sweep.' }),
    iso_currency_code: z.string().meta({ description: 'The currency of the sweep, e.g. "USD".' }),
  })
  .meta({ description: 'BankTransferSweep describes a sweep transfer.' })

export type BankTransferSweep = z.infer<typeof BankTransferSweepSchema>

export const BankTransferSweepGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    sweep_id: z.string().meta({ description: 'Identifier of the sweep.' }),
  })
  .meta({ description: 'Defines the request schema for `/bank_transfer/sweep/get`' })

export type BankTransferSweepGetRequest = z.infer<typeof BankTransferSweepGetRequestSchema>

export const BankTransferSweepGetResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, sweep: BankTransferSweepSchema })
  .meta({
    description:
      'BankTransferSweepGetResponse defines the response schema for `/bank_transfer/sweep/get`',
  })

export type BankTransferSweepGetResponse = z.infer<typeof BankTransferSweepGetResponseSchema>

export const BankTransferSweepListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of sweeps to return.' })
      .exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The end datetime of sweeps to return (RFC 3339 format).' })
      .exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If multiple origination accounts are available, `origination_account_id` must be used to specify the account that the sweeps belong to.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The start datetime of sweeps to return (RFC 3339 format).' })
      .exactOptional(),
  })
  .meta({
    description:
      'BankTransferSweepListRequest defines the request schema for `/bank_transfer/sweep/list`',
  })

export type BankTransferSweepListRequest = z.infer<typeof BankTransferSweepListRequestSchema>

export const BankTransferSweepListResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, sweeps: z.array(BankTransferSweepSchema) })
  .meta({
    description:
      'BankTransferSweepListResponse defines the response schema for `/bank_transfer/sweep/list`',
  })

export type BankTransferSweepListResponse = z.infer<typeof BankTransferSweepListResponseSchema>

export const BankTransfersEventsUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: z.string().meta({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`BANK_TRANSFERS`' }),
  })
  .meta({
    description:
      'Fired when new bank transfer events are available. Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`.',
  })

export type BankTransfersEventsUpdateWebhook = z.infer<
  typeof BankTransfersEventsUpdateWebhookSchema
>

export const BankTransfersEventsUpdateWebhookForAuthSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: z.string().meta({ description: '`BANK_TRANSFERS_EVENTS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`BANK_TRANSFERS`' }),
  })
  .meta({
    description:
      'Fired when new ACH events are available. To begin receiving this webhook, you must first register your webhook listener endpoint via the [webhooks page in the Dashboard](https://dashboard.plaid.com/team/webhooks). The `BANK_TRANSFERS_EVENTS_UPDATE` webhook can be used to track the progress of ACH transfers used in [micro-deposit verification](/docs/auth/coverage/microdeposit-events/). Receiving this webhook indicates you should fetch the new events from `/bank_transfer/event/sync`. Note that [Transfer](https://plaid.com/docs/transfer) customers should use Transfer webhooks instead of using `BANK_TRANSFERS_EVENTS_UPDATE`; see [micro-deposit events documentation](https://plaid.com/docs/auth/coverage/microdeposit-events/) for more details.',
  })

export type BankTransfersEventsUpdateWebhookForAuth = z.infer<
  typeof BankTransfersEventsUpdateWebhookForAuthSchema
>

export const CategoriesGetRequestSchema = z
  .object({})
  .meta({ description: 'CategoriesGetRequest defines the request schema for `/categories/get`' })

export type CategoriesGetRequest = z.infer<typeof CategoriesGetRequestSchema>

export const CategorySchema = z
  .looseObject({
    category_id: z
      .string()
      .meta({
        description:
          'An identifying number for the category. `category_id` is a Plaid-specific identifier and does not necessarily correspond to merchant category codes.',
      }),
    group: z
      .string()
      .meta({
        description:
          '`place` for physical transactions or `special` for other transactions such as bank charges.',
      }),
    hierarchy: z
      .array(z.string())
      .meta({
        description: 'A hierarchical array of the categories to which this `category_id` belongs.',
      }),
  })
  .meta({ description: 'Information describing a transaction category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoriesGetResponseSchema = z
  .looseObject({
    categories: z
      .array(CategorySchema)
      .meta({ description: 'An array of all of the transaction categories used by Plaid.' }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'CategoriesGetResponse defines the response schema for `/categories/get`' })

export type CategoriesGetResponse = z.infer<typeof CategoriesGetResponseSchema>

export const CitySchema = z
  .string()
  .meta({ description: "City from the end user's address", examples: ['Pawnee'] })

export type City = z.infer<typeof CitySchema>

export const CityNullableSchema = z
  .string()
  .nullable()
  .meta({ description: "City from the end user's address", examples: ['Pawnee'] })

export type CityNullable = z.infer<typeof CityNullableSchema>

export const CounterpartyTypeSchema = z
  .enum(['merchant', 'financial_institution', 'payment_app', 'marketplace', 'payment_terminal'])
  .meta({
    description:
      'The counterparty type.\n\n`merchant`: a provider of goods or services for purchase\n`financial_institution`: a financial entity (bank, credit union, BNPL, fintech)\n`payment_app`: a transfer or P2P app (e.g. Zelle)\n`marketplace`: a marketplace (e.g DoorDash, Google Play Store)\n`payment_terminal`: a point-of-sale payment terminal (e.g Square, Toast)',
  })

export type CounterpartyType = z.infer<typeof CounterpartyTypeSchema>

export const CounterpartySchema = z
  .looseObject({
    entity_id: z
      .string()
      .nullable()
      .meta({ description: 'A unique, stable, Plaid-generated id that maps to the counterparty.' })
      .exactOptional(),
    logo_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      }),
    type: CounterpartyTypeSchema,
    website: z
      .string()
      .nullable()
      .meta({ description: 'The website associated with the counterparty.' }),
  })
  .meta({
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  })

export type Counterparty = z.infer<typeof CounterpartySchema>

export const PaymentChannelSchema = z
  .enum(['online', 'in store', 'other'])
  .meta({
    description:
      'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.',
  })

export type PaymentChannel = z.infer<typeof PaymentChannelSchema>

export const PersonalFinanceCategorySchema = z
  .looseObject({
    detailed: z
      .string()
      .meta({
        description:
          "A granular category conveying the transaction's intent. This field can also be used as a unique identifier for the category.",
      }),
    primary: z
      .string()
      .meta({
        description:
          'A high level category that communicates the broad category of the transaction.',
      }),
  })
  .nullable()
  .meta({
    description:
      'Information describing the intent of the transaction. Most relevant for personal finance use cases, but not limited to such use cases.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
  })

export type PersonalFinanceCategory = z.infer<typeof PersonalFinanceCategorySchema>

export const EnhancementsSchema = z
  .looseObject({
    category: z
      .array(z.string())
      .meta({
        description:
          'A hierarchical array of the categories to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
    category_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the category to which this transaction belongs. For a full list of categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
    check_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The check number of the transaction. This field is only populated for check transactions.',
      })
      .exactOptional(),
    counterparties: z
      .array(CounterpartySchema)
      .meta({
        description:
          'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
      })
      .exactOptional(),
    location: LocationSchema,
    logo_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
      })
      .exactOptional(),
    merchant_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      })
      .exactOptional(),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: PersonalFinanceCategorySchema.exactOptional(),
    personal_finance_category_icon_url: z
      .string()
      .meta({
        description:
          'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
      })
      .exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ description: 'The website associated with this transaction, if available.' })
      .exactOptional(),
  })
  .meta({ description: 'A grouping of the Plaid produced transaction enhancement fields.' })

export type Enhancements = z.infer<typeof EnhancementsSchema>

export const ClientProvidedEnhancedTransactionSchema = z
  .looseObject({
    amount: z
      .number()
      .meta({
        description:
          "The value of the transaction, denominated in the account's currency, as stated in `iso_currency_code`. Positive values when money moves out of the account; negative values when money moves in. For example, debit card purchases are positive; credit card payments, direct deposits, and refunds are negative.",
      }),
    description: z.string().meta({ description: 'The raw description of the transaction.' }),
    enhancements: EnhancementsSchema,
    id: z
      .string()
      .meta({
        description: "Unique transaction identifier to tie transactions back to clients' systems.",
      }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The ISO-4217 currency code of the transaction.' }),
  })
  .meta({ description: 'A client-provided transaction that Plaid has enhanced.' })

export type ClientProvidedEnhancedTransaction = z.infer<
  typeof ClientProvidedEnhancedTransactionSchema
>

export const EnrichTransactionDirectionSchema = z
  .enum(['INFLOW', 'OUTFLOW'])
  .meta({
    description:
      'The direction of the transaction from the perspective of the account holder:\n\n`OUTFLOW` - Includes outgoing transfers, purchases, and fees. (Typically represented as a negative value on checking accounts and debit cards and a positive value on credit cards.)\n\n`INFLOW` - Includes incoming transfers, refunds, and income. (Typically represented as a positive value on checking accounts and debit cards and a negative value on credit cards.)',
  })

export type EnrichTransactionDirection = z.infer<typeof EnrichTransactionDirectionSchema>

export const EnrichmentsSchema = z
  .looseObject({
    check_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The check number of the transaction. This field is only populated for check transactions.',
      })
      .exactOptional(),
    counterparties: z
      .array(CounterpartySchema)
      .meta({
        description:
          'The counterparties present in the transaction. Counterparties, such as the merchant or the financial institution, are extracted by Plaid from the raw description.',
      }),
    entity_id: z
      .string()
      .nullable()
      .meta({
        description: 'A unique, stable, Plaid-generated id that maps to the primary counterparty.',
      })
      .exactOptional(),
    legacy_category: z
      .array(z.string())
      .meta({
        description:
          'A hierarchical array of the legacy categories to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
        deprecated: true,
      })
      .exactOptional(),
    legacy_category_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the legacy category to which this transaction belongs. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).\n\nWe recommend using the `personal_finance_category` for transaction categorization to obtain the best results.',
        deprecated: true,
      })
      .exactOptional(),
    location: LocationSchema,
    logo_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of a logo associated with this transaction, if available. The logo is formatted as a 100x100 pixel PNG file.',
      }),
    merchant_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the primary counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      }),
    payment_channel: PaymentChannelSchema,
    personal_finance_category: PersonalFinanceCategorySchema,
    personal_finance_category_icon_url: z
      .string()
      .meta({
        description:
          'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
      }),
    website: z
      .string()
      .nullable()
      .meta({ description: 'The website associated with this transaction.' }),
  })
  .meta({ description: 'A grouping of the Plaid produced transaction enrichment fields.' })

export type Enrichments = z.infer<typeof EnrichmentsSchema>

export const ClientProvidedEnrichedTransactionSchema = z
  .looseObject({
    amount: z.number().meta({ description: 'The absolute value of the transaction (>= 0)' }),
    description: z.string().meta({ description: 'The raw description of the transaction.' }),
    direction: EnrichTransactionDirectionSchema.exactOptional(),
    enrichments: EnrichmentsSchema,
    id: z
      .string()
      .meta({
        description: 'The unique ID for the transaction as provided by you in the request.',
      }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The ISO-4217 currency code of the transaction e.g. USD.' }),
  })
  .meta({ description: 'A client-provided transaction that Plaid has enriched.' })

export type ClientProvidedEnrichedTransaction = z.infer<
  typeof ClientProvidedEnrichedTransactionSchema
>

export const ClientProvidedRawTransactionSchema = z
  .looseObject({
    amount: z
      .number()
      .meta({
        description:
          'The value of the transaction with direction. (NOTE: this will affect enrichment results, so directions are important):.\n  Negative (-) for credits (e.g., incoming transfers, refunds)\n  Positive (+) for debits (e.g., purchases, fees, outgoing transfers)',
      }),
    description: z.string().meta({ description: 'The raw description of the transaction.' }),
    id: z
      .string()
      .meta({
        description:
          'A unique ID for the transaction used to help you tie data back to your systems.',
      }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The ISO-4217 currency code of the transaction e.g. USD.' }),
  })
  .meta({ description: 'A client-provided transaction for Plaid to enhance.' })

export type ClientProvidedRawTransaction = z.infer<typeof ClientProvidedRawTransactionSchema>

export const ClientProvidedTransactionLocationSchema = z
  .looseObject({
    address: z
      .string()
      .meta({ description: 'The street address where the transaction occurred.' })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'The city where the transaction occurred.' })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country where the transaction occurred.' })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'The postal code where the transaction occurred.' })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region or state where the transaction occurred.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A representation of where a transaction took place. \n\nUse this field to pass in structured location information you may have about your transactions. Providing location data is optional but can increase result quality. If you have unstructured location information, it may be appended to the `description` field.',
  })

export type ClientProvidedTransactionLocation = z.infer<
  typeof ClientProvidedTransactionLocationSchema
>

export const ClientProvidedTransactionSchema = z
  .looseObject({
    amount: z
      .number()
      .meta({
        description:
          'The absolute value of the transaction (>= 0). When testing Enrich, note that `amount` data should be realistic. Unrealistic or inaccurate `amount` data may result in reduced quality output.',
      }),
    date_posted: z.iso
      .date()
      .meta({
        description:
          'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The raw description of the transaction. If you have location data in available an unstructured format, it may be appended to the `description` field.',
      }),
    direction: EnrichTransactionDirectionSchema,
    id: z
      .string()
      .meta({
        description:
          'A unique ID for the transaction used to help you tie data back to your systems.',
      }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The ISO-4217 currency code of the transaction e.g. USD.' }),
    location: ClientProvidedTransactionLocationSchema.exactOptional(),
    mcc: z
      .string()
      .meta({
        description:
          "Merchant category codes (MCCs) are four-digit numbers that describe a merchant's primary business activities.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A client-provided transaction for Plaid to enrich.' })

export type ClientProvidedTransaction = z.infer<typeof ClientProvidedTransactionSchema>

export const ClientUserIDSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
    examples: ['your-db-id-3b24110'],
  })

export type ClientUserID = z.infer<typeof ClientUserIDSchema>

export const ClientUserIDNullableSchema = z
  .string()
  .min(1)
  .nullable()
  .meta({
    description:
      'An identifier to help you connect this object to your internal systems. For example, your database ID corresponding to this object.',
    examples: ['your-db-id-3b24110'],
  })

export type ClientUserIDNullable = z.infer<typeof ClientUserIDNullableSchema>

export const ConnectedApplicationSchema = z
  .object({
    application_id: ApplicationIDSchema,
    application_url: z
      .string()
      .nullable()
      .meta({ description: "The URL for the application's website" })
      .exactOptional(),
    created_at: z.iso
      .date()
      .meta({
        description:
          'The date this application was linked in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format in UTC.',
        examples: ['2020-01-01'],
      }),
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'A human-readable name of the application for display purposes' })
      .exactOptional(),
    logo_url: z
      .string()
      .nullable()
      .meta({ description: 'A URL that links to the application logo image.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the application' }),
    reason_for_access: z
      .string()
      .nullable()
      .meta({
        description:
          'A string provided by the connected app stating why they use their respective enabled products.',
      })
      .exactOptional(),
    scopes: ScopesNullableSchema.exactOptional(),
  })
  .meta({ description: 'Describes the connected application for a particular end user.' })

export type ConnectedApplication = z.infer<typeof ConnectedApplicationSchema>

export const ConsentPaymentIdempotencyKeySchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'A random key provided by the client, per unique consent payment. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a consent payment fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single payment is created. If the request was successfully processed, it will prevent any payment that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
  })

export type ConsentPaymentIdempotencyKey = z.infer<typeof ConsentPaymentIdempotencyKeySchema>

export const CountryCodeSchema = z
  .enum([
    'US',
    'GB',
    'ES',
    'NL',
    'FR',
    'IE',
    'CA',
    'DE',
    'IT',
    'PL',
    'DK',
    'NO',
    'SE',
    'EE',
    'LT',
    'LV',
  ])
  .meta({ description: 'ISO-3166-1 alpha-2 country code standard.' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CreditDocumentTypeSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The type of document.\n\n`PAYSTUB`: A paystub.\n\n`BANK_STATEMENT`: A bank statement.\n\n`US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`US_MILITARY_CLES`: A Civilian Leave and Earnings Statment (CLES) issued by the US military.\n\n`GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`NONE`: Used to indicate that there is no underlying document for the data.\n\n`UNKNOWN`: Document type could not be determined.',
  })

export type CreditDocumentType = z.infer<typeof CreditDocumentTypeSchema>

export const CreditDocumentMetadataSchema = z
  .looseObject({
    document_type: CreditDocumentTypeSchema,
    download_url: z
      .string()
      .nullable()
      .meta({ description: 'Signed URL to retrieve the underlying file.' }),
    name: z.string().meta({ description: 'The name of the document.' }),
    status: z.string().nullable().meta({ description: 'The processing status of the document.' }),
  })
  .meta({ description: 'Object representing metadata pertaining to the document.' })

export type CreditDocumentMetadata = z.infer<typeof CreditDocumentMetadataSchema>

export const CreditPayStubAddressSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'The full city name.' }),
    country: z.string().nullable().meta({ description: 'The ISO 3166-1 alpha-2 country code.' }),
    postal_code: z.string().nullable().meta({ description: 'The postal code of the address.' }),
    region: z.string().nullable().meta({ description: 'The region or state.\nExample: `"NC"`' }),
    street: z.string().nullable().meta({ description: 'The full street address.' }),
  })
  .meta({ description: 'Address on the pay stub.' })

export type CreditPayStubAddress = z.infer<typeof CreditPayStubAddressSchema>

export const Credit1099FilerSchema = z
  .looseObject({
    address: CreditPayStubAddressSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of filer.' }).exactOptional(),
    tin: z
      .string()
      .nullable()
      .meta({ description: 'Tax identification number of filer.' })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({
        description:
          'One of the following values will be provided: Payment Settlement Entity (PSE), Electronic Payment Facilitator (EPF), Other Third Party',
      })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a filer used by 1099-K tax documents.' })

export type Credit1099Filer = z.infer<typeof Credit1099FilerSchema>

export const Form1099TypeSchema = z
  .enum(['FORM_1099_TYPE_UNKNOWN', 'FORM_1099_TYPE_MISC', 'FORM_1099_TYPE_K'])
  .meta({ description: 'Form 1099 Type' })

export type Form1099Type = z.infer<typeof Form1099TypeSchema>

export const Credit1099PayerSchema = z
  .looseObject({
    address: CreditPayStubAddressSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of payer.' }).exactOptional(),
    telephone_number: z
      .string()
      .nullable()
      .meta({ description: 'Telephone number of payer.' })
      .exactOptional(),
    tin: z
      .string()
      .nullable()
      .meta({ description: 'Tax identification number of payer.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a payer used by 1099-MISC tax documents.' })

export type Credit1099Payer = z.infer<typeof Credit1099PayerSchema>

export const Credit1099RecipientSchema = z
  .looseObject({
    account_number: z
      .string()
      .nullable()
      .meta({ description: 'Account number number of recipient.' })
      .exactOptional(),
    address: CreditPayStubAddressSchema.exactOptional(),
    facta_filing_requirement: z
      .string()
      .nullable()
      .meta({ description: 'Checked if FACTA is a filing requirement.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Name of recipient.' }).exactOptional(),
    second_tin_exists: z
      .string()
      .nullable()
      .meta({ description: 'Checked if 2nd TIN exists.' })
      .exactOptional(),
    tin: z
      .string()
      .nullable()
      .meta({ description: 'Tax identification number of recipient.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a recipient used in both 1099-K and 1099-MISC tax documents.',
  })

export type Credit1099Recipient = z.infer<typeof Credit1099RecipientSchema>

export const Credit1099Schema = z
  .looseObject({
    april_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for April.' })
      .exactOptional(),
    august_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for August.' })
      .exactOptional(),
    card_not_present_transaction: z
      .number()
      .nullable()
      .meta({ description: 'Amount in card not present transactions.' })
      .exactOptional(),
    crop_insurance_proceeds: z
      .number()
      .nullable()
      .meta({ description: 'Amount of crop insurance proceeds.' })
      .exactOptional(),
    december_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for December.' })
      .exactOptional(),
    document_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' }),
    document_metadata: CreditDocumentMetadataSchema.exactOptional(),
    excess_golden_parachute_payments: z
      .number()
      .nullable()
      .meta({ description: 'Amount of golden parachute payments made by payer.' })
      .exactOptional(),
    february_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for February.' })
      .exactOptional(),
    federal_income_tax_withheld: z
      .number()
      .nullable()
      .meta({ description: 'Amount of federal income tax withheld from payer.' })
      .exactOptional(),
    filer: Credit1099FilerSchema.exactOptional(),
    fishing_boat_proceeds: z
      .number()
      .nullable()
      .meta({ description: 'Amount of fishing boat proceeds from payer.' })
      .exactOptional(),
    form_1099_type: Form1099TypeSchema.exactOptional(),
    gross_amount: z
      .number()
      .nullable()
      .meta({ description: 'Gross amount reported.' })
      .exactOptional(),
    gross_proceeds_paid_to_an_attorney: z
      .number()
      .nullable()
      .meta({ description: 'Amount of gross proceeds paid to an attorney by payer.' })
      .exactOptional(),
    january_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for January.' })
      .exactOptional(),
    july_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for July.' })
      .exactOptional(),
    june_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for June.' })
      .exactOptional(),
    march_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for March.' })
      .exactOptional(),
    may_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for May.' })
      .exactOptional(),
    medical_and_healthcare_payments: z
      .number()
      .nullable()
      .meta({ description: 'Amount of medical and healthcare payments from payer.' })
      .exactOptional(),
    merchant_category_code: z
      .string()
      .nullable()
      .meta({ description: 'Merchant category of filer.' })
      .exactOptional(),
    nonemployee_compensation: z
      .number()
      .nullable()
      .meta({ description: 'Amount of nonemployee compensation from payer.' })
      .exactOptional(),
    november_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for November.' })
      .exactOptional(),
    number_of_payment_transactions: z
      .string()
      .nullable()
      .meta({ description: 'Number of payment transactions made.' })
      .exactOptional(),
    october_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for October.' })
      .exactOptional(),
    other_income: z
      .number()
      .nullable()
      .meta({ description: 'Amount in other income by payer.' })
      .exactOptional(),
    payer: Credit1099PayerSchema.exactOptional(),
    payer_made_direct_sales_of_5000_or_more_of_consumer_products_to_buyer: z
      .string()
      .nullable()
      .meta({
        description: 'Whether or not payer made direct sales over $5000 of consumer products.',
      })
      .exactOptional(),
    payer_state_number: z
      .string()
      .nullable()
      .meta({ description: 'Primary state ID.' })
      .exactOptional(),
    payer_state_number_lower: z
      .string()
      .nullable()
      .meta({ description: 'Secondary state ID.' })
      .exactOptional(),
    primary_state: z
      .string()
      .nullable()
      .meta({ description: 'Primary state of business.' })
      .exactOptional(),
    primary_state_id: z
      .string()
      .nullable()
      .meta({ description: 'Primary state ID.' })
      .exactOptional(),
    primary_state_income_tax: z
      .number()
      .nullable()
      .meta({ description: 'State income tax reported for primary state.' })
      .exactOptional(),
    pse_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the PSE (Payment Settlement Entity).' })
      .exactOptional(),
    pse_telephone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'Formatted (XXX) XXX-XXXX. Phone number of the PSE (Payment Settlement Entity).',
      })
      .exactOptional(),
    recipient: Credit1099RecipientSchema.exactOptional(),
    rents: z.number().nullable().meta({ description: 'Amount in rent by payer.' }).exactOptional(),
    royalties: z
      .number()
      .nullable()
      .meta({ description: 'Amount in royalties by payer.' })
      .exactOptional(),
    secondary_state: z
      .string()
      .nullable()
      .meta({ description: 'Secondary state of business.' })
      .exactOptional(),
    secondary_state_id: z
      .string()
      .nullable()
      .meta({ description: 'Secondary state ID.' })
      .exactOptional(),
    secondary_state_income_tax: z
      .number()
      .nullable()
      .meta({ description: 'State income tax reported for secondary state.' })
      .exactOptional(),
    section_409a_deferrals: z
      .number()
      .nullable()
      .meta({ description: 'Amount of 409A deferrals earned by payer.' })
      .exactOptional(),
    section_409a_income: z
      .number()
      .nullable()
      .meta({ description: 'Amount of 409A income earned by payer.' })
      .exactOptional(),
    september_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount reported for September.' })
      .exactOptional(),
    state_income: z
      .number()
      .nullable()
      .meta({ description: 'State income reported for primary state.' })
      .exactOptional(),
    state_income_lower: z
      .number()
      .nullable()
      .meta({ description: 'State income reported for secondary state.' })
      .exactOptional(),
    state_tax_withheld: z
      .number()
      .nullable()
      .meta({ description: 'Amount of state tax withheld of payer for primary state.' })
      .exactOptional(),
    state_tax_withheld_lower: z
      .number()
      .nullable()
      .meta({ description: 'Amount of state tax withheld of payer for secondary state.' })
      .exactOptional(),
    substitute_payments_in_lieu_of_dividends_or_interest: z
      .number()
      .nullable()
      .meta({ description: 'Amount of substitute payments made by payer.' })
      .exactOptional(),
    tax_year: z
      .string()
      .nullable()
      .meta({ description: 'Tax year of the tax form.' })
      .exactOptional(),
    transactions_reported: z
      .string()
      .nullable()
      .meta({ description: 'One of the values will be provided Payment card Third party network' })
      .exactOptional(),
  })
  .meta({ description: "An object representing an end user's 1099 tax form" })

export type Credit1099 = z.infer<typeof Credit1099Schema>

export const CreditAccountSchema = z
  .object({
    'credit card': z.string().meta({ description: 'Bank-issued credit card' }),
    paypal: z.string().meta({ description: 'PayPal-issued credit card' }),
  })
  .meta({
    description:
      'A credit card type account. Supported products for `credit` accounts are: Balance, Transactions, Identity, and Liabilities.',
  })

export type CreditAccount = z.infer<typeof CreditAccountSchema>

export const CreditIsoCurrencyCodeSchema = z
  .string()
  .nullable()
  .meta({ description: 'The ISO 4217 currency code of the amount or balance.' })

export type CreditIsoCurrencyCode = z.infer<typeof CreditIsoCurrencyCodeSchema>

export const CreditUnofficialCurrencyCodeSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
  })

export type CreditUnofficialCurrencyCode = z.infer<typeof CreditUnofficialCurrencyCodeSchema>

export const CreditAmountWithCurrencySchema = z
  .looseObject({
    amount: z
      .number()
      .meta({ description: 'Value of amount with up to 2 decimal places.' })
      .exactOptional(),
    iso_currency_code: CreditIsoCurrencyCodeSchema.exactOptional(),
    unofficial_currency_code: CreditUnofficialCurrencyCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'This contains an amount, denominated in the currency specified by either `iso_currency_code` or `unofficial_currency_code`',
  })

export type CreditAmountWithCurrency = z.infer<typeof CreditAmountWithCurrencySchema>

export const CreditAuditCopyTokenCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    report_tokens: z
      .array(
        z
          .string()
          .meta({
            description:
              'The report token. It can be an asset report token or an income report token.',
          }),
      )
      .meta({
        description:
          'List of report tokens; can include both Asset Report tokens and Income Report tokens.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditAuditCopyTokenCreateRequest defines the request schema for `/credit/audit_copy_token/create`',
  })

export type CreditAuditCopyTokenCreateRequest = z.infer<
  typeof CreditAuditCopyTokenCreateRequestSchema
>

export const CreditAuditCopyTokenCreateResponseSchema = z
  .looseObject({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'A token that can be shared with a third party auditor to allow them to obtain access to the Asset or Income Report. This token should be stored securely.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditAuditCopyTokenCreateResponse defines the response schema for `/credit/audit_copy_token/get`',
  })

export type CreditAuditCopyTokenCreateResponse = z.infer<
  typeof CreditAuditCopyTokenCreateResponseSchema
>

export const CreditAuditCopyTokenRemoveRequestSchema = z
  .object({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'The `audit_copy_token` granting access to the Audit Copy you would like to revoke.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditAuditCopyTokenRemoveRequest defines the request schema for `/credit/audit_copy_token/remove`',
  })

export type CreditAuditCopyTokenRemoveRequest = z.infer<
  typeof CreditAuditCopyTokenRemoveRequestSchema
>

export const CreditAuditCopyTokenRemoveResponseSchema = z
  .looseObject({
    removed: z
      .boolean()
      .meta({ description: '`true` if the Audit Copy was successfully removed.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditAuditCopyTokenRemoveResponse defines the response schema for `/credit/audit_copy_token/remove`',
  })

export type CreditAuditCopyTokenRemoveResponse = z.infer<
  typeof CreditAuditCopyTokenRemoveResponseSchema
>

export const CreditAuditCopyTokenUpdateRequestSchema = z
  .object({
    audit_copy_token: z
      .string()
      .meta({ description: 'The `audit_copy_token` you would like to update.' }),
    client_id: APIClientIDSchema.exactOptional(),
    report_tokens: z
      .array(AssetReportTokenSchema)
      .meta({
        description:
          'Array of tokens which the specified Audit Copy Token will be updated with. The types of token supported are asset report token and employment report token. There can be at most 1 of each type can be in the array.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditAuditCopyTokenUpdateRequest defines the request schema for `/credit/audit_copy_token/update`',
  })

export type CreditAuditCopyTokenUpdateRequest = z.infer<
  typeof CreditAuditCopyTokenUpdateRequestSchema
>

export const CreditAuditCopyTokenUpdateResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    updated: z
      .boolean()
      .meta({ description: '`true` if the Audit Copy Token was successfully updated.' }),
  })
  .meta({
    description:
      'CreditAuditCopyTokenUpdateResponse defines the response schema for `/credit/audit_copy_token/update`',
  })

export type CreditAuditCopyTokenUpdateResponse = z.infer<
  typeof CreditAuditCopyTokenUpdateResponseSchema
>

export const CreditBankEmployerSchema = z
  .object({ name: z.string().meta({ description: 'Name of the employer.' }) })
  .meta({ description: 'Object containing employer data.' })

export type CreditBankEmployer = z.infer<typeof CreditBankEmployerSchema>

export const CreditBankEmploymentSchema = z
  .object({
    account_id: z.string().meta({ description: "Plaid's unique identifier for the account." }),
    bank_employment_id: z
      .string()
      .meta({ description: 'A unique identifier for the bank employment.' }),
    earliest_deposit_date: z.iso
      .date()
      .meta({
        description:
          'The date of the earliest deposit from this employer from within the period of the days requested.',
      }),
    employer: CreditBankEmployerSchema,
    latest_deposit_date: z.iso
      .date()
      .meta({ description: 'The date of the most recent deposit from this employer.' }),
  })
  .meta({ description: 'Detailed information for the bank employment.' })

export type CreditBankEmployment = z.infer<typeof CreditBankEmploymentSchema>

export const UserTokenSchema = z
  .string()
  .meta({ description: 'The user token associated with the User data is being requested for.' })

export type UserToken = z.infer<typeof UserTokenSchema>

export const CreditBankEmploymentGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema,
  })
  .meta({
    description:
      'CreditBankEmploymentGetRequest defines the request schema for `/beta/credit/v1/bank_employment/get`.',
  })

export type CreditBankEmploymentGetRequest = z.infer<typeof CreditBankEmploymentGetRequestSchema>

export const CreditBankIncomeAccountTypeSchema = z
  .literal('depository')
  .meta({ description: 'The account type. This will always be `depository`.' })

export type CreditBankIncomeAccountType = z.infer<typeof CreditBankIncomeAccountTypeSchema>

export const CreditBankIncomeAccountSchema = z
  .object({
    account_id: z.string().meta({ description: "Plaid's unique identifier for the account." }),
    mask: z
      .string()
      .nullable()
      .meta({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.\nNote that the mask may be non-unique between an Item's accounts, and it may also not match the mask that the bank displays to the user.",
      }),
    name: z.string().meta({ description: 'The name of the bank account.' }),
    official_name: z
      .string()
      .nullable()
      .meta({ description: 'The official name of the bank account.' }),
    owners: z.array(OwnerSchema),
    subtype: DepositoryAccountSubtypeSchema,
    type: CreditBankIncomeAccountTypeSchema,
  })
  .meta({ description: "The Item's bank accounts that have the selected data." })

export type CreditBankIncomeAccount = z.infer<typeof CreditBankIncomeAccountSchema>

export const CreditBankEmploymentItemSchema = z
  .object({
    bank_employment_accounts: z
      .array(CreditBankIncomeAccountSchema)
      .meta({ description: "The Item's accounts that have Bank Employment data." }),
    bank_employments: z
      .array(CreditBankEmploymentSchema)
      .meta({
        description:
          'The bank employment information for this Item. Each entry in the array is a different employer found.',
      }),
    institution_id: z
      .string()
      .meta({ description: 'The unique identifier of the institution associated with the Item.' }),
    institution_name: z
      .string()
      .meta({ description: 'The name of the institution associated with the Item.' }),
    item_id: z.string().meta({ description: 'The unique identifier for the Item.' }),
    last_updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when this Item\'s data was last retrieved from the financial institution, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
      }),
  })
  .meta({ description: "The details and metadata for an end user's Item." })

export type CreditBankEmploymentItem = z.infer<typeof CreditBankEmploymentItemSchema>

export const CreditBankIncomeErrorTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'A broad categorization of the error. Safe for programmatic use.' })

export type CreditBankIncomeErrorType = z.infer<typeof CreditBankIncomeErrorTypeSchema>

export const CreditBankIncomeCauseSchema = z
  .object({
    display_message: z
      .string()
      .meta({
        description:
          'A user-friendly representation of the error code. null if the error is not related to user action.\nThis may change over time and is not safe for programmatic use.',
      }),
    error_code: z
      .string()
      .meta({
        description:
          'We use standard HTTP response codes for success and failure notifications, and our errors are further classified by `error_type`. In general, 200 HTTP codes correspond to success, 40X codes are for developer- or user-related failures, and 50X codes are for Plaid-related issues. Error fields will be `null` if no error has occurred.',
      }),
    error_message: z
      .string()
      .meta({
        description:
          'A developer-friendly representation of the error code. This may change over time and is not safe for programmatic use.',
      }),
    error_type: CreditBankIncomeErrorTypeSchema,
    item_id: z
      .string()
      .meta({ description: 'The `item_id` of the Item associated with this warning.' }),
  })
  .meta({
    description:
      'An error object and associated `item_id` used to identify a specific Item and error when a batch operation operating on multiple Items has encountered an error in one of the Items.',
  })

export type CreditBankIncomeCause = z.infer<typeof CreditBankIncomeCauseSchema>

export const CreditBankIncomeWarningCodeSchema = z
  .enum([
    'IDENTITY_UNAVAILABLE',
    'TRANSACTIONS_UNAVAILABLE',
    'ITEM_UNAPPROVED',
    'REPORT_DELETED',
    'DATA_UNAVAILABLE',
  ])
  .meta({
    description:
      'The warning code identifies a specific kind of warning.\n`IDENTITY_UNAVAILABLE`: Unable to extract identity for the Item\n`TRANSACTIONS_UNAVAILABLE`: Unable to extract transactions for the Item\n`ITEM_UNAPPROVED`: User did not grant permission to share data for the Item\n`REPORT_DELETED`: Report deleted due to customer or consumer request\n`DATA_UNAVAILABLE`: No relevant data was found for the Item',
  })

export type CreditBankIncomeWarningCode = z.infer<typeof CreditBankIncomeWarningCodeSchema>

export const CreditBankEmploymentWarningTypeSchema = z
  .literal('BANK_EMPLOYMENT_WARNING')
  .meta({ description: 'The warning type which will always be `BANK_EMPLOYMENT_WARNING`.' })

export type CreditBankEmploymentWarningType = z.infer<typeof CreditBankEmploymentWarningTypeSchema>

export const CreditBankEmploymentWarningSchema = z
  .object({
    cause: CreditBankIncomeCauseSchema,
    warning_code: CreditBankIncomeWarningCodeSchema,
    warning_type: CreditBankEmploymentWarningTypeSchema,
  })
  .meta({
    description:
      'The warning associated with the data that was unavailable for the Bank Employment Report.',
  })

export type CreditBankEmploymentWarning = z.infer<typeof CreditBankEmploymentWarningSchema>

export const CreditBankEmploymentReportSchema = z
  .object({
    bank_employment_report_id: z
      .string()
      .meta({ description: 'The unique identifier associated with the Bank Employment Report.' }),
    days_requested: z
      .int()
      .meta({
        description: 'The number of days requested by the customer for the Bank Employment Report.',
      }),
    generated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when the Bank Employment Report was generated, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (e.g. "2018-04-12T03:32:11Z").',
      }),
    items: z
      .array(CreditBankEmploymentItemSchema)
      .meta({
        description:
          'The list of Items in the report along with the associated metadata about the Item.',
      }),
    warnings: z
      .array(CreditBankEmploymentWarningSchema)
      .meta({
        description:
          'If data from the Bank Employment report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
      }),
  })
  .meta({ description: 'The report of the Bank Employment data for an end user.' })

export type CreditBankEmploymentReport = z.infer<typeof CreditBankEmploymentReportSchema>

export const CreditBankEmploymentGetResponseSchema = z
  .looseObject({
    bank_employment_reports: z
      .array(CreditBankEmploymentReportSchema)
      .meta({
        description:
          'Bank Employment data. Each entry in the array will be a distinct bank employment report.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditBankEmploymentGetResponse defines the response schema for `/beta/credit/v1/bank_employment/get`.',
  })

export type CreditBankEmploymentGetResponse = z.infer<typeof CreditBankEmploymentGetResponseSchema>

export const CreditBankIncomeTransactionSchema = z
  .looseObject({
    amount: z
      .number()
      .meta({
        description:
          "The settled value of the transaction, denominated in the transactions's currency as stated in `iso_currency_code` or `unofficial_currency_code`.\nPositive values when money moves out of the account; negative values when money moves in.\nFor example, credit card purchases are positive; credit card payment, direct deposits, and refunds are negative.",
      })
      .exactOptional(),
    check_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The check number of the transaction. This field is only populated for check transactions.',
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'For pending transactions, the date that the transaction occurred; for posted transactions, the date that the transaction posted.\nBoth dates are returned in an ISO 8601 format (YYYY-MM-DD).',
      })
      .exactOptional(),
    iso_currency_code: CreditIsoCurrencyCodeSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The merchant name or transaction description.' })
      .exactOptional(),
    original_description: z
      .string()
      .nullable()
      .meta({
        description:
          'The string returned by the financial institution to describe the transaction.',
      })
      .exactOptional(),
    pending: z
      .boolean()
      .meta({
        description:
          'When true, identifies the transaction as pending or unsettled.\nPending transaction details (name, type, amount, category ID) may change before they are settled.',
      })
      .exactOptional(),
    transaction_id: z
      .string()
      .meta({
        description:
          'The unique ID of the transaction. Like all Plaid identifiers, the `transaction_id` is case sensitive.',
      })
      .exactOptional(),
    unofficial_currency_code: CreditUnofficialCurrencyCodeSchema.exactOptional(),
  })
  .meta({ description: "The transactions data for the end user's income source(s)." })

export type CreditBankIncomeTransaction = z.infer<typeof CreditBankIncomeTransactionSchema>

export const CreditBankIncomeHistoricalSummarySchema = z
  .looseObject({
    end_date: z.iso
      .date()
      .meta({
        description:
          'The end date of the period included in this monthly summary.\nThis date will be the last day of the month, unless the month being covered is a partial month because it is the last month included in the summary and the date range being requested does not end with the last day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
        deprecated: true,
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          'The start date of the period covered in this monthly summary.\nThis date will be the first day of the month, unless the month being covered is a partial month because it is the first month included in the summary and the date range being requested does not begin with the first day of the month.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      })
      .exactOptional(),
    total_amount: z
      .number()
      .meta({
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
        deprecated: true,
      })
      .exactOptional(),
    total_amounts: z
      .array(CreditAmountWithCurrencySchema)
      .meta({
        description:
          'Total amount of earnings for the income source(s) of the user for the month in the summary.\nThis can contain multiple amounts, with each amount denominated in one unique currency.',
      })
      .exactOptional(),
    transactions: z.array(CreditBankIncomeTransactionSchema).exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-items-bank-income-sources-historical-summary-total-amounts) instead.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: "The end user's monthly summary for the income source(s)." })

export type CreditBankIncomeHistoricalSummary = z.infer<
  typeof CreditBankIncomeHistoricalSummarySchema
>

export const CreditBankIncomeSummarySchema = z
  .looseObject({
    end_date: z.iso
      .date()
      .meta({
        description:
          "The latest date in which all income sources identified by Plaid appear in the user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      })
      .exactOptional(),
    historical_summary: z.array(CreditBankIncomeHistoricalSummarySchema).exactOptional(),
    income_categories_count: z
      .int()
      .meta({ description: 'Number of income categories per end user.' })
      .exactOptional(),
    income_sources_count: z
      .int()
      .meta({ description: 'Number of income sources per end user.' })
      .exactOptional(),
    income_transactions_count: z
      .int()
      .meta({ description: 'Number of income transactions per end user.' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO 4217 currency code of the amount or balance.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
        deprecated: true,
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          "The earliest date within the days requested in which all income sources identified by Plaid appear in a user's account.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      })
      .exactOptional(),
    total_amount: z
      .number()
      .meta({
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis may return an incorrect value if the summary includes income sources in multiple currencies.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.",
        deprecated: true,
      })
      .exactOptional(),
    total_amounts: z
      .array(CreditAmountWithCurrencySchema)
      .meta({
        description:
          "Total amount of earnings across all the income sources in the end user's Items for the days requested by the client.\nThis can contain multiple amounts, with each amount denominated in one unique currency.",
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the amount or balance. Always `null` if `iso_currency_code` is non-null.\nUnofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\nPlease use [`total_amounts`](https://plaid.com/docs/api/products/income/#credit-bank_income-get-response-bank-income-bank-income-summary-total-amounts) instead.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Summary for bank income across all income sources and items (max history of 730 days).',
  })

export type CreditBankIncomeSummary = z.infer<typeof CreditBankIncomeSummarySchema>

export const CreditBankIncomeCategorySchema = z
  .enum([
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
  ])
  .meta({ description: 'The income category.' })

export type CreditBankIncomeCategory = z.infer<typeof CreditBankIncomeCategorySchema>

export const CreditBankIncomePayFrequencySchema = z
  .enum(['WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY', 'UNKNOWN'])
  .meta({ description: 'The income pay frequency.' })

export type CreditBankIncomePayFrequency = z.infer<typeof CreditBankIncomePayFrequencySchema>

export const CreditBankIncomeSourceSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: "Plaid's unique identifier for the account." })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({
        description:
          'Maximum of all dates within the specific income sources in the user’s bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).',
      })
      .exactOptional(),
    historical_summary: z.array(CreditBankIncomeHistoricalSummarySchema).exactOptional(),
    income_category: CreditBankIncomeCategorySchema.exactOptional(),
    income_description: z
      .string()
      .meta({
        description:
          'The most common name or original description for the underlying income transactions.',
      })
      .exactOptional(),
    income_source_id: z
      .string()
      .meta({ description: 'A unique identifier for an income source.' })
      .exactOptional(),
    pay_frequency: CreditBankIncomePayFrequencySchema.exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          "Minimum of all dates within the specific income sources in the user's bank account for days requested by the client.\nThe date will be returned in an ISO 8601 format (YYYY-MM-DD).",
      })
      .exactOptional(),
    total_amount: z
      .number()
      .meta({
        description:
          'Total amount of earnings in the user’s bank account for the specific income source for days requested by the client.',
      })
      .exactOptional(),
    transaction_count: z
      .int()
      .meta({
        description: 'Number of transactions for the income source within the start and end date.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed information for the income source.' })

export type CreditBankIncomeSource = z.infer<typeof CreditBankIncomeSourceSchema>

export const CreditBankIncomeItemSchema = z
  .object({
    bank_income_accounts: z
      .array(CreditBankIncomeAccountSchema)
      .meta({ description: "The Item's accounts that have Bank Income data." })
      .exactOptional(),
    bank_income_sources: z
      .array(CreditBankIncomeSourceSchema)
      .meta({
        description:
          'The income sources for this Item. Each entry in the array is a single income source.',
      })
      .exactOptional(),
    institution_id: z
      .string()
      .meta({ description: 'The unique identifier of the institution associated with the Item.' })
      .exactOptional(),
    institution_name: z
      .string()
      .meta({ description: 'The name of the institution associated with the Item.' })
      .exactOptional(),
    item_id: z
      .string()
      .meta({ description: 'The unique identifier for the Item.' })
      .exactOptional(),
    last_updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The time when this Item's data was last retrieved from the financial institution.",
      })
      .exactOptional(),
  })
  .meta({ description: "The details and metadata for an end user's Item." })

export type CreditBankIncomeItem = z.infer<typeof CreditBankIncomeItemSchema>

export const CreditBankIncomeWarningTypeSchema = z
  .literal('BANK_INCOME_WARNING')
  .meta({ description: 'The warning type which will always be `BANK_INCOME_WARNING`.' })

export type CreditBankIncomeWarningType = z.infer<typeof CreditBankIncomeWarningTypeSchema>

export const CreditBankIncomeWarningSchema = z
  .object({
    cause: CreditBankIncomeCauseSchema.exactOptional(),
    warning_code: CreditBankIncomeWarningCodeSchema.exactOptional(),
    warning_type: CreditBankIncomeWarningTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'The warning associated with the data that was unavailable for the Bank Income Report.',
  })

export type CreditBankIncomeWarning = z.infer<typeof CreditBankIncomeWarningSchema>

export const CreditBankIncomeSchema = z
  .object({
    bank_income_id: z
      .string()
      .meta({ description: 'The unique identifier associated with the Bank Income Report.' })
      .exactOptional(),
    bank_income_summary: CreditBankIncomeSummarySchema.exactOptional(),
    days_requested: z
      .int()
      .meta({
        description: 'The number of days requested by the customer for the Bank Income Report.',
      })
      .exactOptional(),
    generated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the Bank Income Report was generated.' })
      .exactOptional(),
    items: z
      .array(CreditBankIncomeItemSchema)
      .meta({
        description:
          'The list of Items in the report along with the associated metadata about the Item.',
      })
      .exactOptional(),
    warnings: z
      .array(CreditBankIncomeWarningSchema)
      .meta({
        description:
          'If data from the Bank Income report was unable to be retrieved, the warnings will contain information about the error that caused the data to be incomplete.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The report of the Bank Income data for an end user.' })

export type CreditBankIncome = z.infer<typeof CreditBankIncomeSchema>

export const CreditBankIncomeGetRequestOptionsSchema = z
  .object({
    count: z
      .int()
      .default(1)
      .meta({
        description:
          'How many Bank Income Reports should be fetched. Multiple reports may be available if the report has been re-created or refreshed. If more than one report is available, the most recent reports will be returned first.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object for `/credit/bank_income/get` request options.' })

export type CreditBankIncomeGetRequestOptions = z.infer<
  typeof CreditBankIncomeGetRequestOptionsSchema
>

export const CreditBankIncomeGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    options: CreditBankIncomeGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditBankIncomeGetRequest defines the request schema for `/credit/bank_income/get`.',
  })

export type CreditBankIncomeGetRequest = z.infer<typeof CreditBankIncomeGetRequestSchema>

export const CreditBankIncomeGetResponseSchema = z
  .looseObject({
    bank_income: z.array(CreditBankIncomeSchema).exactOptional(),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditBankIncomeGetResponse defines the response schema for `/credit/bank_income/get`',
  })

export type CreditBankIncomeGetResponse = z.infer<typeof CreditBankIncomeGetResponseSchema>

export const CreditBankIncomePDFGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema,
  })
  .meta({
    description:
      'CreditBankIncomePDFGetRequest defines the request schema for `/credit/bank_income/pdf/get`',
  })

export type CreditBankIncomePDFGetRequest = z.infer<typeof CreditBankIncomePDFGetRequestSchema>

export const CreditBankIncomePDFGetResponseSchema = z
  .file()
  .meta({
    description:
      'CreditBankIncomePDFGetResponse defines the response schema for `/credit/bank_income/pdf/get`',
  })

export type CreditBankIncomePDFGetResponse = z.infer<typeof CreditBankIncomePDFGetResponseSchema>

export const CreditBankIncomeRefreshRequestOptionsSchema = z
  .looseObject({
    days_requested: z
      .int()
      .meta({
        description:
          'How many days of data to include in the refresh. If not specified, this will default to the days requested in the most recently generated bank income report for the user.',
      })
      .exactOptional(),
    webhook: z
      .string()
      .meta({ description: 'The URL where Plaid will send the bank income webhook.' })
      .exactOptional(),
  })
  .meta({ description: 'An optional object for `/credit/bank_income/refresh` request options.' })

export type CreditBankIncomeRefreshRequestOptions = z.infer<
  typeof CreditBankIncomeRefreshRequestOptionsSchema
>

export const CreditBankIncomeRefreshRequestSchema = z
  .looseObject({
    client_id: APIClientIDSchema.exactOptional(),
    options: CreditBankIncomeRefreshRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema,
  })
  .meta({
    description:
      'CreditBankIncomeRefreshRequest defines the request schema for `/credit/bank_income/refresh`.',
  })

export type CreditBankIncomeRefreshRequest = z.infer<typeof CreditBankIncomeRefreshRequestSchema>

export const CreditBankIncomeRefreshResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'CreditBankIncomeRefreshResponse defines the response schema for `/credit/bank_income/refresh`.',
  })

export type CreditBankIncomeRefreshResponse = z.infer<typeof CreditBankIncomeRefreshResponseSchema>

export const CreditCardLiabilitySchema = z
  .looseObject({
    account_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the account that this liability belongs to.' }),
    aprs: z
      .array(APRSchema)
      .meta({
        description:
          'The various interest rates that apply to the account. APR information is not provided by all card issuers; if APR data is not available, this array will be empty.',
      }),
    is_overdue: z
      .boolean()
      .nullable()
      .meta({
        description:
          'true if a payment is currently overdue. Availability for this field is limited.',
      }),
    last_payment_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount of the last payment.' }),
    last_payment_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Availability for this field is limited.',
      }),
    last_statement_balance: z
      .number()
      .nullable()
      .meta({ description: 'The total amount owed as of the last statement issued' }),
    last_statement_issue_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    minimum_payment_amount: z
      .number()
      .nullable()
      .meta({ description: 'The minimum payment due for the next billing cycle.' }),
    next_payment_due_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
  })
  .meta({ description: 'An object representing a credit card account.' })

export type CreditCardLiability = z.infer<typeof CreditCardLiabilitySchema>

export const CreditEmployerVerificationSchema = z
  .looseObject({ name: z.string().nullable().meta({ description: 'Name of employer.' }) })
  .meta({ description: 'An object containing employer data.' })

export type CreditEmployerVerification = z.infer<typeof CreditEmployerVerificationSchema>

export const CreditEmploymentEmployeeTypeSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The type of employment for the individual.\n`"FULL_TIME"`: A full-time employee.\n`"PART_TIME"`: A part-time employee.\n`"CONTRACTOR"`: An employee typically hired externally through a contracting group.\n`"TEMPORARY"`: A temporary employee.\n`"OTHER"`: The employee type is not one of the above defined types.',
  })

export type CreditEmploymentEmployeeType = z.infer<typeof CreditEmploymentEmployeeTypeSchema>

export const CreditEmploymentGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema,
  })
  .meta({
    description:
      'CreditEmploymentGetRequest defines the request schema for `/credit/employment/get`.',
  })

export type CreditEmploymentGetRequest = z.infer<typeof CreditEmploymentGetRequestSchema>

export const CreditPlatformIdsSchema = z
  .looseObject({
    employee_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of an employee as given by their employer.' }),
    payroll_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of an employee as given by their payroll.' }),
    position_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the position of the employee.' }),
  })
  .meta({ description: 'The object containing a set of ids related to an employee.' })

export type CreditPlatformIds = z.infer<typeof CreditPlatformIdsSchema>

export const CreditEmploymentVerificationStatusSchema = z
  .string()
  .nullable()
  .meta({ description: 'Current employment status.' })

export type CreditEmploymentVerificationStatus = z.infer<
  typeof CreditEmploymentVerificationStatusSchema
>

export const CreditEmploymentVerificationSchema = z
  .looseObject({
    account_id: z.string().nullable().meta({ description: 'ID of the payroll provider account.' }),
    employee_type: CreditEmploymentEmployeeTypeSchema,
    employer: CreditEmployerVerificationSchema,
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
      }),
    last_paystub_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          "The date of the employee's most recent paystub in ISO 8601 format (YYYY-MM-DD).",
      }),
    platform_ids: CreditPlatformIdsSchema,
    start_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).' }),
    status: CreditEmploymentVerificationStatusSchema,
    title: z.string().nullable().meta({ description: 'Current title of employee.' }),
  })
  .meta({ description: 'The object containing proof of employment data for an individual.' })

export type CreditEmploymentVerification = z.infer<typeof CreditEmploymentVerificationSchema>

export const CreditEmploymentItemSchema = z
  .looseObject({
    employment_report_token: z
      .string()
      .meta({ description: 'Token to represent the underlying Employment data' })
      .exactOptional(),
    employments: z.array(CreditEmploymentVerificationSchema),
    item_id: ItemIdSchema,
  })
  .meta({ description: 'The object containing employment items.' })

export type CreditEmploymentItem = z.infer<typeof CreditEmploymentItemSchema>

export const CreditEmploymentGetResponseSchema = z
  .looseObject({
    items: z.array(CreditEmploymentItemSchema).meta({ description: 'Array of employment items.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditEmploymentGetResponse defines the response schema for `/credit/employment/get`.',
  })

export type CreditEmploymentGetResponse = z.infer<typeof CreditEmploymentGetResponseSchema>

export const CreditFreddieMacAssetDetailVOE25Schema = z
  .looseObject({
    AssetAccountIdentifier: z
      .string()
      .meta({ description: 'A unique alphanumeric string identifying an asset.' }),
    AssetAsOfDate: z
      .string()
      .meta({ description: 'Account Report As of Date / Create Date. Format YYYY-MM-DD' }),
    AssetDaysRequestedCount: z
      .int()
      .meta({
        description:
          'The Number of days requested made to the Financial Institution. Example When looking for 3 months of data from the FI, pass in 90 days.',
      }),
    AssetDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'A text description that further defines the Asset. This could be used to describe the shares associated with the stocks, bonds or mutual funds, retirement funds or business owned that the borrower has disclosed (named) as an asset.',
      }),
    AssetOwnershipType: z
      .string()
      .nullable()
      .meta({ description: 'Ownership type of the asset account.' }),
    AssetType: AssetTypeSchema,
    AssetTypeAdditionalDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'Additional Asset Decription some examples are Investment Tax-Deferred , Loan, 401K, 403B, Checking, Money Market, Credit Card,ROTH,529,Biller,ROLLOVER,CD,Savings,Investment Taxable, IRA, Mortgage, Line Of Credit.',
      }),
    AssetUniqueIdentifier: z.string().meta({ description: 'A vendor created unique Identifier.' }),
  })
  .meta({ description: 'Details about an asset.' })

export type CreditFreddieMacAssetDetailVOE25 = z.infer<
  typeof CreditFreddieMacAssetDetailVOE25Schema
>

export const CreditFreddieMacAssetTransactionDetailVOE25Schema = z
  .looseObject({
    AssetTransactionCategoryType: AssetTransactionCategoryTypeSchema,
    AssetTransactionDate: z.iso.date().meta({ description: 'Asset Transaction Date.' }),
    AssetTransactionPaidByName: z
      .string()
      .nullable()
      .meta({ description: 'Populate with who did the transaction.' }),
    AssetTransactionPaidToName: z
      .string()
      .nullable()
      .meta({ description: 'Populate with for whom the transaction is done.' }),
    AssetTransactionPostDate: z.iso.date().meta({ description: 'Asset Transaction Post Date.' }),
    AssetTransactionType: AssetTransactionTypeSchema,
    AssetTransactionTypeAdditionalDescription: z
      .string()
      .nullable()
      .meta({
        description:
          'FI Provided - examples are atm, cash, check, credit, debit, deposit, directDebit, directDeposit, dividend, fee, interest, other, payment, pointOfSale, repeatPayment, serviceCharge, transfer.',
      }),
    AssetTransactionUniqueIdentifier: z
      .string()
      .meta({ description: 'A vendor created unique Identifier.' }),
    FinancialInstitutionTransactionIdentifier: z
      .string()
      .nullable()
      .meta({ description: 'FI provided Transaction Identifier.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetTransactionDetailVOE25 = z.infer<
  typeof CreditFreddieMacAssetTransactionDetailVOE25Schema
>

export const CreditFreddieMacAssetTransactionVOA24Schema = z
  .looseObject({
    ASSET_TRANSACTION_DESCRIPTION: z
      .array(AssetTransactionDescriptionSchema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ASSET_TRANSACTION_DETAIL: AssetTransactionDetailSchema,
  })
  .meta({ description: 'An object representing...' })

export type CreditFreddieMacAssetTransactionVOA24 = z.infer<
  typeof CreditFreddieMacAssetTransactionVOA24Schema
>

export const CreditFreddieMacAssetTransactionVOE25Schema = z
  .looseObject({
    ASSET_TRANSACTION_DESCRIPTION: z
      .array(AssetTransactionDescriptionSchema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
    ASSET_TRANSACTION_DETAIL: CreditFreddieMacAssetTransactionDetailVOE25Schema,
  })
  .meta({ description: 'An object representing...' })

export type CreditFreddieMacAssetTransactionVOE25 = z.infer<
  typeof CreditFreddieMacAssetTransactionVOE25Schema
>

export const CreditFreddieMacAssetTransactionsVOA24Schema = z
  .looseObject({ ASSET_TRANSACTION: z.array(CreditFreddieMacAssetTransactionVOA24Schema) })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetTransactionsVOA24 = z.infer<
  typeof CreditFreddieMacAssetTransactionsVOA24Schema
>

export const CreditFreddieMacAssetTransactionsVOE25Schema = z
  .looseObject({ ASSET_TRANSACTION: z.array(CreditFreddieMacAssetTransactionVOE25Schema) })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetTransactionsVOE25 = z.infer<
  typeof CreditFreddieMacAssetTransactionsVOE25Schema
>

export const CreditFreddieMacAssetVOA24Schema = z
  .looseObject({
    ASSET_DETAIL: AssetDetailSchema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOA24Schema,
    VALIDATION_SOURCES: ValidationSourcesSchema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetVOA24 = z.infer<typeof CreditFreddieMacAssetVOA24Schema>

export const CreditFreddieMacAssetVOE25Schema = z
  .looseObject({
    ASSET_DETAIL: CreditFreddieMacAssetDetailVOE25Schema,
    ASSET_HOLDER: AssetHolderSchema,
    ASSET_OWNERS: AssetOwnersSchema,
    ASSET_TRANSACTIONS: CreditFreddieMacAssetTransactionsVOE25Schema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetVOE25 = z.infer<typeof CreditFreddieMacAssetVOE25Schema>

export const CreditFreddieMacAssetsVOA24Schema = z
  .looseObject({
    ASSET: z
      .array(CreditFreddieMacAssetVOA24Schema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetsVOA24 = z.infer<typeof CreditFreddieMacAssetsVOA24Schema>

export const CreditFreddieMacAssetsVOE25Schema = z
  .looseObject({
    ASSET: z
      .array(CreditFreddieMacAssetVOE25Schema)
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacAssetsVOE25 = z.infer<typeof CreditFreddieMacAssetsVOE25Schema>

export const CreditFreddieMacIndividualNameVOA24Schema = z
  .looseObject({
    FirstName: z
      .string()
      .meta({ description: 'The first name of the individual represented by the parent object.' }),
    LastName: z
      .string()
      .meta({ description: 'The last name of the individual represented by the parent object.' }),
    MiddleName: z
      .string()
      .meta({ description: 'The middle name of the individual represented by the parent object.' }),
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacIndividualNameVOA24 = z.infer<
  typeof CreditFreddieMacIndividualNameVOA24Schema
>

export const CreditFreddieMacLoanIdentifiersVOA24Schema = z
  .looseObject({ LOAN_IDENTIFIER: z.array(LoanIdentifierSchema) })
  .meta({ description: 'Collection of current and previous identifiers for this loan.' })

export type CreditFreddieMacLoanIdentifiersVOA24 = z.infer<
  typeof CreditFreddieMacLoanIdentifiersVOA24Schema
>

export const CreditFreddieMacLoanVOA24Schema = z
  .looseObject({
    LOAN_IDENTIFIERS: CreditFreddieMacLoanIdentifiersVOA24Schema,
    LoanRoleType: z
      .string()
      .meta({ description: 'Type of loan. The value can only be "SubjectLoan"' }),
  })
  .meta({
    description:
      'Information specific to a mortgage loan agreement between one or more borrowers and a mortgage lender.',
  })

export type CreditFreddieMacLoanVOA24 = z.infer<typeof CreditFreddieMacLoanVOA24Schema>

export const CreditFreddieMacLoansVOA24Schema = z
  .looseObject({ LOAN: CreditFreddieMacLoanVOA24Schema })
  .meta({ description: 'A collection of loans that are part of a single deal.' })

export type CreditFreddieMacLoansVOA24 = z.infer<typeof CreditFreddieMacLoansVOA24Schema>

export const CreditFreddieMacPartyIndividualVOA24Schema = z
  .looseObject({ NAME: CreditFreddieMacIndividualNameVOA24Schema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacPartyIndividualVOA24 = z.infer<
  typeof CreditFreddieMacPartyIndividualVOA24Schema
>

export const CreditFreddieMacPartyVOA24Schema = z
  .looseObject({
    INDIVIDUAL: CreditFreddieMacPartyIndividualVOA24Schema,
    ROLES: RolesSchema,
    TAXPAYER_IDENTIFIERS: TaxpayerIdentifiersSchema,
  })
  .meta({
    description:
      'A collection of information about a single party to a transaction. Included direct participants like the borrower and seller as well as indirect participants such as the flood certificate provider.',
  })

export type CreditFreddieMacPartyVOA24 = z.infer<typeof CreditFreddieMacPartyVOA24Schema>

export const CreditFreddieMacPartiesVOA24Schema = z
  .looseObject({ PARTY: z.array(CreditFreddieMacPartyVOA24Schema) })
  .meta({
    description:
      'A collection of objects that define specific parties to a deal. This includes the direct participating parties, such as borrower and seller and the indirect parties such as the credit report provider.',
  })

export type CreditFreddieMacPartiesVOA24 = z.infer<typeof CreditFreddieMacPartiesVOA24Schema>

export const CreditFreddieMacReportingInformationVOA24Schema = z
  .looseObject({
    ReportDateTime: z
      .string()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      })
      .exactOptional(),
    ReportIdentifierType: z
      .string()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac. The value can only be "ReportID"',
      })
      .exactOptional(),
    ReportingInformationIdentifier: z
      .string()
      .meta({
        description:
          'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
      }),
  })
  .meta({ description: 'Information about an report identifier and a report name.' })

export type CreditFreddieMacReportingInformationVOA24 = z.infer<
  typeof CreditFreddieMacReportingInformationVOA24Schema
>

export const CreditFreddieMacReportsGetRequestSchema = z
  .looseObject({
    audit_copy_token: z
      .string()
      .meta({
        description:
          'A token that can be shared with a third party auditor to allow them to obtain access to the Asset Report. This token should be stored securely.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditFreddieMacReportsGetRequest defines the request schema for `credit/asset_report/freddie_mac/get`',
  })

export type CreditFreddieMacReportsGetRequest = z.infer<
  typeof CreditFreddieMacReportsGetRequestSchema
>

export const CreditFreddieMacVerificationOfAssetResponseVOA24Schema = z
  .looseObject({ ASSETS: CreditFreddieMacAssetsVOA24Schema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacVerificationOfAssetResponseVOA24 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetResponseVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetVOA24Schema = z
  .looseObject({
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOA24Schema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacVerificationOfAssetVOA24 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetVOA24Schema
>

export const CreditFreddieMacServiceVOA24Schema = z
  .looseObject({
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: z.array(CreditFreddieMacVerificationOfAssetVOA24Schema),
  })
  .meta({
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  })

export type CreditFreddieMacServiceVOA24 = z.infer<typeof CreditFreddieMacServiceVOA24Schema>

export const CreditFreddieMacServicesVOA24Schema = z
  .looseObject({ SERVICE: CreditFreddieMacServiceVOA24Schema })
  .meta({
    description: 'A collection of objects that describe requests and responses for services.',
  })

export type CreditFreddieMacServicesVOA24 = z.infer<typeof CreditFreddieMacServicesVOA24Schema>

export const CreditFreddieMacVerificationOfAssetsDealVOA24Schema = z
  .looseObject({
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOA24Schema,
  })
  .meta({ description: 'An object representing an Asset Report with Freddie Mac schema.' })

export type CreditFreddieMacVerificationOfAssetsDealVOA24 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetsDealVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetsVOA24Schema = z
  .looseObject({
    DEAL: CreditFreddieMacVerificationOfAssetsDealVOA24Schema,
    SchemaVersion: z
      .number()
      .meta({ description: 'The Verification Of Assets (VOA) schema version.' }),
  })
  .meta({ description: 'Verification of Assets Report' })

export type CreditFreddieMacVerificationOfAssetsVOA24 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetsVOA24Schema
>

export const CreditFreddieMacVerificationOfAssetResponseVOE25Schema = z
  .looseObject({ ASSETS: CreditFreddieMacAssetsVOE25Schema })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacVerificationOfAssetResponseVOE25 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetResponseVOE25Schema
>

export const CreditFreddieMacVerificationOfAssetVOE25Schema = z
  .looseObject({
    REPORTING_INFORMATION: CreditFreddieMacReportingInformationVOA24Schema,
    SERVICE_PRODUCT_FULFILLMENT: ServiceProductFulfillmentSchema,
    VERIFICATION_OF_ASSET_RESPONSE: CreditFreddieMacVerificationOfAssetResponseVOE25Schema,
  })
  .meta({
    description:
      'Documentation not found in the MISMO model viewer and not provided by Freddie Mac.',
  })

export type CreditFreddieMacVerificationOfAssetVOE25 = z.infer<
  typeof CreditFreddieMacVerificationOfAssetVOE25Schema
>

export const CreditFreddieMacServiceVOE25Schema = z
  .looseObject({
    STATUSES: StatusesSchema,
    VERIFICATION_OF_ASSET: z.array(CreditFreddieMacVerificationOfAssetVOE25Schema),
  })
  .meta({
    description:
      'A collection of details related to a fulfillment service or product in terms of request, process and result.',
  })

export type CreditFreddieMacServiceVOE25 = z.infer<typeof CreditFreddieMacServiceVOE25Schema>

export const CreditFreddieMacServicesVOE25Schema = z
  .looseObject({ SERVICE: CreditFreddieMacServiceVOE25Schema })
  .meta({
    description: 'A collection of objects that describe requests and responses for services.',
  })

export type CreditFreddieMacServicesVOE25 = z.infer<typeof CreditFreddieMacServicesVOE25Schema>

export const CreditFreddieVerificationOfEmploymentDealVOE25Schema = z
  .looseObject({
    LOANS: CreditFreddieMacLoansVOA24Schema,
    PARTIES: CreditFreddieMacPartiesVOA24Schema,
    SERVICES: CreditFreddieMacServicesVOE25Schema,
  })
  .meta({ description: 'An object representing a Verification of Employment report.' })

export type CreditFreddieVerificationOfEmploymentDealVOE25 = z.infer<
  typeof CreditFreddieVerificationOfEmploymentDealVOE25Schema
>

export const CreditFreddieVerificationOfEmploymentVOE25Schema = z
  .looseObject({
    DEAL: CreditFreddieVerificationOfEmploymentDealVOE25Schema,
    SchemaVersion: z
      .number()
      .meta({ description: 'The Verification Of Employment (VOE) schema version.' }),
  })
  .nullable()
  .meta({ description: 'Verification of Employment Report' })

export type CreditFreddieVerificationOfEmploymentVOE25 = z.infer<
  typeof CreditFreddieVerificationOfEmploymentVOE25Schema
>

export const CreditFreddieMacReportsGetResponseSchema = z
  .looseObject({
    VOA: CreditFreddieMacVerificationOfAssetsVOA24Schema,
    VOE: CreditFreddieVerificationOfEmploymentVOE25Schema.exactOptional(),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditFreddieMacReportsGetResponse defines the response schema for `/credit/freddie_mac/reports/get`',
  })

export type CreditFreddieMacReportsGetResponse = z.infer<
  typeof CreditFreddieMacReportsGetResponseSchema
>

export const PayStubDeductionsBreakdownSchema = z
  .looseObject({
    current_amount: z.number().nullable().meta({ description: 'Raw amount of the deduction' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the deduction line item' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the deduction' }),
  })
  .meta({ description: 'An object representing the deduction line items for the pay period' })

export type PayStubDeductionsBreakdown = z.infer<typeof PayStubDeductionsBreakdownSchema>

export const PayStubDeductionsTotalSchema = z
  .looseObject({
    current_amount: z.number().nullable().meta({ description: 'Raw amount of the deduction' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date total amount of the deductions' }),
  })
  .meta({ description: 'An object representing the total deductions for the pay period' })

export type PayStubDeductionsTotal = z.infer<typeof PayStubDeductionsTotalSchema>

export const CreditPayStubDeductionsSchema = z
  .looseObject({
    breakdown: z.array(PayStubDeductionsBreakdownSchema),
    total: PayStubDeductionsTotalSchema,
  })
  .meta({ description: 'An object with the deduction information found on a pay stub.' })

export type CreditPayStubDeductions = z.infer<typeof CreditPayStubDeductionsSchema>

export const PayStubEarningsBreakdownCanonicalDescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'Commonly used term to describe the earning line item.' })

export type PayStubEarningsBreakdownCanonicalDescription = z.infer<
  typeof PayStubEarningsBreakdownCanonicalDescriptionSchema
>

export const PayStubEarningsBreakdownSchema = z
  .looseObject({
    canonical_description: PayStubEarningsBreakdownCanonicalDescriptionSchema,
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the earning line item.' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the earning line item.' }),
    hours: z
      .number()
      .nullable()
      .meta({ description: 'Number of hours applicable for this earning.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    rate: z.number().nullable().meta({ description: 'Hourly rate applicable for this earning.' }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the deduction.' }),
  })
  .meta({ description: 'An object representing the earnings line items for the pay period.' })

export type PayStubEarningsBreakdown = z.infer<typeof PayStubEarningsBreakdownSchema>

export const PayStubEarningsTotalSchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Total amount of the earnings for this pay period.' }),
    hours: z
      .number()
      .nullable()
      .meta({ description: 'Total number of hours worked for this pay period.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The total year-to-date amount of the earnings.' }),
  })
  .meta({
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  })

export type PayStubEarningsTotal = z.infer<typeof PayStubEarningsTotalSchema>

export const CreditPayStubEarningsSchema = z
  .looseObject({
    breakdown: z.array(PayStubEarningsBreakdownSchema),
    total: PayStubEarningsTotalSchema,
  })
  .meta({
    description:
      'An object representing both a breakdown of earnings on a pay stub and the total earnings.',
  })

export type CreditPayStubEarnings = z.infer<typeof CreditPayStubEarningsSchema>

export const PayStubTaxpayerIDSchema = z
  .looseObject({
    id_mask: z
      .string()
      .nullable()
      .meta({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID.' }),
    id_type: z.string().nullable().meta({ description: "Type of ID, e.g. 'SSN'." }),
  })
  .meta({ description: 'Taxpayer ID of the individual receiving the paystub.' })

export type PayStubTaxpayerID = z.infer<typeof PayStubTaxpayerIDSchema>

export const CreditPayStubEmployeeSchema = z
  .looseObject({
    address: CreditPayStubAddressSchema,
    marital_status: z
      .string()
      .nullable()
      .meta({ description: 'Marital status of the employee - either `SINGLE` or `MARRIED`.' }),
    name: z.string().nullable().meta({ description: 'The name of the employee.' }),
    taxpayer_id: PayStubTaxpayerIDSchema,
  })
  .meta({ description: 'Data about the employee.' })

export type CreditPayStubEmployee = z.infer<typeof CreditPayStubEmployeeSchema>

export const CreditPayStubEmployerSchema = z
  .looseObject({
    address: CreditPayStubAddressSchema,
    name: z.string().nullable().meta({ description: 'The name of the employer on the pay stub.' }),
  })
  .meta({ description: 'Information about the employer on the pay stub.' })

export type CreditPayStubEmployer = z.infer<typeof CreditPayStubEmployerSchema>

export const CreditPayStubNetPaySchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the net pay for the pay period.' }),
    description: z.string().nullable().meta({ description: 'Description of the net pay.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the net pay.' }),
  })
  .meta({
    description: 'An object representing information about the net pay amount on the pay stub.',
  })

export type CreditPayStubNetPay = z.infer<typeof CreditPayStubNetPaySchema>

export const PayStubDistributionBreakdownSchema = z
  .looseObject({
    account_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the account for the given distribution.' }),
    bank_name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the bank that the payment is being deposited to.' }),
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount distributed to this account.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    mask: z
      .string()
      .nullable()
      .meta({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.",
      }),
    type: z
      .string()
      .nullable()
      .meta({ description: "Type of the account that the paystub was sent to (e.g. 'checking')." }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
  })
  .meta({ description: 'Information about the accounts that the payment was distributed to.' })

export type PayStubDistributionBreakdown = z.infer<typeof PayStubDistributionBreakdownSchema>

export const CreditPayStubPayBasisTypeSchema = z
  .enum(['SALARY', 'HOURLY', 'COMMISSION'])
  .meta({ description: 'The explicit pay basis on the paystub (if present).' })

export type CreditPayStubPayBasisType = z.infer<typeof CreditPayStubPayBasisTypeSchema>

export const PayStubPayPeriodDetailsSchema = z
  .looseObject({
    distribution_breakdown: z.array(PayStubDistributionBreakdownSchema),
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the pay period ended, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
    gross_earnings: z
      .number()
      .nullable()
      .meta({ description: 'Total earnings before tax/deductions.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      }),
    pay_amount: z.number().nullable().meta({ description: 'The amount of the paycheck.' }),
    pay_basis: CreditPayStubPayBasisTypeSchema.exactOptional(),
    pay_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the pay stub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
    pay_frequency: z
      .string()
      .nullable()
      .meta({ description: 'The frequency at which an individual is paid.' }),
    start_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the pay period started, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
  })
  .meta({ description: 'Details about the pay period.' })

export type PayStubPayPeriodDetails = z.infer<typeof PayStubPayPeriodDetailsSchema>

export const CreditPayStubSchema = z
  .looseObject({
    deductions: CreditPayStubDeductionsSchema,
    document_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' }),
    document_metadata: CreditDocumentMetadataSchema,
    earnings: CreditPayStubEarningsSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    net_pay: CreditPayStubNetPaySchema,
    pay_period_details: PayStubPayPeriodDetailsSchema,
  })
  .meta({ description: "An object representing an end user's pay stub." })

export type CreditPayStub = z.infer<typeof CreditPayStubSchema>

export const CreditPayrollIncomeGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditPayrollIncomeGetRequest defines the request schema for `/credit/payroll_income/get`.',
  })

export type CreditPayrollIncomeGetRequest = z.infer<typeof CreditPayrollIncomeGetRequestSchema>

export const PayrollIncomeRateOfPaySchema = z
  .looseObject({
    pay_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount at which an employee is paid.' })
      .exactOptional(),
    pay_rate: z
      .string()
      .nullable()
      .meta({ description: 'The rate at which an employee is paid.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing the rate at which an individual is paid.' })

export type PayrollIncomeRateOfPay = z.infer<typeof PayrollIncomeRateOfPaySchema>

export const PayrollIncomeAccountDataSchema = z
  .looseObject({
    account_id: z.string().nullable().meta({ description: 'ID of the payroll provider account.' }),
    pay_frequency: z
      .string()
      .nullable()
      .meta({ description: 'The frequency at which an individual is paid.' }),
    rate_of_pay: PayrollIncomeRateOfPaySchema,
  })
  .nullable()
  .meta({ description: 'An object containing account level data.' })

export type PayrollIncomeAccountData = z.infer<typeof PayrollIncomeAccountDataSchema>

export const W2Box12Schema = z
  .looseObject({
    amount: z.string().nullable().meta({ description: 'W2 Box 12 amount.' }).exactOptional(),
    code: z.string().nullable().meta({ description: 'W2 Box 12 code.' }).exactOptional(),
  })
  .meta({ description: 'Data on the W2 Box 12' })

export type W2Box12 = z.infer<typeof W2Box12Schema>

export const W2StateAndLocalWagesSchema = z
  .looseObject({
    employer_state_id_number: z
      .string()
      .nullable()
      .meta({ description: 'State identification number of the employer.' })
      .exactOptional(),
    local_income_tax: z
      .string()
      .nullable()
      .meta({ description: 'Income tax from the locality.' })
      .exactOptional(),
    local_wages_tips: z
      .string()
      .nullable()
      .meta({ description: 'Wages and tips from the locality.' })
      .exactOptional(),
    locality_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the locality.' })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: 'State associated with the wage.' })
      .exactOptional(),
    state_income_tax: z
      .string()
      .nullable()
      .meta({ description: 'Income tax from the specified state.' })
      .exactOptional(),
    state_wages_tips: z
      .string()
      .nullable()
      .meta({ description: 'Wages and tips from the specified state.' })
      .exactOptional(),
  })
  .meta({ description: 'W2 state and local wages' })

export type W2StateAndLocalWages = z.infer<typeof W2StateAndLocalWagesSchema>

export const CreditW2Schema = z
  .looseObject({
    allocated_tips: z.string().nullable().meta({ description: 'Allocated tips.' }),
    box_12: z.array(W2Box12Schema),
    box_9: z.string().nullable().meta({ description: 'Contents from box 9 on the W2.' }),
    dependent_care_benefits: z
      .string()
      .nullable()
      .meta({ description: 'Dependent care benefits.' }),
    document_id: z
      .string()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' }),
    document_metadata: CreditDocumentMetadataSchema,
    employee: CreditPayStubEmployeeSchema,
    employer: CreditPayStubEmployerSchema,
    employer_id_number: z
      .string()
      .nullable()
      .meta({ description: 'An employee identification number or EIN.' }),
    federal_income_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Federal income tax withheld for the tax year.' }),
    medicare_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Medicare tax withheld for the tax year.' }),
    medicare_wages_and_tips: z
      .string()
      .nullable()
      .meta({ description: 'Wages and tips from medicare.' }),
    nonqualified_plans: z.string().nullable().meta({ description: 'Nonqualified plans.' }),
    other: z.string().nullable().meta({ description: 'Other.' }),
    retirement_plan: z.string().nullable().meta({ description: 'Retirement plan.' }),
    social_security_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Social security tax withheld for the tax year.' }),
    social_security_tips: z.string().nullable().meta({ description: 'Tips from social security.' }),
    social_security_wages: z
      .string()
      .nullable()
      .meta({ description: 'Wages from social security.' }),
    state_and_local_wages: z.array(W2StateAndLocalWagesSchema),
    statutory_employee: z.string().nullable().meta({ description: 'Statutory employee.' }),
    tax_year: z.string().nullable().meta({ description: 'The tax year of the W2 document.' }),
    third_party_sick_pay: z.string().nullable().meta({ description: 'Third party sick pay.' }),
    wages_tips_other_comp: z
      .string()
      .nullable()
      .meta({ description: 'Wages from tips and other compensation.' }),
  })
  .meta({
    description: 'W2 is an object that represents income data taken from a W2 tax document.',
  })

export type CreditW2 = z.infer<typeof CreditW2Schema>

export const PayrollIncomeObjectSchema = z
  .looseObject({
    account_id: z.string().nullable().meta({ description: 'ID of the payroll provider account.' }),
    form1099s: z.array(Credit1099Schema).meta({ description: 'Array of tax form 1099s.' }),
    pay_stubs: z
      .array(CreditPayStubSchema)
      .meta({ description: 'Array of pay stubs for the user.' }),
    w2s: z.array(CreditW2Schema).meta({ description: 'Array of tax form W-2s.' }),
  })
  .meta({ description: 'An object representing payroll data.' })

export type PayrollIncomeObject = z.infer<typeof PayrollIncomeObjectSchema>

export const PayrollItemStatusSchema = z
  .looseObject({
    processing_status: z
      .string()
      .nullable()
      .meta({
        description:
          'Denotes the processing status for the verification.\n\n`UNKNOWN`: The processing status could not be determined.\n\n`PROCESSING_COMPLETE`: The processing has completed and the user has approved for sharing. The data is available to be retrieved.\n\n`PROCESSING`: The verification is still processing. The data is not available yet.\n\n`FAILED`: The processing failed to complete successfully.\n\n`APPROVAL_STATUS_PENDING`: The processing has completed but the user has not yet approved the sharing of the data.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Details about the status of the payroll item.' })

export type PayrollItemStatus = z.infer<typeof PayrollItemStatusSchema>

export const PayrollItemSchema = z
  .object({
    accounts: z.array(PayrollIncomeAccountDataSchema),
    institution_id: z
      .string()
      .meta({ description: 'The unique identifier of the institution associated with the Item.' }),
    institution_name: z
      .string()
      .meta({ description: 'The name of the institution associated with the Item.' }),
    item_id: ItemIdSchema,
    payroll_income: z.array(PayrollIncomeObjectSchema),
    status: PayrollItemStatusSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the Item was updated.',
      }),
  })
  .meta({ description: 'An object containing information about the payroll item.' })

export type PayrollItem = z.infer<typeof PayrollItemSchema>

export const CreditPayrollIncomeGetResponseSchema = z
  .looseObject({
    error: PlaidErrorSchema.exactOptional(),
    items: z.array(PayrollItemSchema).meta({ description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response body for `/credit/payroll_income/get`.' })

export type CreditPayrollIncomeGetResponse = z.infer<typeof CreditPayrollIncomeGetResponseSchema>

export const IncomeVerificationPrecheckEmployerAddressDataSchema = z
  .looseObject({
    city: z.string().meta({ description: 'The full city name' }).exactOptional(),
    country: z
      .string()
      .meta({ description: 'The ISO 3166-1 alpha-2 country code' })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({
        description:
          'The postal code. In API versions 2018-05-22 and earlier, this field is called `zip`.',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The region or state. In API versions 2018-05-22 and earlier, this field is called `state`.\nExample: `"NC"`',
      })
      .exactOptional(),
    street: z
      .string()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' })
      .exactOptional(),
  })
  .meta({ description: 'Data about the components comprising an address.' })

export type IncomeVerificationPrecheckEmployerAddressData = z.infer<
  typeof IncomeVerificationPrecheckEmployerAddressDataSchema
>

export const IncomeVerificationPrecheckEmployerAddressSchema = z
  .intersection(IncomeVerificationPrecheckEmployerAddressDataSchema, z.any())
  .nullable()
  .meta({ description: 'The address of the employer' })

export type IncomeVerificationPrecheckEmployerAddress = z.infer<
  typeof IncomeVerificationPrecheckEmployerAddressSchema
>

export const IncomeVerificationPrecheckEmployerSchema = z
  .object({
    address: IncomeVerificationPrecheckEmployerAddressSchema.exactOptional(),
    name: z.string().nullable().meta({ description: "The employer's name" }).exactOptional(),
    tax_id: z.string().nullable().meta({ description: "The employer's tax id" }).exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({ description: "The URL for the employer's public website" })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: "Information about the end user's employer" })

export type IncomeVerificationPrecheckEmployer = z.infer<
  typeof IncomeVerificationPrecheckEmployerSchema
>

export const IncomeVerificationPrecheckPayrollInstitutionSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of payroll institution' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: "Information about the end user's payroll institution" })

export type IncomeVerificationPrecheckPayrollInstitution = z.infer<
  typeof IncomeVerificationPrecheckPayrollInstitutionSchema
>

export const IncomeVerificationPrecheckMilitaryInfoSchema = z
  .object({
    branch: z
      .string()
      .nullable()
      .meta({
        description:
          "If the user is currently serving in the US military, the branch of the military in which they are serving\nValid values: 'AIR FORCE', 'ARMY', 'COAST GUARD', 'MARINES', 'NAVY', 'UNKNOWN'",
      })
      .exactOptional(),
    is_active_duty: z
      .boolean()
      .nullable()
      .meta({ description: 'Is the user currently active duty in the US military' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Data about military info in the income verification precheck.' })

export type IncomeVerificationPrecheckMilitaryInfo = z.infer<
  typeof IncomeVerificationPrecheckMilitaryInfoSchema
>

export const CreditPayrollIncomePrecheckRequestSchema = z
  .object({
    access_tokens: z
      .array(AccessTokenSchema)
      .meta({
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    employer: IncomeVerificationPrecheckEmployerSchema.exactOptional(),
    payroll_institution: IncomeVerificationPrecheckPayrollInstitutionSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    us_military_info: IncomeVerificationPrecheckMilitaryInfoSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/credit/payroll_income/precheck`.' })

export type CreditPayrollIncomePrecheckRequest = z.infer<
  typeof CreditPayrollIncomePrecheckRequestSchema
>

export const IncomeVerificationPrecheckConfidenceSchema = z
  .enum(['HIGH', 'LOW', 'UNKNOWN'])
  .meta({
    description:
      'The confidence that Plaid can support the user in the digital income verification flow instead of requiring a manual paystub upload. One of the following:\n\n`"HIGH"`: It is very likely that this user can use the digital income verification flow.\n\n"`LOW`": It is unlikely that this user can use the digital income verification flow.\n\n`"UNKNOWN"`: It was not possible to determine if the user is supportable with the information passed.',
  })

export type IncomeVerificationPrecheckConfidence = z.infer<
  typeof IncomeVerificationPrecheckConfidenceSchema
>

export const CreditPayrollIncomePrecheckResponseSchema = z
  .looseObject({
    confidence: IncomeVerificationPrecheckConfidenceSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/credit/payroll_income/precheck`.' })

export type CreditPayrollIncomePrecheckResponse = z.infer<
  typeof CreditPayrollIncomePrecheckResponseSchema
>

export const CreditPayrollIncomeRefreshRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditPayrollIncomeRefreshRequest defines the request schema for `/credit/payroll_income/refresh`',
  })

export type CreditPayrollIncomeRefreshRequest = z.infer<
  typeof CreditPayrollIncomeRefreshRequestSchema
>

export const CreditPayrollIncomeRefreshStatusSchema = z
  .string()
  .meta({
    description:
      'The verification refresh status. One of the following:\n\n`"USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"SUCCESSFUL"` The income verification refresh was successful.\n`"NOT_FOUND"` No new data was found after the income verification refresh.',
  })

export type CreditPayrollIncomeRefreshStatus = z.infer<
  typeof CreditPayrollIncomeRefreshStatusSchema
>

export const CreditPayrollIncomeRefreshResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    verification_refresh_status: CreditPayrollIncomeRefreshStatusSchema,
  })
  .meta({
    description:
      'CreditPayrollIncomeRefreshResponse defines the response schema for `/credit/payroll_income/refresh`',
  })

export type CreditPayrollIncomeRefreshResponse = z.infer<
  typeof CreditPayrollIncomeRefreshResponseSchema
>

export const CreditPayrollIncomeRiskSignalsGetRequestSchema = z
  .looseObject({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the request schema for `/beta/credit/payroll_income/risk_signals/get`',
  })

export type CreditPayrollIncomeRiskSignalsGetRequest = z.infer<
  typeof CreditPayrollIncomeRiskSignalsGetRequestSchema
>

export const RiskSignalDocumentReferenceSchema = z
  .looseObject({
    document_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' })
      .exactOptional(),
    document_name: z.string().meta({ description: 'The name of the document' }).exactOptional(),
  })
  .meta({ description: 'Object containing metadata for the document' })

export type RiskSignalDocumentReference = z.infer<typeof RiskSignalDocumentReferenceSchema>

export const DocumentRiskSignalInstitutionMetadataSchema = z
  .looseObject({ item_id: ItemIdSchema })
  .nullable()
  .meta({
    description:
      'An object which contains additional metadata about the institution used to compute the verification attribute',
  })

export type DocumentRiskSignalInstitutionMetadata = z.infer<
  typeof DocumentRiskSignalInstitutionMetadataSchema
>

export const DocumentRiskSignalSchema = z
  .looseObject({
    actual_value: z
      .string()
      .nullable()
      .meta({
        description:
          'The derived value obtained in the risk signal calculation process for this field',
      }),
    expected_value: z
      .string()
      .nullable()
      .meta({ description: 'The expected value of the field, as seen on the document' }),
    field: z
      .string()
      .nullable()
      .meta({ description: 'The field which the risk signal was computed for' }),
    has_fraud_risk: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A flag used to quickly identify if the signal indicates that this field is authentic or fraudulent',
      }),
    institution_metadata: DocumentRiskSignalInstitutionMetadataSchema,
    page_number: z
      .int()
      .nullable()
      .meta({ description: 'The relevant page associated with the risk signal' }),
    signal_description: z
      .string()
      .nullable()
      .meta({
        description:
          'A human-readable explanation providing more detail into the particular risk signal',
      }),
    type: z.string().nullable().meta({ description: 'The result from the risk signal check.' }),
  })
  .nullable()
  .meta({
    description:
      'Details about a certain reason as to why a document could potentially be fraudulent.',
  })

export type DocumentRiskSignal = z.infer<typeof DocumentRiskSignalSchema>

export const MultiDocumentRiskSignalSchema = z
  .looseObject({
    document_references: z
      .array(RiskSignalDocumentReferenceSchema)
      .meta({
        description:
          'Array of objects containing attributes that could indicate if a document is fraudulent',
      }),
    risk_signals: z
      .array(DocumentRiskSignalSchema)
      .meta({
        description:
          'Array of attributes that indicate whether or not there is fraud risk with a set of documents',
      }),
  })
  .meta({
    description:
      'Object containing risk signals and relevant metadata for a set of uploaded documents',
  })

export type MultiDocumentRiskSignal = z.infer<typeof MultiDocumentRiskSignalSchema>

export const DocumentRiskSummarySchema = z
  .looseObject({
    risk_score: z
      .number()
      .nullable()
      .meta({
        description:
          'A number between 0 and 100, inclusive, where a score closer to 0 indicates a document is likely to be trustworthy and a score closer to 100 indicates a document is likely to be fraudulent',
      }),
  })
  .meta({ description: 'A summary across all risk signals associated with a document' })

export type DocumentRiskSummary = z.infer<typeof DocumentRiskSummarySchema>

export const SingleDocumentRiskSignalSchema = z
  .looseObject({
    document_reference: RiskSignalDocumentReferenceSchema,
    risk_signals: z
      .array(DocumentRiskSignalSchema)
      .meta({
        description:
          'Array of attributes that indicate whether or not there is fraud risk with a document',
      }),
    risk_summary: DocumentRiskSummarySchema,
  })
  .meta({
    description: 'Object containing all risk signals and relevant metadata for a single document',
  })

export type SingleDocumentRiskSignal = z.infer<typeof SingleDocumentRiskSignalSchema>

export const DocumentRiskSignalsObjectSchema = z
  .looseObject({
    account_id: z.string().nullable().meta({ description: 'ID of the payroll provider account.' }),
    multi_document_risk_signals: z
      .array(MultiDocumentRiskSignalSchema)
      .meta({
        description:
          "Array of risk signals computed from a set of uploaded documents and the associated documents' metadata",
      }),
    single_document_risk_signals: z
      .array(SingleDocumentRiskSignalSchema)
      .meta({ description: 'Array of document metadata and associated risk signals per document' }),
  })
  .meta({ description: 'Object containing fraud risk data for a set of income documents.' })

export type DocumentRiskSignalsObject = z.infer<typeof DocumentRiskSignalsObjectSchema>

export const PayrollRiskSignalsItemSchema = z
  .looseObject({
    item_id: ItemIdSchema,
    verification_risk_signals: z
      .array(DocumentRiskSignalsObjectSchema)
      .meta({
        description:
          "Array of payroll income document authenticity data retrieved for each of the user's accounts.",
      }),
  })
  .meta({
    description:
      'Object containing fraud risk data pertaining to the Item linked as part of the verification.',
  })

export type PayrollRiskSignalsItem = z.infer<typeof PayrollRiskSignalsItemSchema>

export const CreditPayrollIncomeRiskSignalsGetResponseSchema = z
  .looseObject({
    error: PlaidErrorSchema.exactOptional(),
    items: z.array(PayrollRiskSignalsItemSchema).meta({ description: 'Array of payroll items.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditPayrollIncomeRiskSignalsGetRequest defines the response schema for `/beta/credit/payroll_income/risk_signals/get`',
  })

export type CreditPayrollIncomeRiskSignalsGetResponse = z.infer<
  typeof CreditPayrollIncomeRiskSignalsGetResponseSchema
>

export const CreditRelayCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    report_tokens: z
      .array(
        z
          .string()
          .meta({ description: 'The report token. It can only be an asset report token token.' }),
      )
      .meta({
        description:
          'List of report token strings, with at most one token of each report type. Currently only Asset Report token is supported.',
      }),
    secondary_client_id: z
      .string()
      .meta({
        description:
          'The `secondary_client_id` is the client id of the third party with whom you would like to share the relay token.',
      }),
    secret: APISecretSchema.exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'URL to which Plaid will send webhooks when the Secondary Client successfully retrieves an Asset Report by calling `/credit/relay/get`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'CreditRelayCreateRequest defines the request schema for `/credit/relay/create`',
  })

export type CreditRelayCreateRequest = z.infer<typeof CreditRelayCreateRequestSchema>

export const CreditRelayCreateResponseSchema = z
  .looseObject({
    relay_token: z
      .string()
      .meta({
        description:
          'A token that can be shared with a third party to allow them to access the Asset Report. This token should be stored securely.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'CreditRelayCreateResponse defines the response schema for `/credit/relay/create`',
  })

export type CreditRelayCreateResponse = z.infer<typeof CreditRelayCreateResponseSchema>

export const ReportTypeSchema = z
  .enum(['assets', 'income'])
  .meta({ description: 'The report type. It can be `assets` or `income`.' })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const CreditRelayGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    relay_token: z
      .string()
      .meta({
        description: 'The `relay_token` granting access to the report you would like to get.',
      }),
    report_type: ReportTypeSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'CreditRelayGetRequest defines the request schema for `/credit/relay/get`' })

export type CreditRelayGetRequest = z.infer<typeof CreditRelayGetRequestSchema>

export const CreditRelayRefreshRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    relay_token: z
      .string()
      .meta({
        description: 'The `relay_token` granting access to the report you would like to refresh.',
      }),
    report_type: ReportTypeSchema,
    secret: APISecretSchema.exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL registered to receive webhooks when the report of a relay token has been refreshed.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'CreditRelayRefreshRequest defines the request schema for `/credit/relay/refresh`',
  })

export type CreditRelayRefreshRequest = z.infer<typeof CreditRelayRefreshRequestSchema>

export const CreditRelayRefreshResponseSchema = z
  .looseObject({
    asset_report_id: AssetReportIdSchema.exactOptional(),
    relay_token: z.string(),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'CreditRelayRefreshResponse defines the response schema for `/credit/relay/refresh`',
  })

export type CreditRelayRefreshResponse = z.infer<typeof CreditRelayRefreshResponseSchema>

export const CreditRelayRemoveRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    relay_token: z.string().meta({ description: 'The `relay_token` you would like to revoke.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'CreditRelayRemoveRequest defines the request schema for `/credit/relay/remove`',
  })

export type CreditRelayRemoveRequest = z.infer<typeof CreditRelayRemoveRequestSchema>

export const CreditRelayRemoveResponseSchema = z
  .looseObject({
    removed: z
      .boolean()
      .meta({ description: '`true` if the relay token was successfully removed.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'CreditRelayRemoveResponse defines the response schema for `/credit/relay/remove`',
  })

export type CreditRelayRemoveResponse = z.infer<typeof CreditRelayRemoveResponseSchema>

export const CreditSessionErrorSchema = z
  .object({
    display_message: z
      .string()
      .nullable()
      .meta({
        description:
          'A user-friendly representation of the error code. `null` if the error is not related to user action.',
      })
      .exactOptional(),
    error_code: z.string().meta({ description: 'The particular error code.' }).exactOptional(),
    error_message: z
      .string()
      .meta({ description: 'A developer-friendly representation of the error code.' })
      .exactOptional(),
    error_type: z
      .string()
      .meta({ description: 'A broad categorization of the error.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of a Link error.' })

export type CreditSessionError = z.infer<typeof CreditSessionErrorSchema>

export const CreditSessionBankIncomeStatusSchema = z
  .enum(['APPROVED', 'NO_DEPOSITS_FOUND', 'USER_REPORTED_NO_INCOME'])
  .meta({
    description:
      "The terminal status of the bank income verification.\n\n`APPROVED`: User has approved and verified their income\n\n`NO_DEPOSITS_FOUND`: We attempted, but were unable to find any income in the connected account.\n\n`USER_REPORTED_NO_INCOME`: The user explicitly indicated that they don't receive income in the connected account.",
  })

export type CreditSessionBankIncomeStatus = z.infer<typeof CreditSessionBankIncomeStatusSchema>

export const CreditSessionBankIncomeResultSchema = z
  .object({
    institution_id: z
      .string()
      .meta({ description: 'The Plaid Institution ID associated with the Item.' })
      .exactOptional(),
    item_id: z
      .string()
      .meta({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      })
      .exactOptional(),
    status: CreditSessionBankIncomeStatusSchema.exactOptional(),
  })
  .meta({ description: 'The details of a bank income verification in Link' })

export type CreditSessionBankIncomeResult = z.infer<typeof CreditSessionBankIncomeResultSchema>

export const CreditSessionDocumentIncomeResultSchema = z
  .object({
    num_paystubs_uploaded: z
      .int()
      .meta({ description: 'The number of paystubs uploaded by the user.' }),
    num_w2s_uploaded: z.int().meta({ description: 'The number of w2s uploaded by the user.' }),
  })
  .nullable()
  .meta({ description: 'The details of a document income verification in Link' })

export type CreditSessionDocumentIncomeResult = z.infer<
  typeof CreditSessionDocumentIncomeResultSchema
>

export const CreditSessionItemAddResultSchema = z
  .object({
    institution_id: z
      .string()
      .meta({ description: 'The Plaid Institution ID associated with the Item.' })
      .exactOptional(),
    item_id: z
      .string()
      .meta({
        description:
          'The Plaid Item ID. The `item_id` is always unique; linking the same account at the same institution twice will result in two Items with different `item_id` values. Like all Plaid identifiers, the `item_id` is case-sensitive.',
      })
      .exactOptional(),
    public_token: z
      .string()
      .meta({ description: 'Returned once a user has successfully linked their Item.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of an Item add in Link.' })

export type CreditSessionItemAddResult = z.infer<typeof CreditSessionItemAddResultSchema>

export const CreditSessionPayrollIncomeResultSchema = z
  .object({
    institution_id: z
      .string()
      .meta({ description: 'The Plaid Institution ID associated with the Item.' })
      .exactOptional(),
    institution_name: z
      .string()
      .meta({ description: 'The Institution Name associated with the Item.' })
      .exactOptional(),
    num_paystubs_retrieved: z
      .int()
      .meta({ description: 'The number of paystubs retrieved from a payroll provider.' })
      .exactOptional(),
    num_w2s_retrieved: z
      .int()
      .meta({ description: 'The number of w2s retrieved from a payroll provider.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of a digital payroll income verification in Link' })

export type CreditSessionPayrollIncomeResult = z.infer<
  typeof CreditSessionPayrollIncomeResultSchema
>

export const CreditSessionResultsSchema = z
  .object({
    bank_income_results: z
      .array(CreditSessionBankIncomeResultSchema)
      .meta({ description: 'The set of bank income verifications for the Link session.' })
      .exactOptional(),
    document_income_results: CreditSessionDocumentIncomeResultSchema.exactOptional(),
    item_add_results: z
      .array(CreditSessionItemAddResultSchema)
      .meta({ description: 'The set of Item adds for the Link session.' })
      .exactOptional(),
    payroll_income_results: z
      .array(CreditSessionPayrollIncomeResultSchema)
      .meta({ description: 'The set of payroll income verifications for the Link session.' })
      .exactOptional(),
  })
  .meta({ description: 'The set of results for a Link session.' })

export type CreditSessionResults = z.infer<typeof CreditSessionResultsSchema>

export const CreditSessionSchema = z
  .object({
    errors: z
      .array(CreditSessionErrorSchema)
      .meta({ description: 'The set of errors that occurred during the Link session.' })
      .exactOptional(),
    link_session_id: z
      .string()
      .meta({
        description:
          'The unique identifier associated with the Link session. This identifier matches the `link_session_id` returned in the onSuccess/onExit callbacks.',
      })
      .exactOptional(),
    results: CreditSessionResultsSchema.exactOptional(),
    session_start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the Link session started' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata and results for a Link session' })

export type CreditSession = z.infer<typeof CreditSessionSchema>

export const CreditSessionsGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema,
  })
  .meta({
    description: 'CreditSessionsGetRequest defines the request schema for `/credit/sessions/get`',
  })

export type CreditSessionsGetRequest = z.infer<typeof CreditSessionsGetRequestSchema>

export const CreditSessionsGetResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    sessions: z
      .array(CreditSessionSchema)
      .meta({
        description:
          'A list of Link sessions for the user. Sessions will be sorted in reverse chronological order.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'CreditSessionsGetResponse defines the response schema for `/credit/sessions/get`',
  })

export type CreditSessionsGetResponse = z.infer<typeof CreditSessionsGetResponseSchema>

export const CursorSchema = z
  .string()
  .nullable()
  .meta({
    description: 'An identifier that determines which page of results you receive.',
    examples: ['eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM'],
  })

export type Cursor = z.infer<typeof CursorSchema>

export const CustomerInitiatedRiskTierSchema = z
  .int()
  .min(1)
  .max(5)
  .meta({
    description:
      'A tier corresponding to the projected likelihood that the transaction, if initiated, will be subject to a return.\n\nIn the `customer_initiated_return_risk` object, there are five risk tiers corresponding to the scores:\n  1: Predicted customer-initiated return incidence rate between 0.00% - 0.02%\n  2: Predicted customer-initiated return incidence rate between 0.02% - 0.05%\n  3: Predicted customer-initiated return incidence rate between 0.05% - 0.1%\n  4: Predicted customer-initiated return incidence rate between 0.1% - 0.5%\n  5: Predicted customer-initiated return incidence rate greater than 0.5%\n',
  })

export type CustomerInitiatedRiskTier = z.infer<typeof CustomerInitiatedRiskTierSchema>

export const CustomerInitiatedReturnRiskSchema = z
  .object({ risk_tier: CustomerInitiatedRiskTierSchema, score: SignalScoreSchema })
  .meta({
    description:
      'The object contains a risk score and a risk tier that evaluate the transaction return risk of an unauthorized debit. Common return codes in this category include: "R05", "R07", "R10", "R11", "R29". These returns typically have a return time frame of up to 60 calendar days. During this period, the customer of financial institutions can dispute a transaction as unauthorized.',
  })

export type CustomerInitiatedReturnRisk = z.infer<typeof CustomerInitiatedReturnRiskSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'An ISO8601 formatted timestamp.', examples: ['2020-07-24T03:26:02Z'] })

export type Timestamp = z.infer<typeof TimestampSchema>

export const EmailAddressSchema = z
  .email()
  .meta({ description: 'A valid email address.', examples: ['user@example.com'] })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const DashboardUserIDSchema = z
  .string()
  .meta({ description: 'ID of the associated user.', examples: ['54350110fedcbaf01234ffee'] })

export type DashboardUserID = z.infer<typeof DashboardUserIDSchema>

export const DashboardUserStatusSchema = z
  .enum(['invited', 'active', 'deactivated'])
  .meta({ description: 'The current status of the user.', examples: ['active'] })

export type DashboardUserStatus = z.infer<typeof DashboardUserStatusSchema>

export const DashboardUserSchema = z
  .object({
    created_at: TimestampSchema,
    email_address: EmailAddressSchema,
    id: DashboardUserIDSchema,
    status: DashboardUserStatusSchema,
  })
  .meta({
    description:
      'Account information associated with a team member with access to the Plaid dashboard.',
  })

export type DashboardUser = z.infer<typeof DashboardUserSchema>

export const DashboardUserGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    dashboard_user_id: DashboardUserIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for fetching a dashboard user' })

export type DashboardUserGetRequest = z.infer<typeof DashboardUserGetRequestSchema>

export const DashboardUserGetResponseSchema = z
  .looseObject({
    created_at: TimestampSchema,
    email_address: EmailAddressSchema,
    id: DashboardUserIDSchema,
    request_id: RequestIDSchema,
    status: DashboardUserStatusSchema,
  })
  .meta({
    description:
      'Account information associated with a team member with access to the Plaid dashboard.',
  })

export type DashboardUserGetResponse = z.infer<typeof DashboardUserGetResponseSchema>

export const DashboardUserIDNullableSchema = z
  .string()
  .nullable()
  .meta({ description: 'ID of the associated user.', examples: ['54350110fedcbaf01234ffee'] })

export type DashboardUserIDNullable = z.infer<typeof DashboardUserIDNullableSchema>

export const DashboardUserListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing dashboard users' })

export type DashboardUserListRequest = z.infer<typeof DashboardUserListRequestSchema>

export const DashboardUserListResponseSchema = z
  .looseObject({
    dashboard_users: z.array(DashboardUserSchema).meta({ description: 'List of dashboard users' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of dashboard users' })

export type DashboardUserListResponse = z.infer<typeof DashboardUserListResponseSchema>

export const ISO8601DateSchema = z.iso
  .date()
  .meta({
    description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
    examples: ['1990-05-29'],
  })

export type ISO8601Date = z.infer<typeof ISO8601DateSchema>

export const DateRangeSchema = z
  .object({ beginning: ISO8601DateSchema, ending: ISO8601DateSchema })
  .meta({
    description: 'A date range with a start and end date',
    examples: [{ beginning: '1966-06-01', ending: '1966-06-30' }],
  })

export type DateRange = z.infer<typeof DateRangeSchema>

export const DeductionsBreakdownSchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the deduction' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the deduction line item' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the deduction' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing the deduction line items for the pay period' })

export type DeductionsBreakdown = z.infer<typeof DeductionsBreakdownSchema>

export const TotalCanonicalDescriptionSchema = z
  .enum([
    'BONUS',
    'COMMISSION',
    'OVERTIME',
    'PAID TIME OFF',
    'REGULAR PAY',
    'VACATION',
    'EMPLOYEE MEDICARE',
    'FICA',
    'SOCIAL SECURITY EMPLOYEE TAX',
    'MEDICAL',
    'VISION',
    'DENTAL',
    'NET PAY',
    'TAXES',
    'NOT_FOUND',
    'OTHER',
  ])
  .nullable()
  .meta({ description: 'Commonly used term to describe the line item.' })

export type TotalCanonicalDescription = z.infer<typeof TotalCanonicalDescriptionSchema>

export const PaySchema = z
  .looseObject({
    amount: z
      .number()
      .nullable()
      .meta({ description: 'A numerical amount of a specific currency.' })
      .exactOptional(),
    currency: z
      .string()
      .nullable()
      .meta({ description: 'Currency code, e.g. USD' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing a monetary amount.', deprecated: true })

export type Pay = z.infer<typeof PaySchema>

export const TotalSchema = z
  .looseObject({
    canonical_description: TotalCanonicalDescriptionSchema.exactOptional(),
    current_pay: PaySchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Text of the line item as printed on the paystub.' })
      .exactOptional(),
    ytd_pay: PaySchema.exactOptional(),
  })
  .meta({
    description:
      'An object representing both the current pay period and year to date amount for a category.',
    deprecated: true,
  })

export type Total = z.infer<typeof TotalSchema>

export const DeductionsTotalSchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the deduction' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date total amount of the deductions' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing the total deductions for the pay period' })

export type DeductionsTotal = z.infer<typeof DeductionsTotalSchema>

export const DeductionsSchema = z
  .looseObject({
    breakdown: z.array(DeductionsBreakdownSchema),
    subtotals: z.array(TotalSchema).meta({ deprecated: true }).exactOptional(),
    total: DeductionsTotalSchema,
    totals: z.array(TotalSchema).meta({ deprecated: true }).exactOptional(),
  })
  .meta({ description: 'An object with the deduction information found on a paystub.' })

export type Deductions = z.infer<typeof DeductionsSchema>

export const DefaultUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: z.string().meta({ description: 'The `item_id` of the Item the webhook relates to.' }),
    new_transactions: z
      .number()
      .meta({
        description:
          'The number of new transactions detected since the last time this webhook was fired.',
      }),
    webhook_code: z.string().meta({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      'Fired when new transaction data is available for an Item. Plaid will typically check for new transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.\n',
  })

export type DefaultUpdateWebhook = z.infer<typeof DefaultUpdateWebhookSchema>

export const DepositSwitchAddressDataSchema = z
  .looseObject({
    city: z.string().meta({ description: 'The full city name' }),
    country: z.string().meta({ description: 'The ISO 3166-1 alpha-2 country code' }),
    postal_code: z.string().meta({ description: 'The postal code' }),
    region: z.string().meta({ description: 'The region or state\nExample: `"NC"`' }),
    street: z
      .string()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
  })
  .meta({ description: "The user's address." })

export type DepositSwitchAddressData = z.infer<typeof DepositSwitchAddressDataSchema>

export const DepositSwitchCreateRequestOptionsSchema = z
  .object({
    transaction_item_access_tokens: z
      .array(AccessTokenSchema)
      .min(1)
      .max(99)
      .meta({
        description:
          'An array of access tokens corresponding to transaction items to use when attempting to match the user to their Payroll Provider. These tokens must be created by the same client id as the one creating the switch, and have access to the transactions product.',
      })
      .exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL registered to receive webhooks when the status of a deposit switch request has changed.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Options to configure the `/deposit_switch/create` request. If provided, cannot be `null`.',
  })

export type DepositSwitchCreateRequestOptions = z.infer<
  typeof DepositSwitchCreateRequestOptionsSchema
>

export const DepositSwitchTargetAccountSchema = z
  .looseObject({
    account_name: z
      .string()
      .meta({
        description:
          'The name of the deposit switch destination account, as it will be displayed to the end user in the Deposit Switch interface. It is not required to match the name used in online banking.',
      }),
    account_number: z
      .string()
      .meta({ description: 'Account number for deposit switch destination' }),
    account_subtype: z
      .enum(['checking', 'savings'])
      .meta({ description: 'The account subtype of the account, either `checking` or `savings`.' }),
    routing_number: z
      .string()
      .meta({ description: 'Routing number for deposit switch destination' }),
  })
  .meta({ description: 'The deposit switch destination account' })

export type DepositSwitchTargetAccount = z.infer<typeof DepositSwitchTargetAccountSchema>

export const DepositSwitchTargetUserSchema = z
  .looseObject({
    address: DepositSwitchAddressDataSchema.exactOptional(),
    email: z.string().meta({ description: 'The email address of the user.' }),
    family_name: z.string().meta({ description: 'The family name (last name) of the user.' }),
    given_name: z.string().meta({ description: 'The given name (first name) of the user.' }),
    phone: z
      .string()
      .meta({
        description:
          'The phone number of the user. The endpoint can accept a variety of phone number formats, including E.164.',
      }),
    tax_payer_id: z
      .string()
      .meta({ description: 'The taxpayer ID of the user, generally their SSN, EIN, or TIN.' })
      .exactOptional(),
  })
  .meta({ description: 'The deposit switch target user' })

export type DepositSwitchTargetUser = z.infer<typeof DepositSwitchTargetUserSchema>

export const DepositSwitchAltCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    country_code: z
      .enum(['US', 'CA'])
      .nullable()
      .meta({ description: 'ISO-3166-1 alpha-2 country code standard.' })
      .exactOptional(),
    options: DepositSwitchCreateRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    target_account: DepositSwitchTargetAccountSchema,
    target_user: DepositSwitchTargetUserSchema,
  })
  .meta({
    description:
      'DepositSwitchAltCreateRequest defines the request schema for `/deposit_switch/alt/create`',
  })

export type DepositSwitchAltCreateRequest = z.infer<typeof DepositSwitchAltCreateRequestSchema>

export const DepositSwitchAltCreateResponseSchema = z
  .looseObject({
    deposit_switch_id: z
      .string()
      .meta({
        description:
          'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'DepositSwitchAltCreateResponse defines the response schema for `/deposit_switch/alt/create`',
  })

export type DepositSwitchAltCreateResponse = z.infer<typeof DepositSwitchAltCreateResponseSchema>

export const DepositSwitchCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    country_code: z
      .enum(['US', 'CA'])
      .nullable()
      .meta({ description: 'ISO-3166-1 alpha-2 country code standard.' })
      .exactOptional(),
    options: DepositSwitchCreateRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    target_access_token: z
      .string()
      .meta({
        description:
          'Access token for the target Item, typically provided in the Import Item response. ',
      }),
    target_account_id: z
      .string()
      .meta({
        description:
          "Plaid Account ID that specifies the target bank account. This account will become the recipient for a user's direct deposit.",
      }),
  })
  .meta({
    description:
      'DepositSwitchCreateRequest defines the request schema for `/deposit_switch/create`',
  })

export type DepositSwitchCreateRequest = z.infer<typeof DepositSwitchCreateRequestSchema>

export const DepositSwitchCreateResponseSchema = z
  .looseObject({
    deposit_switch_id: z
      .string()
      .meta({
        description:
          'ID of the deposit switch. This ID is persisted throughout the lifetime of the deposit switch.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'DepositSwitchCreateResponse defines the response schema for `/deposit_switch/create`',
  })

export type DepositSwitchCreateResponse = z.infer<typeof DepositSwitchCreateResponseSchema>

export const DepositSwitchGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    deposit_switch_id: z.string().meta({ description: 'The ID of the deposit switch' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'DepositSwitchGetRequest defines the request schema for `/deposit_switch/get`',
  })

export type DepositSwitchGetRequest = z.infer<typeof DepositSwitchGetRequestSchema>

export const DepositSwitchGetResponseSchema = z
  .looseObject({
    account_has_multiple_allocations: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When `true`, user’s direct deposit goes to multiple banks. When false, user’s direct deposit only goes to the target account. Always `null` if the deposit switch has not been completed.',
      }),
    amount_allocated: z
      .number()
      .nullable()
      .meta({
        description:
          'The dollar amount of direct deposit allocated to the target account. Always `null` if the target account is not allocated an amount or if the deposit switch has not been completed.',
      }),
    date_completed: z.iso
      .date()
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was completed. Always `null` if the deposit switch has not been completed.\n',
      }),
    date_created: z.iso
      .date()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) date the deposit switch was created.\n',
      }),
    deposit_switch_id: z.string().meta({ description: 'The ID of the deposit switch.' }),
    employer_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
      })
      .exactOptional(),
    employer_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the employer selected by the user. If the user did not select an employer, the value returned is `null`.',
      })
      .exactOptional(),
    institution_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
      })
      .exactOptional(),
    institution_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the institution selected by the user. If the user did not select an institution, the value returned is `null`.',
      })
      .exactOptional(),
    is_allocated_remainder: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When `true`, the target account is allocated the remainder of direct deposit after all other allocations have been deducted. When `false`, user’s direct deposit is allocated as a percent or amount. Always `null` if the deposit switch has not been completed.',
      }),
    percent_allocated: z
      .number()
      .nullable()
      .meta({
        description:
          'The percentage of direct deposit allocated to the target account. Always `null` if the target account is not allocated a percentage or if the deposit switch has not been completed or if `is_allocated_remainder` is true.',
      }),
    request_id: RequestIDSchema,
    state: z
      .enum(['initialized', 'processing', 'completed', 'error'])
      .meta({
        description:
          "\nThe state, or status, of the deposit switch.\n\n- `initialized` – The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n- `processing` – The deposit switch request has been submitted and is being processed.\n\n- `completed` – The user's employer has fulfilled the deposit switch request.\n\n- `error` – There was an error processing the deposit switch request.",
      }),
    switch_method: z
      .enum(['instant', 'mail', 'pdf'])
      .nullable()
      .meta({
        description:
          "The method used to make the deposit switch.\n\n- `instant` – User instantly switched their direct deposit to a new or existing bank account by connecting their payroll or employer account.\n\n- `mail` – User requested that Plaid contact their employer by mail to make the direct deposit switch.\n\n- `pdf` – User generated a PDF or email to be sent to their employer with the information necessary to make the deposit switch.'",
      })
      .exactOptional(),
    target_account_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the bank account the direct deposit was switched to.' }),
    target_item_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the Item the direct deposit was switched to.' }),
  })
  .meta({
    description: 'DepositSwitchGetResponse defines the response schema for `/deposit_switch/get`',
  })

export type DepositSwitchGetResponse = z.infer<typeof DepositSwitchGetResponseSchema>

export const DepositSwitchStateUpdateWebhookSchema = z
  .object({
    deposit_switch_id: z
      .string()
      .meta({ description: 'The ID of the deposit switch.' })
      .exactOptional(),
    environment: WebhookEnvironmentValuesSchema.exactOptional(),
    state: z
      .string()
      .meta({
        description:
          "\nThe state, or status, of the deposit switch.\n\n`initialized`: The deposit switch has been initialized with the user entering the information required to submit the deposit switch request.\n\n`processing`: The deposit switch request has been submitted and is being processed.\n\n`completed`: The user's employer has fulfilled and completed the deposit switch request.\n\n`error`: There was an error processing the deposit switch request.\n\nFor more information, see the [Deposit Switch API reference](/docs/deposit-switch/reference#deposit_switchget).",
      })
      .exactOptional(),
    webhook_code: z.string().meta({ description: '`"SWITCH_STATE_UPDATE"`' }).exactOptional(),
    webhook_type: z.string().meta({ description: '`"DEPOSIT_SWITCH"`' }).exactOptional(),
  })
  .meta({ description: 'Fired when the status of a deposit switch request has changed.' })

export type DepositSwitchStateUpdateWebhook = z.infer<typeof DepositSwitchStateUpdateWebhookSchema>

export const DepositSwitchTokenCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    deposit_switch_id: z.string().meta({ description: 'The ID of the deposit switch' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'DepositSwitchTokenCreateRequest defines the request schema for `/deposit_switch/token/create`',
  })

export type DepositSwitchTokenCreateRequest = z.infer<typeof DepositSwitchTokenCreateRequestSchema>

export const DepositSwitchTokenCreateResponseSchema = z
  .looseObject({
    deposit_switch_token: z
      .string()
      .meta({
        description: 'Deposit switch token, used to initialize Link for the Deposit Switch product',
      }),
    deposit_switch_token_expiration_time: z
      .string()
      .meta({
        description:
          'Expiration time of the token, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'DepositSwitchTokenCreateResponse defines the response schema for `/deposit_switch/token/create`',
  })

export type DepositSwitchTokenCreateResponse = z.infer<
  typeof DepositSwitchTokenCreateResponseSchema
>

export const DepositoryAccountSchema = z
  .object({
    'cash management': z
      .string()
      .meta({ description: 'A cash management account, typically a cash account at a brokerage' }),
    cd: z.string().meta({ description: 'Certificate of deposit account' }),
    checking: z.string().meta({ description: 'Checking account' }),
    ebt: z
      .string()
      .meta({
        description:
          'An Electronic Benefit Transfer (EBT) account, used by certain public assistance programs to distribute funds (US only)',
      }),
    hsa: z
      .string()
      .meta({ description: 'Health Savings Account (US only) that can only hold cash' }),
    'money market': z.string().meta({ description: 'Money market account' }),
    paypal: z.string().meta({ description: 'PayPal depository account' }),
    prepaid: z.string().meta({ description: 'Prepaid debit card' }),
    savings: z.string().meta({ description: 'Savings account' }),
  })
  .meta({
    description:
      'An account type holding cash, in which funds are deposited. Supported products for `depository` accounts are: Auth (`checking` and `savings` types only), Balance, Transactions, Identity, Payment Initiation, and Assets.',
  })

export type DepositoryAccount = z.infer<typeof DepositoryAccountSchema>

export const TransferDiligenceStatusSchema = z
  .enum(['under_review', 'approved', 'denied'])
  .meta({ description: 'Originator’s diligence status.' })

export type TransferDiligenceStatus = z.infer<typeof TransferDiligenceStatusSchema>

export const DetailedOriginatorSchema = z
  .looseObject({
    client_id: z.string().meta({ description: 'Originator’s client ID.' }),
    company_name: z.string(),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  })
  .meta({ description: 'Originator and their status.' })

export type DetailedOriginator = z.infer<typeof DetailedOriginatorSchema>

export const DistributionBreakdownSchema = z
  .looseObject({
    account_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the account for the given distribution.' })
      .exactOptional(),
    bank_name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the bank that the payment is being deposited to.' })
      .exactOptional(),
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount distributed to this account.' })
      .exactOptional(),
    current_pay: PaySchema.exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    mask: z
      .string()
      .nullable()
      .meta({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number.",
      })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ description: "Type of the account that the paystub was sent to (e.g. 'checking')." })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the accounts that the payment was distributed to.' })

export type DistributionBreakdown = z.infer<typeof DistributionBreakdownSchema>

export const DocTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The type of document.\n\n`DOCUMENT_TYPE_PAYSTUB`: A paystub.\n\n`DOCUMENT_TYPE_BANK_STATEMENT`: A bank statement.\n\n`DOCUMENT_TYPE_US_TAX_W2`: A W-2 wage and tax statement provided by a US employer reflecting wages earned by the employee.\n\n`DOCUMENT_TYPE_US_MILITARY_ERAS`: An electronic Retirement Account Statement (eRAS) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_LES`: A Leave and Earnings Statement (LES) issued by the US military.\n\n`DOCUMENT_TYPE_US_MILITARY_CLES`: A Civilian Leave and Earnings Statement (CLES) issued by the US military.\n\n`DOCUMENT_TYPE_GIG`: Used to indicate that the income is related to gig work. Does not necessarily correspond to a specific document type.\n\n`DOCUMENT_TYPE_NONE`: Used to indicate that there is no underlying document for the data.\n\n`DOCUMENT_TYPE_PLAID_GENERATED_PAYSTUB_PDF`: Used to indicate that the PDF for the paystub was generated by Plaid.\n\n`UNKNOWN`: Document type could not be determined.',
  })

export type DocType = z.infer<typeof DocTypeSchema>

export const DocumentAuthenticityMatchCodeSchema = z
  .enum(['match', 'partial_match', 'no_match', 'no_data'])
  .meta({
    description:
      "High level summary of whether the document in the provided image matches the formatting rules and security checks for the associated jurisdiction.\n\nFor example, most identity documents have formatting rules like the following:\n\n\nThe image of the person's face must have a certain contrast in order to highlight skin tone\n\n\nThe subject in the document's image must remove eye glasses and pose in a certain way\n\n\nThe informational fields (name, date of birth, ID number, etc.) must be colored and aligned according to specific rules\n\n\nSecurity features like watermarks and background patterns must be present\n\nSo a `match` status for this field indicates that the document in the provided image seems to conform to the various formatting and security rules associated with the detected document.",
    examples: ['match'],
  })

export type DocumentAuthenticityMatchCode = z.infer<typeof DocumentAuthenticityMatchCodeSchema>

export const DocumentDateOfBirthMatchCodeSchema = z
  .enum(['match', 'partial_match', 'no_match'])
  .meta({
    description:
      "A match summary describing the cross comparison between the subject's date of birth, extracted from the document image, and the date of birth they separately provided to the identity verification attempt.",
    examples: ['match'],
  })

export type DocumentDateOfBirthMatchCode = z.infer<typeof DocumentDateOfBirthMatchCodeSchema>

export const ExpirationDateSchema = z
  .enum(['not_expired', 'expired', 'no_data'])
  .meta({
    description:
      'A description of whether the associated document was expired when the verification was performed.\n\nNote: In the case where an expiration date is not present on the document or failed to be extracted, this value will be `no_data`.',
    examples: ['not_expired'],
  })

export type ExpirationDate = z.infer<typeof ExpirationDateSchema>

export const IssuingCountrySchema = z
  .enum(['match', 'no_match'])
  .meta({
    description:
      'A binary match indicator specifying whether the country that issued the provided document matches the country that the user separately provided to Plaid.\n\nNote: You can configure whether a `no_match` on `issuing_country` fails the `documentary_verification` by editing your Plaid Template.',
  })

export type IssuingCountry = z.infer<typeof IssuingCountrySchema>

export const DocumentNameMatchCodeSchema = z
  .enum(['match', 'partial_match', 'no_match'])
  .meta({
    description:
      "A match summary describing the cross comparison between the subject's name, extracted from the document image, and the name they separately provided to identity verification attempt.",
    examples: ['match'],
  })

export type DocumentNameMatchCode = z.infer<typeof DocumentNameMatchCodeSchema>

export const PhysicalDocumentExtractedDataAnalysisSchema = z
  .object({
    date_of_birth: DocumentDateOfBirthMatchCodeSchema,
    expiration_date: ExpirationDateSchema,
    issuing_country: IssuingCountrySchema,
    name: DocumentNameMatchCodeSchema,
  })
  .nullable()
  .meta({ description: 'Analysis of the data extracted from the submitted document.' })

export type PhysicalDocumentExtractedDataAnalysis = z.infer<
  typeof PhysicalDocumentExtractedDataAnalysisSchema
>

export const ImageQualitySchema = z
  .enum(['high', 'medium', 'low'])
  .meta({
    description:
      'A high level description of the quality of the image the user submitted.\n\nFor example, an image that is blurry, distorted by glare from a nearby light source, or improperly framed might be marked as low or medium quality. Poor quality images are more likely to fail OCR and/or template conformity checks.\n\nNote: By default, Plaid will let a user recapture document images twice before failing the entire session if we attribute the failure to low image quality.',
    examples: ['high'],
  })

export type ImageQuality = z.infer<typeof ImageQualitySchema>

export const DocumentAnalysisSchema = z
  .object({
    authenticity: DocumentAuthenticityMatchCodeSchema,
    extracted_data: PhysicalDocumentExtractedDataAnalysisSchema,
    image_quality: ImageQualitySchema,
  })
  .meta({
    description:
      'High level descriptions of how the associated document was processed. If a document fails verification, the details in the `analysis` object should help clarify why the document was rejected.',
  })

export type DocumentAnalysis = z.infer<typeof DocumentAnalysisSchema>

export const DocumentImageBackSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Temporary URL that expires after 60 seconds for downloading the original image of the back of the document. Might be null if the back of the document was not collected.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
    ],
  })

export type DocumentImageBack = z.infer<typeof DocumentImageBackSchema>

export const DocumentImageCroppedBackSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the back of the document. Might be null if the back of the document was not collected.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
    ],
  })

export type DocumentImageCroppedBack = z.infer<typeof DocumentImageCroppedBackSchema>

export const DocumentImageCroppedFrontSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Temporary URL that expires after 60 seconds for downloading a cropped image containing just the front of the document.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
    ],
  })

export type DocumentImageCroppedFront = z.infer<typeof DocumentImageCroppedFrontSchema>

export const DocumentImageFaceSchema = z
  .string()
  .nullable()
  .meta({
    description:
      "Temporary URL that expires after 60 seconds for downloading a crop of just the user's face from the document image. Might be null if the document does not contain a face photo.",
    examples: ['https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg'],
  })

export type DocumentImageFace = z.infer<typeof DocumentImageFaceSchema>

export const DocumentImageFrontSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Temporary URL that expires after 60 seconds for downloading the uncropped original image of the front of the document.',
    examples: [
      'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
    ],
  })

export type DocumentImageFront = z.infer<typeof DocumentImageFrontSchema>

export const DocumentMetadataSchema = z
  .looseObject({
    doc_id: z
      .string()
      .meta({
        description: 'An identifier of the document that is also present in the paystub response.',
      })
      .exactOptional(),
    doc_type: DocTypeSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the document.' }).exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({
        description:
          'The processing status of the document.\n\n`PROCESSING_COMPLETE`: The document was successfully processed.\n\n`DOCUMENT_ERROR`: The document could not be processed. Possible causes include: The document was an unacceptable document type such as an offer letter or bank statement, the document image was cropped or blurry, or the document was corrupted.\n\n`UNKNOWN` or `null`: An internal error occured. If this happens repeatedly, contact support or your Plaid account manager.',
      })
      .exactOptional(),
  })
  .meta({ description: "An object representing metadata from the end user's uploaded document." })

export type DocumentMetadata = z.infer<typeof DocumentMetadataSchema>

export const DocumentStatusSchema = z
  .enum(['success', 'failed', 'manually_approved'])
  .meta({
    description:
      'An outcome status for this specific document submission. Distinct from the overall `documentary_verification.status` that summarizes the verification outcome from one or more documents.',
    examples: ['success'],
  })

export type DocumentStatus = z.infer<typeof DocumentStatusSchema>

export const PhysicalDocumentCategorySchema = z
  .enum(['drivers_license', 'id_card', 'passport', 'residence_permit_card', 'resident_card'])
  .meta({
    description:
      "The type of identity document detected in the images provided. Will always be one of the following values:\n\n  `drivers_license` - A driver's license for the associated country\n\n  `id_card` - A general national identification card, distinct from driver's licenses\n\n  `passport` - A passport for the associated country\n\n  `residence_permit_card` - An identity document permitting a foreign citizen to <em>temporarily</em> reside in the associated country\n\n  `resident_card` - An identity document permitting a foreign citizen to <em>permanently</em> reside in the associated country\n\nNote: This value may be different from the ID type that the user selects within Link. For example, if they select \"Driver's License\" but then submit a picture of a passport, this field will say `passport`",
    examples: ['drivers_license'],
  })

export type PhysicalDocumentCategory = z.infer<typeof PhysicalDocumentCategorySchema>

export const ISO8601DateNullableSchema = z.iso
  .date()
  .nullable()
  .meta({
    description: 'A date in the format YYYY-MM-DD (RFC 3339 Section 5.6).',
    examples: ['1990-05-29'],
  })

export type ISO8601DateNullable = z.infer<typeof ISO8601DateNullableSchema>

export const PhysicalDocumentIDNumberSchema = z
  .string()
  .nullable()
  .meta({
    description: "Alpha-numeric ID number extracted via OCR from the user's document image.",
    examples: ['AB123456'],
  })

export type PhysicalDocumentIDNumber = z.infer<typeof PhysicalDocumentIDNumberSchema>

export const GenericCountryCodeSchema = z
  .string()
  .min(2)
  .meta({
    description:
      'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
    examples: ['US'],
  })

export type GenericCountryCode = z.infer<typeof GenericCountryCodeSchema>

export const RegionNullableSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
    examples: ['IN'],
  })

export type RegionNullable = z.infer<typeof RegionNullableSchema>

export const PhysicalDocumentExtractedDataSchema = z
  .object({
    category: PhysicalDocumentCategorySchema,
    expiration_date: ISO8601DateNullableSchema,
    id_number: PhysicalDocumentIDNumberSchema,
    issuing_country: GenericCountryCodeSchema,
    issuing_region: RegionNullableSchema,
  })
  .nullable()
  .meta({ description: 'Data extracted from a user-submitted document.' })

export type PhysicalDocumentExtractedData = z.infer<typeof PhysicalDocumentExtractedDataSchema>

export const PhysicalDocumentImagesSchema = z
  .object({
    cropped_back: DocumentImageCroppedBackSchema,
    cropped_front: DocumentImageCroppedFrontSchema,
    face: DocumentImageFaceSchema,
    original_back: DocumentImageBackSchema,
    original_front: DocumentImageFrontSchema,
  })
  .meta({
    description:
      'URLs for downloading original and cropped images for this document submission. The URLs are designed to only allow downloading, not hot linking, so the URL will only serve the document image for 60 seconds before expiring. The expiration time is 60 seconds after the `GET` request for the associated Identity Verification attempt. A new expiring URL is generated with each request, so you can always rerequest the Identity Verification attempt if one of your URLs expires.',
  })

export type PhysicalDocumentImages = z.infer<typeof PhysicalDocumentImagesSchema>

export const TimestampNullableSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({ description: 'An ISO8601 formatted timestamp.', examples: ['2020-07-24T03:26:02Z'] })

export type TimestampNullable = z.infer<typeof TimestampNullableSchema>

export const DocumentaryVerificationDocumentSchema = z
  .looseObject({
    analysis: DocumentAnalysisSchema,
    attempt: z
      .number()
      .meta({
        description:
          'The `attempt` field begins with 1 and increments with each subsequent document upload.',
        examples: [1],
      }),
    extracted_data: PhysicalDocumentExtractedDataSchema,
    images: PhysicalDocumentImagesSchema,
    redacted_at: TimestampNullableSchema,
    status: DocumentStatusSchema,
  })
  .meta({ description: "Images, extracted data, and analysis from a user's identity document" })

export type DocumentaryVerificationDocument = z.infer<typeof DocumentaryVerificationDocumentSchema>

export const DocumentaryVerificationSchema = z
  .object({
    documents: z
      .array(DocumentaryVerificationDocumentSchema)
      .meta({
        description:
          'An array of documents submitted to the `documentary_verification` step. Each entry represents one user submission, where each submission will contain both a front and back image, or just a front image, depending on the document type.\n\nNote: Plaid will automatically let a user submit a new set of document images up to three times if we detect that a previous attempt might have failed due to user error. For example, if the first set of document images are blurry or obscured by glare, the user will be asked to capture their documents again, resulting in at least two separate entries within `documents`. If the overall `documentary_verification` is `failed`, the user has exhausted their retry attempts.',
      }),
    status: z
      .string()
      .meta({
        description:
          "The outcome status for the associated Identity Verification attempt's `documentary_verification` step. This field will always have the same value as `steps.documentary_verification`.",
        examples: ['success'],
      }),
  })
  .nullable()
  .meta({
    description:
      'Data, images, analysis, and results from the `documentary_verification` step. This field will be `null` unless `steps.documentary_verification` has reached a terminal state of either `success` or `failed`.',
  })

export type DocumentaryVerification = z.infer<typeof DocumentaryVerificationSchema>

export const EarningsBreakdownCanonicalDescriptionSchema = z
  .enum([
    'BONUS',
    'COMMISSION',
    'OVERTIME',
    'PAID TIME OFF',
    'REGULAR PAY',
    'VACATION',
    'BASIC ALLOWANCE HOUSING',
    'BASIC ALLOWANCE SUBSISTENCE',
    'OTHER',
  ])
  .nullable()
  .meta({ description: 'Commonly used term to describe the earning line item.' })

export type EarningsBreakdownCanonicalDescription = z.infer<
  typeof EarningsBreakdownCanonicalDescriptionSchema
>

export const EarningsBreakdownSchema = z
  .looseObject({
    canonical_description: EarningsBreakdownCanonicalDescriptionSchema.exactOptional(),
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the earning line item.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the earning line item.' })
      .exactOptional(),
    hours: z
      .number()
      .nullable()
      .meta({ description: 'Number of hours applicable for this earning.' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    rate: z
      .number()
      .nullable()
      .meta({ description: 'Hourly rate applicable for this earning.' })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the line item. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the deduction.' })
      .exactOptional(),
  })
  .meta({ description: 'An object representing the earnings line items for the pay period.' })

export type EarningsBreakdown = z.infer<typeof EarningsBreakdownSchema>

export const EarningsTotalSchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Total amount of the earnings for this pay period' })
      .exactOptional(),
    current_pay: PaySchema.exactOptional(),
    hours: z
      .number()
      .nullable()
      .meta({ description: 'Total number of hours worked for this pay period' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the line item. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The total year-to-date amount of the earnings' })
      .exactOptional(),
    ytd_pay: PaySchema.exactOptional(),
  })
  .meta({
    description:
      'An object representing both the current pay period and year to date amount for an earning category.',
  })

export type EarningsTotal = z.infer<typeof EarningsTotalSchema>

export const EarningsSchema = z
  .looseObject({
    breakdown: z.array(EarningsBreakdownSchema).exactOptional(),
    subtotals: z.array(EarningsTotalSchema).meta({ deprecated: true }).exactOptional(),
    total: EarningsTotalSchema.exactOptional(),
    totals: z.array(EarningsTotalSchema).meta({ deprecated: true }).exactOptional(),
  })
  .meta({
    description:
      'An object representing both a breakdown of earnings on a paystub and the total earnings.',
  })

export type Earnings = z.infer<typeof EarningsSchema>

export const EmailAddressNullableSchema = z
  .email()
  .nullable()
  .meta({ description: 'A valid email address.', examples: ['user@example.com'] })

export type EmailAddressNullable = z.infer<typeof EmailAddressNullableSchema>

export const PaystubAddressSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'The full city name.' }).exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The ISO 3166-1 alpha-2 country code.' })
      .exactOptional(),
    line1: z
      .string()
      .nullable()
      .meta({ description: 'Street address line 1.', deprecated: true })
      .exactOptional(),
    line2: z
      .string()
      .nullable()
      .meta({ description: 'Street address line 2.', deprecated: true })
      .exactOptional(),
    postal_code: z
      .string()
      .nullable()
      .meta({ description: 'The postal code of the address.' })
      .exactOptional(),
    region: z
      .string()
      .nullable()
      .meta({ description: 'The region or state\nExample: `"NC"`' })
      .exactOptional(),
    state_code: z
      .string()
      .nullable()
      .meta({ description: 'The region or state\nExample: `"NC"`', deprecated: true })
      .exactOptional(),
    street: z.string().nullable().meta({ description: 'The full street address.' }).exactOptional(),
  })
  .meta({ description: 'Address on the paystub' })

export type PaystubAddress = z.infer<typeof PaystubAddressSchema>

export const TaxpayerIDSchema = z
  .looseObject({
    id_mask: z
      .string()
      .nullable()
      .meta({ description: 'ID mask; i.e. last 4 digits of the taxpayer ID' })
      .exactOptional(),
    id_type: z.string().nullable().meta({ description: "Type of ID, e.g. 'SSN'" }).exactOptional(),
    last_4_digits: z
      .string()
      .length(4)
      .nullable()
      .meta({ description: 'Last 4 digits of unique number of ID.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Taxpayer ID of the individual receiving the paystub.' })

export type TaxpayerID = z.infer<typeof TaxpayerIDSchema>

export const EmployeeSchema = z
  .looseObject({
    address: PaystubAddressSchema,
    marital_status: z
      .string()
      .nullable()
      .meta({ description: 'Marital status of the employee - either `single` or `married`.' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'The name of the employee.' }),
    taxpayer_id: TaxpayerIDSchema.exactOptional(),
  })
  .meta({ description: 'Data about the employee.' })

export type Employee = z.infer<typeof EmployeeSchema>

export const VerificationStatusSchema = z
  .enum(['VERIFIED', 'UNVERIFIED', 'NEEDS_INFO', 'UNABLE_TO_VERIFY', 'UNKNOWN'])
  .meta({
    description:
      'The verification status. One of the following:\n\n`"VERIFIED"`: The information was successfully verified.\n\n`"UNVERIFIED"`: The verification has not yet been performed.\n\n`"NEEDS_INFO"`: The verification was attempted but could not be completed due to missing information.\n\n"`UNABLE_TO_VERIFY`": The verification was performed and the information could not be verified.\n\n`"UNKNOWN"`: The verification status is unknown.',
  })

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const IncomeSummaryFieldStringSchema = z
  .looseObject({
    value: z.string().meta({ description: 'The value of the field.' }),
    verification_status: VerificationStatusSchema,
  })
  .nullable()
  .meta({ description: 'Data about the income summary' })

export type IncomeSummaryFieldString = z.infer<typeof IncomeSummaryFieldStringSchema>

export const EmployeeIncomeSummaryFieldStringSchema = z
  .intersection(IncomeSummaryFieldStringSchema, z.any())
  .meta({ description: 'The name of the employee, as reported on the paystub.' })

export type EmployeeIncomeSummaryFieldString = z.infer<
  typeof EmployeeIncomeSummaryFieldStringSchema
>

export const EmployerSchema = z
  .looseObject({
    address: AddressDataNullableSchema,
    confidence_score: z
      .number()
      .meta({
        description:
          "A number from 0 to 1 indicating Plaid's level of confidence in the pairing between the employer and the institution (not yet implemented).",
      }),
    employer_id: z.string().meta({ description: "Plaid's unique identifier for the employer." }),
    name: z.string().meta({ description: 'The name of the employer' }),
  })
  .meta({ description: 'Data about the employer.' })

export type Employer = z.infer<typeof EmployerSchema>

export const EmployerIncomeSummaryFieldStringSchema = z
  .intersection(IncomeSummaryFieldStringSchema, z.any())
  .meta({ description: 'The name of the employer, as reported on the paystub.' })

export type EmployerIncomeSummaryFieldString = z.infer<
  typeof EmployerIncomeSummaryFieldStringSchema
>

export const EmployerVerificationSchema = z
  .looseObject({
    name: z.string().nullable().meta({ description: 'Name of employer.' }).exactOptional(),
  })
  .meta({ description: 'An object containing employer data.' })

export type EmployerVerification = z.infer<typeof EmployerVerificationSchema>

export const EmployersSearchRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    products: z
      .array(z.string())
      .meta({
        description:
          'The Plaid products the returned employers should support. Currently, this field must be set to `"deposit_switch"`.',
      }),
    query: z.string().meta({ description: 'The employer name to be searched for.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'EmployersSearchRequest defines the request schema for `/employers/search`.',
  })

export type EmployersSearchRequest = z.infer<typeof EmployersSearchRequestSchema>

export const EmployersSearchResponseSchema = z
  .looseObject({
    employers: z
      .array(EmployerSchema)
      .meta({ description: 'A list of employers matching the search criteria.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'EmployersSearchResponse defines the response schema for `/employers/search`.',
  })

export type EmployersSearchResponse = z.infer<typeof EmployersSearchResponseSchema>

export const EmploymentDetailsSchema = z
  .looseObject({
    annual_salary: PaySchema.exactOptional(),
    hire_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'Date on which the employee was hired, in the YYYY-MM-DD format.' })
      .exactOptional(),
  })
  .meta({
    description: 'An object representing employment details found on a paystub.',
    deprecated: true,
  })

export type EmploymentDetails = z.infer<typeof EmploymentDetailsSchema>

export const EmploymentSourceTypeSchema = z
  .enum(['bank', 'payroll'])
  .meta({ description: 'The types of source employment data that users should be able to share' })

export type EmploymentSourceType = z.infer<typeof EmploymentSourceTypeSchema>

export const PlatformIdsSchema = z
  .looseObject({
    employee_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of an employee as given by their employer' })
      .exactOptional(),
    payroll_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of an employee as given by their payroll' })
      .exactOptional(),
    position_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the position of the employee' })
      .exactOptional(),
  })
  .meta({ description: 'An object containing a set of ids related to an employee' })

export type PlatformIds = z.infer<typeof PlatformIdsSchema>

export const EmploymentVerificationStatusSchema = z
  .enum(['EMPLOYMENT_STATUS_ACTIVE', 'EMPLOYMENT_STATUS_INACTIVE'])
  .nullable()
  .meta({ description: 'Current employment status.' })

export type EmploymentVerificationStatus = z.infer<typeof EmploymentVerificationStatusSchema>

export const EmploymentVerificationSchema = z
  .looseObject({
    employer: EmployerVerificationSchema.exactOptional(),
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description: 'End of employment, if applicable. Provided in ISO 8601 format (YYY-MM-DD).',
      })
      .exactOptional(),
    platform_ids: PlatformIdsSchema.exactOptional(),
    start_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'Start of employment in ISO 8601 format (YYYY-MM-DD).' })
      .exactOptional(),
    status: EmploymentVerificationStatusSchema.exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ description: 'Current title of employee.' })
      .exactOptional(),
  })
  .meta({ description: 'An object containing proof of employment data for an individual' })

export type EmploymentVerification = z.infer<typeof EmploymentVerificationSchema>

export const EmploymentVerificationGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'EmploymentVerificationGetRequest defines the request schema for `/employment/verification/get`.',
  })

export type EmploymentVerificationGetRequest = z.infer<
  typeof EmploymentVerificationGetRequestSchema
>

export const EmploymentVerificationGetResponseSchema = z
  .looseObject({
    employments: z
      .array(EmploymentVerificationSchema)
      .meta({ description: 'A list of employment verification summaries.' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'EmploymentVerificationGetResponse defines the response schema for `/employment/verification/get`.',
  })

export type EmploymentVerificationGetResponse = z.infer<
  typeof EmploymentVerificationGetResponseSchema
>

export const WatchlistScreeningDocumentValueSchema = z
  .string()
  .min(4)
  .meta({
    description: 'The numeric or alphanumeric identifier associated with this document.',
    examples: ['C31195855'],
  })

export type WatchlistScreeningDocumentValue = z.infer<typeof WatchlistScreeningDocumentValueSchema>

export const EntityDocumentTypeSchema = z
  .enum(['bik', 'business_number', 'imo', 'other', 'swift', 'tax_id'])
  .meta({
    description:
      'The kind of official document represented by this object.\n\n`bik` - Russian bank code\n\n`business_number` - A number that uniquely identifies the business within a category of businesses\n\n`imo` - Number assigned to the entity by the International Maritime Organization\n\n`other` - Any document not covered by other categories\n\n`swift` - Number identifying a bank and branch.\n\n`tax_id` - Identification issued for the purpose of collecting taxes',
    examples: ['swift'],
  })

export type EntityDocumentType = z.infer<typeof EntityDocumentTypeSchema>

export const EntityDocumentSchema = z
  .object({ number: WatchlistScreeningDocumentValueSchema, type: EntityDocumentTypeSchema })
  .meta({
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  })

export type EntityDocument = z.infer<typeof EntityDocumentSchema>

export const MatchSummaryCodeSchema = z
  .enum(['match', 'partial_match', 'no_match', 'no_data', 'no_input'])
  .meta({
    description:
      'An enum indicating the match type between data provided by user and data checked against an external data source.\n\n\n`match` indicates that the provided input data was a strong match against external data.\n\n`partial_match` indicates the data approximately matched against external data. For example, "Knope" vs. "Knope-Wyatt" for last name.\n\n`no_match` indicates that Plaid was able to perform a check against an external data source and it did not match the provided input data.\n\n`no_data` indicates that Plaid was unable to find external data to compare against the provided input data.\n\n`no_input` indicates that Plaid was unable to perform a check because no information was provided for this field by the end user.',
    examples: ['match'],
  })

export type MatchSummaryCode = z.infer<typeof MatchSummaryCodeSchema>

export const EntityScreeningHitAnalysisSchema = z
  .object({
    documents: MatchSummaryCodeSchema.exactOptional(),
    email_addresses: MatchSummaryCodeSchema.exactOptional(),
    locations: MatchSummaryCodeSchema.exactOptional(),
    names: MatchSummaryCodeSchema.exactOptional(),
    phone_numbers: MatchSummaryCodeSchema.exactOptional(),
    search_terms_version: z
      .number()
      .meta({
        description:
          "The version of the entity screening's `search_terms` that were compared when the entity screening hit was added. entity screening hits are immutable once they have been reviewed. If changes are detected due to updates to the entity screening's `search_terms`, the associated entity program, or the list's source data prior to review, the entity screening hit will be updated to reflect those changes.",
        examples: [1],
      }),
    urls: MatchSummaryCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Analysis information describing why a screening hit matched the provided entity information',
  })

export type EntityScreeningHitAnalysis = z.infer<typeof EntityScreeningHitAnalysisSchema>

export const MatchSummarySchema = z
  .object({ summary: MatchSummaryCodeSchema })
  .meta({ description: 'Summary object reflecting the match result of the associated data' })

export type MatchSummary = z.infer<typeof MatchSummarySchema>

export const EntityScreeningHitDocumentsItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: EntityDocumentSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed documents for the associated hit' })

export type EntityScreeningHitDocumentsItems = z.infer<
  typeof EntityScreeningHitDocumentsItemsSchema
>

export const EntityScreeningHitEmailsSchema = z
  .object({ email_address: EmailAddressSchema })
  .meta({ description: 'Email address information for the associated entity watchlist hit' })

export type EntityScreeningHitEmails = z.infer<typeof EntityScreeningHitEmailsSchema>

export const EntityScreeningHitEmailsItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: EntityScreeningHitEmailsSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed emails for the associated hit' })

export type EntityScreeningHitEmailsItems = z.infer<typeof EntityScreeningHitEmailsItemsSchema>

export const WatchlistScreeningHitLocationsSchema = z
  .object({
    country: GenericCountryCodeSchema,
    full: z
      .string()
      .meta({
        description:
          'The full location string, potentially including elements like street, city, postal codes and country codes. Note that this is not necessarily a complete or well-formatted address.',
        examples: ['Florida, US'],
      }),
  })
  .meta({ description: 'Location information for the associated individual watchlist hit' })

export type WatchlistScreeningHitLocations = z.infer<typeof WatchlistScreeningHitLocationsSchema>

export const GenericScreeningHitLocationItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: WatchlistScreeningHitLocationsSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed location information for the associated hit' })

export type GenericScreeningHitLocationItems = z.infer<
  typeof GenericScreeningHitLocationItemsSchema
>

export const WeakAliasDeterminationSchema = z
  .enum(['none', 'source', 'plaid'])
  .meta({
    description:
      'Names that are explicitly marked as low quality either by their `source` list, or by `plaid` by a series of additional checks done by Plaid. Plaid does not ever surface a hit as a result of a weak name alone. If a name has no quality issues, this value will be `none`.',
    examples: ['none'],
  })

export type WeakAliasDetermination = z.infer<typeof WeakAliasDeterminationSchema>

export const EntityScreeningHitNamesSchema = z
  .object({
    full: z.string().meta({ description: 'The full name of the entity.', examples: ['Al Qaida'] }),
    is_primary: z
      .boolean()
      .meta({
        description:
          'Primary names are those most commonly used to refer to this entity. Only one name will ever be marked as primary.',
        examples: [false],
      }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  })
  .meta({ description: 'Name information for the associated entity watchlist hit' })

export type EntityScreeningHitNames = z.infer<typeof EntityScreeningHitNamesSchema>

export const EntityScreeningHitNamesItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: EntityScreeningHitNamesSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed names for the associated hit' })

export type EntityScreeningHitNamesItems = z.infer<typeof EntityScreeningHitNamesItemsSchema>

export const WatchlistScreeningPhoneNumberSchema = z
  .string()
  .meta({ description: 'A phone number in E.164 format.', examples: ['+14025671234'] })

export type WatchlistScreeningPhoneNumber = z.infer<typeof WatchlistScreeningPhoneNumberSchema>

export const PhoneTypeSchema = z
  .enum(['phone', 'fax'])
  .meta({ description: 'An enum indicating whether a phone number is a phone line or a fax line.' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const EntityScreeningHitPhoneNumbersSchema = z
  .object({ phone_number: WatchlistScreeningPhoneNumberSchema, type: PhoneTypeSchema })
  .meta({ description: 'Phone number information associated with the entity screening hit' })

export type EntityScreeningHitPhoneNumbers = z.infer<typeof EntityScreeningHitPhoneNumbersSchema>

export const EntityScreeningHitsPhoneNumberItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: EntityScreeningHitPhoneNumbersSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed phone numbers for the associated hit' })

export type EntityScreeningHitsPhoneNumberItems = z.infer<
  typeof EntityScreeningHitsPhoneNumberItemsSchema
>

export const URLSchema = z
  .url()
  .meta({
    description: "An 'http' or 'https' URL (must begin with either of those).",
    examples: ['https://example.com'],
  })

export type URL = z.infer<typeof URLSchema>

export const EntityScreeningHitUrlsSchema = z
  .object({ url: URLSchema })
  .meta({ description: 'URLs associated with the entity screening hit' })

export type EntityScreeningHitUrls = z.infer<typeof EntityScreeningHitUrlsSchema>

export const EntityScreeningHitUrlsItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: EntityScreeningHitUrlsSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed URLs for the associated hit' })

export type EntityScreeningHitUrlsItems = z.infer<typeof EntityScreeningHitUrlsItemsSchema>

export const EntityScreeningHitDataSchema = z
  .object({
    documents: z
      .array(EntityScreeningHitDocumentsItemsSchema)
      .meta({ description: 'Documents associated with the watchlist hit' })
      .exactOptional(),
    email_addresses: z
      .array(EntityScreeningHitEmailsItemsSchema)
      .meta({ description: 'Email addresses associated with the watchlist hit' })
      .exactOptional(),
    locations: z
      .array(GenericScreeningHitLocationItemsSchema)
      .meta({ description: 'Locations associated with the watchlist hit' })
      .exactOptional(),
    names: z
      .array(EntityScreeningHitNamesItemsSchema)
      .meta({ description: 'Names associated with the watchlist hit' })
      .exactOptional(),
    phone_numbers: z
      .array(EntityScreeningHitsPhoneNumberItemsSchema)
      .meta({ description: 'Phone numbers associated with the watchlist hit' })
      .exactOptional(),
    urls: z
      .array(EntityScreeningHitUrlsItemsSchema)
      .meta({ description: 'URLs associated with the watchlist hit' })
      .exactOptional(),
  })
  .meta({ description: 'Information associated with the entity watchlist hit' })

export type EntityScreeningHitData = z.infer<typeof EntityScreeningHitDataSchema>

export const EntityScreeningStatusUpdatedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    screening_id: z.string().meta({ description: 'The ID of the associated screening.' }),
    webhook_code: z.string().meta({ description: '`STATUS_UPDATED`' }),
    webhook_type: z.string().meta({ description: '`ENTITY_SCREENING`' }),
  })
  .meta({
    description:
      'Fired when an entity screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  })

export type EntityScreeningStatusUpdatedWebhook = z.infer<
  typeof EntityScreeningStatusUpdatedWebhookSchema
>

export const EntityWatchlistCodeSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Shorthand identifier for a specific screening list for entities.',
    examples: ['EU_CON'],
  })

export type EntityWatchlistCode = z.infer<typeof EntityWatchlistCodeSchema>

export const SourceSchema = z
  .enum(['dashboard', 'link', 'api', 'system'])
  .meta({
    description:
      'A type indicating whether a dashboard user, an API-based user, or Plaid last touched this object.',
  })

export type Source = z.infer<typeof SourceSchema>

export const WatchlistScreeningAuditTrailSchema = z
  .object({
    dashboard_user_id: DashboardUserIDNullableSchema,
    source: SourceSchema,
    timestamp: TimestampSchema,
  })
  .meta({
    description:
      'Information about the last change made to the parent object specifying what caused the change as well as when it occurred.',
  })

export type WatchlistScreeningAuditTrail = z.infer<typeof WatchlistScreeningAuditTrailSchema>

export const EntityWatchlistProgramIDSchema = z
  .string()
  .meta({
    description: 'ID of the associated entity program.',
    examples: ['entprg_2eRPsDnL66rZ7H'],
  })

export type EntityWatchlistProgramID = z.infer<typeof EntityWatchlistProgramIDSchema>

export const ProgramArchivedSchema = z
  .boolean()
  .meta({
    description:
      'Archived programs are read-only and cannot screen new customers nor participate in ongoing monitoring.',
    examples: [false],
  })

export type ProgramArchived = z.infer<typeof ProgramArchivedSchema>

export const EntityWatchlistScreeningProgramNameSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'A name for the entity program to define its purpose. For example, "High Risk Organizations" or "Applicants".',
    examples: ['Sample Program'],
  })

export type EntityWatchlistScreeningProgramName = z.infer<
  typeof EntityWatchlistScreeningProgramNameSchema
>

export const ProgramNameSensitivitySchema = z
  .enum(['coarse', 'balanced', 'strict', 'exact'])
  .meta({
    description:
      'The valid name matching sensitivity configurations for a screening program. Note that while certain matching techniques may be more prevalent on less strict settings, all matching algorithms are enabled for every sensitivity.\n\n`coarse` - See more potential matches. This sensitivity will see more broad phonetic matches across alphabets that make missing a potential hit very unlikely. This setting is noisier and will require more manual review.\n\n`balanced` - A good default for most companies. This sensitivity is balanced to show high quality hits with reduced noise.\n\n`strict` - Aggressive false positive reduction. This sensitivity will require names to be more similar than `coarse` and `balanced` settings, relying less on phonetics, while still accounting for character transpositions, missing tokens, and other common permutations.\n\n`exact` - Matches must be nearly exact. This sensitivity will only show hits with exact or nearly exact name matches with only basic correction such as extraneous symbols and capitalization. This setting is generally not recommended unless you have a very specific use case.',
    examples: ['balanced'],
  })

export type ProgramNameSensitivity = z.infer<typeof ProgramNameSensitivitySchema>

export const EntityWatchlistProgramSchema = z
  .object({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: z
      .boolean()
      .meta({
        description:
          'Indicator specifying whether the program is enabled and will perform daily rescans.',
        examples: [true],
      }),
    lists_enabled: z
      .array(EntityWatchlistCodeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Watchlists enabled for the associated program',
        examples: [['EU_CON']],
      }),
    name: EntityWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  })
  .meta({
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  })

export type EntityWatchlistProgram = z.infer<typeof EntityWatchlistProgramSchema>

export const EntityWatchlistScreeningIDSchema = z
  .string()
  .meta({
    description: 'ID of the associated entity screening.',
    examples: ['entscr_52xR9LKo77r1Np'],
  })

export type EntityWatchlistScreeningID = z.infer<typeof EntityWatchlistScreeningIDSchema>

export const GenericCountryCodeNullableSchema = z
  .string()
  .min(2)
  .nullable()
  .meta({
    description:
      'Valid, capitalized, two-letter ISO code representing the country of this object. Must be in ISO 3166-1 alpha-2 form.',
    examples: ['US'],
  })

export type GenericCountryCodeNullable = z.infer<typeof GenericCountryCodeNullableSchema>

export const WatchlistScreeningDocumentValueNullableSchema = z
  .string()
  .min(4)
  .nullable()
  .meta({
    description: 'The numeric or alphanumeric identifier associated with this document.',
    examples: ['C31195855'],
  })

export type WatchlistScreeningDocumentValueNullable = z.infer<
  typeof WatchlistScreeningDocumentValueNullableSchema
>

export const EntityWatchlistScreeningNameSchema = z
  .string()
  .min(1)
  .meta({ description: 'The name of the organization being screened.', examples: ['Al-Qaida'] })

export type EntityWatchlistScreeningName = z.infer<typeof EntityWatchlistScreeningNameSchema>

export const WatchlistScreeningPhoneNumberNullableSchema = z
  .string()
  .nullable()
  .meta({ description: 'A phone number in E.164 format.', examples: ['+14025671234'] })

export type WatchlistScreeningPhoneNumberNullable = z.infer<
  typeof WatchlistScreeningPhoneNumberNullableSchema
>

export const URLNullableSchema = z
  .url()
  .nullable()
  .meta({
    description: "An 'http' or 'https' URL (must begin with either of those).",
    examples: ['https://example.com'],
  })

export type URLNullable = z.infer<typeof URLNullableSchema>

export const EntityWatchlistScreeningSearchTermsSchema = z
  .object({
    country: GenericCountryCodeNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    email_address: EmailAddressNullableSchema,
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: WatchlistScreeningPhoneNumberNullableSchema,
    url: URLNullableSchema,
    version: z
      .number()
      .meta({
        description:
          'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
        examples: [1],
      }),
  })
  .meta({
    description: 'Search terms associated with an entity used for searching against watchlists',
  })

export type EntityWatchlistScreeningSearchTerms = z.infer<
  typeof EntityWatchlistScreeningSearchTermsSchema
>

export const WatchlistScreeningStatusSchema = z
  .enum(['rejected', 'pending_review', 'cleared'])
  .meta({
    description:
      'A status enum indicating whether a screening is still pending review, has been rejected, or has been cleared.',
    examples: ['cleared'],
  })

export type WatchlistScreeningStatus = z.infer<typeof WatchlistScreeningStatusSchema>

export const EntityWatchlistScreeningSchema = z
  .object({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  })

export type EntityWatchlistScreening = z.infer<typeof EntityWatchlistScreeningSchema>

export const EntityWatchlistScreeningHitIDSchema = z
  .string()
  .meta({
    description: 'ID of the associated entity screening hit.',
    examples: ['enthit_52xR9LKo77r1Np'],
  })

export type EntityWatchlistScreeningHitID = z.infer<typeof EntityWatchlistScreeningHitIDSchema>

export const InternalUIDSchema = z
  .string()
  .meta({
    description:
      'A universal identifier for a watchlist individual that is stable across searches and updates.',
    examples: ['uid_3NggckTimGSJHS'],
  })

export type InternalUID = z.infer<typeof InternalUIDSchema>

export const WatchlistScreeningHitStatusSchema = z
  .enum(['confirmed', 'pending_review', 'dismissed'])
  .meta({
    description:
      'The current state of review. All watchlist screening hits begin in a `pending_review` state but can be changed by creating a review. When a hit is in the `pending_review` state, it will always show the latest version of the watchlist data Plaid has available and be compared against the latest customer information saved in the watchlist screening. Once a hit has been marked as `confirmed` or `dismissed` it will no longer be updated so that the state is as it was when the review was first conducted.',
    examples: ['pending_review'],
  })

export type WatchlistScreeningHitStatus = z.infer<typeof WatchlistScreeningHitStatusSchema>

export const SourceUIDSchema = z
  .string()
  .min(1)
  .nullable()
  .meta({
    description:
      'The identifier provided by the source sanction or watchlist. When one is not provided by the source, this is `null`.',
    examples: ['26192ABC'],
  })

export type SourceUID = z.infer<typeof SourceUIDSchema>

export const EntityWatchlistScreeningHitSchema = z
  .object({
    analysis: EntityScreeningHitAnalysisSchema.exactOptional(),
    data: EntityScreeningHitDataSchema.exactOptional(),
    first_active: TimestampSchema,
    historical_since: TimestampNullableSchema,
    id: EntityWatchlistScreeningHitIDSchema,
    inactive_since: TimestampNullableSchema,
    list_code: EntityWatchlistCodeSchema,
    plaid_uid: InternalUIDSchema,
    review_status: WatchlistScreeningHitStatusSchema,
    source_uid: SourceUIDSchema,
  })
  .meta({
    description: 'Data from a government watchlist that has been attached to the screening.',
  })

export type EntityWatchlistScreeningHit = z.infer<typeof EntityWatchlistScreeningHitSchema>

export const ReviewCommentSchema = z
  .string()
  .min(1)
  .nullable()
  .meta({
    description: 'A comment submitted by a team member as part of reviewing a watchlist screening.',
    examples: ['These look like legitimate matches, rejecting the customer.'],
  })

export type ReviewComment = z.infer<typeof ReviewCommentSchema>

export const EntityWatchlistScreeningReviewIDSchema = z
  .string()
  .meta({ description: 'ID of the associated entity review.', examples: ['entrev_aCLNRxK3UVzn2r'] })

export type EntityWatchlistScreeningReviewID = z.infer<
  typeof EntityWatchlistScreeningReviewIDSchema
>

export const EntityWatchlistScreeningReviewSchema = z
  .object({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    id: EntityWatchlistScreeningReviewIDSchema,
  })
  .meta({
    description:
      'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  })

export type EntityWatchlistScreeningReview = z.infer<typeof EntityWatchlistScreeningReviewSchema>

export const EntityWatchlistSearchTermsSchema = z
  .object({
    country: GenericCountryCodeNullableSchema.exactOptional(),
    document_number: WatchlistScreeningDocumentValueNullableSchema.exactOptional(),
    email_address: EmailAddressNullableSchema.exactOptional(),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema,
    phone_number: WatchlistScreeningPhoneNumberNullableSchema.exactOptional(),
    url: URLNullableSchema.exactOptional(),
  })
  .meta({ description: 'Search inputs for creating an entity watchlist screening' })

export type EntityWatchlistSearchTerms = z.infer<typeof EntityWatchlistSearchTermsSchema>

export const RecipientBACSSchema = z
  .looseObject({
    account: z
      .string()
      .min(1)
      .max(10)
      .meta({ description: 'The account number of the account. Maximum of 10 characters.' })
      .exactOptional(),
    sort_code: z
      .string()
      .length(6)
      .meta({ description: 'The 6-character sort code of the account.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'An object containing a BACS account number and sort code. If an IBAN is not provided or if you need to accept domestic GBP-denominated payments, BACS data is required.',
  })

export type RecipientBACS = z.infer<typeof RecipientBACSSchema>

export const PaymentInitiationOptionalRestrictionBacsSchema = z
  .intersection(RecipientBACSSchema, z.any())
  .nullable()
  .meta({
    description:
      'An optional object used to restrict the accounts used for payments. If provided, the end user will be able to send payments only from the specified bank account.',
  })

export type PaymentInitiationOptionalRestrictionBacs = z.infer<
  typeof PaymentInitiationOptionalRestrictionBacsSchema
>

export const ExternalPaymentInitiationConsentOptionsSchema = z
  .looseObject({
    bacs: PaymentInitiationOptionalRestrictionBacsSchema.exactOptional(),
    iban: z
      .string()
      .min(15)
      .max(34)
      .nullable()
      .meta({
        description:
          "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to set up payment consent using only the specified bank account.",
      })
      .exactOptional(),
    request_refund_details: z
      .boolean()
      .nullable()
      .meta({
        description:
          "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Additional payment consent options' })

export type ExternalPaymentInitiationConsentOptions = z.infer<
  typeof ExternalPaymentInitiationConsentOptionsSchema
>

export const PaymentSchemeSchema = z
  .enum(['LOCAL_DEFAULT', 'LOCAL_INSTANT', 'SEPA_CREDIT_TRANSFER', 'SEPA_CREDIT_TRANSFER_INSTANT'])
  .nullable()
  .meta({
    description:
      'Payment scheme. If not specified - the default in the region will be used (e.g. `SEPA_CREDIT_TRANSFER` for EU). Using unsupported values will result in a failed payment.\n\n`LOCAL_DEFAULT`: The default payment scheme for the selected market and currency will be used.\n\n`LOCAL_INSTANT`: The instant payment scheme for the selected market and currency will be used (if applicable). Fees may be applied by the institution. If the market does not support an Instant Scheme (e.g. Denmark), the default in the region will be used.\n\n`SEPA_CREDIT_TRANSFER`: The standard payment to a beneficiary within the SEPA area.\n\n`SEPA_CREDIT_TRANSFER_INSTANT`: Instant payment within the SEPA area. May involve additional fees and may not be available at some banks.',
  })

export type PaymentScheme = z.infer<typeof PaymentSchemeSchema>

export const ExternalPaymentOptionsSchema = z
  .looseObject({
    bacs: PaymentInitiationOptionalRestrictionBacsSchema.exactOptional(),
    iban: z
      .string()
      .min(15)
      .max(34)
      .nullable()
      .meta({
        description:
          "The International Bank Account Number (IBAN) for the payer's account. If provided, the end user will be able to send payments only from the specified bank account.",
      })
      .exactOptional(),
    request_refund_details: z
      .boolean()
      .nullable()
      .meta({
        description:
          "When `true`, Plaid will attempt to request refund details from the payee's financial institution.  Support varies between financial institutions and will not always be available.  If refund details could be retrieved, they will be available in the `/payment_initiation/payment/get` response.",
      })
      .exactOptional(),
    scheme: PaymentSchemeSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Additional payment options' })

export type ExternalPaymentOptions = z.infer<typeof ExternalPaymentOptionsSchema>

export const RecipientBACSNullableSchema = z
  .intersection(
    RecipientBACSSchema,
    z.any().meta({ description: "The account number and sort code of the recipient's account." }),
  )
  .nullable()
  .meta({
    description:
      'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
  })

export type RecipientBACSNullable = z.infer<typeof RecipientBACSNullableSchema>

export const ExternalPaymentRefundDetailsSchema = z
  .object({
    bacs: RecipientBACSNullableSchema,
    iban: z
      .string()
      .nullable()
      .meta({ description: 'The International Bank Account Number (IBAN) for the account.' }),
    name: z.string().meta({ description: 'The name of the account holder.' }),
  })
  .nullable()
  .meta({ description: 'Details about external payment refund' })

export type ExternalPaymentRefundDetails = z.infer<typeof ExternalPaymentRefundDetailsSchema>

export const PaymentScheduleIntervalSchema = z
  .enum(['WEEKLY', 'MONTHLY'])
  .meta({ description: 'The frequency interval of the payment.' })

export type PaymentScheduleInterval = z.infer<typeof PaymentScheduleIntervalSchema>

export const ExternalPaymentScheduleBaseSchema = z
  .looseObject({
    adjusted_start_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, this field will be `null`.',
      })
      .exactOptional(),
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will end on the last `interval_execution_day` on or before the `end_date`.\nIf the only `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
      })
      .exactOptional(),
    interval: PaymentScheduleIntervalSchema.exactOptional(),
    interval_execution_day: z
      .int()
      .meta({
        description:
          'The day of the interval on which to schedule the payment.\n\nIf the payment interval is weekly, `interval_execution_day` should be an integer from 1 (Monday) to 7 (Sunday).\n\nIf the payment interval is monthly, `interval_execution_day` should be an integer indicating which day of the month to make the payment on. Integers from 1 to 28 can be used to make a payment on that day of the month. Negative integers from -1 to -5 can be used to make a payment relative to the end of the month. To make a payment on the last day of the month, use -1; to make the payment on the second-to-last day, use -2, and so on.',
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). Standing order payments will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/payment_initiation/payment/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  })

export type ExternalPaymentScheduleBase = z.infer<typeof ExternalPaymentScheduleBaseSchema>

export const ExternalPaymentScheduleGetSchema = z
  .intersection(ExternalPaymentScheduleBaseSchema, z.object({}))
  .nullable()
  .meta({
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  })

export type ExternalPaymentScheduleGet = z.infer<typeof ExternalPaymentScheduleGetSchema>

export const ExternalPaymentScheduleRequestSchema = z
  .intersection(ExternalPaymentScheduleBaseSchema, z.object({}))
  .meta({
    description:
      'The schedule that the payment will be executed on. If a schedule is provided, the payment is automatically set up as a standing order. If no schedule is specified, the payment will be executed only once.',
  })

export type ExternalPaymentScheduleRequest = z.infer<typeof ExternalPaymentScheduleRequestSchema>

export const FDXContentTypesSchema = z
  .enum([
    'application/pdf',
    'image/gif',
    'image/jpeg',
    'image/tiff',
    'image/png',
    'application/json',
  ])
  .meta({ description: 'Types of document formats. (Suggested values)' })

export type FDXContentTypes = z.infer<typeof FDXContentTypesSchema>

export const FDXFiAttributeSchema = z
  .object({
    name: z.string().meta({ description: 'Name of attribute' }).exactOptional(),
    value: z.string().meta({ description: 'Value of attribute' }).exactOptional(),
  })
  .meta({ description: 'Financial Institution provider-specific attribute' })

export type FDXFiAttribute = z.infer<typeof FDXFiAttributeSchema>

export const FDXHateoasLinkActionSchema = z
  .enum(['GET', 'POST', 'PATCH', 'DELETE', 'PUT'])
  .meta({ description: 'HTTP Method to use for the request' })

export type FDXHateoasLinkAction = z.infer<typeof FDXHateoasLinkActionSchema>

export const FDXHateoasLinkSchema = z
  .object({
    action: FDXHateoasLinkActionSchema.exactOptional(),
    href: z
      .string()
      .meta({
        description: 'URL to invoke the action on the resource',
        examples: ['https://api.fi.com/fdx/v4/accounts/12345'],
      }),
    rel: z
      .string()
      .meta({
        description:
          'Relation of this link to its containing entity, as defined by and with many example relation values at [IETF RFC5988](https://datatracker.ietf.org/doc/html/rfc5988)',
      })
      .exactOptional(),
    types: z
      .array(FDXContentTypesSchema)
      .meta({ description: 'Content-types that can be used in the Accept header' })
      .exactOptional(),
  })
  .meta({
    description: 'REST application constraint (Hypermedia As The Engine Of Application State)',
  })

export type FDXHateoasLink = z.infer<typeof FDXHateoasLinkSchema>

export const FDXNotificationCategorySchema = z
  .enum(['SECURITY', 'MAINTENANCE', 'FRAUD', 'CONSENT', 'NEW_DATA'])
  .meta({ description: 'Category of Notification' })

export type FDXNotificationCategory = z.infer<typeof FDXNotificationCategorySchema>

export const FDXNotificationPayloadIdTypeSchema = z
  .enum(['ACCOUNT', 'CUSTOMER', 'PARTY', 'MAINTENANCE', 'CONSENT'])
  .meta({ description: 'Type of entity causing origination of a notification' })

export type FDXNotificationPayloadIdType = z.infer<typeof FDXNotificationPayloadIdTypeSchema>

export const FDXNotificationPayloadSchema = z
  .object({
    customFields: FDXFiAttributeSchema.exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID for the origination entity related to the notification' })
      .exactOptional(),
    idType: FDXNotificationPayloadIdTypeSchema.exactOptional(),
  })
  .meta({ description: 'Custom key-value pairs payload for a notification' })

export type FDXNotificationPayload = z.infer<typeof FDXNotificationPayloadSchema>

export const FDXNotificationPrioritySchema = z
  .enum(['HIGH', 'MEDIUM', 'LOW'])
  .meta({ description: 'Priority of notification' })

export type FDXNotificationPriority = z.infer<typeof FDXNotificationPrioritySchema>

export const FDXPartyRegistrySchema = z
  .enum(['FDX', 'GLEIF', 'ICANN', 'PRIVATE'])
  .meta({ description: 'The registry containing the party’s registration with name and id' })

export type FDXPartyRegistry = z.infer<typeof FDXPartyRegistrySchema>

export const FDXPartyTypeSchema = z
  .enum([
    'DATA_ACCESS_PLATFORM',
    'DATA_PROVIDER',
    'DATA_RECIPIENT',
    'INDIVIDUAL',
    'MERCHANT',
    'VENDOR',
  ])
  .meta({ description: 'Identifies the type of a party' })

export type FDXPartyType = z.infer<typeof FDXPartyTypeSchema>

export const FDXPartySchema = z
  .object({
    homeUri: z
      .url()
      .meta({
        description:
          'URI for party, where an end user could learn more about the company or application involved in the data sharing chain',
      })
      .exactOptional(),
    logoUri: z
      .url()
      .meta({ description: 'URI for a logo asset to be displayed to the end user' })
      .exactOptional(),
    name: z.string().meta({ description: 'Human recognizable common name' }),
    registeredEntityId: z.string().meta({ description: 'Registered id of party' }).exactOptional(),
    registeredEntityName: z
      .string()
      .meta({ description: 'Registered name of party' })
      .exactOptional(),
    registry: FDXPartyRegistrySchema.exactOptional(),
    type: FDXPartyTypeSchema,
  })
  .meta({
    description: 'FDX Participant - an entity or person that is a part of a FDX API transaction',
  })

export type FDXParty = z.infer<typeof FDXPartySchema>

export const FDXTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "ISO 8601 date-time in format 'YYYY-MM-DDThh:mm:ss.nnn[Z|[+|-]hh:mm]' according to [IETF RFC3339](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#anchor14)",
    examples: ['2021-07-15T14:46:41.375Z'],
  })

export type FDXTimestamp = z.infer<typeof FDXTimestampSchema>

export const FDXNotificationSeveritySchema = z
  .enum(['EMERGENCY', 'ALERT', 'WARNING', 'NOTICE', 'INFO'])
  .meta({ description: 'Severity level of notification' })

export type FDXNotificationSeverity = z.infer<typeof FDXNotificationSeveritySchema>

export const FDXNotificationTypeSchema = z
  .enum(['CONSENT_REVOKED', 'CONSENT_UPDATED', 'CUSTOM', 'SERVICE', 'BALANCE', 'PLANNED_OUTAGE'])
  .meta({ description: 'Type of Notification' })

export type FDXNotificationType = z.infer<typeof FDXNotificationTypeSchema>

export const FDXNotificationSchema = z
  .object({
    category: FDXNotificationCategorySchema,
    notificationId: z.string().meta({ description: 'Id of notification' }),
    notificationPayload: FDXNotificationPayloadSchema,
    priority: FDXNotificationPrioritySchema.exactOptional(),
    publisher: FDXPartySchema,
    sentOn: FDXTimestampSchema,
    severity: FDXNotificationSeveritySchema.exactOptional(),
    subscriber: FDXPartySchema.exactOptional(),
    type: FDXNotificationTypeSchema,
    url: FDXHateoasLinkSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides the base fields of a notification. Clients will read the `type` property to determine the expected notification payload',
  })

export type FDXNotification = z.infer<typeof FDXNotificationSchema>

export const FallbackAuthMicrodepositAutoVerifiedWebhookSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The external account ID associated with the micro-deposit' }),
    environment: WebhookEnvironmentValuesSchema,
    error: z
      .string()
      .nullable()
      .meta({ description: 'The error code associated with the webhook.' })
      .exactOptional(),
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`AUTOMATICALLY_VERIFIED`' }),
    webhook_type: z.string().meta({ description: '`AUTH`' }),
  })
  .meta({ description: 'Fires when an account is automatically verified using micro-deposits' })

export type FallbackAuthMicrodepositAutoVerifiedWebhook = z.infer<
  typeof FallbackAuthMicrodepositAutoVerifiedWebhookSchema
>

export const FallbackAuthMicrodepositVerificationExpiredWebhookSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The external account ID associated with the micro-deposit' }),
    environment: WebhookEnvironmentValuesSchema,
    error: z
      .string()
      .nullable()
      .meta({ description: 'The error code associated with the webhook.' })
      .exactOptional(),
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: z.string().meta({ description: '`AUTH`' }),
  })
  .meta({
    description: 'Fires when an account has an expired verification when using micro-deposits',
  })

export type FallbackAuthMicrodepositVerificationExpiredWebhook = z.infer<
  typeof FallbackAuthMicrodepositVerificationExpiredWebhookSchema
>

export const FamilyNameFieldSchema = z
  .string()
  .meta({
    description:
      'A string with at least one non-whitespace character, with a max length of 100 characters.',
    examples: ['Knope'],
  })

export type FamilyNameField = z.infer<typeof FamilyNameFieldSchema>

export const GivenNameFieldSchema = z
  .string()
  .meta({
    description:
      'A string with at least one non-whitespace character, with a max length of 100 characters.',
    examples: ['Leslie'],
  })

export type GivenNameField = z.infer<typeof GivenNameFieldSchema>

export const IncidentUpdateSchema = z
  .looseObject({
    description: z.string().meta({ description: 'The content of the update.' }).exactOptional(),
    status: z
      .enum(['INVESTIGATING', 'IDENTIFIED', 'SCHEDULED', 'RESOLVED', 'UNKNOWN'])
      .meta({ description: 'The status of the incident.' })
      .exactOptional(),
    updated_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the update was published, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An update on the health incident' })

export type IncidentUpdate = z.infer<typeof IncidentUpdateSchema>

export const HealthIncidentSchema = z
  .looseObject({
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
      })
      .exactOptional(),
    incident_updates: z
      .array(IncidentUpdateSchema)
      .meta({ description: 'Updates on the health incident.' }),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start date of the incident, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2020-10-30T15:26:48Z"`.',
      }),
    title: z.string().meta({ description: 'The title of the incident' }),
  })
  .meta({ description: 'A status health incident' })

export type HealthIncident = z.infer<typeof HealthIncidentSchema>

export const HistoricalUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    new_transactions: z
      .number()
      .meta({ description: 'The number of new, unfetched transactions available' }),
    webhook_code: z.string().meta({ description: '`HISTORICAL_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      "Fired when an Item's historical transaction pull is completed and Plaid has prepared as much historical transaction data as possible for the Item. Once this webhook has been fired, transaction data beyond the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  })

export type HistoricalUpdateWebhook = z.infer<typeof HistoricalUpdateWebhookSchema>

export const HoldingSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The Plaid `account_id` associated with the holding.' }),
    cost_basis: z
      .number()
      .nullable()
      .meta({
        description:
          'The original total value of the holding. This field is calculated by Plaid as the sum of the purchase price of all of the shares in the holding.',
      }),
    institution_price: z
      .number()
      .meta({ description: 'The last price given by the institution for this security.' }),
    institution_price_as_of: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date at which `institution_price` was current.' })
      .exactOptional(),
    institution_price_datetime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time at which `institution_price` was current, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00).\n',
      })
      .exactOptional(),
    institution_value: z
      .number()
      .meta({ description: 'The value of the holding, as reported by the institution.' }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the holding. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
    quantity: z
      .number()
      .meta({
        description:
          'The total quantity of the asset held, as reported by the financial institution. If the security is an option, `quantity` will reflect the total number of options (typically the number of contracts multiplied by 100), not the number of contracts.',
      }),
    security_id: z
      .string()
      .meta({
        description:
          "The Plaid `security_id` associated with the holding. Security data is not specific to a user's account; any user who held the same security at the same financial institution at the same time would have identical security data. The `security_id` for the same security will typically be the same across different institutions, but this is not guaranteed. The `security_id` does not typically change, but may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.",
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.\n',
      }),
  })
  .meta({ description: 'A securities holding at an institution.' })

export type Holding = z.infer<typeof HoldingSchema>

export const HoldingsDefaultUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    new_holdings: z
      .number()
      .meta({
        description:
          'The number of new holdings reported since the last time this webhook was fired.',
      }),
    updated_holdings: z
      .number()
      .meta({
        description:
          'The number of updated holdings reported since the last time this webhook was fired.',
      }),
    webhook_code: z.string().meta({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`HOLDINGS`' }),
  })
  .meta({
    description:
      'Fired when new or updated holdings have been detected on an investment account. The webhook typically fires in response to any newly added holdings or price changes to existing holdings, most commonly after market close.',
  })

export type HoldingsDefaultUpdateWebhook = z.infer<typeof HoldingsDefaultUpdateWebhookSchema>

export const SecurityOverrideSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`' })
      .exactOptional(),
    cusip: z
      .string()
      .meta({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A descriptive name for the security, suitable for display.' })
      .exactOptional(),
    sedol: z
      .string()
      .meta({ description: '7-character SEDOL, an identifier assigned to securities in the UK.' })
      .exactOptional(),
    ticker_symbol: z
      .string()
      .meta({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the security associated with the holding or investment transaction. When inputting custom security data to the Sandbox, Plaid will perform post-data-retrieval normalization and enrichment. These processes may cause the data returned by the Sandbox to be slightly different from the data you input. An ISO-4217 currency code and a security identifier (`ticker_symbol`, `cusip`, `isin`, or `sedol`) are required.',
  })

export type SecurityOverride = z.infer<typeof SecurityOverrideSchema>

export const HoldingsOverrideSchema = z
  .object({
    cost_basis: z
      .number()
      .meta({
        description:
          'The average original value of the holding. Multiple cost basis values for the same security purchased at different prices are not supported.',
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`' }),
    institution_price: z
      .number()
      .meta({ description: 'The last price given by the institution for this security' }),
    institution_price_as_of: z.iso
      .date()
      .meta({
        description:
          'The date at which `institution_price` was current. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The total quantity of the asset held, as reported by the financial institution.',
      }),
    security: SecurityOverrideSchema,
  })
  .meta({ description: 'Specify the holdings on the account.' })

export type HoldingsOverride = z.infer<typeof HoldingsOverrideSchema>

export const IDNumberTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'A globally unique and human readable ID type, specific to the country and document category. For more context on this field, see [Hybrid Input Validation](https://plaid.com/docs/identity-verification/hybrid-input-validation).',
    examples: ['us_ssn'],
  })

export type IDNumberType = z.infer<typeof IDNumberTypeSchema>

export const IDNumberValueSchema = z
  .string()
  .meta({
    description:
      'Value of identity document value typed in by user. Alpha-numeric, with all formatting characters stripped.',
    examples: ['123456789'],
  })

export type IDNumberValue = z.infer<typeof IDNumberValueSchema>

export const IPAddressSchema = z
  .string()
  .nullable()
  .meta({ description: 'An IPv4 or IPV6 address.', examples: ['192.0.2.42'] })

export type IPAddress = z.infer<typeof IPAddressSchema>

export const IdempotencyFlagSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'An optional flag specifying how you would like Plaid to handle attempts to create an Identity Verification when an Identity Verification already exists for the provided `client_user_id` and `template_id`.\nIf idempotency is enabled, Plaid will return the existing Identity Verification. If idempotency is disabled, Plaid will reject the request with a `400 Bad Request` status code if an Identity Verification already exists for the supplied `client_user_id` and `template_id`.',
    examples: [true],
  })

export type IdempotencyFlag = z.infer<typeof IdempotencyFlagSchema>

export const IdentityDefaultUpdateWebhookSchema = z
  .looseObject({
    account_ids_with_updated_identity: AccountIdsWithUpdatedIdentitySchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`IDENTITY`' }),
  })
  .meta({ description: 'Fired when a change to identity data has been detected on an Item.' })

export type IdentityDefaultUpdateWebhook = z.infer<typeof IdentityDefaultUpdateWebhookSchema>

export const IdentityGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` to retrieve for the Item.\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/identity/get` results.' })

export type IdentityGetRequestOptions = z.infer<typeof IdentityGetRequestOptionsSchema>

export const IdentityGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: IdentityGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'IdentityGetRequest defines the request schema for `/identity/get`' })

export type IdentityGetRequest = z.infer<typeof IdentityGetRequestSchema>

export const IdentityGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountIdentitySchema)
      .meta({ description: 'The accounts for which Identity data has been requested' }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'IdentityGetResponse defines the response schema for `/identity/get`' })

export type IdentityGetResponse = z.infer<typeof IdentityGetResponseSchema>

export const IdentityMatchRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({ description: 'An array of `account_ids` to perform fuzzy match' })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to filter /identity/match results' })

export type IdentityMatchRequestOptions = z.infer<typeof IdentityMatchRequestOptionsSchema>

export const IdentityMatchUserSchema = z
  .looseObject({
    address: AddressDataNullableSchema.exactOptional(),
    email_address: z
      .string()
      .nullable()
      .meta({ description: "The user's email address." })
      .exactOptional(),
    legal_name: z
      .string()
      .nullable()
      .meta({ description: "The user's full legal name." })
      .exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567". Phone numbers provided in other formats will be parsed on a best-effort basis.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The user's legal name, phone number, email address and address used to perform fuzzy match.",
  })

export type IdentityMatchUser = z.infer<typeof IdentityMatchUserSchema>

export const IdentityMatchRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: IdentityMatchRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user: IdentityMatchUserSchema.exactOptional(),
  })
  .meta({ description: 'IdentityMatchRequest defines the request schema for `/identity/match`' })

export type IdentityMatchRequest = z.infer<typeof IdentityMatchRequestSchema>

export const IdentityMatchResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountIdentityMatchScoreSchema)
      .meta({ description: 'The accounts for which Identity match has been requested' }),
    item: ItemSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'IdentityMatchResponse defines the response schema for `/identity/match`' })

export type IdentityMatchResponse = z.infer<typeof IdentityMatchResponseSchema>

export const IdentityVerificationIDSchema = z
  .string()
  .meta({
    description: 'ID of the associated Identity Verification attempt.',
    examples: ['idv_52xR9LKo77r1Np'],
  })

export type IdentityVerificationID = z.infer<typeof IdentityVerificationIDSchema>

export const POBoxStatusSchema = z
  .enum(['yes', 'no', 'no_data'])
  .meta({
    description:
      'Field describing whether the associated address is a post office box. Will be `yes` when a P.O. box is detected, `no` when Plaid confirmed the address is not a P.O. box, and `no_data` when Plaid was not able to determine if the address is a P.O. box.',
    examples: ['yes'],
  })

export type POBoxStatus = z.infer<typeof POBoxStatusSchema>

export const KYCCheckAddressSummarySchema = z
  .object({
    po_box: POBoxStatusSchema,
    summary: MatchSummaryCodeSchema,
    type: AddressPurposeLabelSchema,
  })
  .meta({ description: 'Result summary object specifying how the `address` field matched.' })

export type KYCCheckAddressSummary = z.infer<typeof KYCCheckAddressSummarySchema>

export const KYCCheckDateOfBirthSummarySchema = z
  .object({ summary: MatchSummaryCodeSchema })
  .meta({ description: 'Result summary object specifying how the `date_of_birth` field matched.' })

export type KYCCheckDateOfBirthSummary = z.infer<typeof KYCCheckDateOfBirthSummarySchema>

export const KYCCheckIDNumberSummarySchema = z
  .object({ summary: MatchSummaryCodeSchema })
  .meta({ description: 'Result summary object specifying how the `id_number` field matched.' })

export type KYCCheckIDNumberSummary = z.infer<typeof KYCCheckIDNumberSummarySchema>

export const KYCCheckNameSummarySchema = z
  .object({ summary: MatchSummaryCodeSchema })
  .meta({ description: 'Result summary object specifying how the `name` field matched.' })

export type KYCCheckNameSummary = z.infer<typeof KYCCheckNameSummarySchema>

export const KYCCheckPhoneSummarySchema = z
  .object({ summary: MatchSummaryCodeSchema })
  .meta({ description: 'Result summary object specifying how the `phone` field matched.' })

export type KYCCheckPhoneSummary = z.infer<typeof KYCCheckPhoneSummarySchema>

export const KYCCheckDetailsSchema = z
  .object({
    address: KYCCheckAddressSummarySchema,
    date_of_birth: KYCCheckDateOfBirthSummarySchema,
    id_number: KYCCheckIDNumberSummarySchema,
    name: KYCCheckNameSummarySchema,
    phone_number: KYCCheckPhoneSummarySchema,
    status: z
      .string()
      .meta({
        description:
          "The outcome status for the associated Identity Verification attempt's `kyc_check` step. This field will always have the same value as `steps.kyc_check`.",
        examples: ['success'],
      }),
  })
  .nullable()
  .meta({
    description:
      'Additional information for the `kyc_check` step. This field will be `null` unless `steps.kyc_check` has reached a terminal state of either `success` or `failed`.',
  })

export type KYCCheckDetails = z.infer<typeof KYCCheckDetailsSchema>

export const PreviousIdentityVerificationAttemptIDSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The ID for the Identity Verification preceding this session. This field will only be filled if the current Identity Verification is a retry of a previous attempt.',
    examples: ['idv_42cF1MNo42r9Xj'],
  })

export type PreviousIdentityVerificationAttemptID = z.infer<
  typeof PreviousIdentityVerificationAttemptIDSchema
>

export const ShareableURLSchema = z
  .string()
  .nullable()
  .meta({
    description: 'A shareable URL that can be sent directly to the user to complete verification',
    examples: [
      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
    ],
  })

export type ShareableURL = z.infer<typeof ShareableURLSchema>

export const IdentityVerificationStatusSchema = z
  .enum(['active', 'success', 'failed', 'expired', 'canceled', 'pending_review'])
  .meta({
    description:
      'The status of this Identity Verification attempt.\n\n\n`active` - The Identity Verification attempt is incomplete. The user may have completed part of the session, but has neither failed or passed.\n\n`success` - The Identity Verification attempt has completed, passing all steps defined to the associated Identity Verification template\n\n`failed` - The user failed one or more steps in the session and was told to contact support.\n\n`expired` - The Identity Verification attempt was active for a long period of time without being completed and was automatically marked as expired. Note that sessions currently do not expire. Automatic expiration is expected to be enabled in the future.\n\n`canceled` - The Identity Verification attempt was canceled, either via the dashboard by a user, or via API. The user may have completed part of the session, but has neither failed or passed.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.',
    examples: ['success'],
  })

export type IdentityVerificationStatus = z.infer<typeof IdentityVerificationStatusSchema>

export const IdentityVerificationStepStatusSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The status of a step in the identity verification process.',
    examples: ['success'],
  })

export type IdentityVerificationStepStatus = z.infer<typeof IdentityVerificationStepStatusSchema>

export const IdentityVerificationStepSummarySchema = z
  .object({
    accept_tos: IdentityVerificationStepStatusSchema,
    documentary_verification: IdentityVerificationStepStatusSchema,
    kyc_check: IdentityVerificationStepStatusSchema,
    risk_check: IdentityVerificationStepStatusSchema,
    selfie_check: IdentityVerificationStepStatusSchema,
    verify_sms: IdentityVerificationStepStatusSchema,
    watchlist_screening: IdentityVerificationStepStatusSchema,
  })
  .meta({
    description:
      "Each step will be one of the following values:\n\n\n`active` - This step is the user's current step. They are either in the process of completing this step, or they recently closed their Identity Verification attempt while in the middle of this step. Only one step will be marked as `active` at any given point.\n\n`success` - The Identity Verification attempt has completed this step.\n\n`failed` - The user failed this step. This can either call the user to fail the session as a whole, or cause them to fallback to another step depending on how the Identity Verification template is configured. A failed step does not imply a failed session.\n\n`waiting_for_prerequisite` - The user needs to complete another step first, before they progress to this step. This step may never run, depending on if the user fails an earlier step or if the step is only run as a fallback.\n\n`not_applicable` - This step will not be run for this session.\n\n`skipped` - The retry instructions that created this Identity Verification attempt specified that this step should be skipped.\n\n`expired` - This step had not yet been completed when the Identity Verification attempt as a whole expired.\n\n`canceled` - The Identity Verification attempt was canceled before the user completed this step.\n\n`pending_review` - The Identity Verification attempt template was configured to perform a screening that had one or more hits needing review.\n\n`manually_approved` - The step was manually overridden to pass by a team member in the dashboard.\n\n`manually_rejected` - The step was manually overridden to fail by a team member in the dashboard.",
  })

export type IdentityVerificationStepSummary = z.infer<typeof IdentityVerificationStepSummarySchema>

export const IdentityVerificationTemplateIDSchema = z
  .string()
  .meta({
    description: 'ID of the associated Identity Verification template.',
    examples: ['idvtmp_4FrXJvfQU3zGUR'],
  })

export type IdentityVerificationTemplateID = z.infer<typeof IdentityVerificationTemplateIDSchema>

export const IdentityVerificationTemplateVersionSchema = z
  .number()
  .meta({ description: 'Version of the associated Identity Verification template.', examples: [2] })

export type IdentityVerificationTemplateVersion = z.infer<
  typeof IdentityVerificationTemplateVersionSchema
>

export const IdentityVerificationTemplateReferenceSchema = z
  .object({
    id: IdentityVerificationTemplateIDSchema,
    version: IdentityVerificationTemplateVersionSchema,
  })
  .meta({
    description:
      'The resource ID and version number of the template configuring the behavior of a given identity verification.',
  })

export type IdentityVerificationTemplateReference = z.infer<
  typeof IdentityVerificationTemplateReferenceSchema
>

export const PostalCodeNullableSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
    examples: ['46001'],
  })

export type PostalCodeNullable = z.infer<typeof PostalCodeNullableSchema>

export const StreetNullableSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
    examples: ['123 Main St.'],
  })

export type StreetNullable = z.infer<typeof StreetNullableSchema>

export const Street2Schema = z
  .string()
  .nullable()
  .meta({
    description: 'Extra street information, like an apartment or suite number.',
    examples: ['Unit 42'],
  })

export type Street2 = z.infer<typeof Street2Schema>

export const IdentityVerificationUserAddressSchema = z
  .object({
    city: CityNullableSchema,
    country: GenericCountryCodeSchema,
    postal_code: PostalCodeNullableSchema,
    region: RegionNullableSchema,
    street: StreetNullableSchema,
    street2: Street2Schema,
  })
  .nullable()
  .meta({
    description:
      "Even if an address has been collected, some fields may be null depending on the region's addressing system. For example:\n\nAddresses from the United Kingdom will not include a region\n\nAddresses from Hong Kong will not include postal code",
  })

export type IdentityVerificationUserAddress = z.infer<typeof IdentityVerificationUserAddressSchema>

export const UserIDNumberSchema = z
  .object({ type: IDNumberTypeSchema, value: IDNumberValueSchema })
  .nullable()
  .meta({
    description:
      'ID number submitted by the user, currently used only for the Identity Verification product. If the user has not submitted this data yet, this field will be `null`. Otherwise, both fields are guaranteed to be filled.',
  })

export type UserIDNumber = z.infer<typeof UserIDNumberSchema>

export const UserNameSchema = z
  .object({ family_name: FamilyNameFieldSchema, given_name: GivenNameFieldSchema })
  .nullable()
  .meta({
    description:
      'The full name provided by the user. If the user has not submitted their name, this field will be null. Otherwise, both fields are guaranteed to be filled.',
  })

export type UserName = z.infer<typeof UserNameSchema>

export const IdentityVerificationUserPhoneNumberSchema = z
  .string()
  .nullable()
  .meta({ description: 'A phone number in E.164 format.', examples: ['+19876543212'] })

export type IdentityVerificationUserPhoneNumber = z.infer<
  typeof IdentityVerificationUserPhoneNumberSchema
>

export const IdentityVerificationUserDataSchema = z
  .object({
    address: IdentityVerificationUserAddressSchema,
    date_of_birth: ISO8601DateNullableSchema,
    email_address: EmailAddressNullableSchema,
    id_number: UserIDNumberSchema,
    ip_address: IPAddressSchema,
    name: UserNameSchema,
    phone_number: IdentityVerificationUserPhoneNumberSchema.exactOptional(),
  })
  .meta({
    description:
      'The identity data that was either collected from the user or provided via API in order to perform an identity verification.',
  })

export type IdentityVerificationUserData = z.infer<typeof IdentityVerificationUserDataSchema>

export const WatchlistScreeningIndividualIDNullableSchema = z
  .string()
  .nullable()
  .meta({ description: 'ID of the associated screening.', examples: ['scr_52xR9LKo77r1Np'] })

export type WatchlistScreeningIndividualIDNullable = z.infer<
  typeof WatchlistScreeningIndividualIDNullableSchema
>

export const IdentityVerificationSchema = z
  .looseObject({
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
  })
  .meta({
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  })

export type IdentityVerification = z.infer<typeof IdentityVerificationSchema>

export const IdentityVerificationConsentSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      "A flag specifying whether the end user has already agreed to a privacy policy specifying that their data will be shared with Plaid for verification purposes.\n\nIf `gave_consent` is set to `true`, the `accept_tos` step will be marked as `skipped` and the end user's session will start at the next step requirement.",
    examples: [true],
  })

export type IdentityVerificationConsent = z.infer<typeof IdentityVerificationConsentSchema>

export const PostalCodeSchema = z
  .string()
  .meta({
    description:
      'The postal code for the associated address. Between 2 and 10 alphanumeric characters. For US-based addresses this must be 5 numeric digits.',
    examples: ['46001'],
  })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const RegionSchema = z
  .string()
  .meta({
    description:
      'An ISO 3166-2 subdivision code. Related terms would be "state", "province", "prefecture", "zone", "subdivision", etc.',
    examples: ['IN'],
  })

export type Region = z.infer<typeof RegionSchema>

export const StreetSchema = z
  .string()
  .meta({
    description:
      'The primary street portion of an address. If the user has submitted their address, this field will always be filled.',
    examples: ['123 Main St.'],
  })

export type Street = z.infer<typeof StreetSchema>

export const UserAddressSchema = z
  .object({
    city: CitySchema,
    country: GenericCountryCodeSchema,
    postal_code: PostalCodeSchema,
    region: RegionSchema,
    street: StreetSchema,
    street2: Street2Schema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Home address for the user.' })

export type UserAddress = z.infer<typeof UserAddressSchema>

export const IdentityVerificationRequestUserSchema = z
  .object({
    address: UserAddressSchema.exactOptional(),
    client_user_id: ClientUserIDSchema,
    date_of_birth: ISO8601DateSchema.exactOptional(),
    email_address: EmailAddressSchema.exactOptional(),
    id_number: UserIDNumberSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
    phone_number: IdentityVerificationUserPhoneNumberSchema.exactOptional(),
  })
  .meta({
    description:
      'User information collected outside of Link, most likely via your own onboarding process.\n\nEach of the following identity fields are optional:\n\n`email_address`\n\n`phone_number`\n\n`date_of_birth`\n\n`name`\n\n`address`\n\n`id_number`\n\nSpecifically, these fields are optional in that they can either be fully provided (satisfying every required field in their subschema) or omitted from the request entirely by not providing the key or value.\nProviding these fields via the API will result in Link skipping the data collection process for the associated user. All verification steps enabled in the associated Identity Verification Template will still be run. Verification steps will either be run immediately, or once the user completes the `accept_tos` step, depending on the value provided to the `gave_consent` field.',
  })

export type IdentityVerificationRequestUser = z.infer<typeof IdentityVerificationRequestUserSchema>

export const IdentityVerificationCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    gave_consent: IdentityVerificationConsentSchema,
    is_idempotent: IdempotencyFlagSchema.exactOptional(),
    is_shareable: z
      .boolean()
      .meta({
        description:
          'A flag specifying whether you would like Plaid to expose a shareable URL for the verification being created.',
        examples: [true],
      }),
    secret: APISecretSchema.exactOptional(),
    template_id: IdentityVerificationTemplateIDSchema,
    user: IdentityVerificationRequestUserSchema,
  })
  .meta({ description: "Request schema for '/identity_verification/create'" })

export type IdentityVerificationCreateRequest = z.infer<
  typeof IdentityVerificationCreateRequestSchema
>

export const IdentityVerificationCreateResponseSchema = z
  .looseObject({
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
  })
  .meta({
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  })

export type IdentityVerificationCreateResponse = z.infer<
  typeof IdentityVerificationCreateResponseSchema
>

export const IdentityVerificationGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    identity_verification_id: IdentityVerificationIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for fetching an identity verification' })

export type IdentityVerificationGetRequest = z.infer<typeof IdentityVerificationGetRequestSchema>

export const IdentityVerificationGetResponseSchema = z
  .looseObject({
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
  })
  .meta({
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  })

export type IdentityVerificationGetResponse = z.infer<typeof IdentityVerificationGetResponseSchema>

export const IdentityVerificationListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema,
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    template_id: IdentityVerificationTemplateIDSchema,
  })
  .meta({ description: 'Request input for listing identity verifications' })

export type IdentityVerificationListRequest = z.infer<typeof IdentityVerificationListRequestSchema>

export const IdentityVerificationListResponseSchema = z
  .looseObject({
    identity_verifications: z
      .array(IdentityVerificationSchema)
      .meta({ description: 'List of Plaid sessions' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of Plaid sessions.' })

export type IdentityVerificationListResponse = z.infer<
  typeof IdentityVerificationListResponseSchema
>

export const IdentityVerificationRetriedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: z
      .string()
      .meta({ description: 'The ID of the associated Identity Verification attempt.' }),
    webhook_code: z.string().meta({ description: '`RETRIED`' }),
    webhook_type: z.string().meta({ description: '`IDENTITY_VERIFICATION`' }),
  })
  .meta({
    description:
      'Fired when identity verification has been retried, which can be triggered via the dashboard or the API.',
  })

export type IdentityVerificationRetriedWebhook = z.infer<
  typeof IdentityVerificationRetriedWebhookSchema
>

export const IdentityVerificationRetryRequestStepsObjectSchema = z
  .object({
    documentary_verification: z
      .boolean()
      .meta({
        description:
          'A boolean field specifying whether the new session should require or skip the `documentary_verification` step.',
      }),
    kyc_check: z
      .boolean()
      .meta({
        description:
          'A boolean field specifying whether the new session should require or skip the `kyc_check` step.',
      }),
    selfie_check: z
      .boolean()
      .meta({
        description:
          'A boolean field specifying whether the new session should require or skip the `selfie_check` step.',
      }),
    verify_sms: z
      .boolean()
      .meta({
        description:
          'A boolean field specifying whether the new session should require or skip the `verify_sms` step.',
      }),
  })
  .nullable()
  .meta({
    description:
      'Instructions for the `custom` retry strategy specifying which steps should be required or skipped.\n\n\nNote:\n\n\nThis field must be provided when the retry strategy is `custom` and must be omitted otherwise.\n\nCustom retries override settings in your Plaid Template. For example, if your Plaid Template has `verify_sms` disabled, a custom retry with `verify_sms` enabled will still require the step.\n\nThe `selfie_check` step is currently not supported on the sandbox server. Sandbox requests will silently disable the `selfie_check` step when provided.',
  })

export type IdentityVerificationRetryRequestStepsObject = z.infer<
  typeof IdentityVerificationRetryRequestStepsObjectSchema
>

export const StrategySchema = z
  .enum(['reset', 'incomplete', 'infer', 'custom'])
  .meta({
    description:
      "An instruction specifying what steps the new Identity Verification attempt should require the user to complete:\n\n\n`reset` - Restart the user at the beginning of the session, regardless of whether they successfully completed part of their previous session.\n\n`incomplete` - Start the new session at the step that the user failed in the previous session, skipping steps that have already been successfully completed.\n\n`infer` - If the most recent Identity Verification attempt associated with the given `client_user_id` has a status of `failed` or `expired`, retry using the `incomplete` strategy. Otherwise, use the `reset` strategy.\n\n`custom` - Start the new session with a custom configuration, specified by the value of the `steps` field\n\nNote:\n\nThe `incomplete` strategy cannot be applied if the session's failing step is `screening` or `risk_check`.\n\nThe `infer` strategy cannot be applied if the session's status is still `active`",
  })

export type Strategy = z.infer<typeof StrategySchema>

export const IdentityVerificationRetryRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema,
    secret: APISecretSchema.exactOptional(),
    steps: IdentityVerificationRetryRequestStepsObjectSchema.exactOptional(),
    strategy: StrategySchema,
    template_id: IdentityVerificationTemplateIDSchema,
  })
  .meta({ description: 'Request input for retrying an identity verification attempt' })

export type IdentityVerificationRetryRequest = z.infer<
  typeof IdentityVerificationRetryRequestSchema
>

export const IdentityVerificationRetryResponseSchema = z
  .looseObject({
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
  })
  .meta({
    description:
      "A identity verification attempt represents a customer's attempt to verify their identity, reflecting the required steps for completing the session, the results for each step, and information collected in the process.",
  })

export type IdentityVerificationRetryResponse = z.infer<
  typeof IdentityVerificationRetryResponseSchema
>

export const IdentityVerificationStatusUpdatedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: z
      .string()
      .meta({ description: 'The ID of the associated Identity Verification attempt.' }),
    webhook_code: z.string().meta({ description: '`STATUS_UPDATED`' }),
    webhook_type: z.string().meta({ description: '`IDENTITY_VERIFICATION`' }),
  })
  .meta({
    description:
      'Fired when the status of an identity verification has been updated, which can be triggered via the dashboard or the API.',
  })

export type IdentityVerificationStatusUpdatedWebhook = z.infer<
  typeof IdentityVerificationStatusUpdatedWebhookSchema
>

export const IdentityVerificationStepUpdatedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    identity_verification_id: z
      .string()
      .meta({ description: 'The ID of the associated Identity Verification attempt.' }),
    webhook_code: z.string().meta({ description: '`STEP_UPDATED`' }),
    webhook_type: z.string().meta({ description: '`IDENTITY_VERIFICATION`' }),
  })
  .meta({
    description:
      'Fired when an end user has completed a step of the Identity Verification process.',
  })

export type IdentityVerificationStepUpdatedWebhook = z.infer<
  typeof IdentityVerificationStepUpdatedWebhookSchema
>

export const IncomeBreakdownTypeSchema = z
  .enum(['bonus', 'overtime', 'regular'])
  .nullable()
  .meta({
    description:
      'The type of income. Possible values include:\n  `"regular"`: regular income\n  `"overtime"`: overtime income\n  `"bonus"`: bonus income',
  })

export type IncomeBreakdownType = z.infer<typeof IncomeBreakdownTypeSchema>

export const IncomeBreakdownSchema = z
  .looseObject({
    hours: z
      .number()
      .nullable()
      .meta({ description: 'The number of hours logged for this income for this pay period.' }),
    rate: z
      .number()
      .nullable()
      .meta({ description: 'The hourly rate at which the income is paid.' }),
    total: z.number().nullable().meta({ description: 'The total pay for this pay period.' }),
    type: IncomeBreakdownTypeSchema,
  })
  .meta({
    description: 'An object representing a breakdown of the different income types on the paystub.',
    deprecated: true,
  })

export type IncomeBreakdown = z.infer<typeof IncomeBreakdownSchema>

export const PaystubOverrideEmployeeAddressSchema = z
  .object({
    city: z.string().meta({ description: 'The full city name.' }).exactOptional(),
    country: z.string().meta({ description: 'The country of the address.' }).exactOptional(),
    postal_code: z.string().meta({ description: '5 digit postal code.' }).exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region or state\nExample: `"NC"`' })
      .exactOptional(),
    street: z
      .string()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' })
      .exactOptional(),
  })
  .meta({ description: 'The address of the employee.' })

export type PaystubOverrideEmployeeAddress = z.infer<typeof PaystubOverrideEmployeeAddressSchema>

export const PaystubOverrideEmployeeSchema = z
  .object({
    address: PaystubOverrideEmployeeAddressSchema.exactOptional(),
    name: z.string().meta({ description: 'The name of the employee.' }).exactOptional(),
  })
  .meta({ description: 'The employee on the paystub.' })

export type PaystubOverrideEmployee = z.infer<typeof PaystubOverrideEmployeeSchema>

export const PaystubOverrideEmployerSchema = z
  .object({ name: z.string().meta({ description: 'The name of the employer.' }).exactOptional() })
  .meta({ description: 'The employer on the paystub.' })

export type PaystubOverrideEmployer = z.infer<typeof PaystubOverrideEmployerSchema>

export const PayPeriodDetailsSchema = z
  .looseObject({
    check_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount of the paycheck.' })
      .exactOptional(),
    distribution_breakdown: z.array(DistributionBreakdownSchema).exactOptional(),
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The pay period end date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
      })
      .exactOptional(),
    gross_earnings: z
      .number()
      .nullable()
      .meta({ description: 'Total earnings before tax/deductions.' })
      .exactOptional(),
    pay_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      })
      .exactOptional(),
    pay_day: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the paystub was issued, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
        deprecated: true,
      })
      .exactOptional(),
    pay_frequency: z
      .enum([
        'PAY_FREQUENCY_UNKNOWN',
        'PAY_FREQUENCY_WEEKLY',
        'PAY_FREQUENCY_BIWEEKLY',
        'PAY_FREQUENCY_SEMIMONTHLY',
        'PAY_FREQUENCY_MONTHLY',
      ])
      .nullable()
      .meta({ description: 'The frequency at which an individual is paid.' })
      .exactOptional(),
    start_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The pay period start date, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format: "yyyy-mm-dd".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details about the pay period.' })

export type PayPeriodDetails = z.infer<typeof PayPeriodDetailsSchema>

export const PaystubOverrideSchema = z
  .object({
    employee: PaystubOverrideEmployeeSchema.exactOptional(),
    employer: PaystubOverrideEmployerSchema.exactOptional(),
    income_breakdown: z.array(IncomeBreakdownSchema).exactOptional(),
    pay_period_details: PayPeriodDetailsSchema.exactOptional(),
  })
  .meta({ description: 'An object representing data from a paystub.' })

export type PaystubOverride = z.infer<typeof PaystubOverrideSchema>

export const IncomeOverrideSchema = z
  .object({
    paystubs: z
      .array(PaystubOverrideSchema)
      .meta({ description: 'A list of paystubs associated with the account.' })
      .exactOptional(),
  })
  .meta({ description: 'Specify payroll data on the account.' })

export type IncomeOverride = z.infer<typeof IncomeOverrideSchema>

export const PayFrequencyValueSchema = z
  .union([
    z.literal('monthly'),
    z.literal('semimonthly'),
    z.literal('weekly'),
    z.literal('biweekly'),
    z.literal('unknown'),
    z.literal(null),
  ])
  .meta({ description: 'The frequency of the pay period.' })

export type PayFrequencyValue = z.infer<typeof PayFrequencyValueSchema>

export const PayFrequencySchema = z
  .looseObject({ value: PayFrequencyValueSchema, verification_status: VerificationStatusSchema })
  .nullable()
  .meta({ description: 'The frequency of the pay period.' })

export type PayFrequency = z.infer<typeof PayFrequencySchema>

export const IncomeSummaryFieldNumberSchema = z
  .looseObject({
    value: z.number().meta({ description: 'The value of the field.' }),
    verification_status: VerificationStatusSchema,
  })
  .nullable()
  .meta({ description: 'Field number for income summary' })

export type IncomeSummaryFieldNumber = z.infer<typeof IncomeSummaryFieldNumberSchema>

export const ProjectedIncomeSummaryFieldNumberSchema = z
  .intersection(
    IncomeSummaryFieldNumberSchema,
    z
      .any()
      .meta({
        description:
          "The employee's estimated annual salary, as derived from information reported on the paystub.",
      }),
  )
  .meta({
    description:
      "The employee's estimated annual salary, as derived from information reported on the paystub.",
  })

export type ProjectedIncomeSummaryFieldNumber = z.infer<
  typeof ProjectedIncomeSummaryFieldNumberSchema
>

export const TransactionDataSchema = z
  .looseObject({
    account_id: z.string().meta({ description: "A unique identifier for the end user's account." }),
    amount: z.number().meta({ description: 'The amount of the transaction.' }),
    date: z.iso
      .date()
      .meta({
        description:
          'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ("yyyy-mm-dd").',
      }),
    description: z.string().meta({ description: 'The description of the transaction.' }),
    transaction_id: z.string().meta({ description: 'A unique identifier for the transaction.' }),
  })
  .nullable()
  .meta({
    description:
      "Information about the matched direct deposit transaction used to verify a user's payroll information.",
  })

export type TransactionData = z.infer<typeof TransactionDataSchema>

export const YTDGrossIncomeSummaryFieldNumberSchema = z
  .intersection(
    IncomeSummaryFieldNumberSchema,
    z.any().meta({ description: 'Year-to-date pre-tax earnings, as reported on the paystub.' }),
  )
  .meta({ description: 'Year-to-date pre-tax earnings, as reported on the paystub.' })

export type YTDGrossIncomeSummaryFieldNumber = z.infer<
  typeof YTDGrossIncomeSummaryFieldNumberSchema
>

export const YTDNetIncomeSummaryFieldNumberSchema = z
  .intersection(
    IncomeSummaryFieldNumberSchema,
    z
      .any()
      .meta({
        description:
          'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
      }),
  )
  .meta({
    description:
      'Year-to-date earnings after any tax withholdings, benefit payments or deductions, as reported on the paystub.',
  })

export type YTDNetIncomeSummaryFieldNumber = z.infer<typeof YTDNetIncomeSummaryFieldNumberSchema>

export const IncomeSummarySchema = z
  .looseObject({
    employee_name: EmployeeIncomeSummaryFieldStringSchema,
    employer_name: EmployerIncomeSummaryFieldStringSchema,
    pay_frequency: PayFrequencySchema,
    projected_wage: ProjectedIncomeSummaryFieldNumberSchema,
    verified_transaction: TransactionDataSchema,
    ytd_gross_income: YTDGrossIncomeSummaryFieldNumberSchema,
    ytd_net_income: YTDNetIncomeSummaryFieldNumberSchema,
  })
  .meta({
    description:
      'The verified fields from a paystub verification. All fields are provided as reported on the paystub.',
  })

export type IncomeSummary = z.infer<typeof IncomeSummarySchema>

export const IncomeVerificationCreateRequestOptionsSchema = z
  .object({
    access_tokens: z
      .array(AccessTokenSchema)
      .meta({
        description:
          "An array of access tokens corresponding to the Items that will be cross-referenced with the product data. Plaid will attempt to correlate transaction history from these Items with data from the user's paystub, such as date and amount. The `verification` status of the paystub as returned by `/income/verification/paystubs/get` will indicate if the verification status was successful, or, if not, why it failed. If the `transactions` product was not initialized for the Items during Link, it will be initialized after this Link session.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Optional arguments for `/income/verification/create`' })

export type IncomeVerificationCreateRequestOptions = z.infer<
  typeof IncomeVerificationCreateRequestOptionsSchema
>

export const IncomeVerificationCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    options: IncomeVerificationCreateRequestOptionsSchema.exactOptional(),
    precheck_id: z
      .string()
      .meta({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    webhook: z
      .string()
      .meta({
        description:
          'The URL endpoint to which Plaid should send webhooks related to the progress of the income verification process.',
      }),
  })
  .meta({
    description:
      'IncomeVerificationCreateRequest defines the request schema for `/income/verification/create`',
  })

export type IncomeVerificationCreateRequest = z.infer<typeof IncomeVerificationCreateRequestSchema>

export const IncomeVerificationCreateResponseSchema = z
  .looseObject({
    income_verification_id: z
      .string()
      .meta({
        description:
          'ID of the verification. This ID is persisted throughout the lifetime of the verification.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'IncomeVerificationCreateResponse defines the response schema for `/income/verification/create`.',
  })

export type IncomeVerificationCreateResponse = z.infer<
  typeof IncomeVerificationCreateResponseSchema
>

export const IncomeVerificationDocumentsDownloadRequestSchema = z
  .object({
    access_token: AccessTokenNullableSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    document_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The document ID to download. If passed, a single document will be returned in the resulting zip file, rather than all document',
      })
      .exactOptional(),
    income_verification_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the verification.', deprecated: true })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'IncomeVerificationDocumentsDownloadRequest defines the request schema for `/income/verification/documents/download`.',
  })

export type IncomeVerificationDocumentsDownloadRequest = z.infer<
  typeof IncomeVerificationDocumentsDownloadRequestSchema
>

export const IncomeVerificationPayrollFlowTypeSchema = z
  .enum(['payroll_digital_income', 'payroll_document_income'])
  .meta({ description: 'Flow types to retrieve payroll income data' })

export type IncomeVerificationPayrollFlowType = z.infer<
  typeof IncomeVerificationPayrollFlowTypeSchema
>

export const IncomeVerificationPaystubsGetRequestSchema = z
  .object({
    access_token: AccessTokenNullableSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    income_verification_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the verification for which to get paystub information.',
        deprecated: true,
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'IncomeVerificationPaystubsGetRequest defines the request schema for `/income/verification/paystubs/get`.',
  })

export type IncomeVerificationPaystubsGetRequest = z.infer<
  typeof IncomeVerificationPaystubsGetRequestSchema
>

export const PaystubEmployerSchema = z
  .looseObject({
    address: PaystubAddressSchema.exactOptional(),
    name: z.string().nullable().meta({ description: 'The name of the employer on the paystub.' }),
  })
  .meta({ description: 'Information about the employer on the paystub' })

export type PaystubEmployer = z.infer<typeof PaystubEmployerSchema>

export const NetPaySchema = z
  .looseObject({
    current_amount: z
      .number()
      .nullable()
      .meta({ description: 'Raw amount of the net pay for the pay period' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the net pay' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the net pay. Always `null` if `unofficial_currency_code` is non-null.',
      })
      .exactOptional(),
    total: TotalSchema.exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the net pay. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    ytd_amount: z
      .number()
      .nullable()
      .meta({ description: 'The year-to-date amount of the net pay' })
      .exactOptional(),
  })
  .meta({
    description: 'An object representing information about the net pay amount on the paystub.',
  })

export type NetPay = z.infer<typeof NetPaySchema>

export const PaystubPayFrequencySchema = z
  .enum(['MONTHLY', 'BI-WEEKLY', 'WEEKLY', 'SEMI-MONTHLY'])
  .nullable()
  .meta({
    description:
      'The frequency at which the employee is paid. Possible values: `MONTHLY`, `BI-WEEKLY`, `WEEKLY`, `SEMI-MONTHLY`.',
  })

export type PaystubPayFrequency = z.infer<typeof PaystubPayFrequencySchema>

export const PaystubDetailsSchema = z
  .looseObject({
    pay_date: z.iso
      .date()
      .nullable()
      .meta({ description: "Pay date on the paystub in the 'YYYY-MM-DD' format." })
      .exactOptional(),
    pay_frequency: PaystubPayFrequencySchema.exactOptional(),
    pay_period_end_date: z.iso
      .date()
      .nullable()
      .meta({
        description: "Ending date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
      })
      .exactOptional(),
    pay_period_start_date: z.iso
      .date()
      .nullable()
      .meta({
        description: "Beginning date of the pay period on the paystub in the 'YYYY-MM-DD' format.",
      })
      .exactOptional(),
    paystub_provider: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the payroll provider that generated the paystub, e.g. ADP',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An object representing details that can be found on the paystub.',
    deprecated: true,
  })

export type PaystubDetails = z.infer<typeof PaystubDetailsSchema>

export const PaystubYTDDetailsSchema = z
  .looseObject({
    gross_earnings: z
      .number()
      .nullable()
      .meta({ description: 'Year-to-date gross earnings.' })
      .exactOptional(),
    net_earnings: z
      .number()
      .nullable()
      .meta({ description: 'Year-to-date net (take home) earnings.' })
      .exactOptional(),
  })
  .meta({
    description: 'The amount of income earned year to date, as based on paystub data.',
    deprecated: true,
  })

export type PaystubYTDDetails = z.infer<typeof PaystubYTDDetailsSchema>

export const PaystubSchema = z
  .looseObject({
    deductions: DeductionsSchema,
    doc_id: z
      .string()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' }),
    earnings: EarningsSchema,
    employee: EmployeeSchema,
    employer: PaystubEmployerSchema,
    employment_details: EmploymentDetailsSchema.exactOptional(),
    income_breakdown: z.array(IncomeBreakdownSchema).meta({ deprecated: true }).exactOptional(),
    net_pay: NetPaySchema,
    pay_period_details: PayPeriodDetailsSchema,
    paystub_details: PaystubDetailsSchema.exactOptional(),
    ytd_earnings: PaystubYTDDetailsSchema.exactOptional(),
  })
  .meta({ description: "An object representing data extracted from the end user's paystub." })

export type Paystub = z.infer<typeof PaystubSchema>

export const IncomeVerificationPaystubsGetResponseSchema = z
  .looseObject({
    document_metadata: z
      .array(DocumentMetadataSchema)
      .meta({ description: 'Metadata for an income document.' })
      .exactOptional(),
    error: PlaidErrorSchema.exactOptional(),
    paystubs: z.array(PaystubSchema),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'IncomeVerificationPaystubsGetResponse defines the response schema for `/income/verification/paystubs/get`.',
  })

export type IncomeVerificationPaystubsGetResponse = z.infer<
  typeof IncomeVerificationPaystubsGetResponseSchema
>

export const SignalAddressDataSchema = z
  .looseObject({
    city: z.string().meta({ description: 'The full city name' }).exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'The ISO 3166-1 alpha-2 country code' })
      .exactOptional(),
    postal_code: z.string().nullable().meta({ description: 'The postal code' }).exactOptional(),
    region: z
      .string()
      .nullable()
      .meta({ description: 'The region or state\nExample: `"NC"`' })
      .exactOptional(),
    street: z
      .string()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Data about the components comprising an address.' })

export type SignalAddressData = z.infer<typeof SignalAddressDataSchema>

export const IncomeVerificationPrecheckUserSchema = z
  .object({
    email_address: z
      .string()
      .nullable()
      .meta({ description: "The user's email address" })
      .exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ description: "The user's first name" })
      .exactOptional(),
    home_address: SignalAddressDataSchema.exactOptional(),
    last_name: z.string().nullable().meta({ description: "The user's last name" }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information about the user whose eligibility is being evaluated.' })

export type IncomeVerificationPrecheckUser = z.infer<typeof IncomeVerificationPrecheckUserSchema>

export const IncomeVerificationPrecheckRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    employer: IncomeVerificationPrecheckEmployerSchema.exactOptional(),
    payroll_institution: IncomeVerificationPrecheckPayrollInstitutionSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transactions_access_token: AccessTokenNullableSchema.meta({ deprecated: true }).exactOptional(),
    transactions_access_tokens: z
      .array(AccessTokenSchema)
      .meta({
        description:
          'An array of access tokens corresponding to Items belonging to the user whose eligibility is being checked. Note that if the Items specified here are not already initialized with `transactions`, providing them in this field will cause these Items to be initialized with (and billed for) the Transactions product.',
      })
      .exactOptional(),
    us_military_info: IncomeVerificationPrecheckMilitaryInfoSchema.exactOptional(),
    user: IncomeVerificationPrecheckUserSchema.exactOptional(),
  })
  .meta({
    description:
      'IncomeVerificationPrecheckRequest defines the request schema for `/income/verification/precheck`',
  })

export type IncomeVerificationPrecheckRequest = z.infer<
  typeof IncomeVerificationPrecheckRequestSchema
>

export const IncomeVerificationPrecheckResponseSchema = z
  .looseObject({
    confidence: IncomeVerificationPrecheckConfidenceSchema,
    precheck_id: z
      .string()
      .meta({
        description:
          'ID of the precheck. Provide this value when calling `/link/token/create` in order to optimize Link conversion.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'IncomeVerificationPrecheckResponse defines the response schema for `/income/verification/precheck`.',
  })

export type IncomeVerificationPrecheckResponse = z.infer<
  typeof IncomeVerificationPrecheckResponseSchema
>

export const IncomeVerificationSourceTypeSchema = z
  .enum(['bank', 'payroll'])
  .meta({ description: 'The types of source income data that users should be able to share' })

export type IncomeVerificationSourceType = z.infer<typeof IncomeVerificationSourceTypeSchema>

export const UserIdSchema = z
  .string()
  .meta({
    description: 'The Plaid `user_id` of the User associated with this webhook, warning, or error.',
  })

export type UserId = z.infer<typeof UserIdSchema>

export const IncomeVerificationStatusWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    item_id: z.string().meta({ description: 'The Item ID associated with the verification.' }),
    user_id: UserIdSchema.exactOptional(),
    verification_status: z
      .string()
      .meta({
        description:
          '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
      }),
    webhook_code: z.string().meta({ description: '`INCOME_VERIFICATION`' }),
    webhook_type: z.string().meta({ description: '`"INCOME"`' }),
  })
  .meta({
    description:
      'Fired when the status of an income verification instance has changed. It will typically take several minutes for this webhook to fire after the end user has uploaded their documents in the Document Income flow.',
  })

export type IncomeVerificationStatusWebhook = z.infer<typeof IncomeVerificationStatusWebhookSchema>

export const IncomeVerificationTaxformsGetRequestSchema = z
  .looseObject({
    access_token: AccessTokenNullableSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    income_verification_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the verification.', deprecated: true })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'IncomeVerificationTaxformsGetRequest defines the request schema for `/income/verification/taxforms/get`',
  })

export type IncomeVerificationTaxformsGetRequest = z.infer<
  typeof IncomeVerificationTaxformsGetRequestSchema
>

export const W2Schema = z
  .looseObject({
    allocated_tips: z.string().nullable().meta({ description: 'Allocated tips.' }).exactOptional(),
    box_12: z.array(W2Box12Schema).exactOptional(),
    box_9: z
      .string()
      .nullable()
      .meta({ description: 'Contents from box 9 on the W2.' })
      .exactOptional(),
    dependent_care_benefits: z
      .string()
      .nullable()
      .meta({ description: 'Dependent care benefits.' })
      .exactOptional(),
    employee: EmployeeSchema.exactOptional(),
    employer: PaystubEmployerSchema.exactOptional(),
    employer_id_number: z
      .string()
      .nullable()
      .meta({ description: 'An employee identification number or EIN.' })
      .exactOptional(),
    federal_income_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Federal income tax withheld for the tax year.' })
      .exactOptional(),
    medicare_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Medicare tax withheld for the tax year.' })
      .exactOptional(),
    medicare_wages_and_tips: z
      .string()
      .nullable()
      .meta({ description: 'Wages and tips from medicare.' })
      .exactOptional(),
    nonqualified_plans: z
      .string()
      .nullable()
      .meta({ description: 'Nonqualified plans.' })
      .exactOptional(),
    other: z.string().nullable().meta({ description: 'Other.' }).exactOptional(),
    retirement_plan: z
      .string()
      .nullable()
      .meta({ description: 'Retirement plan.' })
      .exactOptional(),
    social_security_tax_withheld: z
      .string()
      .nullable()
      .meta({ description: 'Social security tax withheld for the tax year.' })
      .exactOptional(),
    social_security_tips: z
      .string()
      .nullable()
      .meta({ description: 'Tips from social security.' })
      .exactOptional(),
    social_security_wages: z
      .string()
      .nullable()
      .meta({ description: 'Wages from social security.' })
      .exactOptional(),
    state_and_local_wages: z.array(W2StateAndLocalWagesSchema).exactOptional(),
    statutory_employee: z
      .string()
      .nullable()
      .meta({ description: 'Statutory employee.' })
      .exactOptional(),
    tax_year: z
      .string()
      .nullable()
      .meta({ description: 'The tax year of the W2 document.' })
      .exactOptional(),
    third_party_sick_pay: z
      .string()
      .nullable()
      .meta({ description: 'Third party sick pay.' })
      .exactOptional(),
    wages_tips_other_comp: z
      .string()
      .nullable()
      .meta({ description: 'Wages from tips and other compensation.' })
      .exactOptional(),
  })
  .meta({
    description: 'W2 is an object that represents income data taken from a W2 tax document.',
  })

export type W2 = z.infer<typeof W2Schema>

export const TaxformSchema = z
  .looseObject({
    doc_id: z
      .string()
      .meta({ description: 'An identifier of the document referenced by the document metadata.' })
      .exactOptional(),
    document_type: z
      .string()
      .meta({
        description: 'The type of tax document. Currently, the only supported value is `w2`.',
      }),
    w2: W2Schema.exactOptional(),
  })
  .meta({
    description: "Data about an official document used to report the user's income to the IRS.",
  })

export type Taxform = z.infer<typeof TaxformSchema>

export const IncomeVerificationTaxformsGetResponseSchema = z
  .looseObject({
    document_metadata: z.array(DocumentMetadataSchema),
    error: PlaidErrorSchema.exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
    taxforms: z.array(TaxformSchema).meta({ description: 'A list of forms.' }),
  })
  .meta({
    description:
      'IncomeVerificationTaxformsGetResponse defines the response schema for `/income/verification/taxforms/get`',
  })

export type IncomeVerificationTaxformsGetResponse = z.infer<
  typeof IncomeVerificationTaxformsGetResponseSchema
>

export const IncomeVerificationWebhookStatusSchema = z
  .looseObject({ id: z.string() })
  .meta({ description: 'Status of the income verification webhook' })

export type IncomeVerificationWebhookStatus = z.infer<typeof IncomeVerificationWebhookStatusSchema>

export const IndividualScreeningHitNamesSchema = z
  .object({
    full: z
      .string()
      .meta({
        description: 'The full name of the individual, including all parts.',
        examples: ['Aleksey Potemkin'],
      }),
    is_primary: z
      .boolean()
      .meta({
        description:
          'Primary names are those most commonly used to refer to this person. Only one name will ever be marked as primary.',
        examples: [false],
      }),
    weak_alias_determination: WeakAliasDeterminationSchema,
  })
  .meta({ description: 'Name information for the associated individual watchlist hit' })

export type IndividualScreeningHitNames = z.infer<typeof IndividualScreeningHitNamesSchema>

export const IndividualWatchlistCodeSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Shorthand identifier for a specific screening list for individuals.',
    examples: ['US_SDN'],
  })

export type IndividualWatchlistCode = z.infer<typeof IndividualWatchlistCodeSchema>

export const WatchlistProgramIDSchema = z
  .string()
  .meta({ description: 'ID of the associated program.', examples: ['prg_2eRPsDnL66rZ7H'] })

export type WatchlistProgramID = z.infer<typeof WatchlistProgramIDSchema>

export const IndividualWatchlistScreeningProgramNameSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'A name for the program to define its purpose. For example, "High Risk Individuals", "US Cardholders", or "Applicants".',
    examples: ['Sample Program'],
  })

export type IndividualWatchlistScreeningProgramName = z.infer<
  typeof IndividualWatchlistScreeningProgramNameSchema
>

export const IndividualWatchlistProgramSchema = z
  .object({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: z
      .boolean()
      .meta({
        description:
          'Indicator specifying whether the program is enabled and will perform daily rescans.',
        examples: [true],
      }),
    lists_enabled: z
      .array(IndividualWatchlistCodeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Watchlists enabled for the associated program',
        examples: [['US_SDN']],
      }),
    name: IndividualWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
  })
  .meta({
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  })

export type IndividualWatchlistProgram = z.infer<typeof IndividualWatchlistProgramSchema>

export const InflowModelSchema = z
  .looseObject({
    income_amount: z
      .number()
      .meta({
        description:
          'Amount of income per month. This value is required if `type` is `monthly-income`.',
      }),
    payment_day_of_month: z
      .number()
      .meta({
        description:
          'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the income transaction will appear. The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
      }),
    statement_day_of_month: z
      .string()
      .meta({
        description:
          'Number between 1 and 28, or `last` meaning the last day of the month. The day of the month on which the balance is calculated for the next payment. The name of the income transaction. This field is required if `type` is `monthly-balance-payment` or `monthly-interest-only-payment`.',
      }),
    transaction_name: z
      .string()
      .meta({
        description:
          'The name of the income transaction. This field is required if `type` is `monthly-income`, `monthly-balance-payment` or `monthly-interest-only-payment`.',
      }),
    type: z
      .string()
      .meta({
        description:
          'Inflow model. One of the following:\n\n`none`: No income\n\n`monthly-income`: Income occurs once per month `monthly-balance-payment`: Pays off the balance on a liability account at the given statement day of month.\n\n`monthly-interest-only-payment`: Makes an interest-only payment on a liability account at the given statement day of month.\n\nNote that account types supported by Liabilities will accrue interest in the Sandbox. The types impacted are account type `credit` with subtype `credit` or `paypal`, and account type `loan` with subtype `student` or `mortgage`.',
      }),
  })
  .meta({
    description:
      'The `inflow_model` allows you to model a test account that receives regular income or make regular payments on a loan. Any transactions generated by the `inflow_model` will appear in addition to randomly generated test data or transactions specified by `override_accounts`.',
  })

export type InflowModel = z.infer<typeof InflowModelSchema>

export const InitialUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: z
      .string()
      .nullable()
      .meta({ description: 'The error code associated with the webhook.' })
      .exactOptional(),
    item_id: ItemIdSchema,
    new_transactions: z
      .number()
      .meta({ description: 'The number of new, unfetched transactions available.' }),
    webhook_code: z.string().meta({ description: '`INITIAL_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      "Fired when an Item's initial transaction pull is completed. Once this webhook has been fired, transaction data for the most recent 30 days can be fetched for the Item. If [Account Select v2](https://plaid.com/docs/link/customization/#account-select) is enabled, this webhook will also be fired if account selections for the Item are updated, with `new_transactions` set to the number of net new transactions pulled after the account selection update.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.",
  })

export type InitialUpdateWebhook = z.infer<typeof InitialUpdateWebhookSchema>

export const PaymentInitiationMaximumPaymentAmountSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'A mapping of currency to maximum payment amount (denominated in the smallest unit of currency) supported by the institution.\n\nExample: `{"GBP": "10000"}`\n',
  })

export type PaymentInitiationMaximumPaymentAmount = z.infer<
  typeof PaymentInitiationMaximumPaymentAmountSchema
>

export const PaymentInitiationStandingOrderMetadataSchema = z
  .looseObject({
    supports_standing_order_end_date: z
      .boolean()
      .meta({
        description:
          'Indicates whether the institution supports closed-ended standing orders by providing an end date.',
      }),
    supports_standing_order_negative_execution_days: z
      .boolean()
      .meta({
        description:
          'This is only applicable to `MONTHLY` standing orders. Indicates whether the institution supports negative integers (-1 to -5) for setting up a `MONTHLY` standing order relative to the end of the month.',
      }),
    valid_standing_order_intervals: z
      .array(PaymentScheduleIntervalSchema)
      .meta({
        description: 'A list of the valid standing order intervals supported by the institution.',
      }),
  })
  .nullable()
  .meta({
    description:
      'Metadata specifically related to valid Payment Initiation standing order configurations for the institution.',
  })

export type PaymentInitiationStandingOrderMetadata = z.infer<
  typeof PaymentInitiationStandingOrderMetadataSchema
>

export const PaymentInitiationMetadataSchema = z
  .looseObject({
    maximum_payment_amount: PaymentInitiationMaximumPaymentAmountSchema,
    standing_order_metadata: PaymentInitiationStandingOrderMetadataSchema,
    supports_international_payments: z
      .boolean()
      .meta({
        description:
          'Indicates whether the institution supports payments from a different country.',
      }),
    supports_refund_details: z
      .boolean()
      .meta({
        description:
          'Indicates whether the institution supports returning refund details when initiating a payment.',
      }),
    supports_sepa_instant: z
      .boolean()
      .meta({ description: 'Indicates whether the institution supports SEPA Instant payments.' }),
  })
  .nullable()
  .meta({
    description:
      'Metadata that captures what specific payment configurations an institution supports when making Payment Initiation requests.',
  })

export type PaymentInitiationMetadata = z.infer<typeof PaymentInitiationMetadataSchema>

export const ProductStatusBreakdownSchema = z
  .looseObject({
    error_institution: z
      .number()
      .meta({
        description:
          "The percentage of logins that are failing due to an issue in the institution's system, expressed as a decimal.",
      }),
    error_plaid: z
      .number()
      .meta({
        description:
          'The percentage of logins that are failing due to an internal Plaid issue, expressed as a decimal.\n',
      }),
    refresh_interval: z
      .enum(['NORMAL', 'DELAYED', 'STOPPED'])
      .meta({
        description:
          'The `refresh_interval` may be `DELAYED` or `STOPPED` even when the success rate is high. This value is only returned for Transactions status breakdowns.',
      })
      .exactOptional(),
    success: z
      .number()
      .meta({
        description:
          'The percentage of login attempts that are successful, expressed as a decimal.',
      }),
  })
  .meta({
    description:
      "A detailed breakdown of the institution's performance for a request type. The values for `success`, `error_plaid`, and `error_institution` sum to 1. The time range used for calculating the breakdown may range from the most recent few minutes to the past six hours. In general, smaller institutions will show status that was calculated over a longer period of time. For Investment updates, which are refreshed less frequently, the period assessed may be 24 hours or more. For more details, see [Institution status details](https://plaid.com/docs/account/activity/#institution-status-details).",
  })

export type ProductStatusBreakdown = z.infer<typeof ProductStatusBreakdownSchema>

export const ProductStatusSchema = z
  .looseObject({
    breakdown: ProductStatusBreakdownSchema,
    last_status_change: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) formatted timestamp of the last status change for the institution.\n',
      }),
    status: z
      .enum(['HEALTHY', 'DEGRADED', 'DOWN'])
      .meta({
        description:
          'This field is deprecated in favor of the `breakdown` object, which provides more granular institution health data.\n\n`HEALTHY`: the majority of requests are successful\n`DEGRADED`: only some requests are successful\n`DOWN`: all requests are failing',
        deprecated: true,
      }),
  })
  .nullable()
  .meta({
    description:
      'A representation of the status health of a request type. Auth requests, Balance requests, Identity requests, Investments requests, Liabilities requests, Transactions updates, Investments updates, Liabilities updates, and Item logins each have their own status object.',
  })

export type ProductStatus = z.infer<typeof ProductStatusSchema>

export const InstitutionStatusSchema = z
  .looseObject({
    auth: ProductStatusSchema.exactOptional(),
    health_incidents: z
      .array(HealthIncidentSchema)
      .nullable()
      .meta({ description: 'Details of recent health incidents associated with the institution.' })
      .exactOptional(),
    identity: ProductStatusSchema.exactOptional(),
    investments: ProductStatusSchema.exactOptional(),
    investments_updates: ProductStatusSchema.exactOptional(),
    item_logins: ProductStatusSchema.exactOptional(),
    liabilities: ProductStatusSchema.exactOptional(),
    liabilities_updates: ProductStatusSchema.exactOptional(),
    transactions_updates: ProductStatusSchema.exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "The status of an institution is determined by the health of its Item logins, Transactions updates, Investments updates, Liabilities updates, Auth requests, Balance requests, Identity requests, Investments requests, and Liabilities requests. A login attempt is conducted during the initial Item add in Link. If there is not enough traffic to accurately calculate an institution's status, Plaid will return null rather than potentially inaccurate data.\n\nInstitution status is accessible in the Dashboard and via the API using the `/institutions/get_by_id` endpoint with the `include_status` option set to true. Note that institution status is not available in the Sandbox environment.\n",
  })

export type InstitutionStatus = z.infer<typeof InstitutionStatusSchema>

export const InstitutionSchema = z
  .looseObject({
    auth_metadata: AuthMetadataSchema.exactOptional(),
    country_codes: z
      .array(CountryCodeSchema)
      .meta({ description: 'A list of the country codes supported by the institution.' }),
    institution_id: z.string().meta({ description: 'Unique identifier for the institution' }),
    logo: z
      .string()
      .nullable()
      .meta({ description: "Base64 encoded representation of the institution's logo" })
      .exactOptional(),
    name: z.string().meta({ description: 'The official name of the institution' }),
    oauth: z
      .boolean()
      .meta({
        description:
          'Indicates that the institution has a mandatory OAuth login flow. Note that `oauth` may be `false` even for institutions that support OAuth, if the institution is in the process of migrating to OAuth and some active Items still exist that do not use OAuth.',
      }),
    payment_initiation_metadata: PaymentInitiationMetadataSchema.exactOptional(),
    primary_color: z
      .string()
      .nullable()
      .meta({
        description: 'Hexadecimal representation of the primary color used by the institution',
      })
      .exactOptional(),
    products: z
      .array(ProductsSchema)
      .meta({
        description:
          'A list of the Plaid products supported by the institution. Note that only institutions that support Instant Auth will return `auth` in the product array; institutions that do not list `auth` may still support other Auth methods such as Instant Match or Automated Micro-deposit Verification. To identify institutions that support those methods, use the `auth_metadata` object. For more details, see [Full Auth coverage](https://plaid.com/docs/auth/coverage/).',
      }),
    routing_numbers: z
      .array(z.string())
      .meta({
        description:
          'A partial list of routing numbers associated with the institution. This list is provided for the purpose of looking up institutions by routing number. It is not comprehensive and should never be used as a complete list of routing numbers for an institution.',
      }),
    status: InstitutionStatusSchema.exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({ description: "The URL for the institution's website" })
      .exactOptional(),
  })
  .meta({ description: 'Details relating to a specific financial institution' })

export type Institution = z.infer<typeof InstitutionSchema>

export const TransferCapabilitiesGetRTPSchema = z
  .looseObject({
    credit: z
      .boolean()
      .default(false)
      .meta({
        description: "When `true`, the linked Item's institution supports RTP credit transfer.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the supported service types in RTP' })

export type TransferCapabilitiesGetRTP = z.infer<typeof TransferCapabilitiesGetRTPSchema>

export const InstitutionSupportedNetworksSchema = z
  .looseObject({ rtp: TransferCapabilitiesGetRTPSchema })
  .meta({
    description: "Contains the RTP network and types supported by the linked Item's institution.",
  })

export type InstitutionSupportedNetworks = z.infer<typeof InstitutionSupportedNetworksSchema>

export const InstitutionsGetByIdRequestOptionsSchema = z
  .object({
    include_auth_metadata: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
      })
      .exactOptional(),
    include_optional_metadata: z
      .boolean()
      .default(false)
      .meta({
        description:
          "When `true`, return an institution's logo, brand color, and URL. When available, the bank's logo is returned as a base64 encoded 152x152 PNG, the brand color is in hexadecimal format. The default value is `false`.\n\nNote that Plaid does not own any of the logos shared by the API and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
      })
      .exactOptional(),
    include_payment_initiation_metadata: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
      })
      .exactOptional(),
    include_status: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, the response will include status information about the institution. Default value is `false`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies optional parameters for `/institutions/get_by_id`. If provided, must not be `null`.',
  })

export type InstitutionsGetByIdRequestOptions = z.infer<
  typeof InstitutionsGetByIdRequestOptionsSchema
>

export const InstitutionsGetByIdRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    country_codes: z
      .array(CountryCodeSchema)
      .meta({
        description:
          'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
      }),
    institution_id: z
      .string()
      .min(1)
      .meta({ description: 'The ID of the institution to get details about' }),
    options: InstitutionsGetByIdRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'InstitutionsGetByIdRequest defines the request schema for `/institutions/get_by_id`',
  })

export type InstitutionsGetByIdRequest = z.infer<typeof InstitutionsGetByIdRequestSchema>

export const InstitutionsGetByIdResponseSchema = z
  .looseObject({ institution: InstitutionSchema, request_id: RequestIDSchema })
  .meta({
    description:
      'InstitutionsGetByIdResponse defines the response schema for `/institutions/get_by_id`',
  })

export type InstitutionsGetByIdResponse = z.infer<typeof InstitutionsGetByIdResponseSchema>

export const InstitutionsGetRequestOptionsSchema = z
  .object({
    include_auth_metadata: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
      })
      .exactOptional(),
    include_optional_metadata: z
      .boolean()
      .meta({
        description:
          "When `true`, return the institution's homepage URL, logo and primary brand color.\n\nNote that Plaid does not own any of the logos shared by the API, and that by accessing or using these logos, you agree that you are doing so at your own risk and will, if necessary, obtain all required permissions from the appropriate rights holders and adhere to any applicable usage guidelines. Plaid disclaims all express or implied warranties with respect to the logos.",
      })
      .exactOptional(),
    include_payment_initiation_metadata: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
      })
      .exactOptional(),
    oauth: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
      })
      .exactOptional(),
    products: z
      .array(ProductsSchema)
      .min(1)
      .nullable()
      .meta({ description: 'Filter the Institutions based on which products they support. ' })
      .exactOptional(),
    routing_numbers: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Specify an array of routing numbers to filter institutions. The response will only return institutions that match all of the routing numbers in the array. Routing number records used for this matching are not comprehensive; failure to match a given routing number to an institution does not mean that the institution is unsupported by Plaid.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/institutions/get` results.' })

export type InstitutionsGetRequestOptions = z.infer<typeof InstitutionsGetRequestOptionsSchema>

export const InstitutionsGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(500)
      .meta({ description: 'The total number of Institutions to return.' }),
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .meta({
        description:
          'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard.\n\nIn API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
      }),
    offset: z.int().min(0).meta({ description: 'The number of Institutions to skip.' }),
    options: InstitutionsGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'InstitutionsGetRequest defines the request schema for `/institutions/get`',
  })

export type InstitutionsGetRequest = z.infer<typeof InstitutionsGetRequestSchema>

export const InstitutionsGetResponseSchema = z
  .looseObject({
    institutions: z.array(InstitutionSchema).meta({ description: 'A list of Plaid institutions' }),
    request_id: RequestIDSchema,
    total: z
      .int()
      .meta({ description: 'The total number of institutions available via this endpoint' }),
  })
  .meta({
    description: 'InstitutionsGetResponse defines the response schema for `/institutions/get`',
  })

export type InstitutionsGetResponse = z.infer<typeof InstitutionsGetResponseSchema>

export const InstitutionsSearchAccountFilterSchema = z
  .looseObject({
    credit: z.array(AccountSubtypeSchema).exactOptional(),
    depository: z.array(AccountSubtypeSchema).exactOptional(),
    investment: z.array(AccountSubtypeSchema).exactOptional(),
    loan: z.array(AccountSubtypeSchema).exactOptional(),
  })
  .meta({ description: 'An account filter to apply to institutions search requests' })

export type InstitutionsSearchAccountFilter = z.infer<typeof InstitutionsSearchAccountFilterSchema>

export const InstitutionsSearchPaymentInitiationOptionsSchema = z
  .looseObject({
    consent_id: z
      .string()
      .nullable()
      .meta({ description: 'A unique ID identifying the payment consent' })
      .exactOptional(),
    payment_id: z
      .string()
      .nullable()
      .meta({ description: 'A unique ID identifying the payment' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Additional options that will be used to filter institutions by various Payment Initiation configurations.',
  })

export type InstitutionsSearchPaymentInitiationOptions = z.infer<
  typeof InstitutionsSearchPaymentInitiationOptionsSchema
>

export const InstitutionsSearchRequestOptionsSchema = z
  .object({
    include_auth_metadata: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Auth product indicating which auth methods are supported.',
      })
      .exactOptional(),
    include_optional_metadata: z
      .boolean()
      .meta({
        description:
          "When true, return the institution's homepage URL, logo and primary brand color.",
      })
      .exactOptional(),
    include_payment_initiation_metadata: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'When `true`, returns metadata related to the Payment Initiation product indicating which payment configurations are supported.',
      })
      .exactOptional(),
    oauth: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Limit results to institutions with or without mandatory OAuth login flows. Note that institutions will only have `oauth` set to `true` if *all* Items associated with that institution are required to use OAuth flows; institutions in a state of migration to OAuth may have the `oauth` attribute set to `false` even if they support OAuth.',
      })
      .exactOptional(),
    payment_initiation: InstitutionsSearchPaymentInitiationOptionsSchema.exactOptional(),
  })
  .meta({ description: 'An optional object to filter `/institutions/search` results.' })

export type InstitutionsSearchRequestOptions = z.infer<
  typeof InstitutionsSearchRequestOptionsSchema
>

export const InstitutionsSearchRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    country_codes: z
      .array(CountryCodeSchema)
      .meta({
        description:
          'Specify an array of Plaid-supported country codes this institution supports, using the ISO-3166-1 alpha-2 country code standard. In API versions 2019-05-29 and earlier, the `country_codes` parameter is an optional parameter within the `options` object and will default to `[US]` if it is not supplied.\n',
      }),
    options: InstitutionsSearchRequestOptionsSchema.exactOptional(),
    products: z
      .array(ProductsSchema)
      .min(1)
      .nullable()
      .meta({
        description:
          'Filter the Institutions based on whether they support all products listed in `products`. Provide `null` to get institutions regardless of supported products. Note that when `auth` is specified as a product, if you are enabled for Instant Match or Automated Micro-deposits, institutions that support those products will be returned even if `auth` is not present in their product array.',
      }),
    query: z
      .string()
      .min(1)
      .meta({
        description: 'The search query. Institutions with names matching the query are returned',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'InstitutionsSearchRequest defines the request schema for `/institutions/search`',
  })

export type InstitutionsSearchRequest = z.infer<typeof InstitutionsSearchRequestSchema>

export const InstitutionsSearchResponseSchema = z
  .looseObject({
    institutions: z
      .array(InstitutionSchema)
      .meta({ description: 'An array of institutions matching the search criteria' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'InstitutionsSearchResponse defines the response schema for `/institutions/search`',
  })

export type InstitutionsSearchResponse = z.infer<typeof InstitutionsSearchResponseSchema>

export const InvestmentAccountSubtypeStandaloneSchema = z
  .object({
    '529': z
      .string()
      .meta({ description: 'Tax-advantaged college savings and prepaid tuition 529 plans (US)\n' }),
    '401a': z
      .string()
      .meta({ description: 'Employer-sponsored money-purchase 401(a) retirement plan (US)' }),
    '401k': z.string().meta({ description: 'Standard 401(k) retirement account (US)' }),
    '403B': z
      .string()
      .meta({ description: '403(b) retirement savings account for non-profits and schools (US)' }),
    '457b': z
      .string()
      .meta({
        description:
          'Tax-advantaged deferred-compensation 457(b) retirement plan for governments and non-profits (US)',
      }),
    brokerage: z.string().meta({ description: 'Standard brokerage account' }),
    'cash isa': z
      .string()
      .meta({ description: 'Individual Savings Account (ISA) that pays interest tax-free (UK)' }),
    'crypto exchange': z.string().meta({ description: 'Standard cryptocurrency exchange account' }),
    'education savings account': z
      .string()
      .meta({ description: 'Tax-advantaged Coverdell Education Savings Account (ESA) (US)' }),
    'fixed annuity': z.string().meta({ description: 'Fixed annuity' }),
    gic: z.string().meta({ description: 'Guaranteed Investment Certificate (Canada)' }),
    'health reimbursement arrangement': z
      .string()
      .meta({
        description: 'Tax-advantaged Health Reimbursement Arrangement (HRA) benefit plan (US)',
      }),
    hsa: z
      .string()
      .meta({ description: 'Non-cash tax-advantaged medical Health Savings Account (HSA) (US)\n' }),
    ira: z.string().meta({ description: 'Traditional Individual Retirement Account (IRA) (US)' }),
    isa: z.string().meta({ description: 'Non-cash Individual Savings Account (ISA) (UK)' }),
    keogh: z.string().meta({ description: 'Keogh self-employed retirement plan (US)' }),
    lif: z.string().meta({ description: 'Life Income Fund (LIF) retirement account (Canada)\n' }),
    'life insurance': z.string().meta({ description: 'Life insurance account' }),
    lira: z.string().meta({ description: 'Locked-in Retirement Account (LIRA) (Canada)' }),
    lrif: z.string().meta({ description: 'Locked-in Retirement Income Fund (LRIF) (Canada)' }),
    lrsp: z.string().meta({ description: 'Locked-in Retirement Savings Plan (Canada)' }),
    'mutual fund': z.string().meta({ description: 'Mutual fund account' }),
    'non-custodial wallet': z
      .string()
      .meta({ description: 'A cryptocurrency wallet where the user controls the private key' }),
    'non-taxable brokerage account': z
      .string()
      .meta({
        description:
          'A non-taxable brokerage account that is not covered by a more specific subtype',
      }),
    other: z.string().meta({ description: 'An account whose type could not be determined' }),
    'other annuity': z
      .string()
      .meta({ description: 'An annuity account not covered by other subtypes' }),
    'other insurance': z
      .string()
      .meta({ description: 'An insurance account not covered by other subtypes' }),
    pension: z.string().meta({ description: 'Standard pension account' }),
    prif: z.string().meta({ description: 'Prescribed Registered Retirement Income Fund (Canada)' }),
    'profit sharing plan': z
      .string()
      .meta({ description: 'Plan that gives employees share of company profits' }),
    qshr: z.string().meta({ description: 'Qualifying share account' }),
    rdsp: z.string().meta({ description: 'Registered Disability Savings Plan (RSDP) (Canada)' }),
    resp: z.string().meta({ description: 'Registered Education Savings Plan (Canada)' }),
    retirement: z
      .string()
      .meta({ description: 'Retirement account not covered by other subtypes' }),
    rlif: z.string().meta({ description: 'Restricted Life Income Fund (RLIF) (Canada)' }),
    roth: z.string().meta({ description: 'Roth IRA (US)' }),
    'roth 401k': z.string().meta({ description: 'Employer-sponsored Roth 401(k) plan (US)' }),
    rrif: z.string().meta({ description: 'Registered Retirement Income Fund (RRIF) (Canada)' }),
    rrsp: z
      .string()
      .meta({ description: 'Registered Retirement Savings Plan (Canadian, similar to US 401(k))' }),
    sarsep: z
      .string()
      .meta({
        description:
          'Salary Reduction Simplified Employee Pension Plan (SARSEP), discontinued retirement plan (US)',
      }),
    'sep ira': z
      .string()
      .meta({
        description:
          'Simplified Employee Pension IRA (SEP IRA), retirement plan for small businesses and self-employed (US)',
      }),
    'simple ira': z
      .string()
      .meta({
        description:
          'Savings Incentive Match Plan for Employees IRA, retirement plan for small businesses (US)',
      }),
    sipp: z.string().meta({ description: 'Self-Invested Personal Pension (SIPP) (UK)' }),
    'stock plan': z.string().meta({ description: 'Standard stock plan account' }),
    tfsa: z
      .string()
      .meta({
        description:
          'Tax-Free Savings Account (TFSA), a retirement plan similar to a Roth IRA (Canada)',
      }),
    trust: z
      .string()
      .meta({
        description:
          'Account representing funds or assets held by a trustee for the benefit of a beneficiary. Includes both revocable and irrevocable trusts.',
      }),
    ugma: z
      .string()
      .meta({ description: "'Uniform Gift to Minors Act' (brokerage account for minors, US)" }),
    utma: z
      .string()
      .meta({
        description: "'Uniform Transfers to Minors Act' (brokerage account for minors, US)\n",
      }),
    'variable annuity': z
      .string()
      .meta({ description: 'Tax-deferred capital accumulation annuity contract' }),
  })
  .meta({
    description:
      'An investment account. Supported products for `investment` accounts are: Balance and Investments. In API versions 2018-05-22 and earlier, this type is called `brokerage`.',
  })

export type InvestmentAccountSubtypeStandalone = z.infer<
  typeof InvestmentAccountSubtypeStandaloneSchema
>

export const InvestmentHoldingsGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'An array of `account_id`s to retrieve for the Item. An error will be returned if a provided `account_id` is not associated with the Item.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter `/investments/holdings/get` results. If provided, must not be `null`.',
  })

export type InvestmentHoldingsGetRequestOptions = z.infer<
  typeof InvestmentHoldingsGetRequestOptionsSchema
>

export const InvestmentTransactionSubtypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'For descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  })

export type InvestmentTransactionSubtype = z.infer<typeof InvestmentTransactionSubtypeSchema>

export const InvestmentTransactionTypeSchema = z
  .enum(['buy', 'sell', 'cancel', 'cash', 'fee', 'transfer'])
  .meta({
    description:
      'Value is one of the following:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cancel`: A cancellation of a pending transaction\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity which modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer\n\nFor descriptions of possible transaction types and subtypes, see the [Investment transaction types schema](https://plaid.com/docs/api/accounts/#investment-transaction-types-schema).',
  })

export type InvestmentTransactionType = z.infer<typeof InvestmentTransactionTypeSchema>

export const InvestmentTransactionSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description: 'The `account_id` of the account against which this transaction posted.',
      }),
    amount: z
      .number()
      .meta({
        description:
          'The complete value of the transaction. Positive values when cash is debited, e.g. purchases of stock; negative values when cash is credited, e.g. sales of stock. Treatment remains the same for cash-only movements unassociated with securities.',
      }),
    cancel_transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'A legacy field formerly used internally by Plaid to identify certain canceled transactions.',
        deprecated: true,
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({
        description:
          'The [ISO 8601](https://wikipedia.org/wiki/ISO_8601) posting date for the transaction.',
      }),
    fees: z
      .number()
      .nullable()
      .meta({ description: 'The combined value of all fees applied to this transaction' }),
    investment_transaction_id: z
      .string()
      .meta({
        description:
          'The ID of the Investment transaction, unique across all Plaid transactions. Like all Plaid identifiers, the `investment_transaction_id` is case sensitive.',
      }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the transaction. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
    name: z.string().meta({ description: 'The institution’s description of the transaction.' }),
    price: z
      .number()
      .meta({ description: 'The price of the security at which this transaction occurred.' }),
    quantity: z
      .number()
      .meta({
        description:
          'The number of units of the security involved in this transaction. Positive for buy transactions; negative for sell transactions.',
      }),
    security_id: z
      .string()
      .nullable()
      .meta({ description: 'The `security_id` to which this transaction is related.' }),
    subtype: InvestmentTransactionSubtypeSchema,
    type: InvestmentTransactionTypeSchema,
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the holding. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
  })
  .meta({ description: 'A transaction within an investment account.' })

export type InvestmentTransaction = z.infer<typeof InvestmentTransactionSchema>

export const InvestmentsDefaultUpdateWebhookSchema = z
  .looseObject({
    canceled_investments_transactions: z
      .number()
      .meta({
        description:
          'The number of canceled transactions reported since the last time this webhook was fired.',
      }),
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    new_investments_transactions: z
      .number()
      .meta({
        description:
          'The number of new transactions reported since the last time this webhook was fired.',
      }),
    webhook_code: z.string().meta({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`INVESTMENTS_TRANSACTIONS`' }),
  })
  .meta({ description: 'Fired when new transactions have been detected on an investment account.' })

export type InvestmentsDefaultUpdateWebhook = z.infer<typeof InvestmentsDefaultUpdateWebhookSchema>

export const InvestmentsHoldingsGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: InvestmentHoldingsGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'InvestmentsHoldingsGetRequest defines the request schema for `/investments/holdings/get`',
  })

export type InvestmentsHoldingsGetRequest = z.infer<typeof InvestmentsHoldingsGetRequestSchema>

export const SecuritySchema = z
  .looseObject({
    close_price: z
      .number()
      .nullable()
      .meta({
        description:
          'Price of the security at the close of the previous trading session. Null for non-public securities.\n\nIf the security is a foreign currency this field will be updated daily and will be priced in USD.\n\nIf the security is a cryptocurrency, this field will be updated multiple times a day. As crypto prices can fluctuate quickly and data may become stale sooner than other asset classes, refer to `update_datetime` with the time when the price was last updated.\n',
      }),
    close_price_as_of: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'Date for which `close_price` is accurate. Always `null` if `close_price` is `null`.',
      }),
    cusip: z
      .string()
      .nullable()
      .meta({
        description:
          "9-character CUSIP, an identifier assigned to North American securities. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    institution_id: z
      .string()
      .nullable()
      .meta({
        description:
          'If `institution_security_id` is present, this field indicates the Plaid `institution_id` of the institution to whom the identifier belongs.',
      }),
    institution_security_id: z
      .string()
      .nullable()
      .meta({ description: 'An identifier given to the security by the institution' }),
    is_cash_equivalent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates that a security is a highly liquid asset and can be treated like cash.',
      }),
    isin: z
      .string()
      .nullable()
      .meta({
        description:
          "12-character ISIN, a globally unique securities identifier. Please note that Plaid's customers must hold a license directly from CUSIP Global Services to receive CUSIP & ISIN data. This field will be null by default for new customers. For existing customers, this field will be null by default starting on Sept 15, 2023. If you would like access to this field, please contact your Plaid Account Manager or reach out to investments-vendors@plaid.com.",
      }),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the price given. Always `null` if `unofficial_currency_code` is non-`null`.',
      }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'A descriptive name for the security, suitable for display.' }),
    proxy_security_id: z
      .string()
      .nullable()
      .meta({
        description:
          'In certain cases, Plaid will provide the ID of another security whose performance resembles this security, typically when the original security has low volume, or when a private security can be modeled with a publicly traded security.',
      }),
    security_id: z
      .string()
      .meta({
        description:
          'A unique, Plaid-specific identifier for the security, used to associate securities with holdings. Like all Plaid identifiers, the `security_id` is case sensitive. The `security_id` may change if inherent details of the security change due to a corporate action, for example, in the event of a ticker symbol change or CUSIP change.',
      }),
    sedol: z
      .string()
      .nullable()
      .meta({ description: '7-character SEDOL, an identifier assigned to securities in the UK.' }),
    ticker_symbol: z
      .string()
      .nullable()
      .meta({
        description:
          'The security’s trading symbol for publicly traded securities, and otherwise a short identifier if available.',
      }),
    type: z
      .string()
      .nullable()
      .meta({
        description:
          'The security type of the holding. Valid security types are:\n\n`cash`: Cash, currency, and money market funds\n\n`cryptocurrency`: Digital or virtual currencies\n\n`derivative`: Options, warrants, and other derivative instruments\n\n`equity`: Domestic and foreign equities\n\n`etf`: Multi-asset exchange-traded investment funds\n\n`fixed income`: Bonds and certificates of deposit (CDs)\n\n`loan`: Loans and loan receivables\n\n`mutual fund`: Open- and closed-end vehicles pooling funds of multiple investors\n\n`other`: Unknown or other investment types',
      }),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code associated with the security. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      }),
    update_datetime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time at which `close_price` is accurate, in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ). Always `null` if `close_price` is `null`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains details about a security' })

export type Security = z.infer<typeof SecuritySchema>

export const InvestmentsHoldingsGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({ description: 'The accounts associated with the Item' }),
    holdings: z
      .array(HoldingSchema)
      .meta({
        description:
          'The holdings belonging to investment accounts associated with the Item. Details of the securities in the holdings are provided in the `securities` field. ',
      }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: z
      .array(SecuritySchema)
      .meta({
        description:
          'Objects describing the securities held in the accounts associated with the Item. ',
      }),
  })
  .meta({
    description:
      'InvestmentsHoldingsGetResponse defines the response schema for `/investments/holdings/get`',
  })

export type InvestmentsHoldingsGetResponse = z.infer<typeof InvestmentsHoldingsGetResponseSchema>

export const InvestmentsTransactionsGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({ description: 'An array of `account_ids` to retrieve for the Item.' })
      .exactOptional(),
    count: z
      .int()
      .min(1)
      .max(500)
      .default(100)
      .meta({ description: 'The number of transactions to fetch.\n' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of transactions to skip when fetching transaction history' })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter `/investments/transactions/get` results. If provided, must be non-`null`.',
  })

export type InvestmentsTransactionsGetRequestOptions = z.infer<
  typeof InvestmentsTransactionsGetRequestOptionsSchema
>

export const InvestmentsTransactionsGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    end_date: z.iso
      .date()
      .meta({
        description:
          'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
    options: InvestmentsTransactionsGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      }),
  })
  .meta({
    description:
      'InvestmentsTransactionsGetRequest defines the request schema for `/investments/transactions/get`',
  })

export type InvestmentsTransactionsGetRequest = z.infer<
  typeof InvestmentsTransactionsGetRequestSchema
>

export const InvestmentsTransactionsGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({ description: 'The accounts for which transaction history is being fetched.' }),
    investment_transactions: z
      .array(InvestmentTransactionSchema)
      .meta({ description: 'The transactions being fetched' }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    securities: z
      .array(SecuritySchema)
      .meta({
        description: 'All securities for which there is a corresponding transaction being fetched.',
      }),
    total_investment_transactions: z
      .int()
      .meta({
        description:
          'The total number of transactions available within the date range specified. If `total_investment_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
      }),
  })
  .meta({
    description:
      'InvestmentsTransactionsGetResponse defines the response schema for `/investments/transactions/get`',
  })

export type InvestmentsTransactionsGetResponse = z.infer<
  typeof InvestmentsTransactionsGetResponseSchema
>

export const InvestmentsTransactionsOverrideSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'Either a valid `iso_currency_code` or `unofficial_currency_code`' }),
    date: z.iso
      .date()
      .meta({
        description:
          'Posting date for the transaction. Must be formatted as an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) date.',
      }),
    fees: z
      .number()
      .meta({ description: 'The combined value of all fees applied to this transaction.' })
      .exactOptional(),
    name: z.string().meta({ description: "The institution's description of the transaction." }),
    price: z
      .number()
      .meta({ description: 'The price of the security at which this transaction occurred.' }),
    quantity: z
      .number()
      .meta({
        description:
          'The number of units of the security involved in this transaction. Must be positive if the type is a buy and negative if the type is a sell.',
      }),
    security: SecurityOverrideSchema.exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the investment transaction. Possible values are:\n`buy`: Buying an investment\n`sell`: Selling an investment\n`cash`: Activity that modifies a cash position\n`fee`: A fee on the account\n`transfer`: Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
      }),
  })
  .meta({ description: 'Specify the list of investments transactions on the account.' })

export type InvestmentsTransactionsOverride = z.infer<typeof InvestmentsTransactionsOverrideSchema>

export const ItemAccessTokenInvalidateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ItemAccessTokenInvalidateRequest defines the request schema for `/item/access_token/invalidate`',
  })

export type ItemAccessTokenInvalidateRequest = z.infer<
  typeof ItemAccessTokenInvalidateRequestSchema
>

export const ItemAccessTokenInvalidateResponseSchema = z
  .looseObject({ new_access_token: AccessTokenSchema, request_id: RequestIDSchema })
  .meta({
    description:
      'ItemAccessTokenInvalidateResponse defines the response schema for `/item/access_token/invalidate`',
  })

export type ItemAccessTokenInvalidateResponse = z.infer<
  typeof ItemAccessTokenInvalidateResponseSchema
>

export const ItemActivityListRequestSchema = z
  .object({
    access_token: AccessTokenSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    count: z.int().min(1).max(50).default(50).exactOptional(),
    cursor: z.string().meta({ description: 'Cursor used for pagination.' }).exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request to list a historical log of user consent events.' })

export type ItemActivityListRequest = z.infer<typeof ItemActivityListRequestSchema>

export const ItemActivityListResponseSchema = z
  .looseObject({
    activities: z.array(ActivitySchema).meta({ description: 'A list of activities.' }),
    cursor: z.string().meta({ description: 'Cursor used for pagination.' }).exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Describes a historical log of user consent events.' })

export type ItemActivityListResponse = z.infer<typeof ItemActivityListResponseSchema>

export const ItemApplicationListRequestSchema = z
  .object({
    access_token: AccessTokenNullableSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request to list connected applications for a user.' })

export type ItemApplicationListRequest = z.infer<typeof ItemApplicationListRequestSchema>

export const ItemApplicationListResponseSchema = z
  .looseObject({
    applications: z
      .array(ConnectedApplicationSchema)
      .meta({ description: 'A list of connected applications.' }),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Describes the connected application for a particular end user.' })

export type ItemApplicationListResponse = z.infer<typeof ItemApplicationListResponseSchema>

export const ItemApplicationListUserAuthSchema = z
  .object({
    fi_username_hash: z
      .string()
      .nullable()
      .meta({ description: 'Account username hashed by FI.' })
      .exactOptional(),
    user_id: z.string().nullable().meta({ description: 'Account username.' }).exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'User authentication parameters, for clients making a request without an `access_token`. This is only allowed for select clients and will not be supported in the future. Most clients should call /item/import to obtain an access token before making a request.',
  })

export type ItemApplicationListUserAuth = z.infer<typeof ItemApplicationListUserAuthSchema>

export const ScopesContextSchema = z
  .enum(['ENROLLMENT', 'PORTAL'])
  .meta({
    description:
      'An indicator for when scopes are being updated. When scopes are updated via enrollment (i.e. OAuth), the partner must send `ENROLLMENT`. When scopes are updated in a post-enrollment view, the partner must send `PORTAL`.',
  })

export type ScopesContext = z.infer<typeof ScopesContextSchema>

export const ScopesStateSchema = z
  .string()
  .meta({
    description:
      'When scopes are updated during enrollment, this field must be populated with the state sent to the partner in the OAuth Login URI. This field is required when the context is `ENROLLMENT`.',
  })

export type ScopesState = z.infer<typeof ScopesStateSchema>

export const ItemApplicationScopesUpdateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    application_id: ApplicationIDSchema,
    client_id: APIClientIDSchema.exactOptional(),
    context: ScopesContextSchema,
    scopes: ScopesSchema,
    secret: APISecretSchema.exactOptional(),
    state: ScopesStateSchema.exactOptional(),
  })
  .meta({
    description:
      'ItemApplicationScopesUpdateRequest defines the request schema for `/item/application/scopes/update`',
  })

export type ItemApplicationScopesUpdateRequest = z.infer<
  typeof ItemApplicationScopesUpdateRequestSchema
>

export const ItemApplicationScopesUpdateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'ItemApplicationScopesUpdateResponse defines the response schema for `/item/application/scopes/update`',
  })

export type ItemApplicationScopesUpdateResponse = z.infer<
  typeof ItemApplicationScopesUpdateResponseSchema
>

export const ItemErrorWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`ERROR`' }),
    webhook_type: z.string().meta({ description: '`ITEM`' }),
  })
  .meta({
    description:
      'Fired when an error is encountered with an Item. The error can be resolved by having the user go through Link’s update mode.',
  })

export type ItemErrorWebhook = z.infer<typeof ItemErrorWebhookSchema>

export const ItemGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'ItemGetRequest defines the request schema for `/item/get`' })

export type ItemGetRequest = z.infer<typeof ItemGetRequestSchema>

export const ItemStatusInvestmentsSchema = z
  .looseObject({
    last_failed_update: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed investments update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
      })
      .exactOptional(),
    last_successful_update: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful investments update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Information about the last successful and failed investments update for the Item.',
  })

export type ItemStatusInvestments = z.infer<typeof ItemStatusInvestmentsSchema>

export const ItemStatusLastWebhookSchema = z
  .looseObject({
    code_sent: z
      .string()
      .nullable()
      .meta({ description: 'The last webhook code sent.' })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of when the webhook was fired.\n',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Information about the last webhook fired for the Item.' })

export type ItemStatusLastWebhook = z.infer<typeof ItemStatusLastWebhookSchema>

export const ItemStatusTransactionsSchema = z
  .looseObject({
    last_failed_update: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last failed transactions update for the Item. The status will update each time Plaid fails an attempt to connect with the institution, regardless of whether any new data is available in the update.',
      })
      .exactOptional(),
    last_successful_update: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          '[ISO 8601](https://wikipedia.org/wiki/ISO_8601) timestamp of the last successful transactions update for the Item. The status will update each time Plaid successfully connects with the institution, regardless of whether any new data is available in the update.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Information about the last successful and failed transactions update for the Item.',
  })

export type ItemStatusTransactions = z.infer<typeof ItemStatusTransactionsSchema>

export const ItemStatusSchema = z
  .looseObject({
    investments: ItemStatusInvestmentsSchema.exactOptional(),
    last_webhook: ItemStatusLastWebhookSchema.exactOptional(),
    transactions: ItemStatusTransactionsSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object with information about the status of the Item.' })

export type ItemStatus = z.infer<typeof ItemStatusSchema>

export const ItemStatusNullableSchema = z
  .intersection(ItemStatusSchema, z.any())
  .nullable()
  .meta({
    description:
      'Information about the last successful and failed transactions update for the Item.',
  })

export type ItemStatusNullable = z.infer<typeof ItemStatusNullableSchema>

export const ItemGetResponseSchema = z
  .looseObject({
    item: ItemSchema,
    request_id: RequestIDSchema,
    status: ItemStatusNullableSchema.exactOptional(),
  })
  .meta({
    description:
      'ItemGetResponse defines the response schema for `/item/get` and `/item/webhook/update`',
  })

export type ItemGetResponse = z.infer<typeof ItemGetResponseSchema>

export const ItemImportRequestOptionsSchema = z
  .object({
    webhook: z
      .string()
      .meta({
        description:
          'Specifies a webhook URL to associate with an Item. Plaid fires a webhook if credentials fail.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to configure `/item/import` request.' })

export type ItemImportRequestOptions = z.infer<typeof ItemImportRequestOptionsSchema>

export const ItemImportRequestUserAuthSchema = z
  .object({
    auth_token: z
      .string()
      .meta({
        description: 'Authorization token Plaid will use to aggregate this user’s accounts',
      }),
    user_id: z.string().meta({ description: 'Opaque user identifier' }),
  })
  .meta({
    description:
      'Object of user ID and auth token pair, permitting Plaid to aggregate a user’s accounts',
  })

export type ItemImportRequestUserAuth = z.infer<typeof ItemImportRequestUserAuthSchema>

export const ItemImportRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    options: ItemImportRequestOptionsSchema.exactOptional(),
    products: z.array(ProductsSchema).min(1).meta({ description: 'Array of product strings' }),
    secret: APISecretSchema.exactOptional(),
    user_auth: ItemImportRequestUserAuthSchema,
  })
  .meta({ description: 'ItemImportRequest defines the request schema for `/item/import`' })

export type ItemImportRequest = z.infer<typeof ItemImportRequestSchema>

export const ItemImportResponseSchema = z
  .looseObject({ access_token: AccessTokenSchema, request_id: RequestIDSchema })
  .meta({ description: 'ItemImportResponse defines the response schema for `/item/import`' })

export type ItemImportResponse = z.infer<typeof ItemImportResponseSchema>

export const ItemProductReadyWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`PRODUCT_READY`' }),
    webhook_type: z.string().meta({ description: '`INCOME`' }),
  })
  .meta({ description: 'Fired once Plaid calculates income from an Item.' })

export type ItemProductReadyWebhook = z.infer<typeof ItemProductReadyWebhookSchema>

export const ItemPublicTokenCreateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ItemPublicTokenCreateRequest defines the request schema for `/item/public_token/create`',
  })

export type ItemPublicTokenCreateRequest = z.infer<typeof ItemPublicTokenCreateRequestSchema>

export const ItemPublicTokenCreateResponseSchema = z
  .looseObject({
    expiration: z.iso.datetime({ offset: true }).exactOptional(),
    public_token: z
      .string()
      .meta({
        description:
          'A `public_token` for the particular Item corresponding to the specified `access_token`',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'ItemPublicTokenCreateResponse defines the response schema for `/item/public_token/create`',
  })

export type ItemPublicTokenCreateResponse = z.infer<typeof ItemPublicTokenCreateResponseSchema>

export const ItemPublicTokenExchangeRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    public_token: z
      .string()
      .meta({
        description:
          'Your `public_token`, obtained from the Link `onSuccess` callback or `/sandbox/item/public_token/create`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ItemPublicTokenExchangeRequest defines the request schema for `/item/public_token/exchange`',
  })

export type ItemPublicTokenExchangeRequest = z.infer<typeof ItemPublicTokenExchangeRequestSchema>

export const ItemPublicTokenExchangeResponseSchema = z
  .looseObject({
    access_token: AccessTokenSchema,
    item_id: z
      .string()
      .meta({
        description: 'The `item_id` value of the Item associated with the returned `access_token`',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'ItemPublicTokenExchangeResponse defines the response schema for `/item/public_token/exchange`',
  })

export type ItemPublicTokenExchangeResponse = z.infer<typeof ItemPublicTokenExchangeResponseSchema>

export const ItemRemoveRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'ItemRemoveRequest defines the request schema for `/item/remove`' })

export type ItemRemoveRequest = z.infer<typeof ItemRemoveRequestSchema>

export const ItemRemoveResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'ItemRemoveResponse defines the response schema for `/item/remove`' })

export type ItemRemoveResponse = z.infer<typeof ItemRemoveResponseSchema>

export const ItemWebhookUpdateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    webhook: z
      .string()
      .nullable()
      .meta({
        description:
          'The new webhook URL to associate with the Item. To remove a webhook from an Item, set to `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'ItemWebhookUpdateRequest defines the request schema for `/item/webhook/update`',
  })

export type ItemWebhookUpdateRequest = z.infer<typeof ItemWebhookUpdateRequestSchema>

export const ItemWebhookUpdateResponseSchema = z
  .looseObject({ item: ItemSchema, request_id: RequestIDSchema })
  .meta({
    description: 'ItemWebhookUpdateResponse defines the response schema for `/item/webhook/update`',
  })

export type ItemWebhookUpdateResponse = z.infer<typeof ItemWebhookUpdateResponseSchema>

export const JWKPublicKeySchema = z
  .looseObject({
    alg: z
      .string()
      .meta({
        description:
          'The alg member identifies the cryptographic algorithm family used with the key.',
      }),
    created_at: z
      .int()
      .meta({ description: 'The timestamp when the key was created, in Unix time.' }),
    crv: z
      .string()
      .meta({
        description: 'The crv member identifies the cryptographic curve used with the key.',
      }),
    expired_at: z
      .int()
      .nullable()
      .meta({ description: 'The timestamp when the key expired, in Unix time.' }),
    kid: z
      .string()
      .meta({
        description:
          'The kid (Key ID) member can be used to match a specific key. This can be used, for instance, to choose among a set of keys within the JWK during key rollover.',
      }),
    kty: z
      .string()
      .meta({
        description:
          'The kty (key type) parameter identifies the cryptographic algorithm family used with the key, such as RSA or EC.',
      }),
    use: z
      .string()
      .meta({
        description:
          'The use (public key use) parameter identifies the intended use of the public key.',
      }),
    x: z
      .string()
      .meta({
        description:
          "The x member contains the x coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
      }),
    y: z
      .string()
      .meta({
        description:
          "The y member contains the y coordinate for the elliptic curve point, provided as a base64url-encoded string of the coordinate's big endian representation.",
      }),
  })
  .meta({
    description:
      'A JSON Web Key (JWK) that can be used in conjunction with [JWT libraries](https://jwt.io/#libraries-io) to verify Plaid webhooks',
  })

export type JWKPublicKey = z.infer<typeof JWKPublicKeySchema>

export const JWTHeaderSchema = z
  .looseObject({ id: z.string() })
  .meta({ description: 'A JWT Header, used for webhook validation' })

export type JWTHeader = z.infer<typeof JWTHeaderSchema>

export const LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description:
      'An object with keys of `account_id`\'s that are mapped to their respective liabilities fields that changed.\n\nExample: `{ "XMBvvyMGQ1UoLbKByoMqH3nXMj84ALSdE5B58": ["past_amount_due"] }`\n',
  })

export type LiabilitiesAccountIdsWithUpdatedLiabilities = z.infer<
  typeof LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema
>

export const LiabilitiesDefaultUpdateWebhookSchema = z
  .object({
    account_ids_with_new_liabilities: z
      .array(z.string())
      .meta({
        description: "An array of `account_id`'s for accounts that contain new liabilities.'",
      }),
    account_ids_with_updated_liabilities: LiabilitiesAccountIdsWithUpdatedLiabilitiesSchema,
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`DEFAULT_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`LIABILITIES`' }),
  })
  .meta({
    description:
      'The webhook of type `LIABILITIES` and code `DEFAULT_UPDATE` will be fired when new or updated liabilities have been detected on a liabilities item.',
  })

export type LiabilitiesDefaultUpdateWebhook = z.infer<typeof LiabilitiesDefaultUpdateWebhookSchema>

export const LiabilitiesGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of accounts to retrieve for the Item.\n\nAn error will be returned if a provided `account_id` is not associated with the Item',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to filter `/liabilities/get` results. If provided, `options` cannot be null.',
  })

export type LiabilitiesGetRequestOptions = z.infer<typeof LiabilitiesGetRequestOptionsSchema>

export const LiabilitiesGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: LiabilitiesGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'LiabilitiesGetRequest defines the request schema for `/liabilities/get`' })

export type LiabilitiesGetRequest = z.infer<typeof LiabilitiesGetRequestSchema>

export const MortgageInterestRateSchema = z
  .looseObject({
    percentage: z
      .number()
      .nullable()
      .meta({
        description:
          'Percentage value (interest rate of current mortgage, not APR) of interest payable on a loan.',
      }),
    type: z
      .string()
      .nullable()
      .meta({ description: 'The type of interest charged (fixed or variable).' }),
  })
  .meta({ description: 'Object containing metadata about the interest rate for the mortgage.' })

export type MortgageInterestRate = z.infer<typeof MortgageInterestRateSchema>

export const MortgagePropertyAddressSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'The city name.' }),
    country: z.string().nullable().meta({ description: 'The ISO 3166-1 alpha-2 country code.' }),
    postal_code: z.string().nullable().meta({ description: 'The five or nine digit postal code.' }),
    region: z.string().nullable().meta({ description: 'The region or state (example "NC").' }),
    street: z
      .string()
      .nullable()
      .meta({ description: 'The full street address (example "564 Main Street, Apt 15").' }),
  })
  .meta({ description: 'Object containing fields describing property address.' })

export type MortgagePropertyAddress = z.infer<typeof MortgagePropertyAddressSchema>

export const MortgageLiabilitySchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The ID of the account that this liability belongs to.' }),
    account_number: z.string().meta({ description: 'The account number of the loan.' }),
    current_late_fee: z
      .number()
      .nullable()
      .meta({ description: 'The current outstanding amount charged for late payment.' }),
    escrow_balance: z
      .number()
      .nullable()
      .meta({
        description:
          'Total amount held in escrow to pay taxes and insurance on behalf of the borrower.',
      }),
    has_pmi: z
      .boolean()
      .nullable()
      .meta({
        description: 'Indicates whether the borrower has private mortgage insurance in effect.',
      }),
    has_prepayment_penalty: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates whether the borrower will pay a penalty for early payoff of mortgage.',
      }),
    interest_rate: MortgageInterestRateSchema,
    last_payment_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount of the last payment.' }),
    last_payment_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    loan_term: z
      .string()
      .nullable()
      .meta({ description: 'Full duration of mortgage as at origination (e.g. `10 year`).' }),
    loan_type_description: z
      .string()
      .nullable()
      .meta({
        description:
          'Description of the type of loan, for example `conventional`, `fixed`, or `variable`. This field is provided directly from the loan servicer and does not have an enumerated set of possible values.',
      }),
    maturity_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'Original date on which mortgage is due in full. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    next_monthly_payment: z
      .number()
      .nullable()
      .meta({ description: 'The amount of the next payment.' }),
    next_payment_due_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The due date for the next payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    origination_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    origination_principal_amount: z
      .number()
      .nullable()
      .meta({ description: 'The original principal balance of the mortgage.' }),
    past_due_amount: z
      .number()
      .nullable()
      .meta({ description: 'Amount of loan (principal + interest) past due for payment.' }),
    property_address: MortgagePropertyAddressSchema,
    ytd_interest_paid: z
      .number()
      .nullable()
      .meta({ description: 'The year to date (YTD) interest paid.' }),
    ytd_principal_paid: z.number().nullable().meta({ description: 'The YTD principal paid.' }),
  })
  .meta({ description: 'Contains details about a mortgage account.' })

export type MortgageLiability = z.infer<typeof MortgageLiabilitySchema>

export const StudentLoanStatusSchema = z
  .looseObject({
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date until which the loan will be in its current status. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
    type: z
      .enum([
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
      ])
      .nullable()
      .meta({ description: 'The status type of the student loan' }),
  })
  .meta({ description: 'An object representing the status of the student loan' })

export type StudentLoanStatus = z.infer<typeof StudentLoanStatusSchema>

export const PSLFStatusSchema = z
  .looseObject({
    estimated_eligibility_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The estimated date borrower will have completed 120 qualifying monthly payments. Returned in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    payments_made: z
      .number()
      .nullable()
      .meta({ description: 'The number of qualifying payments that have been made.' }),
    payments_remaining: z
      .number()
      .nullable()
      .meta({ description: 'The number of qualifying payments remaining.' }),
  })
  .meta({
    description:
      "Information about the student's eligibility in the Public Service Loan Forgiveness program. This is only returned if the institution is FedLoan (`ins_116527`). ",
  })

export type PSLFStatus = z.infer<typeof PSLFStatusSchema>

export const StudentRepaymentPlanSchema = z
  .looseObject({
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the repayment plan as provided by the servicer.' }),
    type: z
      .enum([
        'extended graduated',
        'extended standard',
        'graduated',
        'income-contingent repayment',
        'income-based repayment',
        'interest-only',
        'other',
        'pay as you earn',
        'revised pay as you earn',
        'standard',
      ])
      .nullable()
      .meta({ description: 'The type of the repayment plan.' }),
  })
  .meta({ description: 'An object representing the repayment plan for the student loan' })

export type StudentRepaymentPlan = z.infer<typeof StudentRepaymentPlanSchema>

export const ServicerAddressDataSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'The full city name' }),
    country: z.string().nullable().meta({ description: 'The ISO 3166-1 alpha-2 country code' }),
    postal_code: z.string().nullable().meta({ description: 'The postal code' }),
    region: z.string().nullable().meta({ description: 'The region or state\nExample: `"NC"`' }),
    street: z
      .string()
      .nullable()
      .meta({ description: 'The full street address\nExample: `"564 Main Street, APT 15"`' }),
  })
  .meta({
    description:
      'The address of the student loan servicer. This is generally the remittance address to which payments should be sent.',
  })

export type ServicerAddressData = z.infer<typeof ServicerAddressDataSchema>

export const StudentLoanSchema = z
  .looseObject({
    account_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the account that this liability belongs to.' }),
    account_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The account number of the loan. For some institutions, this may be a masked version of the number (e.g., the last 4 digits instead of the entire number).',
      }),
    disbursement_dates: z
      .array(z.iso.date())
      .nullable()
      .meta({
        description:
          'The dates on which loaned funds were disbursed or will be disbursed. These are often in the past. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    expected_payoff_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date when the student loan is expected to be paid off. Availability for this field is limited. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    guarantor: z.string().nullable().meta({ description: 'The guarantor of the student loan.' }),
    interest_rate_percentage: z
      .number()
      .meta({ description: 'The interest rate on the loan as a percentage.' }),
    is_overdue: z
      .boolean()
      .nullable()
      .meta({
        description:
          '`true` if a payment is currently overdue. Availability for this field is limited.',
      }),
    last_payment_amount: z
      .number()
      .nullable()
      .meta({ description: 'The amount of the last payment.' }),
    last_payment_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date of the last payment. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    last_statement_issue_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date of the last statement. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    loan_name: z
      .string()
      .nullable()
      .meta({ description: 'The type of loan, e.g., "Consolidation Loans".' }),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: z
      .number()
      .nullable()
      .meta({
        description:
          'The minimum payment due for the next billing cycle. There are some exceptions:\nSome institutions require a minimum payment across all loans associated with an account number. Our API presents that same minimum payment amount on each loan. The institutions that do this are: Great Lakes ( `ins_116861`), Firstmark (`ins_116295`), Commonbond Firstmark Services (`ins_116950`), Nelnet (`ins_116528`), EdFinancial Services (`ins_116304`), Granite State (`ins_116308`), and Oklahoma Student Loan Authority (`ins_116945`).\nFirstmark (`ins_116295` ) and Navient (`ins_116248`) will display as $0 if there is an autopay program in effect.',
      }),
    next_payment_due_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The due date for the next payment. The due date is `null` if a payment is not expected. A payment is not expected if `loan_status.type` is `deferment`, `in_school`, `consolidated`, `paid in full`, or `transferred`. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).',
      }),
    origination_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date on which the loan was initially lent. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n',
      }),
    origination_principal_amount: z
      .number()
      .nullable()
      .meta({ description: 'The original principal balance of the loan.' }),
    outstanding_interest_amount: z
      .number()
      .nullable()
      .meta({
        description:
          'The total dollar amount of the accrued interest balance. For Sallie Mae ( `ins_116944`), this amount is included in the current balance of the loan, so this field will return as `null`.',
      }),
    payment_reference_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The relevant account number that should be used to reference this loan for payments. In the majority of cases, `payment_reference_number` will match `account_number,` but in some institutions, such as Great Lakes (`ins_116861`), it will be different.',
      }),
    pslf_status: PSLFStatusSchema,
    repayment_plan: StudentRepaymentPlanSchema,
    sequence_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The sequence number of the student loan. Heartland ECSI (`ins_116948`) does not make this field available.',
      }),
    servicer_address: ServicerAddressDataSchema,
    ytd_interest_paid: z
      .number()
      .nullable()
      .meta({
        description:
          'The year to date (YTD) interest paid. Availability for this field is limited.',
      }),
    ytd_principal_paid: z
      .number()
      .nullable()
      .meta({
        description:
          'The year to date (YTD) principal paid. Availability for this field is limited.',
      }),
  })
  .meta({ description: 'Contains details about a student loan account' })

export type StudentLoan = z.infer<typeof StudentLoanSchema>

export const LiabilitiesObjectSchema = z
  .looseObject({
    credit: z
      .array(CreditCardLiabilitySchema)
      .nullable()
      .meta({ description: 'The credit accounts returned.' }),
    mortgage: z
      .array(MortgageLiabilitySchema)
      .nullable()
      .meta({ description: 'The mortgage accounts returned.' }),
    student: z
      .array(StudentLoanSchema)
      .nullable()
      .meta({ description: 'The student loan accounts returned.' }),
  })
  .meta({ description: 'An object containing liability accounts' })

export type LiabilitiesObject = z.infer<typeof LiabilitiesObjectSchema>

export const LiabilitiesGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({ description: 'An array of accounts associated with the Item' }),
    item: ItemSchema,
    liabilities: LiabilitiesObjectSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'LiabilitiesGetResponse defines the response schema for `/liabilities/get`',
  })

export type LiabilitiesGetResponse = z.infer<typeof LiabilitiesGetResponseSchema>

export const StudentLoanRepaymentModelSchema = z
  .looseObject({
    non_repayment_months: z
      .number()
      .meta({ description: 'Configures the number of months before repayment starts.' }),
    repayment_months: z
      .number()
      .meta({
        description: 'Configures the number of months of repayments before the loan is paid off.',
      }),
    type: z
      .string()
      .meta({ description: 'The only currently supported value for this field is `standard`.' }),
  })
  .meta({
    description:
      'Student loan repayment information used to configure Sandbox test data for the Liabilities product',
  })

export type StudentLoanRepaymentModel = z.infer<typeof StudentLoanRepaymentModelSchema>

export const LiabilityOverrideSchema = z
  .looseObject({
    balance_transfer_apr: z
      .number()
      .meta({
        description:
          'The balance transfer APR percentage value. Can only be set if `type` is `credit`.',
      }),
    cash_apr: z
      .number()
      .meta({
        description: 'The cash APR percentage value. Can only be set if `type` is `credit`.',
      }),
    expected_payoff_date: z.iso
      .date()
      .meta({
        description:
          'Override the `expected_payoff_date` field. Can only be set if `type` is `student`.',
      }),
    guarantor: z
      .string()
      .meta({
        description: 'Override the `guarantor` field. Can only be set if `type` is `student`.',
      }),
    interest_capitalization_grace_period_months: z
      .number()
      .meta({
        description:
          'If set, interest capitalization begins at the given number of months after loan origination. By default interest is never capitalized. Can only be set if `type` is `student`.',
      }),
    is_federal: z
      .boolean()
      .meta({
        description: 'Override the `is_federal` field. Can only be set if `type` is `student`.',
      }),
    is_overdue: z.boolean().meta({ description: 'Override the `is_overdue` field' }),
    last_payment_amount: z
      .number()
      .meta({
        description:
          'Override the `last_payment_amount` field. Can only be set if `type` is `credit`.',
      }),
    loan_name: z
      .string()
      .meta({
        description: 'Override the `loan_name` field. Can only be set if `type` is `student`.',
      }),
    loan_status: StudentLoanStatusSchema,
    minimum_payment_amount: z
      .number()
      .meta({
        description:
          'Override the `minimum_payment_amount` field. Can only be set if `type` is `credit` or `student`.',
      }),
    nominal_apr: z
      .number()
      .meta({
        description:
          'The interest rate on the loan as a percentage. Can only be set if `type` is `student`.',
      }),
    origination_date: z.iso
      .date()
      .meta({
        description:
          'The date on which the loan was initially lent, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Can only be set if `type` is `student`.',
      }),
    payment_reference_number: z
      .string()
      .meta({
        description:
          'Override the `payment_reference_number` field. Can only be set if `type` is `student`.',
      }),
    principal: z
      .number()
      .meta({
        description: 'The original loan principal. Can only be set if `type` is `student`.',
      }),
    pslf_status: PSLFStatusSchema,
    purchase_apr: z
      .number()
      .meta({
        description:
          'The purchase APR percentage value. For simplicity, this is the only interest rate used to calculate interest charges. Can only be set if `type` is `credit`.',
      }),
    repayment_model: StudentLoanRepaymentModelSchema,
    repayment_plan_description: z
      .string()
      .meta({
        description:
          'Override the `repayment_plan.description` field. Can only be set if `type` is `student`.',
      }),
    repayment_plan_type: z
      .string()
      .meta({
        description:
          'Override the `repayment_plan.type` field. Can only be set if `type` is `student`. Possible values are: `"extended graduated"`, `"extended standard"`, `"graduated"`, `"income-contingent repayment"`, `"income-based repayment"`, `"interest only"`, `"other"`, `"pay as you earn"`, `"revised pay as you earn"`, or `"standard"`.',
      }),
    sequence_number: z
      .string()
      .meta({
        description:
          'Override the `sequence_number` field. Can only be set if `type` is `student`.',
      }),
    servicer_address: AddressSchema,
    special_apr: z
      .number()
      .meta({
        description: 'The special APR percentage value. Can only be set if `type` is `credit`.',
      }),
    type: z
      .string()
      .meta({
        description:
          'The type of the liability object, either `credit` or `student`. Mortgages are not currently supported in the custom Sandbox.',
      }),
  })
  .meta({ description: 'Used to configure Sandbox test data for the Liabilities product' })

export type LiabilityOverride = z.infer<typeof LiabilityOverrideSchema>

export const LinkDeliveryVerificationStatusSchema = z
  .enum([
    'automatically_verified',
    'pending_automatic_verification',
    'pending_manual_verification',
    'manually_verified',
    'verification_expired',
    'verification_failed',
  ])
  .meta({ description: "Indicates an Item's micro-deposit-based verification status." })

export type LinkDeliveryVerificationStatus = z.infer<typeof LinkDeliveryVerificationStatusSchema>

export const LinkDeliveryAccountSchema = z
  .looseObject({
    class_type: z
      .string()
      .meta({
        description:
          'If micro-deposit verification is being used, indicates whether the account being verified is a `business` or `personal` account.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The Plaid `account_id`' }).exactOptional(),
    mask: z
      .string()
      .meta({
        description:
          "The last 2-4 alphanumeric characters of an account's official account number. Note that the mask may be non-unique between an Item's accounts. It may also not match the mask that the bank displays to the user.",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The official account name' }).exactOptional(),
    subtype: z
      .string()
      .meta({
        description:
          'The account subtype. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The account type. See the [Account schema](https://plaid.com/docs/api/accounts/#account-type-schema) for a full list of possible values',
      })
      .exactOptional(),
    verification_status: LinkDeliveryVerificationStatusSchema.exactOptional(),
  })
  .meta({ description: 'Information related to account attached to the connected Item' })

export type LinkDeliveryAccount = z.infer<typeof LinkDeliveryAccountSchema>

export const LinkDeliveryInstitutionSchema = z
  .looseObject({
    institution_id: z
      .string()
      .meta({ description: 'The Plaid institution identifier' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The full institution name, such as 'Wells Fargo'" })
      .exactOptional(),
  })
  .meta({ description: 'Information related to the financial institution.' })

export type LinkDeliveryInstitution = z.infer<typeof LinkDeliveryInstitutionSchema>

export const LinkCallbackMetadataSchema = z
  .looseObject({
    accounts: z
      .array(LinkDeliveryAccountSchema)
      .meta({
        description:
          'A list of accounts attached to the connected Item. If Account Select is enabled via the developer dashboard, accounts will only include selected accounts.',
      })
      .exactOptional(),
    event_name: z
      .string()
      .meta({ description: 'Name of the Link callback e.g `onEvent`, `onExit`, `onSuccess`' })
      .exactOptional(),
    institution: LinkDeliveryInstitutionSchema.exactOptional(),
    link_session_id: z
      .string()
      .meta({
        description:
          "A unique identifier associated with a user's actions and events through the Link flow. Include this identifier when opening a support ticket for faster turnaround.",
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'The request ID for the last request made by Link. This can be shared with Plaid Support to expedite investigation.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Indicates where in the flow the Link user exited' })
      .exactOptional(),
  })
  .meta({ description: 'Information related to the callback from the hosted Link session.' })

export type LinkCallbackMetadata = z.infer<typeof LinkCallbackMetadataSchema>

export const LinkDeliveryCallbackWebhookSchema = z
  .looseObject({
    error: PlaidErrorSchema.exactOptional(),
    link_callback_metadata: LinkCallbackMetadataSchema,
    link_delivery_session_id: z
      .string()
      .meta({ description: 'The ID of the link delivery session.' }),
    timestamp: z
      .string()
      .meta({
        description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    webhook_code: z.string().meta({ description: '`LINK_CALLBACK`' }),
    webhook_type: z.string().meta({ description: '`LINK_DELIVERY`' }),
  })
  .meta({
    description:
      'Webhook containing metadata proxied over from Link callback e.g `onEvent`, `onExit`, `onSuccess`.',
  })

export type LinkDeliveryCallbackWebhook = z.infer<typeof LinkDeliveryCallbackWebhookSchema>

export const LinkDeliveryDeliveryMethodSchema = z
  .enum(['SMS', 'EMAIL'])
  .meta({
    description:
      'The delivery method to be used to deliver the Link Delivery URL.\n\n`SMS`: The URL will be delivered through SMS\n\n`EMAIL`: The URL will be delivered through email',
  })

export type LinkDeliveryDeliveryMethod = z.infer<typeof LinkDeliveryDeliveryMethodSchema>

export const LinkDeliveryCommunicationMethodSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'The address to deliver the Link Delivery URL' })
      .exactOptional(),
    method: LinkDeliveryDeliveryMethodSchema.exactOptional(),
  })
  .meta({
    description: 'The communication method containing both the type and address to send the URL.',
  })

export type LinkDeliveryCommunicationMethod = z.infer<typeof LinkDeliveryCommunicationMethodSchema>

export const LinkDeliveryCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    communication_methods: z
      .array(LinkDeliveryCommunicationMethodSchema)
      .meta({ description: 'The list of communication methods to send the Link Delivery URL to.' }),
    link_token: z
      .string()
      .meta({
        description:
          'A `link_token` from a previous invocation of `/link/token/create` with Link Delivery enabled.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'LinkDeliveryCreateRequest defines the request schema for `/link_delivery/create`',
  })

export type LinkDeliveryCreateRequest = z.infer<typeof LinkDeliveryCreateRequestSchema>

export const LinkDeliveryCreateResponseSchema = z
  .looseObject({
    link_delivery_session_id: z
      .string()
      .meta({
        description:
          'The ID for the Link Delivery session. Same as the `link_token` string excluding the "link-{env}-" prefix.',
      }),
    link_delivery_url: z
      .string()
      .meta({
        description:
          'The URL to the Link Delivery session, which will be delivered by the specified delivery method.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'LinkDeliveryCreateResponse defines the response schema for `/link_delivery/create`',
  })

export type LinkDeliveryCreateResponse = z.infer<typeof LinkDeliveryCreateResponseSchema>

export const LinkDeliveryGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    link_delivery_session_id: z
      .string()
      .meta({
        description:
          'The ID for the Link Delivery session from a previous invocation of `/link_delivery/create`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'LinkDeliveryGetRequest defines the request schema for `/link_delivery/get`',
  })

export type LinkDeliveryGetRequest = z.infer<typeof LinkDeliveryGetRequestSchema>

export const LinkDeliverySessionStatusSchema = z
  .enum(['CREATED', 'OPENED', 'COMPLETED', 'EXPIRED'])
  .meta({
    description:
      'The status of the given Link Delivery Session.\n\n`CREATED`: The session is created but not yet accessed by the user\n\n`OPENED`: The session is opened by the user but not yet completed\n\n`COMPLETED`: The session has been completed by the user\n\n`EXPIRED`: The session has expired',
  })

export type LinkDeliverySessionStatus = z.infer<typeof LinkDeliverySessionStatusSchema>

export const LinkDeliveryGetResponseSchema = z
  .looseObject({
    access_tokens: z
      .array(AccessTokenSchema)
      .nullable()
      .meta({ description: 'An array of access tokens associated with the Link Delivery session.' })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was completed at.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Link Delivery Session was created at.',
      }),
    item_ids: z
      .array(ItemIdSchema)
      .nullable()
      .meta({ description: 'An array of `item_id`s associated with the Link Delivery session.' })
      .exactOptional(),
    request_id: RequestIDSchema,
    status: LinkDeliverySessionStatusSchema,
  })
  .meta({
    description: 'LinkDeliveryGetRequest defines the response schema for `/link_delivery/get`',
  })

export type LinkDeliveryGetResponse = z.infer<typeof LinkDeliveryGetResponseSchema>

export const LinkDeliveryWebhookCommunicationMethodSchema = z
  .enum(['sms', 'email'])
  .meta({ description: 'The communication method used to deliver the hosted link session' })

export type LinkDeliveryWebhookCommunicationMethod = z.infer<
  typeof LinkDeliveryWebhookCommunicationMethodSchema
>

export const LinkDeliveryWebhookDeliveryStatusSchema = z
  .enum(['succeeded', 'failed'])
  .meta({ description: 'The status of the delivery of the hosted link to the user' })

export type LinkDeliveryWebhookDeliveryStatus = z.infer<
  typeof LinkDeliveryWebhookDeliveryStatusSchema
>

export const LinkDeliveryMetadataSchema = z
  .looseObject({
    communication_method: LinkDeliveryWebhookCommunicationMethodSchema.exactOptional(),
    delivery_status: LinkDeliveryWebhookDeliveryStatusSchema.exactOptional(),
  })
  .meta({
    description: 'Information related to the related to the delivery of the link session to users',
  })

export type LinkDeliveryMetadata = z.infer<typeof LinkDeliveryMetadataSchema>

export const LinkOAuthCorrelationIdExchangeRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    link_correlation_id: z
      .string()
      .meta({ description: 'A `link_correlation_id` from a received OAuth redirect URI callback' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'LinkOAuthCorrelationIdExchangeRequest defines the request schema for `/link/oauth/correlation_id/exchange`',
  })

export type LinkOAuthCorrelationIdExchangeRequest = z.infer<
  typeof LinkOAuthCorrelationIdExchangeRequestSchema
>

export const LinkOAuthCorrelationIdExchangeResponseSchema = z
  .looseObject({
    link_token: z
      .string()
      .meta({
        description:
          'The `link_token` associated to the given `link_correlation_id`, which can be used to re-initialize Link.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'LinkOAuthCorrelationIdExchangeResponse defines the response schema for `/link/oauth/correlation_id/exchange`',
  })

export type LinkOAuthCorrelationIdExchangeResponse = z.infer<
  typeof LinkOAuthCorrelationIdExchangeResponseSchema
>

export const LinkTokenAccountFiltersSchema = z
  .looseObject({
    credit: CreditFilterSchema.exactOptional(),
    depository: DepositoryFilterSchema.exactOptional(),
    investment: InvestmentFilterSchema.exactOptional(),
    loan: LoanFilterSchema.exactOptional(),
  })
  .meta({
    description:
      'By default, Link will provide limited account filtering: it will only display Institutions that are compatible with all products supplied in the `products` parameter of `/link/token/create`, and, if `auth` is specified in the `products` array, will also filter out accounts other than `checking` and `savings` accounts on the Account Select pane. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link. For a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of accounts shown by the bank in the OAuth window.\n',
  })

export type LinkTokenAccountFilters = z.infer<typeof LinkTokenAccountFiltersSchema>

export const LinkTokenCreateCreditFilterSchema = z
  .looseObject({ account_subtypes: CreditAccountSubtypesSchema.exactOptional() })
  .meta({ description: 'A filter to apply to `credit`-type accounts' })

export type LinkTokenCreateCreditFilter = z.infer<typeof LinkTokenCreateCreditFilterSchema>

export const LinkTokenCreateDepositoryFilterSchema = z
  .looseObject({ account_subtypes: DepositoryAccountSubtypesSchema.exactOptional() })
  .meta({ description: 'A filter to apply to `depository`-type accounts' })

export type LinkTokenCreateDepositoryFilter = z.infer<typeof LinkTokenCreateDepositoryFilterSchema>

export const LinkTokenCreateInstitutionDataSchema = z
  .object({
    routing_number: z
      .string()
      .meta({ description: 'The routing number of the bank to highlight.' })
      .exactOptional(),
  })
  .meta({ description: 'A map containing data used to highlight institutions in Link.' })

export type LinkTokenCreateInstitutionData = z.infer<typeof LinkTokenCreateInstitutionDataSchema>

export const LinkTokenCreateInvestmentFilterSchema = z
  .looseObject({ account_subtypes: InvestmentAccountSubtypesSchema.exactOptional() })
  .meta({
    description:
      'A filter to apply to `investment`-type accounts (or `brokerage`-type accounts for API versions 2018-05-22 and earlier).',
  })

export type LinkTokenCreateInvestmentFilter = z.infer<typeof LinkTokenCreateInvestmentFilterSchema>

export const LinkTokenCreateLoanFilterSchema = z
  .looseObject({ account_subtypes: LoanAccountSubtypesSchema.exactOptional() })
  .meta({ description: 'A filter to apply to `loan`-type accounts' })

export type LinkTokenCreateLoanFilter = z.infer<typeof LinkTokenCreateLoanFilterSchema>

export const LinkTokenCreateRequestAuthSchema = z
  .object({
    auth_type_select_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether Auth Type Select is enabled for the Link session, allowing the end user to choose between linking instantly or manually prior to selecting their financial institution. Note that this can only be true if `same_day_microdeposits_enabled` is set to true.',
      })
      .exactOptional(),
    automated_microdeposits_enabled: z
      .boolean()
      .meta({
        description:
          'Specifies whether the Link session is enabled for the Automated Micro-deposits flow.',
      })
      .exactOptional(),
    flow_type: z
      .literal('FLEXIBLE_AUTH')
      .meta({
        description: 'This field has been deprecated in favor of `auth_type_select_enabled`.',
        deprecated: true,
      })
      .exactOptional(),
    instant_match_enabled: z
      .boolean()
      .meta({
        description:
          'Specifies whether the Link session is enabled for the Instant Match flow. As of November 2022, Instant Match will be enabled by default. Instant Match can be disabled by setting this field to `false`.',
      })
      .exactOptional(),
    same_day_microdeposits_enabled: z
      .boolean()
      .meta({
        description:
          'Specifies whether the Link session is enabled for the Same Day Micro-deposits flow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with the Auth product. This field can be used to enable or disable extended Auth flows for the resulting Link session. Omitting any field will result in a default that can be configured by your account manager.',
  })

export type LinkTokenCreateRequestAuth = z.infer<typeof LinkTokenCreateRequestAuthSchema>

export const LinkTokenCreateRequestDepositSwitchSchema = z
  .object({
    deposit_switch_id: z
      .string()
      .meta({
        description: 'The `deposit_switch_id` provided by the `/deposit_switch/create` endpoint.',
      }),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with the Deposit Switch (beta) product. This field is required if `deposit_switch` is included in the `products` array.',
  })

export type LinkTokenCreateRequestDepositSwitch = z.infer<
  typeof LinkTokenCreateRequestDepositSwitchSchema
>

export const LinkTokenCreateRequestEmploymentBankIncomeSchema = z
  .object({
    days_requested: z
      .int()
      .meta({
        description: 'The number of days of data to request for the Bank Employment product.',
      }),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with Bank Employment. This field is required if `employment` is included in the `products` array and `bank` is specified in `employment_source_types`.',
  })

export type LinkTokenCreateRequestEmploymentBankIncome = z.infer<
  typeof LinkTokenCreateRequestEmploymentBankIncomeSchema
>

export const LinkTokenCreateRequestEmploymentSchema = z
  .object({
    bank_employment: LinkTokenCreateRequestEmploymentBankIncomeSchema.exactOptional(),
    employment_source_types: z
      .array(EmploymentSourceTypeSchema)
      .meta({
        description:
          'The types of source employment data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with the Employment product. This field is required if `employment` is included in the `products` array.',
  })

export type LinkTokenCreateRequestEmployment = z.infer<
  typeof LinkTokenCreateRequestEmploymentSchema
>

export const LinkTokenEUConfigSchema = z
  .object({
    headless: z
      .boolean()
      .meta({ description: 'If `true`, open Link without an initial UI. Defaults to `false`.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters for EU flows' })

export type LinkTokenEUConfig = z.infer<typeof LinkTokenEUConfigSchema>

export const LinkTokenCreateRequestIdentityVerificationSchema = z
  .object({
    consent: IdentityVerificationConsentSchema.exactOptional(),
    gave_consent: IdentityVerificationConsentSchema.exactOptional(),
    template_id: IdentityVerificationTemplateIDSchema,
  })
  .meta({
    description:
      'Specifies option for initializing Link for use with the Identity Verification product.',
  })

export type LinkTokenCreateRequestIdentityVerification = z.infer<
  typeof LinkTokenCreateRequestIdentityVerificationSchema
>

export const LinkTokenCreateRequestIncomeVerificationBankIncomeSchema = z
  .object({
    days_requested: z
      .int()
      .meta({ description: 'The number of days of data to request for the Bank Income product' }),
    enable_multiple_items: z
      .boolean()
      .nullable()
      .default(false)
      .meta({ description: 'Whether to enable multiple Items to be added in the Link session' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with Bank Income. This field is required if `income_verification` is included in the `products` array and `bank` is specified in `income_source_types`.',
  })

export type LinkTokenCreateRequestIncomeVerificationBankIncome = z.infer<
  typeof LinkTokenCreateRequestIncomeVerificationBankIncomeSchema
>

export const LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema = z
  .object({
    flow_types: z
      .array(IncomeVerificationPayrollFlowTypeSchema)
      .nullable()
      .meta({
        description:
          'The types of payroll income verification to enable for the Link session. If none are specified, then users will see both document and digital payroll income.',
      })
      .exactOptional(),
    is_update_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'An identifier to indicate whether the income verification Link token will be used for an update or not',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies options for initializing Link for use with Payroll Income.' })

export type LinkTokenCreateRequestIncomeVerificationPayrollIncome = z.infer<
  typeof LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema
>

export const UserStatedIncomeSourceCategorySchema = z
  .enum([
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
  ])
  .meta({ description: 'The income category for a specified income source' })

export type UserStatedIncomeSourceCategory = z.infer<typeof UserStatedIncomeSourceCategorySchema>

export const UserStatedIncomeSourceFrequencySchema = z
  .enum(['UNKNOWN', 'WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY'])
  .meta({ description: 'The pay frequency of a specified income source' })

export type UserStatedIncomeSourceFrequency = z.infer<typeof UserStatedIncomeSourceFrequencySchema>

export const UserStatedIncomeSourcePayTypeSchema = z
  .enum(['UNKNOWN', 'GROSS', 'NET'])
  .meta({
    description: 'The pay type - `GROSS`, `NET`, or `UNKNOWN` for a specified income source',
  })

export type UserStatedIncomeSourcePayType = z.infer<typeof UserStatedIncomeSourcePayTypeSchema>

export const LinkTokenCreateRequestUserStatedIncomeSourceSchema = z
  .object({
    category: UserStatedIncomeSourceCategorySchema.exactOptional(),
    employer: z
      .string()
      .meta({ description: 'The employer corresponding to an income source specified by the user' })
      .exactOptional(),
    pay_annual: z
      .number()
      .meta({ description: 'The income amount paid annually for a specified income source' })
      .exactOptional(),
    pay_frequency: UserStatedIncomeSourceFrequencySchema.exactOptional(),
    pay_per_cycle: z
      .number()
      .meta({ description: 'The income amount paid per cycle for a specified income source' })
      .exactOptional(),
    pay_type: UserStatedIncomeSourcePayTypeSchema.exactOptional(),
  })
  .meta({ description: 'Specifies user stated income sources for the Income product' })

export type LinkTokenCreateRequestUserStatedIncomeSource = z.infer<
  typeof LinkTokenCreateRequestUserStatedIncomeSourceSchema
>

export const LinkTokenCreateRequestIncomeVerificationSchema = z
  .object({
    access_tokens: z
      .array(AccessTokenSchema)
      .meta({
        description:
          'An array of access tokens corresponding to Items that a user has previously connected with. Data from these institutions will be cross-referenced with document data received during the Document Income flow to help verify that the uploaded documents are accurate. If the `transactions` product was not initialized for these Items during link, it will be initialized after this Link session.\n\nThis field should only be used with the `payroll` income source type.',
      })
      .exactOptional(),
    asset_report_id: z
      .string()
      .meta({
        description:
          'The `asset_report_id` of an asset report associated with the user, as provided by `/asset_report/create`. Providing an `asset_report_id` is optional and can be used to verify the user through a streamlined flow. If provided, the bank linking flow will be skipped.',
      })
      .exactOptional(),
    bank_income: LinkTokenCreateRequestIncomeVerificationBankIncomeSchema.exactOptional(),
    income_source_types: z
      .array(IncomeVerificationSourceTypeSchema)
      .meta({
        description:
          'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      })
      .exactOptional(),
    income_verification_id: z
      .string()
      .meta({
        description:
          'The `income_verification_id` of the verification instance, as provided by `/income/verification/create`.',
        deprecated: true,
      })
      .exactOptional(),
    payroll_income: LinkTokenCreateRequestIncomeVerificationPayrollIncomeSchema.exactOptional(),
    precheck_id: z
      .string()
      .meta({
        description:
          'The ID of a precheck created with `/income/verification/precheck`. Will be used to improve conversion of the income verification flow by streamlining the Link interface presented to the end user.',
      })
      .exactOptional(),
    stated_income_sources: z
      .array(LinkTokenCreateRequestUserStatedIncomeSourceSchema)
      .meta({ description: 'A list of user stated income sources' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with the Income product. This field is required if `income_verification` is included in the `products` array.',
  })

export type LinkTokenCreateRequestIncomeVerification = z.infer<
  typeof LinkTokenCreateRequestIncomeVerificationSchema
>

export const LinkTokenInvestmentsSchema = z
  .object({
    allow_unverified_crypto_wallets: z
      .boolean()
      .meta({
        description:
          'If `true`, allow self-custody crypto wallets to be added without requiring signature verification. Defaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration parameters for the Investments product' })

export type LinkTokenInvestments = z.infer<typeof LinkTokenInvestmentsSchema>

export const LinkTokenCreateRequestPaymentInitiationSchema = z
  .object({
    consent_id: z
      .string()
      .meta({
        description:
          'The `consent_id` provided by the `/payment_initiation/consent/create` endpoint.',
      })
      .exactOptional(),
    payment_id: z
      .string()
      .meta({
        description:
          'The `payment_id` provided by the `/payment_initiation/payment/create` endpoint.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for use with the Payment Initiation (Europe) product. This field is required if `payment_initiation` is included in the `products` array. Either `payment_id` or `consent_id` must be provided.',
  })

export type LinkTokenCreateRequestPaymentInitiation = z.infer<
  typeof LinkTokenCreateRequestPaymentInitiationSchema
>

export const LinkTokenCreateRequestTransferSchema = z
  .object({
    intent_id: z
      .string()
      .meta({ description: 'The `id` returned by the `/transfer/intent/create` endpoint.' })
      .exactOptional(),
    payment_profile_token: z
      .string()
      .meta({
        description:
          'The `payment_profile_token` returned by the `/payment_profile/create` endpoint.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies options for initializing Link for use with the Transfer product.',
  })

export type LinkTokenCreateRequestTransfer = z.infer<typeof LinkTokenCreateRequestTransferSchema>

export const LinkTokenCreateRequestUpdateSchema = z
  .object({
    account_selection_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If `true`, enables [update mode with Account Select](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for initializing Link for [update mode](https://plaid.com/docs/link/update-mode).',
  })

export type LinkTokenCreateRequestUpdate = z.infer<typeof LinkTokenCreateRequestUpdateSchema>

export const LinkTokenCreateRequestUserSchema = z
  .object({
    address: UserAddressSchema.exactOptional(),
    client_user_id: z
      .string()
      .meta({
        description:
          'A unique ID representing the end user. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`. It is currently used as a means of searching logs for the given user in the Plaid Dashboard.',
      }),
    date_of_birth: z.iso
      .date()
      .nullable()
      .meta({
        description: 'To be provided in the format "yyyy-mm-dd". Not currently used.',
        deprecated: true,
      })
      .exactOptional(),
    email_address: z
      .string()
      .meta({
        description:
          "The user's email address. This field is optional, but required to enable the [pre-authenticated returning user flow](https://plaid.com/docs/link/returning-user/#pre-authenticated-rux).",
      })
      .exactOptional(),
    email_address_verified_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the email address was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for an email address that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`',
        deprecated: true,
      })
      .exactOptional(),
    id_number: UserIDNumberSchema.exactOptional(),
    legal_name: z
      .string()
      .meta({
        description:
          "The user's full legal name, used for [micro-deposit based verification flows](https://plaid.com/docs/auth/coverage/). For a small number of customers on legacy flows, providing this field is required to enable micro-deposit-based flows. For all other customers, this field is optional, but providing the user's name in this field when using micro-deposit-based verification will enable certain risk checks and can reduce micro-deposit fraud.",
      })
      .exactOptional(),
    name: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              "The user's full name. Optional if using the [Identity Verification](https://plaid.com/docs/api/products/identity-verification) product; if not using Identity Verification, this field is not allowed. Users will not be asked for their name when this field is provided.",
          }),
      )
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description:
          "The user's phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format. This field is optional, but required to enable the [returning user experience](https://plaid.com/docs/link/returning-user).",
      })
      .exactOptional(),
    phone_number_verified_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time the phone number was verified in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDThh:mm:ssZ`). This was previously an optional field used in the [returning user experience](https://plaid.com/docs/link/returning-user). This field is no longer required to enable the returning user experience.\n\n Only pass a verification time for a phone number that you have verified. If you have performed verification but don’t have the time, you may supply a signal value of the start of the UNIX epoch.\n\n Example: `2020-01-01T00:00:00Z`\n',
        deprecated: true,
      })
      .exactOptional(),
    ssn: z
      .string()
      .meta({
        description: 'To be provided in the format "ddd-dd-dddd". Not currently used.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object specifying information about the end user who will be linking their account.',
  })

export type LinkTokenCreateRequestUser = z.infer<typeof LinkTokenCreateRequestUserSchema>

export const LinkTokenCreateRequestSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description:
          'The `access_token` associated with the Item to update or reference, used when updating, modifying, or accessing an existing `access_token`. Used when launching Link in update mode, when completing the Same-day (manual) Micro-deposit flow, or (optionally) when initializing Link for a returning user as part of the Transfer UI flow.',
      })
      .exactOptional(),
    account_filters: LinkTokenAccountFiltersSchema.exactOptional(),
    additional_consented_products: z
      .array(ProductsSchema)
      .meta({
        description:
          '(Beta) This field has no effect unless you are participating in the Product Scope Transparency beta program.\nList of additional Plaid product(s) you wish to collect consent for. These products will not be billed until you start using them by calling the relevant endpoints.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically have consent collected.\n\nInstitutions that do not support these products will still be shown in Link',
      })
      .exactOptional(),
    android_package_name: z
      .string()
      .meta({
        description:
          "The name of your app's Android package. Required if using the `link_token` to initialize Link on Android. When creating a `link_token` for initializing Link on other platforms, this field must be left blank. Any package name specified here must also be added to the Allowed Android package names setting on the [developer dashboard](https://dashboard.plaid.com/team/api). ",
      })
      .exactOptional(),
    auth: LinkTokenCreateRequestAuthSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_name: z
      .string()
      .meta({
        description:
          'The name of your application, as it should be displayed in Link. Maximum length of 30 characters. If a value longer than 30 characters is provided, Link will display "This Application" instead.',
      }),
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .meta({
        description:
          "Specify an array of Plaid-supported country codes using the ISO-3166-1 alpha-2 country code standard. Institutions from all listed countries will be shown. For a complete mapping of supported products by country, see https://plaid.com/global/.\n\nIf Link is launched with multiple country codes, only products that you are enabled for in all countries will be used by Link. Note that while all countries are enabled by default in Sandbox and Development, in Production only US and Canada are enabled by default. To gain access to European institutions in the Production environment, [file a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access) via the Plaid dashboard. If you initialize with a European country code, your users will see the European consent panel during the Link flow.\n\nIf using a Link customization, make sure the country codes in the customization match those specified in `country_codes`. If both `country_codes` and a Link customization are used, the value in `country_codes` may override the value in the customization.\n\nIf using the Auth features Instant Match, Same-day Micro-deposits, or Automated Micro-deposits, `country_codes` must be set to `['US']`.",
      }),
    deposit_switch: LinkTokenCreateRequestDepositSwitchSchema.exactOptional(),
    employment: LinkTokenCreateRequestEmploymentSchema.exactOptional(),
    eu_config: LinkTokenEUConfigSchema.exactOptional(),
    identity_verification: LinkTokenCreateRequestIdentityVerificationSchema.exactOptional(),
    income_verification: LinkTokenCreateRequestIncomeVerificationSchema.exactOptional(),
    institution_data: LinkTokenCreateInstitutionDataSchema.exactOptional(),
    institution_id: z
      .string()
      .meta({
        description:
          'Used for certain Europe-only configurations, as well as certain legacy use cases in other regions.',
      })
      .exactOptional(),
    investments: LinkTokenInvestmentsSchema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The language that Link should be displayed in.\n\nSupported languages are:\n- Danish (`'da'`)\n- Dutch (`'nl'`)\n- English (`'en'`)\n- Estonian (`'et'`)\n- French (`'fr'`)\n- German (`'de'`)\n- Italian (`'it'`)\n- Latvian (`'lv'`)\n- Lithuanian (`'lt'`)\n- Norwegian (`'no'`)\n- Polish (`'po'`)\n- Romanian (`'ro'`)\n- Spanish (`'es'`)\n- Swedish (`'se'`)\n\nWhen using a Link customization, the language configured here must match the setting in the customization, or the customization will not be applied.",
      }),
    link_customization_name: z
      .string()
      .meta({
        description:
          'The name of the Link customization from the Plaid Dashboard to be applied to Link. If not specified, the `default` customization will be used. When using a Link customization, the language in the customization must match the language selected via the `language` parameter, and the countries in the customization should match the country codes selected via `country_codes`.',
      })
      .exactOptional(),
    payment_initiation: LinkTokenCreateRequestPaymentInitiationSchema.exactOptional(),
    products: z
      .array(ProductsSchema)
      .meta({
        description:
          'List of Plaid product(s) you wish to use. If launching Link in update mode, should be omitted; required otherwise.\n\n`balance` is *not* a valid value, the Balance product does not require explicit initialization and will automatically be initialized when any other product is initialized.\n\nThe products specified here will determine which institutions will be available to your users in Link. Only institutions that support *all* requested products can be selected; a if a user attempts to select an institution that does not support a listed product, a "Connectivity not supported" error message will appear in Link. To maximize the number of institutions available, initialize Link with the minimal product set required for your use case. Additional products can be added after Link initialization by calling the relevant endpoints. For details and exceptions, see [Choosing when to initialize products](https://plaid.com/docs/link/initializing-products/).\n\nNote that, unless you have opted to disable Instant Match support, institutions that support Instant Match will also be shown in Link if `auth` is specified as a product, even though these institutions do not contain `auth` in their product array.\n\nIn Production, you will be billed for each product that you specify when initializing Link. Note that a product cannot be removed from an Item once the Item has been initialized with that product. To stop billing on an Item for subscription-based products, such as Liabilities, Investments, and Transactions, remove the Item via `/item/remove`.',
      })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({
        description:
          'A URI indicating the destination where a user should be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. The `redirect_uri` should not contain any query parameters. When used in Production or Development, must be an https URI. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. If `android_package_name` is specified, this field should be left blank.  Note that any redirect URI must also be added to the Allowed redirect URIs list in the [developer dashboard](https://dashboard.plaid.com/team/api).',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transfer: LinkTokenCreateRequestTransferSchema.exactOptional(),
    update: LinkTokenCreateRequestUpdateSchema.exactOptional(),
    user: LinkTokenCreateRequestUserSchema,
    user_token: z
      .string()
      .meta({
        description:
          'A user token generated using `/user/create`. Any Item created during the Link session will be associated with the user.',
      })
      .exactOptional(),
    webhook: z
      .string()
      .meta({ description: 'The destination URL to which any webhooks should be sent.' })
      .exactOptional(),
  })
  .meta({
    description: 'LinkTokenCreateRequest defines the request schema for `/link/token/create`',
  })

export type LinkTokenCreateRequest = z.infer<typeof LinkTokenCreateRequestSchema>

export const LinkTokenCreateRequestAccountSubtypesSchema = z
  .object({
    credit: LinkTokenCreateCreditFilterSchema.exactOptional(),
    depository: LinkTokenCreateDepositoryFilterSchema.exactOptional(),
    investment: LinkTokenCreateInvestmentFilterSchema.exactOptional(),
    loan: LinkTokenCreateLoanFilterSchema.exactOptional(),
  })
  .meta({
    description:
      'By default, Link will only display account types that are compatible with all products supplied in the `products` parameter of `/link/token/create`. You can further limit the accounts shown in Link by using `account_filters` to specify the account subtypes to be shown in Link. Only the specified subtypes will be shown. This filtering applies to both the Account Select view (if enabled) and the Institution Select view. Institutions that do not support the selected subtypes will be omitted from Link. To indicate that all subtypes should be shown, use the value `"all"`. If the `account_filters` filter is used, any account type for which a filter is not specified will be entirely omitted from Link.\n\nFor a full list of valid types and subtypes, see the [Account schema](https://plaid.com/docs/api/accounts#account-type-schema).\n\nFor institutions using OAuth, the filter will not affect the list of institutions or accounts shown by the bank in the OAuth window.\n',
  })

export type LinkTokenCreateRequestAccountSubtypes = z.infer<
  typeof LinkTokenCreateRequestAccountSubtypesSchema
>

export const LinkTokenCreateResponseSchema = z
  .looseObject({
    expiration: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `link_token` created to generate a `public_token` that will be exchanged for a new `access_token` expires after 4 hours. A `link_token` created for an existing Item (such as when updating an existing `access_token` by launching Link in update mode) expires after 30 minutes.',
      }),
    link_token: z
      .string()
      .meta({
        description:
          'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'LinkTokenCreateResponse defines the response schema for `/link/token/create`',
  })

export type LinkTokenCreateResponse = z.infer<typeof LinkTokenCreateResponseSchema>

export const LinkTokenGetMetadataResponseSchema = z
  .looseObject({
    account_filters: AccountFiltersResponseSchema.exactOptional(),
    client_name: z
      .string()
      .nullable()
      .meta({ description: 'The `client_name` specified in the `/link/token/create` call.' }),
    country_codes: z
      .array(CountryCodeSchema)
      .meta({ description: 'The `country_codes` specified in the `/link/token/create` call.' }),
    initial_products: z
      .array(ProductsSchema)
      .meta({ description: 'The `products` specified in the `/link/token/create` call.' }),
    institution_data: LinkTokenCreateInstitutionDataSchema.exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({ description: 'The `language` specified in the `/link/token/create` call.' }),
    redirect_uri: z
      .string()
      .nullable()
      .meta({ description: 'The `redirect_uri` specified in the `/link/token/create` call.' }),
    webhook: z
      .string()
      .nullable()
      .meta({ description: 'The `webhook` specified in the `/link/token/create` call.' }),
  })
  .meta({
    description:
      'An object specifying the arguments originally provided to the `/link/token/create` call.',
  })

export type LinkTokenGetMetadataResponse = z.infer<typeof LinkTokenGetMetadataResponseSchema>

export const LinkTokenGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    link_token: z
      .string()
      .meta({ description: 'A `link_token` from a previous invocation of `/link/token/create`' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'LinkTokenGetRequest defines the request schema for `/link/token/get`' })

export type LinkTokenGetRequest = z.infer<typeof LinkTokenGetRequestSchema>

export const LinkTokenGetResponseSchema = z
  .looseObject({
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The creation timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    expiration: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The expiration timestamp for the `link_token`, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    link_token: z
      .string()
      .meta({
        description:
          'A `link_token`, which can be supplied to Link in order to initialize it and receive a `public_token`, which can be exchanged for an `access_token`.',
      }),
    metadata: LinkTokenGetMetadataResponseSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'LinkTokenGetResponse defines the response schema for `/link/token/get`' })

export type LinkTokenGetResponse = z.infer<typeof LinkTokenGetResponseSchema>

export const LinkUserDeliveryStatusWebhookSchema = z
  .looseObject({
    link_delivery_metadata: LinkDeliveryMetadataSchema,
    link_delivery_session_id: z
      .string()
      .meta({ description: 'The ID of the link delivery session.' }),
    timestamp: z
      .string()
      .meta({
        description: 'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    webhook_code: z.string().meta({ description: '`DELIVERY_STATUS`' }),
    webhook_type: z.string().meta({ description: '`LINK_DELIVERY`' }),
  })
  .meta({
    description:
      'Webhook indicating that the status of the delivery of the hosted link session to a user',
  })

export type LinkUserDeliveryStatusWebhook = z.infer<typeof LinkUserDeliveryStatusWebhookSchema>

export const LoanAccountSchema = z
  .object({
    auto: z.string().meta({ description: 'Auto loan' }),
    business: z.string().meta({ description: 'Business loan' }),
    commercial: z.string().meta({ description: 'Commercial loan' }),
    construction: z.string().meta({ description: 'Construction loan' }),
    consumer: z.string().meta({ description: 'Consumer loan' }),
    'home equity': z.string().meta({ description: 'Home Equity Line of Credit (HELOC)' }),
    'line of credit': z.string().meta({ description: 'Pre-approved line of credit' }),
    loan: z.string().meta({ description: 'General loan' }),
    mortgage: z.string().meta({ description: 'Mortgage loan' }),
    other: z.string().meta({ description: 'Other loan type or unknown loan type' }),
    overdraft: z
      .string()
      .meta({ description: 'Pre-approved overdraft account, usually tied to a checking account' }),
    student: z.string().meta({ description: 'Student loan' }),
  })
  .meta({
    description:
      'A loan type account. Supported products for `loan` accounts are: Balance, Liabilities, and Transactions.',
  })

export type LoanAccount = z.infer<typeof LoanAccountSchema>

export const MFASchema = z
  .looseObject({
    question_rounds: z
      .number()
      .meta({
        description: 'Number of rounds of questions. Required if value of `type` is `questions`. ',
      }),
    questions_per_round: z
      .number()
      .meta({
        description:
          'Number of questions per round. Required if value of `type` is `questions`. If value of type is `selections`, default value is 2.',
      }),
    selection_rounds: z
      .number()
      .meta({
        description:
          'Number of rounds of selections, used if `type` is `selections`. Defaults to 1.',
      }),
    selections_per_question: z
      .number()
      .meta({
        description:
          'Number of available answers per question, used if `type` is `selection`. Defaults to 2.\n',
      }),
    type: z
      .string()
      .meta({
        description:
          'Possible values are `device`, `selections`, or `questions`.\n\nIf value is `device`, the MFA answer is `1234`.\n\nIf value is `selections`, the MFA answer is always the first option.\n\nIf value is `questions`, the MFA answer is  `answer_<i>_<j>` for the j-th question in the i-th round, starting from 0. For example, the answer to the first question in the second round is `answer_1_0`.',
      }),
  })
  .meta({
    description: 'Specifies the multi-factor authentication settings to use with this test account',
  })

export type MFA = z.infer<typeof MFASchema>

export const MetaSchema = z
  .looseObject({
    limit: z.number().meta({ description: "The account's limit" }),
    mask: z
      .string()
      .regex(/^[A-Za-z0-9]{2,4}$/)
      .min(2)
      .max(4)
      .meta({
        description:
          "The account's mask. Should be a string of 2-4 alphanumeric characters. This allows you to model a mask which does not match the account number (such as with a virtual account number).",
      }),
    name: z.string().meta({ description: "The account's name" }),
    official_name: z.string().meta({ description: "The account's official name" }),
  })
  .meta({ description: 'Allows specifying the metadata of the test account' })

export type Meta = z.infer<typeof MetaSchema>

export const NewAccountsAvailableWebhookSchema = z
  .object({
    environment: WebhookEnvironmentValuesSchema.exactOptional(),
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema.exactOptional(),
    webhook_code: z.string().meta({ description: '`NEW_ACCOUNTS_AVAILABLE`' }).exactOptional(),
    webhook_type: z.string().meta({ description: '`ITEM`' }).exactOptional(),
  })
  .meta({
    description:
      'Fired when Plaid detects a new account for Items created or updated with [Account Select v2](https://plaid.com/docs/link/customization/#account-select). Upon receiving this webhook, you can prompt your users to share new accounts with you through [Account Select v2 update mode](https://plaid.com/docs/link/update-mode/#using-update-mode-to-request-new-accounts).',
  })

export type NewAccountsAvailableWebhook = z.infer<typeof NewAccountsAvailableWebhookSchema>

export const NumbersSchema = z
  .looseObject({
    account: z
      .string()
      .meta({ description: 'Will be used for the account number.' })
      .exactOptional(),
    ach_routing: z
      .string()
      .meta({ description: 'Must be a valid ACH routing number.' })
      .exactOptional(),
    ach_wire_routing: z
      .string()
      .meta({ description: 'Must be a valid wire transfer routing number.' })
      .exactOptional(),
    bacs_sort_code: z.string().meta({ description: 'BACS sort code' }).exactOptional(),
    eft_branch: z
      .string()
      .meta({ description: 'EFT branch number. Must be specified alongside `eft_institution`.' })
      .exactOptional(),
    eft_institution: z
      .string()
      .meta({ description: 'EFT institution number. Must be specified alongside `eft_branch`.' })
      .exactOptional(),
    international_bic: z
      .string()
      .meta({
        description:
          'Bank identifier code (BIC). Must be specified alongside `international_iban`.',
      })
      .exactOptional(),
    international_iban: z
      .string()
      .meta({
        description:
          'International bank account number (IBAN). If no account number is specified via `account`, will also be used as the account number by default. Must be specified alongside `international_bic`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Account and bank identifier number data used to configure the test account. All values are optional.',
  })

export type Numbers = z.infer<typeof NumbersSchema>

export const NumbersACHNullableSchema = z
  .intersection(NumbersACHSchema, z.any())
  .nullable()
  .meta({
    description:
      'Identifying information for transferring money to or from a US account via ACH or wire transfer.',
  })

export type NumbersACHNullable = z.infer<typeof NumbersACHNullableSchema>

export const NumbersBACSNullableSchema = z
  .intersection(NumbersBACSSchema, z.any())
  .nullable()
  .meta({
    description:
      'Identifying information for transferring money to or from a UK bank account via BACS.',
  })

export type NumbersBACSNullable = z.infer<typeof NumbersBACSNullableSchema>

export const NumbersEFTNullableSchema = z
  .intersection(NumbersEFTSchema, z.any())
  .nullable()
  .meta({
    description:
      'Identifying information for transferring money to or from a Canadian bank account via EFT.',
  })

export type NumbersEFTNullable = z.infer<typeof NumbersEFTNullableSchema>

export const NumbersIBANSchema = z
  .string()
  .min(15)
  .max(34)
  .meta({ description: 'International Bank Account Number (IBAN).' })

export type NumbersIBAN = z.infer<typeof NumbersIBANSchema>

export const NumbersIBANNullableSchema = NumbersIBANSchema.nullable().meta({
  description: 'International Bank Account Number (IBAN).',
})

export type NumbersIBANNullable = z.infer<typeof NumbersIBANNullableSchema>

export const NumbersInternationalIBANSchema = z
  .looseObject({
    bic: z
      .string()
      .min(8)
      .max(11)
      .meta({
        description:
          'The Business Identifier Code, also known as SWIFT code, for this bank account.',
      }),
    iban: NumbersIBANSchema,
  })
  .nullable()
  .meta({
    description:
      'Account numbers using the International Bank Account Number and BIC/SWIFT code format.',
  })

export type NumbersInternationalIBAN = z.infer<typeof NumbersInternationalIBANSchema>

export const NumbersInternationalNullableSchema = z
  .intersection(NumbersInternationalSchema, z.any())
  .nullable()
  .meta({
    description:
      'Identifying information for transferring money to or from an international bank account via wire transfer.',
  })

export type NumbersInternationalNullable = z.infer<typeof NumbersInternationalNullableSchema>

export const OriginatorSchema = z
  .looseObject({
    client_id: z.string().meta({ description: 'Originator’s client ID.' }),
    transfer_diligence_status: TransferDiligenceStatusSchema,
  })
  .meta({ description: 'Originator and their status.' })

export type Originator = z.infer<typeof OriginatorSchema>

export const OverrideAccountTypeSchema = z
  .enum(['investment', 'credit', 'depository', 'loan', 'payroll', 'other'])
  .meta({
    description:
      '`investment:` Investment account.\n\n`credit:` Credit card\n\n`depository:` Depository account\n\n`loan:` Loan account\n\n`payroll:` Payroll account\n\n`other:` Non-specified account type\n\nSee the [Account type schema](https://plaid.com/docs/api/accounts#account-type-schema) for a full listing of account types and corresponding subtypes.',
  })

export type OverrideAccountType = z.infer<typeof OverrideAccountTypeSchema>

export const OwnerOverrideSchema = z
  .looseObject({
    addresses: z
      .array(AddressSchema)
      .meta({ description: 'Data about the various addresses associated with the account.' }),
    emails: z
      .array(EmailSchema)
      .meta({ description: 'A list of email addresses associated with the account.' }),
    names: z
      .array(z.string())
      .meta({
        description:
          'A list of names associated with the account by the financial institution. These should always be the names of individuals, even for business accounts. Note that the same name data will be used for all accounts associated with an Item.',
      }),
    phone_numbers: z
      .array(PhoneNumberSchema)
      .meta({ description: 'A list of phone numbers associated with the account.' }),
  })
  .meta({
    description:
      'Data about the owner or owners of an account. Any fields not specified will be filled in with default Sandbox information.',
  })

export type OwnerOverride = z.infer<typeof OwnerOverrideSchema>

export const TransactionOverrideSchema = z
  .looseObject({
    amount: z.number().meta({ description: 'The transaction amount. Can be negative.' }),
    currency: z
      .string()
      .meta({ description: 'The ISO-4217 format currency code for the transaction.' })
      .exactOptional(),
    date_posted: z.iso
      .date()
      .meta({
        description:
          'The date the transaction posted, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Posted dates in the past or present will result in posted transactions; posted dates in the future will result in pending transactions.',
      }),
    date_transacted: z.iso
      .date()
      .meta({
        description:
          'The date of the transaction, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) (YYYY-MM-DD) format. Transactions in Sandbox will move from pending to posted once their transaction date has been reached. If a `date_transacted` is not provided by the institution, a transaction date may be available in the [`authorized_date`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-authorized-date) field.',
      }),
    description: z.string().meta({ description: 'The transaction description.' }),
  })
  .meta({
    description:
      'Data to populate as test transaction data. If not specified, random transactions will be generated instead.',
  })

export type TransactionOverride = z.infer<typeof TransactionOverrideSchema>

export const OverrideAccountsSchema = z
  .looseObject({
    currency: z
      .string()
      .meta({
        description:
          'ISO-4217 currency code. If provided, the account will be denominated in the given currency. Transactions will also be in this currency by default.',
      }),
    force_available_balance: z
      .number()
      .meta({
        description:
          'If provided, the account will always have this amount as its  available balance, regardless of current balance or changes in transactions over time.',
      }),
    holdings: HoldingsOverrideSchema.exactOptional(),
    identity: OwnerOverrideSchema,
    income: IncomeOverrideSchema.exactOptional(),
    inflow_model: InflowModelSchema,
    investment_transactions: InvestmentsTransactionsOverrideSchema.exactOptional(),
    liability: LiabilityOverrideSchema,
    meta: MetaSchema,
    numbers: NumbersSchema,
    starting_balance: z
      .number()
      .meta({
        description:
          'If provided, the account will start with this amount as the current balance.\n',
      }),
    subtype: AccountSubtypeSchema,
    transactions: z
      .array(TransactionOverrideSchema)
      .meta({ description: 'Specify the list of transactions on the account.' }),
    type: OverrideAccountTypeSchema,
  })
  .meta({
    description:
      'Data to use to set values of test accounts. Some values cannot be specified in the schema and will instead will be calculated from other test data in order to achieve more consistent, realistic test data.',
  })

export type OverrideAccounts = z.infer<typeof OverrideAccountsSchema>

export const PartnerEndCustomerAddressSchema = z
  .looseObject({
    city: z.string().exactOptional(),
    country_code: z
      .string()
      .meta({ description: 'ISO-3166-1 alpha-2 country code standard.' })
      .exactOptional(),
    postal_code: z.string().exactOptional(),
    region: z.string().exactOptional(),
    street: z.string().exactOptional(),
  })
  .meta({ description: "The end customer's address." })

export type PartnerEndCustomerAddress = z.infer<typeof PartnerEndCustomerAddressSchema>

export const PartnerEndCustomerAssetsUnderManagementSchema = z
  .looseObject({ amount: z.number(), iso_currency_code: z.string() })
  .meta({
    description:
      'Assets under management for the given end customer. Required for end customers with monthly service commitments.',
  })

export type PartnerEndCustomerAssetsUnderManagement = z.infer<
  typeof PartnerEndCustomerAssetsUnderManagementSchema
>

export const PartnerEndCustomerBillingContactSchema = z
  .looseObject({
    email: z.string().exactOptional(),
    family_name: z.string().exactOptional(),
    given_name: z.string().exactOptional(),
  })
  .meta({
    description:
      "The billing contact for the end customer. Defaults to partner's technical contact if omitted.",
  })

export type PartnerEndCustomerBillingContact = z.infer<
  typeof PartnerEndCustomerBillingContactSchema
>

export const PartnerEndCustomerCustomerSupportInfoSchema = z
  .looseObject({
    contact_url: z.string().exactOptional(),
    email: z.string().exactOptional(),
    link_update_url: z.string().exactOptional(),
    phone_number: z.string().exactOptional(),
  })
  .meta({
    description:
      "This information is public. Users of your app will see this information when managing connections between your app and their bank accounts in Plaid Portal. Defaults to partner's customer support info if omitted.",
  })

export type PartnerEndCustomerCustomerSupportInfo = z.infer<
  typeof PartnerEndCustomerCustomerSupportInfoSchema
>

export const PartnerEndCustomerTechnicalContactSchema = z
  .looseObject({
    email: z.string().exactOptional(),
    family_name: z.string().exactOptional(),
    given_name: z.string().exactOptional(),
  })
  .meta({
    description:
      "The technical contact for the end customer. Defaults to partner's technical contact if omitted.",
  })

export type PartnerEndCustomerTechnicalContact = z.infer<
  typeof PartnerEndCustomerTechnicalContactSchema
>

export const PartnerCustomerCreateRequestSchema = z
  .object({
    address: PartnerEndCustomerAddressSchema,
    application_name: z
      .string()
      .meta({
        description:
          "The name of the end customer's application. This will be shown to end users when they go through the Plaid Link flow.",
      }),
    assets_under_management: PartnerEndCustomerAssetsUnderManagementSchema.exactOptional(),
    billing_contact: PartnerEndCustomerBillingContactSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    company_name: z
      .string()
      .meta({
        description:
          'The company name of the end customer being created. This will be used to display the end customer in the Plaid Dashboard. It will not be shown to end users.',
      }),
    create_link_customization: z
      .boolean()
      .meta({
        description:
          "If `true`, the end customer's default Link customization will be set to match the partner's. You can always change the end customer's Link customization in the Plaid Dashboard. See the [Link Customization docs](https://plaid.com/docs/link/customization/) for more information.",
      })
      .exactOptional(),
    customer_support_info: PartnerEndCustomerCustomerSupportInfoSchema.exactOptional(),
    is_bank_addendum_completed: z
      .boolean()
      .meta({
        description:
          'Denotes whether the partner has forwarded the Plaid bank addendum to the end customer.',
      }),
    is_diligence_attested: z
      .boolean()
      .meta({
        description:
          'Denotes whether or not the partner has completed attestation of diligence for the end customer to be created.',
      }),
    legal_entity_name: z
      .string()
      .meta({
        description:
          "The end customer's legal name. This will be shared with financial institutions as part of the OAuth registration process. It will not be shown to end users.",
      }),
    logo: z
      .string()
      .meta({
        description:
          "Base64-encoded representation of the end customer's logo. Must be a PNG of size 1024x1024 under 4MB. The logo will be shared with financial institutions and shown to the end user during Link flows. A logo is required if `create_link_customization` is `true`. If `create_link_customization` is `false` and the logo is omitted, a stock logo will be used.",
      })
      .exactOptional(),
    products: z
      .array(ProductsSchema)
      .meta({ description: 'The products to be enabled for the end customer.' }),
    redirect_uris: z
      .array(z.string())
      .meta({
        description:
          "A list of URIs indicating the destination(s) where a user can be forwarded after completing the Link flow; used to support OAuth authentication flows when launching Link in the browser or via a webview. URIs should not contain any query parameters. When used in Production or Development, URIs must use https. To specify any subdomain, use `*` as a wildcard character, e.g. `https://*.example.com/oauth.html`. To modify redirect URIs for an end customer after creating them, go to the end customer's [API page](https://dashboard.plaid.com/team/api) in the Dashboard.",
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    technical_contact: PartnerEndCustomerTechnicalContactSchema.exactOptional(),
    website: z.string().meta({ description: "The end customer's website." }),
  })
  .meta({ description: 'Request schema for `/partner/customer/create`.' })

export type PartnerCustomerCreateRequest = z.infer<typeof PartnerCustomerCreateRequestSchema>

export const PartnerEndCustomerStatusSchema = z
  .enum(['UNDER_REVIEW', 'PENDING_ENABLEMENT', 'ACTIVE', 'DENIED'])
  .meta({
    description:
      'The status of the given end customer.\n\n`UNDER_REVIEW`: The end customer has been created and enabled in the non-Production environments. The end customer must be manually reviewed by the Plaid team before it can be enabled in production, at which point its status will automatically transition to `PENDING_ENABLEMENT` or `DENIED`.\n\n`PENDING_ENABLEMENT`: The end customer is ready to be enabled in the Production environment. Call the `/partner/customer/enable` endpoint to enable the end customer in Production.\n\n`ACTIVE`: The end customer has been enabled in all environments.\n\n`DENIED`: The end customer has been created and enabled in the non-Production environments, but it did not pass review by the Plaid team and therefore cannot be enabled in the Production environment. Talk to your Account Manager for more information.',
  })

export type PartnerEndCustomerStatus = z.infer<typeof PartnerEndCustomerStatusSchema>

export const PartnerEndCustomerSchema = z
  .looseObject({
    client_id: z.string().exactOptional(),
    company_name: z.string().exactOptional(),
    status: PartnerEndCustomerStatusSchema.exactOptional(),
  })
  .meta({ description: 'The details for an end customer.' })

export type PartnerEndCustomer = z.infer<typeof PartnerEndCustomerSchema>

export const PartnerEndCustomerSecretsSchema = z
  .looseObject({
    development: z
      .string()
      .meta({ description: "The end customer's secret key for the Development environment." })
      .exactOptional(),
    sandbox: z
      .string()
      .meta({ description: "The end customer's secret key for the Sandbox environment." })
      .exactOptional(),
  })
  .meta({
    description: 'The secrets for the newly created end customer in non-Production environments.',
  })

export type PartnerEndCustomerSecrets = z.infer<typeof PartnerEndCustomerSecretsSchema>

export const PartnerEndCustomerWithSecretsSchema = z
  .intersection(
    PartnerEndCustomerSchema,
    z.object({ secrets: PartnerEndCustomerSecretsSchema.exactOptional() }),
  )
  .meta({
    description:
      'The details for the newly created end customer, including secrets for non-Production environments.',
  })

export type PartnerEndCustomerWithSecrets = z.infer<typeof PartnerEndCustomerWithSecretsSchema>

export const PartnerCustomerCreateResponseSchema = z
  .looseObject({
    end_customer: PartnerEndCustomerWithSecretsSchema.exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for `/partner/customer/create`.' })

export type PartnerCustomerCreateResponse = z.infer<typeof PartnerCustomerCreateResponseSchema>

export const PartnerCustomerEnableRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    end_customer_client_id: z.string(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request schema for `/partner/customer/enable`.' })

export type PartnerCustomerEnableRequest = z.infer<typeof PartnerCustomerEnableRequestSchema>

export const PartnerCustomerEnableResponseSchema = z
  .looseObject({
    production_secret: z
      .string()
      .meta({ description: "The end customer's secret key for the Production environment." })
      .exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for `/partner/customer/enable`.' })

export type PartnerCustomerEnableResponse = z.infer<typeof PartnerCustomerEnableResponseSchema>

export const PartnerCustomerGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    end_customer_client_id: z.string(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request schema for `/partner/customer/get`.' })

export type PartnerCustomerGetRequest = z.infer<typeof PartnerCustomerGetRequestSchema>

export const PartnerCustomerGetResponseSchema = z
  .looseObject({
    end_customer: PartnerEndCustomerSchema.exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for `/partner/customer/get`.' })

export type PartnerCustomerGetResponse = z.infer<typeof PartnerCustomerGetResponseSchema>

export const PartnerCustomerOAuthInstitutionsGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    end_customer_client_id: z.string(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request schema for `/partner/customer/oauth_institutions/get`.' })

export type PartnerCustomerOAuthInstitutionsGetRequest = z.infer<
  typeof PartnerCustomerOAuthInstitutionsGetRequestSchema
>

export const PartnerEndCustomerFlowdownStatusSchema = z
  .enum(['NOT_STARTED', 'IN_REVIEW', 'NEGOTIATION', 'COMPLETE'])
  .meta({
    description: 'The status of the addendum to the Plaid MSA ("flowdown") for the end customer.',
  })

export type PartnerEndCustomerFlowdownStatus = z.infer<
  typeof PartnerEndCustomerFlowdownStatusSchema
>

export const PartnerEndCustomerOAuthInstitutionApplicationStatusSchema = z
  .enum(['NOT_STARTED', 'PROCESSING', 'APPROVED', 'ENABLED', 'ATTENTION_REQUIRED'])
  .meta({ description: "The registration status for the end customer's application." })

export type PartnerEndCustomerOAuthInstitutionApplicationStatus = z.infer<
  typeof PartnerEndCustomerOAuthInstitutionApplicationStatusSchema
>

export const PartnerEndCustomerOAuthInstitutionEnvironmentsSchema = z
  .looseObject({
    development: PartnerEndCustomerOAuthInstitutionApplicationStatusSchema.exactOptional(),
    production: PartnerEndCustomerOAuthInstitutionApplicationStatusSchema.exactOptional(),
  })
  .meta({ description: 'Registration statuses by environment.' })

export type PartnerEndCustomerOAuthInstitutionEnvironments = z.infer<
  typeof PartnerEndCustomerOAuthInstitutionEnvironmentsSchema
>

export const PartnerEndCustomerOAuthInstitutionSchema = z
  .looseObject({
    classic_disablement_date: z
      .string()
      .nullable()
      .meta({
        description:
          'The date on which non-OAuth Item adds will no longer be supported for this institution, or an empty string if no such date has been set by the institution.',
      })
      .exactOptional(),
    environments: PartnerEndCustomerOAuthInstitutionEnvironmentsSchema.exactOptional(),
    institution_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    production_enablement_date: z
      .string()
      .nullable()
      .meta({
        description:
          "The date on which the end customer's application was approved by the institution, or an empty string if their application has not yet been approved.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The OAuth registration information for an institution.' })

export type PartnerEndCustomerOAuthInstitution = z.infer<
  typeof PartnerEndCustomerOAuthInstitutionSchema
>

export const PartnerEndCustomerQuestionnaireStatusSchema = z
  .enum(['NOT_STARTED', 'RECEIVED', 'COMPLETE'])
  .meta({ description: "The status of the end customer's security questionnaire." })

export type PartnerEndCustomerQuestionnaireStatus = z.infer<
  typeof PartnerEndCustomerQuestionnaireStatusSchema
>

export const PartnerCustomerOAuthInstitutionsGetResponseSchema = z
  .looseObject({
    flowdown_status: PartnerEndCustomerFlowdownStatusSchema.exactOptional(),
    institutions: z
      .array(PartnerEndCustomerOAuthInstitutionSchema)
      .meta({
        description:
          "The OAuth institutions with which the end customer's application is being registered.",
      })
      .exactOptional(),
    questionnaire_status: PartnerEndCustomerQuestionnaireStatusSchema.exactOptional(),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({ description: 'Response schema for `/partner/customer/oauth_institutions/get`.' })

export type PartnerCustomerOAuthInstitutionsGetResponse = z.infer<
  typeof PartnerCustomerOAuthInstitutionsGetResponseSchema
>

export const PartnerCustomerRemoveRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    end_customer_client_id: z.string(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request schema for `/partner/customer/remove`.' })

export type PartnerCustomerRemoveRequest = z.infer<typeof PartnerCustomerRemoveRequestSchema>

export const PartnerCustomerRemoveResponseSchema = z
  .looseObject({ request_id: RequestIDSchema.exactOptional() })
  .meta({ description: 'Response schema for `/partner/customer/remove`.' })

export type PartnerCustomerRemoveResponse = z.infer<typeof PartnerCustomerRemoveResponseSchema>

export const PartnerEndCustomerOAuthStatusUpdatedValuesSchema = z
  .enum(['not-started', 'processing', 'approved', 'enabled', 'attention-required'])
  .meta({ description: 'The OAuth status of the update' })

export type PartnerEndCustomerOAuthStatusUpdatedValues = z.infer<
  typeof PartnerEndCustomerOAuthStatusUpdatedValuesSchema
>

export const PartnerEndCustomerOAuthStatusUpdatedWebhookSchema = z
  .object({
    end_customer_client_id: z.string().meta({ description: 'The client ID of the end customer' }),
    environment: WebhookEnvironmentValuesSchema,
    institution_id: z.string().meta({ description: 'The institution ID' }),
    institution_name: z.string().meta({ description: 'The institution name' }),
    status: PartnerEndCustomerOAuthStatusUpdatedValuesSchema,
    webhook_code: z.string().meta({ description: '`END_CUSTOMER_OAUTH_STATUS_UPDATED`' }),
    webhook_type: z.string().meta({ description: '`PARTNER`' }),
  })
  .meta({
    description:
      "The webhook of type `PARTNER` and code `END_CUSTOMER_OAUTH_STATUS_UPDATED` will be fired when a partner's end customer has an update on their OAuth registration status with an institution.",
  })

export type PartnerEndCustomerOAuthStatusUpdatedWebhook = z.infer<
  typeof PartnerEndCustomerOAuthStatusUpdatedWebhookSchema
>

export const PaymentAmountCurrencySchema = z
  .enum(['GBP', 'EUR', 'PLN', 'SEK', 'DKK', 'NOK'])
  .meta({
    description:
      'The ISO-4217 currency code of the payment. For standing orders and payment consents, `"GBP"` must be used.',
  })

export type PaymentAmountCurrency = z.infer<typeof PaymentAmountCurrencySchema>

export const PaymentAmountSchema = z
  .looseObject({
    currency: PaymentAmountCurrencySchema,
    value: z
      .number()
      .meta({
        description:
          'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
      }),
  })
  .meta({ description: 'The amount and currency of a payment' })

export type PaymentAmount = z.infer<typeof PaymentAmountSchema>

export const PaymentAmountNullableSchema = z
  .looseObject({
    currency: PaymentAmountCurrencySchema,
    value: z
      .number()
      .meta({
        description:
          'The amount of the payment. Must contain at most two digits of precision e.g. `1.23`. Minimum accepted value is `1`.',
      }),
  })
  .nullable()
  .meta({ description: 'The amount and currency of a payment' })

export type PaymentAmountNullable = z.infer<typeof PaymentAmountNullableSchema>

export const PaymentAmountRefundedSchema = z
  .intersection(
    PaymentAmountNullableSchema,
    z
      .any()
      .meta({
        description:
          'The amount that has been refunded already. Subtract this from the payment amount to calculate the amount still available to refund.',
      }),
  )
  .meta({ description: 'The amount and currency of a payment' })

export type PaymentAmountRefunded = z.infer<typeof PaymentAmountRefundedSchema>

export const PaymentAmountToRefundSchema = z
  .intersection(
    PaymentAmountNullableSchema,
    z
      .any()
      .meta({
        description:
          'An amount to refund the payment partially. If this amount is not specified, the payment is refunded fully for the remaining amount.',
      }),
  )
  .meta({ description: 'The amount and currency of a payment' })

export type PaymentAmountToRefund = z.infer<typeof PaymentAmountToRefundSchema>

export const PaymentConsentMaxPaymentAmountSchema = PaymentAmountSchema.meta({
  description: 'Maximum amount of a single payment initiated using the payment consent.',
})

export type PaymentConsentMaxPaymentAmount = z.infer<typeof PaymentConsentMaxPaymentAmountSchema>

export const PaymentConsentPeriodicAlignmentSchema = z
  .enum(['CALENDAR', 'CONSENT'])
  .meta({
    description:
      'Where the payment consent period should start.\n\n`CALENDAR`: line up with a calendar.\n\n`CONSENT`: on the date of consent creation.',
  })

export type PaymentConsentPeriodicAlignment = z.infer<typeof PaymentConsentPeriodicAlignmentSchema>

export const PaymentConsentPeriodicAmountAmountSchema = PaymentAmountSchema.meta({
  description: 'Maximum cumulative amount for all payments in the specified interval.',
})

export type PaymentConsentPeriodicAmountAmount = z.infer<
  typeof PaymentConsentPeriodicAmountAmountSchema
>

export const PaymentConsentPeriodicIntervalSchema = z
  .enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
  .meta({ description: 'Payment consent periodic interval.' })

export type PaymentConsentPeriodicInterval = z.infer<typeof PaymentConsentPeriodicIntervalSchema>

export const PaymentConsentPeriodicAmountSchema = z
  .looseObject({
    alignment: PaymentConsentPeriodicAlignmentSchema,
    amount: PaymentConsentPeriodicAmountAmountSchema,
    interval: PaymentConsentPeriodicIntervalSchema,
  })
  .meta({ description: 'Defines consent payments limitations per period.' })

export type PaymentConsentPeriodicAmount = z.infer<typeof PaymentConsentPeriodicAmountSchema>

export const PaymentConsentValidDateTimeSchema = z
  .looseObject({
    from: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time from which the consent should be active, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
    to: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time at which the consent expires, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Life span for the payment consent. After the `to` date the payment consent expires and can no longer be used for payment initiation.',
  })

export type PaymentConsentValidDateTime = z.infer<typeof PaymentConsentValidDateTimeSchema>

export const PaymentInitiationAddressSchema = z
  .looseObject({
    city: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'The city where the recipient is located. Maximum of 35 characters.' }),
    country: z
      .string()
      .length(2)
      .meta({ description: 'The ISO 3166-1 alpha-2 country code where the recipient is located.' }),
    postal_code: z
      .string()
      .min(1)
      .max(16)
      .meta({
        description: 'The postal code where the recipient is located. Maximum of 16 characters.',
      }),
    street: z
      .array(z.string().min(1))
      .min(1)
      .meta({
        description:
          'An array of length 1-2 representing the street address where the recipient is located. Maximum of 70 characters.',
      }),
  })
  .nullable()
  .meta({ description: 'The optional address of the payment recipient.' })

export type PaymentInitiationAddress = z.infer<typeof PaymentInitiationAddressSchema>

export const PaymentInitiationConsentConstraintsSchema = z
  .looseObject({
    max_payment_amount: PaymentConsentMaxPaymentAmountSchema,
    periodic_amounts: z
      .array(PaymentConsentPeriodicAmountSchema)
      .min(1)
      .meta({ description: 'A list of amount limitations per period of time.' }),
    valid_date_time: PaymentConsentValidDateTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Limitations that will be applied to payments initiated using the payment consent.',
  })

export type PaymentInitiationConsentConstraints = z.infer<
  typeof PaymentInitiationConsentConstraintsSchema
>

export const PaymentInitiationConsentScopeSchema = z
  .enum(['ME_TO_ME', 'EXTERNAL'])
  .meta({
    description:
      "Payment consent scope. Defines possible directions for payments made with the given consent.\n\n`ME_TO_ME`: Allows moving money between accounts owned by the same user.\n\n`EXTERNAL`: Allows initiating payments from the user's account to third parties.",
  })

export type PaymentInitiationConsentScope = z.infer<typeof PaymentInitiationConsentScopeSchema>

export const PaymentInitiationConsentStatusSchema = z
  .enum(['UNAUTHORISED', 'AUTHORISED', 'REVOKED', 'REJECTED', 'EXPIRED'])
  .meta({
    description:
      'The status of the payment consent.\n\n`UNAUTHORISED`: Consent created, but requires user authorisation.\n\n`REJECTED`: Consent authorisation was rejected by the user and/or the bank.\n\n`AUTHORISED`: Consent is active and ready to be used.\n\n`REVOKED`: Consent has been revoked and can no longer be used.\n\n`EXPIRED`: Consent is no longer valid.',
  })

export type PaymentInitiationConsentStatus = z.infer<typeof PaymentInitiationConsentStatusSchema>

export const PaymentInitiationConsentSchema = z
  .looseObject({
    consent_id: z.string().min(1).meta({ description: 'The consent ID.' }),
    constraints: PaymentInitiationConsentConstraintsSchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Consent creation timestamp, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    recipient_id: z
      .string()
      .min(1)
      .meta({ description: 'The ID of the recipient the payment consent is for.' }),
    reference: z.string().meta({ description: 'A reference for the payment consent.' }),
    scopes: z
      .array(PaymentInitiationConsentScopeSchema)
      .meta({ description: 'An array of payment consent scopes.' }),
    status: PaymentInitiationConsentStatusSchema,
  })
  .meta({ description: 'PaymentInitiationConsent defines a payment initiation consent.' })

export type PaymentInitiationConsent = z.infer<typeof PaymentInitiationConsentSchema>

export const PaymentInitiationConsentCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    constraints: PaymentInitiationConsentConstraintsSchema,
    options: ExternalPaymentInitiationConsentOptionsSchema.exactOptional(),
    recipient_id: z
      .string()
      .meta({
        description:
          'The ID of the recipient the payment consent is for. The created consent can be used to transfer funds to this recipient only.',
      }),
    reference: z
      .string()
      .min(1)
      .max(18)
      .meta({
        description:
          'A reference for the payment consent. This must be an alphanumeric string with at most 18 characters and must not contain any special characters.',
      }),
    scopes: z
      .array(PaymentInitiationConsentScopeSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'An array of payment consent scopes.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationConsentCreateRequest defines the request schema for `/payment_initiation/consent/create`',
  })

export type PaymentInitiationConsentCreateRequest = z.infer<
  typeof PaymentInitiationConsentCreateRequestSchema
>

export const PaymentInitiationConsentCreateResponseSchema = z
  .looseObject({
    consent_id: z.string().meta({ description: 'A unique ID identifying the payment consent.' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationConsentStatusSchema,
  })
  .meta({
    description:
      'PaymentInitiationConsentCreateResponse defines the response schema for `/payment_initiation/consent/create`',
  })

export type PaymentInitiationConsentCreateResponse = z.infer<
  typeof PaymentInitiationConsentCreateResponseSchema
>

export const PaymentInitiationConsentGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    consent_id: z
      .string()
      .meta({
        description: 'The `consent_id` returned from `/payment_initiation/consent/create`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationConsentGetRequest defines the request schema for `/payment_initiation/consent/get`',
  })

export type PaymentInitiationConsentGetRequest = z.infer<
  typeof PaymentInitiationConsentGetRequestSchema
>

export const PaymentInitiationConsentGetResponseSchema = z
  .intersection(
    PaymentInitiationConsentSchema,
    z.object({ request_id: RequestIDSchema.exactOptional() }),
  )
  .meta({
    description:
      'PaymentInitiationConsentGetResponse defines the response schema for `/payment_initation/consent/get`',
  })

export type PaymentInitiationConsentGetResponse = z.infer<
  typeof PaymentInitiationConsentGetResponseSchema
>

export const PaymentInitiationConsentPaymentExecuteRequestSchema = z
  .object({
    amount: PaymentAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    consent_id: z.string().meta({ description: 'The consent ID.' }),
    idempotency_key: ConsentPaymentIdempotencyKeySchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationConsentPaymentExecuteRequest defines the request schema for `/payment_initiation/consent/payment/execute`',
  })

export type PaymentInitiationConsentPaymentExecuteRequest = z.infer<
  typeof PaymentInitiationConsentPaymentExecuteRequestSchema
>

export const PaymentInitiationPaymentStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The status of the payment.\n\n`PAYMENT_STATUS_INPUT_NEEDED`: This is the initial state of all payments. It indicates that the payment is waiting on user input to continue processing. A payment may re-enter this state later on if further input is needed.\n\n`PAYMENT_STATUS_INITIATED`: The payment has been successfully authorised and accepted by the financial institution but has not been executed.\n\n`PAYMENT_STATUS_INSUFFICIENT_FUNDS`: The payment has failed due to insufficient funds.\n\n`PAYMENT_STATUS_FAILED`: The payment has failed to be initiated. This error is retryable once the root cause is resolved.\n\n`PAYMENT_STATUS_BLOCKED`: The payment has been blocked. This is a retryable error.\n\n`PAYMENT_STATUS_AUTHORISING`: The payment is currently being processed. The payment will automatically exit this state when the financial institution has authorised the transaction.\n\n`PAYMENT_STATUS_CANCELLED`: The payment was cancelled during authorisation.\n\n`PAYMENT_STATUS_EXECUTED`: The payment has been successfully executed and is considered complete.\n\n`PAYMENT_STATUS_SETTLED`: The payment has settled and funds are available for use. Payment settlement can only be guaranteed by using Plaid virtual accounts. A payment will typically settle within seconds to several days, depending on which payment rail is used.\n\n`PAYMENT_STATUS_ESTABLISHED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.\n\n`PAYMENT_STATUS_REJECTED`: The payment was rejected by the financial institution.\n\nDeprecated:\nThese statuses will be removed in a future release.\n\n`PAYMENT_STATUS_UNKNOWN`: The payment status is unknown.\n\n`PAYMENT_STATUS_PROCESSING`: The payment is currently being processed. The payment will automatically exit this state when processing is complete.\n\n`PAYMENT_STATUS_COMPLETED`: Indicates that the standing order has been successfully established. This state is only used for standing orders.',
  })

export type PaymentInitiationPaymentStatus = z.infer<typeof PaymentInitiationPaymentStatusSchema>

export const PaymentInitiationConsentPaymentExecuteResponseSchema = z
  .looseObject({
    payment_id: z.string().meta({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentStatusSchema,
  })
  .meta({
    description:
      'PaymentInitiationConsentPaymentExecuteResponse defines the response schema for `/payment_initiation/consent/payment/execute`',
  })

export type PaymentInitiationConsentPaymentExecuteResponse = z.infer<
  typeof PaymentInitiationConsentPaymentExecuteResponseSchema
>

export const PaymentInitiationConsentRevokeRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    consent_id: z.string().meta({ description: 'The consent ID.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationConsentRevokeRequest defines the request schema for `/payment_initiation/consent/revoke`',
  })

export type PaymentInitiationConsentRevokeRequest = z.infer<
  typeof PaymentInitiationConsentRevokeRequestSchema
>

export const PaymentInitiationConsentRevokeResponseSchema = z
  .looseObject({ request_id: RequestIDSchema.exactOptional() })
  .meta({
    description:
      'PaymentInitiationConsentRevokeResponse defines the response schema for `/payment_initation/consent/revoke`',
  })

export type PaymentInitiationConsentRevokeResponse = z.infer<
  typeof PaymentInitiationConsentRevokeResponseSchema
>

export const SenderBACSNullableSchema = z
  .intersection(
    RecipientBACSSchema,
    z
      .any()
      .meta({
        description:
          "The account number and sort code of the sender's account, if specified in the `/payment_initiation/payment/create` call.",
      }),
  )
  .nullable()
  .meta({
    description:
      'An object containing a BACS account number and sort code. If an IBAN is not provided or if this recipient needs to accept domestic GBP-denominated payments, BACS data is required.',
  })

export type SenderBACSNullable = z.infer<typeof SenderBACSNullableSchema>

export const PaymentInitiationPaymentSchema = z
  .looseObject({
    adjusted_reference: z
      .string()
      .nullable()
      .meta({
        description:
          'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
      })
      .exactOptional(),
    adjusted_scheme: PaymentSchemeSchema.exactOptional(),
    amount: PaymentAmountSchema,
    amount_refunded: PaymentAmountRefundedSchema.exactOptional(),
    bacs: SenderBACSNullableSchema,
    consent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The payment consent ID that this payment was initiated with. Is present only when payment was initiated using the payment consent.',
      })
      .exactOptional(),
    iban: z
      .string()
      .nullable()
      .meta({
        description:
          'The International Bank Account Number (IBAN) for the sender, if specified in the `/payment_initiation/payment/create` call.',
      }),
    last_status_update: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of the last time the `status` was updated, in IS0 8601 format',
      }),
    payment_id: z
      .string()
      .meta({
        description:
          'The ID of the payment. Like all Plaid identifiers, the `payment_id` is case sensitive.',
      }),
    recipient_id: z.string().meta({ description: 'The ID of the recipient' }),
    reference: z.string().meta({ description: 'A reference for the payment.' }),
    refund_details: ExternalPaymentRefundDetailsSchema.exactOptional(),
    refund_ids: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Refund IDs associated with the payment.' })
      .exactOptional(),
    schedule: ExternalPaymentScheduleGetSchema.exactOptional(),
    scheme: PaymentSchemeSchema.exactOptional(),
    status: PaymentInitiationPaymentStatusSchema,
    transaction_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The transaction ID that this payment is associated with, if any. This is present only when a payment was initiated using virtual accounts.',
      })
      .exactOptional(),
    wallet_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'PaymentInitiationPayment defines a payment initiation payment' })

export type PaymentInitiationPayment = z.infer<typeof PaymentInitiationPaymentSchema>

export const PaymentInitiationPaymentCreateRequestSchema = z
  .object({
    amount: PaymentAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    options: ExternalPaymentOptionsSchema.exactOptional(),
    recipient_id: z.string().meta({ description: 'The ID of the recipient the payment is for.' }),
    reference: z
      .string()
      .min(1)
      .max(18)
      .meta({
        description:
          'A reference for the payment. This must be an alphanumeric string with at most 18 characters and must not contain any special characters (since not all institutions support them).\nIn order to track settlement via Payment Confirmation, each payment must have a unique reference. If the reference provided through the API is not unique, Plaid will adjust it.\nBoth the originally provided and automatically adjusted references (if any) can be found in the `reference` and `adjusted_reference` fields, respectively.',
      }),
    schedule: ExternalPaymentScheduleRequestSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationPaymentCreateRequest defines the request schema for `/payment_initiation/payment/create`',
  })

export type PaymentInitiationPaymentCreateRequest = z.infer<
  typeof PaymentInitiationPaymentCreateRequestSchema
>

export const PaymentInitiationPaymentCreateStatusSchema = z
  .literal('PAYMENT_STATUS_INPUT_NEEDED')
  .meta({
    description:
      'For a payment returned by this endpoint, there is only one possible value:\n\n`PAYMENT_STATUS_INPUT_NEEDED`: The initial phase of the payment',
  })

export type PaymentInitiationPaymentCreateStatus = z.infer<
  typeof PaymentInitiationPaymentCreateStatusSchema
>

export const PaymentInitiationPaymentCreateResponseSchema = z
  .looseObject({
    payment_id: z.string().meta({ description: 'A unique ID identifying the payment' }),
    request_id: RequestIDSchema,
    status: PaymentInitiationPaymentCreateStatusSchema,
  })
  .meta({
    description:
      'PaymentInitiationPaymentCreateResponse defines the response schema for `/payment_initiation/payment/create`',
  })

export type PaymentInitiationPaymentCreateResponse = z.infer<
  typeof PaymentInitiationPaymentCreateResponseSchema
>

export const PaymentInitiationPaymentGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    payment_id: z
      .string()
      .meta({
        description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationPaymentGetRequest defines the request schema for `/payment_initiation/payment/get`',
  })

export type PaymentInitiationPaymentGetRequest = z.infer<
  typeof PaymentInitiationPaymentGetRequestSchema
>

export const PaymentInitiationPaymentGetResponseSchema = z
  .intersection(
    PaymentInitiationPaymentSchema,
    z.object({ request_id: RequestIDSchema.exactOptional() }),
  )
  .meta({
    description:
      'PaymentInitiationPaymentGetResponse defines the response schema for `/payment_initation/payment/get`',
  })

export type PaymentInitiationPaymentGetResponse = z.infer<
  typeof PaymentInitiationPaymentGetResponseSchema
>

export const PaymentInitiationPaymentListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    consent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The consent ID. If specified, only payments, executed using this consent, will be returned.',
      })
      .exactOptional(),
    count: z
      .int()
      .min(1)
      .max(200)
      .nullable()
      .default(10)
      .meta({
        description:
          'The maximum number of payments to return. If `count` is not specified, a maximum of 10 payments will be returned, beginning with the most recent payment before the cursor (if specified).',
      })
      .exactOptional(),
    cursor: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'A string in RFC 3339 format (i.e. "2019-12-06T22:35:49Z"). Only payments created before the cursor will be returned.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationPaymentListRequest defines the request schema for `/payment_initiation/payment/list`',
  })

export type PaymentInitiationPaymentListRequest = z.infer<
  typeof PaymentInitiationPaymentListRequestSchema
>

export const PaymentInitiationPaymentListResponseSchema = z
  .looseObject({
    next_cursor: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The value that, when used as the optional `cursor` parameter to `/payment_initiation/payment/list`, will return the next unreturned payment as its first payment.',
      }),
    payments: z
      .array(PaymentInitiationPaymentSchema)
      .meta({
        description:
          'An array of payments that have been created, associated with the given `client_id`.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'PaymentInitiationPaymentListResponse defines the response schema for `/payment_initiation/payment/list`',
  })

export type PaymentInitiationPaymentListResponse = z.infer<
  typeof PaymentInitiationPaymentListResponseSchema
>

export const WalletTransactionIdempotencyKeySchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'A random key provided by the client, per unique wallet transaction. Maximum of 128 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. If a request to execute a wallet transaction fails due to a network connection error, then after a minimum delay of one minute, you can retry the request with the same idempotency key to guarantee that only a single wallet transaction is created. If the request was successfully processed, it will prevent any transaction that uses the same idempotency key, and was received within 24 hours of the first request, from being processed.',
  })

export type WalletTransactionIdempotencyKey = z.infer<typeof WalletTransactionIdempotencyKeySchema>

export const PaymentInitiationPaymentReverseRequestSchema = z
  .object({
    amount: PaymentAmountToRefundSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    payment_id: z.string().meta({ description: 'The ID of the payment to reverse' }),
    reference: z
      .string()
      .min(6)
      .max(18)
      .meta({
        description:
          'A reference for the refund. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationPaymentReverseRequest defines the request schema for `/payment_initiation/payment/reverse`',
  })

export type PaymentInitiationPaymentReverseRequest = z.infer<
  typeof PaymentInitiationPaymentReverseRequestSchema
>

export const WalletTransactionStatusSchema = z
  .enum(['AUTHORISING', 'INITIATED', 'EXECUTED', 'SETTLED', 'BLOCKED', 'FAILED'])
  .meta({
    description:
      'The status of the transaction.\n\n`AUTHORISING`: The transaction is being processed for validation and compliance.\n\n`INITIATED`: The transaction has been initiated and is currently being processed.\n\n`EXECUTED`: The transaction has been successfully executed and is considered complete. This is only applicable for debit transactions.\n\n`SETTLED`: The transaction has settled and funds are available for use. This is only applicable for credit transactions. A transaction will typically settle within seconds to several days, depending on which payment rail is used.\n\n`FAILED`: The transaction failed to process successfully. This is a terminal status.\n\n`BLOCKED`: The transaction has been blocked for violating compliance rules. This is a terminal status.',
  })

export type WalletTransactionStatus = z.infer<typeof WalletTransactionStatusSchema>

export const PaymentInitiationPaymentReverseResponseSchema = z
  .looseObject({
    refund_id: z.string().meta({ description: 'A unique ID identifying the refund' }),
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
  })
  .meta({
    description:
      'PaymentInitiationPaymentReverseResponse defines the response schema for `/payment_initation/payment/reverse`',
  })

export type PaymentInitiationPaymentReverseResponse = z.infer<
  typeof PaymentInitiationPaymentReverseResponseSchema
>

export const PaymentInitiationPaymentTokenCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    payment_id: z
      .string()
      .meta({
        description: 'The `payment_id` returned from `/payment_initiation/payment/create`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationPaymentTokenCreateRequest defines the request schema for `/payment_initiation/payment/token/create`',
  })

export type PaymentInitiationPaymentTokenCreateRequest = z.infer<
  typeof PaymentInitiationPaymentTokenCreateRequestSchema
>

export const PaymentInitiationPaymentTokenCreateResponseSchema = z
  .looseObject({
    payment_token: z
      .string()
      .meta({
        description:
          'A `payment_token` that can be provided to Link initialization to enter the payment initiation flow',
      }),
    payment_token_expiration_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time at which the token will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format. A `payment_token` expires after 15 minutes.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'PaymentInitiationPaymentTokenCreateResponse defines the response schema for `/payment_initiation/payment/token/create`',
  })

export type PaymentInitiationPaymentTokenCreateResponse = z.infer<
  typeof PaymentInitiationPaymentTokenCreateResponseSchema
>

export const PaymentInitiationRecipientSchema = z
  .looseObject({
    address: PaymentInitiationAddressSchema.exactOptional(),
    bacs: RecipientBACSNullableSchema.exactOptional(),
    iban: z
      .string()
      .nullable()
      .meta({ description: 'The International Bank Account Number (IBAN) for the recipient.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the recipient.' }),
    recipient_id: z.string().meta({ description: 'The ID of the recipient.' }),
  })
  .meta({ description: 'PaymentInitiationRecipient defines a payment initiation recipient' })

export type PaymentInitiationRecipient = z.infer<typeof PaymentInitiationRecipientSchema>

export const PaymentInitiationRecipientCreateRequestSchema = z
  .object({
    address: PaymentInitiationAddressSchema.exactOptional(),
    bacs: RecipientBACSNullableSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    iban: z
      .string()
      .min(15)
      .max(34)
      .nullable()
      .meta({
        description:
          'The International Bank Account Number (IBAN) for the recipient. If BACS data is not provided, an IBAN is required.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .meta({
        description:
          'The name of the recipient. We recommend using strings of length 18 or less and avoid special characters to ensure compatibility with all institutions.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationRecipientCreateRequest defines the request schema for `/payment_initiation/recipient/create`',
  })

export type PaymentInitiationRecipientCreateRequest = z.infer<
  typeof PaymentInitiationRecipientCreateRequestSchema
>

export const PaymentInitiationRecipientCreateResponseSchema = z
  .looseObject({
    recipient_id: z.string().meta({ description: 'A unique ID identifying the recipient' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'PaymentInitiationRecipientCreateResponse defines the response schema for `/payment_initation/recipient/create`',
  })

export type PaymentInitiationRecipientCreateResponse = z.infer<
  typeof PaymentInitiationRecipientCreateResponseSchema
>

export const PaymentInitiationRecipientGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    recipient_id: z.string().meta({ description: 'The ID of the recipient' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentInitiationRecipientGetRequest defines the request schema for `/payment_initiation/recipient/get`',
  })

export type PaymentInitiationRecipientGetRequest = z.infer<
  typeof PaymentInitiationRecipientGetRequestSchema
>

export const PaymentInitiationRecipientGetResponseSchema = z
  .intersection(
    PaymentInitiationRecipientSchema,
    z.object({ request_id: RequestIDSchema.exactOptional() }),
  )
  .meta({
    description:
      'PaymentInitiationRecipientGetResponse defines the response schema for `/payment_initiation/recipient/get`',
  })

export type PaymentInitiationRecipientGetResponse = z.infer<
  typeof PaymentInitiationRecipientGetResponseSchema
>

export const PaymentInitiationRecipientListRequestSchema = z
  .object({ client_id: APIClientIDSchema.exactOptional(), secret: APISecretSchema.exactOptional() })
  .meta({
    description:
      'PaymentInitiationRecipientListRequest defines the request schema for `/payment_initiation/recipient/list`',
  })

export type PaymentInitiationRecipientListRequest = z.infer<
  typeof PaymentInitiationRecipientListRequestSchema
>

export const PaymentInitiationRecipientListResponseSchema = z
  .looseObject({
    recipients: z
      .array(PaymentInitiationRecipientSchema)
      .meta({ description: 'An array of payment recipients created for Payment Initiation' }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'PaymentInitiationRecipientListResponse defines the response schema for `/payment_initiation/recipient/list`',
  })

export type PaymentInitiationRecipientListResponse = z.infer<
  typeof PaymentInitiationRecipientListResponseSchema
>

export const PaymentProfileCreateRequestSchema = z
  .object({ client_id: APIClientIDSchema.exactOptional(), secret: APISecretSchema.exactOptional() })
  .meta({
    description:
      'PaymentProfileCreateRequest defines the request schema for `/payment_profile/create`',
  })

export type PaymentProfileCreateRequest = z.infer<typeof PaymentProfileCreateRequestSchema>

export const PaymentProfileTokenSchema = z
  .string()
  .meta({
    description:
      'A payment profile token associated with the Payment Profile data that is being requested.',
  })

export type PaymentProfileToken = z.infer<typeof PaymentProfileTokenSchema>

export const PaymentProfileCreateResponseSchema = z
  .looseObject({ payment_profile_token: PaymentProfileTokenSchema, request_id: RequestIDSchema })
  .meta({
    description:
      'PaymentProfileCreateResponse defines the response schema for `/payment_profile/create`',
  })

export type PaymentProfileCreateResponse = z.infer<typeof PaymentProfileCreateResponseSchema>

export const PaymentProfileGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'PaymentProfileGetRequest defines the request schema for `/payment_profile/get`',
  })

export type PaymentProfileGetRequest = z.infer<typeof PaymentProfileGetRequestSchema>

export const PaymentProfileStatusSchema = z
  .enum(['PENDING', 'READY', 'REMOVED'])
  .meta({
    description:
      'The status of the given Payment Profile.\n\n`READY`: This Payment Profile is ready to be used to create transfers using `/transfer/authorization/create` and `/transfer/create`.\n\n`PENDING`: This Payment Profile is not ready to be used. You’ll need to call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field to initiate the account linking experience.\n\n`REMOVED`: This Payment Profile has been removed.',
  })

export type PaymentProfileStatus = z.infer<typeof PaymentProfileStatusSchema>

export const PaymentProfileGetResponseSchema = z
  .looseObject({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was created at',
      }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the time the given Payment Profile was deleted at. Always `null` if the Payment Profile has not been deleted',
      }),
    request_id: RequestIDSchema,
    status: PaymentProfileStatusSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time the given Payment Profile was updated at',
      }),
  })
  .meta({
    description: 'PaymentProfileGetResponse defines the response schema for `/payment_profile/get`',
  })

export type PaymentProfileGetResponse = z.infer<typeof PaymentProfileGetResponseSchema>

export const PaymentProfileRemoveRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'PaymentProfileRemoveRequest defines the request schema for `/payment_profile/remove`',
  })

export type PaymentProfileRemoveRequest = z.infer<typeof PaymentProfileRemoveRequestSchema>

export const PaymentProfileRemoveResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'PaymentProfileRemoveResponse defines the response schema for `/payment_profile/remove`',
  })

export type PaymentProfileRemoveResponse = z.infer<typeof PaymentProfileRemoveResponseSchema>

export const PaymentStatusUpdateWebhookSchema = z
  .looseObject({
    adjusted_reference: z
      .string()
      .nullable()
      .meta({
        description:
          'The value of the reference sent to the bank after adjustment to pass bank validation rules.',
      })
      .exactOptional(),
    adjusted_start_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The start date sent to the bank after adjusting for holidays or weekends.  Will be provided in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). If the start date did not require adjustment, or if the payment is not a standing order, this field will be `null`.',
      }),
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    new_payment_status: PaymentInitiationPaymentStatusSchema,
    old_payment_status: PaymentInitiationPaymentStatusSchema,
    original_reference: z
      .string()
      .nullable()
      .meta({ description: 'The original value of the reference when creating the payment.' }),
    original_start_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The original value of the `start_date` provided during the creation of a standing order. If the payment is not a standing order, this field will be `null`.',
      }),
    payment_id: z.string().meta({ description: 'The `payment_id` for the payment being updated' }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
      }),
    webhook_code: z.string().meta({ description: '`PAYMENT_STATUS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`PAYMENT_INITIATION`' }),
  })
  .meta({ description: 'Fired when the status of a payment has changed.' })

export type PaymentStatusUpdateWebhook = z.infer<typeof PaymentStatusUpdateWebhookSchema>

export const PaystubDeductionSchema = z
  .looseObject({
    is_pretax: z
      .boolean()
      .nullable()
      .meta({ description: '`true` if the deduction is pre-tax; `false` otherwise.' }),
    total: z.number().nullable().meta({ description: 'The amount of the deduction.' }),
    type: z
      .string()
      .nullable()
      .meta({
        description:
          'The description of the deduction, as provided on the paystub. For example: `"401(k)"`, `"FICA MED TAX"`.',
      }),
  })
  .meta({ description: 'Deduction on the paystub' })

export type PaystubDeduction = z.infer<typeof PaystubDeductionSchema>

export const PendingExpirationWebhookSchema = z
  .looseObject({
    consent_expiration_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time at which the Item's access consent will expire, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format",
      }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`PENDING_EXPIRATION`' }),
    webhook_type: z.string().meta({ description: '`ITEM`' }),
  })
  .meta({
    description:
      'Fired when an Item’s access consent is expiring in 7 days. Some Items have explicit expiration times and we try to relay this when possible to reduce service disruption. This can be resolved by having the user go through Link’s update mode.',
  })

export type PendingExpirationWebhook = z.infer<typeof PendingExpirationWebhookSchema>

export const ProcessorApexProcessorTokenCreateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorApexProcessorTokenCreateRequest defines the request schema for `/processor/apex/processor_token/create`',
  })

export type ProcessorApexProcessorTokenCreateRequest = z.infer<
  typeof ProcessorApexProcessorTokenCreateRequestSchema
>

export const ProcessorTokenSchema = z
  .string()
  .meta({
    description:
      'The processor token obtained from the Plaid integration partner. Processor tokens are in the format: `processor-<environment>-<identifier>`',
  })

export type ProcessorToken = z.infer<typeof ProcessorTokenSchema>

export const ProcessorAuthGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'ProcessorAuthGetRequest defines the request schema for `/processor/auth/get`',
  })

export type ProcessorAuthGetRequest = z.infer<typeof ProcessorAuthGetRequestSchema>

export const ProcessorNumberSchema = z
  .looseObject({
    ach: NumbersACHNullableSchema.exactOptional(),
    bacs: NumbersBACSNullableSchema.exactOptional(),
    eft: NumbersEFTNullableSchema.exactOptional(),
    international: NumbersInternationalNullableSchema.exactOptional(),
  })
  .meta({
    description:
      'An object containing identifying numbers used for making electronic transfers to and from the `account`. The identifying number type (ACH, EFT, IBAN, or BACS) used will depend on the country of the account. An account may have more than one number type. If a particular identifying number type is not used by the `account` for which auth data has been requested, a null value will be returned.',
  })

export type ProcessorNumber = z.infer<typeof ProcessorNumberSchema>

export const ProcessorAuthGetResponseSchema = z
  .looseObject({
    account: AccountBaseSchema,
    numbers: ProcessorNumberSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'ProcessorAuthGetResponse defines the response schema for `/processor/auth/get`',
  })

export type ProcessorAuthGetResponse = z.infer<typeof ProcessorAuthGetResponseSchema>

export const ProcessorBalanceGetRequestOptionsSchema = z
  .object({ min_last_updated_datetime: MinLastUpdatedDatetimeSchema.exactOptional() })
  .meta({ description: 'An optional object to filter `/processor/balance/get` results.' })

export type ProcessorBalanceGetRequestOptions = z.infer<
  typeof ProcessorBalanceGetRequestOptionsSchema
>

export const ProcessorBalanceGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    options: ProcessorBalanceGetRequestOptionsSchema.exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorBalanceGetRequest defines the request schema for `/processor/balance/get`',
  })

export type ProcessorBalanceGetRequest = z.infer<typeof ProcessorBalanceGetRequestSchema>

export const ProcessorBalanceGetResponseSchema = z
  .looseObject({ account: AccountBaseSchema, request_id: RequestIDSchema })
  .meta({
    description:
      'ProcessorBalanceGetResponse defines the response schema for `/processor/balance/get`',
  })

export type ProcessorBalanceGetResponse = z.infer<typeof ProcessorBalanceGetResponseSchema>

export const ProcessorBankTransferCreateRequestSchema = z
  .object({
    ach_class: ACHClassSchema.exactOptional(),
    amount: BankTransferAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    custom_tag: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'An arbitrary string provided by the client for storage with the bank transfer. May be up to 100 characters.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(10)
      .meta({ description: 'The transfer description. Maximum of 10 characters.' }),
    idempotency_key: BankTransferIdempotencyKeySchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount – should be set to "USD".' }),
    metadata: BankTransferMetadataSchema.exactOptional(),
    network: BankTransferNetworkSchema,
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified.',
      })
      .exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
    type: BankTransferTypeSchema,
    user: BankTransferUserSchema,
  })
  .meta({ description: 'Defines the request schema for `/processor/bank_transfer/create`' })

export type ProcessorBankTransferCreateRequest = z.infer<
  typeof ProcessorBankTransferCreateRequestSchema
>

export const ProcessorBankTransferCreateResponseSchema = z
  .looseObject({ bank_transfer: BankTransferSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/processor/bank_transfer/create`' })

export type ProcessorBankTransferCreateResponse = z.infer<
  typeof ProcessorBankTransferCreateResponseSchema
>

export const ProcessorIdentityGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorIdentityGetRequest defines the request schema for `/processor/identity/get`',
  })

export type ProcessorIdentityGetRequest = z.infer<typeof ProcessorIdentityGetRequestSchema>

export const ProcessorIdentityGetResponseSchema = z
  .looseObject({ account: AccountIdentitySchema, request_id: RequestIDSchema })
  .meta({
    description:
      'ProcessorIdentityGetResponse defines the response schema for `/processor/identity/get`',
  })

export type ProcessorIdentityGetResponse = z.infer<typeof ProcessorIdentityGetResponseSchema>

export const SignalDecisionOutcomeSchema = z
  .enum(['APPROVE', 'REVIEW', 'REJECT', 'TAKE_OTHER_RISK_MEASURES', 'NOT_EVALUATED'])
  .nullable()
  .meta({
    description:
      'The payment decision from the risk assessment.\n\n`APPROVE`: approve the transaction without requiring further actions from your customers. For example, use this field if you are placing a standard hold for all the approved transactions before making funds available to your customers. You should also use this field if you decide to accelerate the fund availability for your customers.\n\n`REVIEW`: the transaction requires manual review\n\n`REJECT`: reject the transaction\n\n`TAKE_OTHER_RISK_MEASURES`: for example, placing a longer hold on funds than those approved transactions or introducing customer frictions such as step-up verification/authentication\n\n`NOT_EVALUATED`: if only logging the Signal results without using them\n\nPossible values:  `APPROVE`, `REVIEW`, `REJECT`, `TAKE_OTHER_RISK_MEASURES`, `NOT_EVALUATED`\n',
  })

export type SignalDecisionOutcome = z.infer<typeof SignalDecisionOutcomeSchema>

export const SignalPaymentMethodSchema = z
  .enum([
    'SAME_DAY_ACH',
    'NEXT_DAY_ACH',
    'STANDARD_ACH',
    'REAL_TIME_PAYMENTS',
    'DEBIT_CARD',
    'MULTIPLE_PAYMENT_METHODS',
  ])
  .nullable()
  .meta({
    description:
      'The payment method to complete the transaction after the risk assessment. It may be different from the default payment method.\n\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n\n`STANDARD_ACH`: standard ACH by NACHA\n\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n\n`DEBIT_CARD`: if the default payment is over debit card networks\n\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\n\nPossible values: `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`\n',
  })

export type SignalPaymentMethod = z.infer<typeof SignalPaymentMethodSchema>

export const ProcessorSignalDecisionReportRequestSchema = z
  .object({
    amount_instantly_available: z
      .number()
      .nullable()
      .meta({
        description:
          'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
      }),
    days_funds_on_hold: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
      })
      .exactOptional(),
    decision_outcome: SignalDecisionOutcomeSchema.exactOptional(),
    initiated: z
      .boolean()
      .meta({
        description:
          '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
      }),
    payment_method: SignalPaymentMethodSchema.exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorSignalDecisionReportRequest defines the request schema for `/processor/signal/decision/report`',
  })

export type ProcessorSignalDecisionReportRequest = z.infer<
  typeof ProcessorSignalDecisionReportRequestSchema
>

export const ProcessorSignalDecisionReportResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'ProcessorSignalDecisionReportResponse defines the response schema for `/processor/signal/decision/report`',
  })

export type ProcessorSignalDecisionReportResponse = z.infer<
  typeof ProcessorSignalDecisionReportResponseSchema
>

export const SignalDeviceSchema = z
  .object({
    ip_address: z
      .string()
      .nullable()
      .meta({ description: 'The IP address of the device that initiated the transaction' })
      .exactOptional(),
    user_agent: z
      .string()
      .nullable()
      .meta({
        description:
          'The user agent of the device that initiated the transaction (e.g. "Mozilla/5.0")',
      })
      .exactOptional(),
  })
  .meta({ description: "Details about the end user's device" })

export type SignalDevice = z.infer<typeof SignalDeviceSchema>

export const SignalPersonNameSchema = z
  .object({
    family_name: z
      .string()
      .nullable()
      .meta({ description: "The user's family name / surname" })
      .exactOptional(),
    given_name: z
      .string()
      .nullable()
      .meta({
        description:
          "The user's given name. If the user has a one-word name, it should be provided in this field.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ description: "The user's middle name" })
      .exactOptional(),
    prefix: z
      .string()
      .nullable()
      .meta({ description: 'The user\'s name prefix (e.g. "Mr.")' })
      .exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({ description: 'The user\'s name suffix (e.g. "II")' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: "The user's legal name" })

export type SignalPersonName = z.infer<typeof SignalPersonNameSchema>

export const SignalUserSchema = z
  .object({
    address: SignalAddressDataSchema.exactOptional(),
    email_address: z
      .string()
      .nullable()
      .meta({ description: "The user's email address." })
      .exactOptional(),
    name: SignalPersonNameSchema.exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The user\'s phone number, in E.164 format: +{countrycode}{number}. For example: "+14151234567"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the end user initiating the transaction (i.e., the account holder).',
  })

export type SignalUser = z.infer<typeof SignalUserSchema>

export const ProcessorSignalEvaluateRequestSchema = z
  .object({
    amount: z.number().meta({ description: 'The transaction amount, in USD (e.g. `102.05`)' }),
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
      }),
    client_user_id: z
      .string()
      .max(36)
      .meta({
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      })
      .exactOptional(),
    default_payment_method: z
      .string()
      .nullable()
      .meta({
        description:
          'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
      })
      .exactOptional(),
    device: SignalDeviceSchema.exactOptional(),
    is_recurring: z
      .boolean()
      .nullable()
      .meta({
        description:
          '**true** if the ACH transaction is a recurring transaction; **false** otherwise ',
      })
      .exactOptional(),
    processor_token: ProcessorTokenSchema,
    secret: APISecretSchema.exactOptional(),
    user: SignalUserSchema.exactOptional(),
    user_present: z
      .boolean()
      .nullable()
      .meta({
        description:
          '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ProcessorSignalEvaluateRequest defines the request schema for `/processor/signal/evaluate`',
  })

export type ProcessorSignalEvaluateRequest = z.infer<typeof ProcessorSignalEvaluateRequestSchema>

export const SignalEvaluateCoreAttributesSchema = z
  .object({
    address_change_count_28d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's addresses on file have changed over the past 28 days",
      })
      .exactOptional(),
    address_change_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's addresses on file have changed over the past 90 days",
      })
      .exactOptional(),
    available_balance: z
      .number()
      .nullable()
      .meta({
        description:
          'Available balance, as of the `balance_last_updated` time. The available balance is the current balance less any outstanding holds or debits that have not yet posted to the account.',
      })
      .exactOptional(),
    balance_last_updated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the balance for the given account has been updated.',
      })
      .exactOptional(),
    credit_transactions_count_10d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of credit (inflow) transactions over the past 10 days from the account that will be debited',
      })
      .exactOptional(),
    credit_transactions_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of credit (inflow) transactions over the past 30 days from the account that will be debited',
      })
      .exactOptional(),
    credit_transactions_count_60d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of credit (inflow) transactions over the past 60 days from the account that will be debited',
      })
      .exactOptional(),
    credit_transactions_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of credit (inflow) transactions over the past 90 days from the account that will be debited',
      })
      .exactOptional(),
    current_balance: z
      .number()
      .nullable()
      .meta({
        description:
          'Current balance, as of the `balance_last_updated` time. The current balance is the total amount of funds in the account.',
      })
      .exactOptional(),
    days_since_first_plaid_connection: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of days since the first time the Item was connected to an application via Plaid',
      })
      .exactOptional(),
    days_with_negative_balance_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of days within the past 90 days when the account that will be debited had a negative end-of-day available balance',
      })
      .exactOptional(),
    debit_transactions_count_10d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of debit (outflow) transactions over the past 10 days from the account that will be debited',
      })
      .exactOptional(),
    debit_transactions_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of debit (outflow) transactions over the past 30 days from the account that will be debited',
      })
      .exactOptional(),
    debit_transactions_count_60d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of debit (outflow) transactions over the past 60 days from the account that will be debited',
      })
      .exactOptional(),
    debit_transactions_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of debit (outflow) transactions over the past 90 days from the account that will be debited',
      })
      .exactOptional(),
    email_change_count_28d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's email addresses on file have changed over the past 28 days",
      })
      .exactOptional(),
    email_change_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's email addresses on file have changed over the past 90 days",
      })
      .exactOptional(),
    failed_plaid_non_oauth_authentication_attempts_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
      })
      .exactOptional(),
    failed_plaid_non_oauth_authentication_attempts_count_3d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
      })
      .exactOptional(),
    failed_plaid_non_oauth_authentication_attempts_count_7d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of failed non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
      })
      .exactOptional(),
    is_savings_or_money_market_account: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the ACH transaction funding account is a savings/money market account',
      })
      .exactOptional(),
    nsf_overdraft_transactions_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 30 days from the account that will be debited.',
      })
      .exactOptional(),
    nsf_overdraft_transactions_count_60d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 60 days from the account that will be debited.',
      })
      .exactOptional(),
    nsf_overdraft_transactions_count_7d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 7 days from the account that will be debited.',
      })
      .exactOptional(),
    nsf_overdraft_transactions_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to non-sufficient funds/overdrafts over the past 90 days from the account that will be debited.',
      })
      .exactOptional(),
    p10_eod_balance_30d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 10th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
      })
      .exactOptional(),
    p10_eod_balance_31d_to_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 10th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p10_eod_balance_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 10th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p10_eod_balance_61d_to_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 10th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p10_eod_balance_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 10th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
      })
      .exactOptional(),
    p50_credit_transactions_amount_28d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
      })
      .exactOptional(),
    p50_debit_transactions_amount_28d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
      })
      .exactOptional(),
    p50_eod_balance_30d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
      })
      .exactOptional(),
    p50_eod_balance_31d_to_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p50_eod_balance_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p50_eod_balance_61d_to_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p50_eod_balance_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 50th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
      })
      .exactOptional(),
    p90_eod_balance_30d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 90th percentile of the end-of-day available balance over the past 30 days of the account that will be debited',
      })
      .exactOptional(),
    p90_eod_balance_31d_to_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 90th percentile of the end-of-day available balance between day 31 and day 60 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p90_eod_balance_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 90th percentile of the end-of-day available balance over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p90_eod_balance_61d_to_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 90th percentile of the end-of-day available balance between day 61 and day 90 over the past 60 days of the account that will be debited',
      })
      .exactOptional(),
    p90_eod_balance_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 90th percentile of the end-of-day available balance over the past 90 days of the account that will be debited',
      })
      .exactOptional(),
    p95_credit_transactions_amount_28d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 95th percentile of all credit (inflow) transaction amounts over the past 28 days from the account that will be debited',
      })
      .exactOptional(),
    p95_debit_transactions_amount_28d: z
      .number()
      .nullable()
      .meta({
        description:
          'The 95th percentile of all debit (outflow) transaction amounts over the past 28 days from the account that will be debited',
      })
      .exactOptional(),
    phone_change_count_28d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's phone numbers on file have changed over the past 28 days",
      })
      .exactOptional(),
    phone_change_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          "The number of times the account's phone numbers on file have changed over the past 90 days",
      })
      .exactOptional(),
    plaid_connections_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of times the Item has been connected to applications via Plaid over the past 30 days',
      })
      .exactOptional(),
    plaid_connections_count_7d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of times the Item has been connected to applications via Plaid over the past 7 days',
      })
      .exactOptional(),
    plaid_non_oauth_authentication_attempts_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 30 days',
      })
      .exactOptional(),
    plaid_non_oauth_authentication_attempts_count_3d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 3 days',
      })
      .exactOptional(),
    plaid_non_oauth_authentication_attempts_count_7d: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of non-OAuth authentication attempts via Plaid for this bank account over the past 7 days',
      })
      .exactOptional(),
    total_credit_transactions_amount_10d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total credit (inflow) transaction amount over the past 10 days from the account that will be debited',
      })
      .exactOptional(),
    total_credit_transactions_amount_30d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total credit (inflow) transaction amount over the past 30 days from the account that will be debited',
      })
      .exactOptional(),
    total_credit_transactions_amount_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total credit (inflow) transaction amount over the past 60 days from the account that will be debited',
      })
      .exactOptional(),
    total_credit_transactions_amount_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total credit (inflow) transaction amount over the past 90 days from the account that will be debited',
      })
      .exactOptional(),
    total_debit_transactions_amount_10d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total debit (outflow) transaction amount over the past 10 days from the account that will be debited',
      })
      .exactOptional(),
    total_debit_transactions_amount_30d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total debit (outflow) transaction amount over the past 30 days from the account that will be debited',
      })
      .exactOptional(),
    total_debit_transactions_amount_60d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total debit (outflow) transaction amount over the past 60 days from the account that will be debited',
      })
      .exactOptional(),
    total_debit_transactions_amount_90d: z
      .number()
      .nullable()
      .meta({
        description:
          'The total debit (outflow) transaction amount over the past 90 days from the account that will be debited',
      })
      .exactOptional(),
    total_plaid_connections_count: z
      .int()
      .nullable()
      .meta({
        description:
          'The total number of times the Item has been connected to applications via Plaid',
      })
      .exactOptional(),
    transactions_last_updated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDTHH:mm:ssZ) indicating the last time that the transactions for the given account have been updated.',
      })
      .exactOptional(),
    unauthorized_transactions_count_30d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 30 days from the account that will be debited.',
      })
      .exactOptional(),
    unauthorized_transactions_count_60d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 60 days from the account that will be debited.',
      })
      .exactOptional(),
    unauthorized_transactions_count_7d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 7 days from the account that will be debited.',
      })
      .exactOptional(),
    unauthorized_transactions_count_90d: z
      .int()
      .nullable()
      .meta({
        description:
          'We parse and analyze historical transaction metadata to identify the number of possible past returns due to unauthorized transactions over the past 90 days from the account that will be debited.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The core attributes object contains additional data that can be used to assess the ACH return risk. Examples of data include:\n\n`days_since_first_plaid_connection`: The number of days since the first time the Item was connected to an application via Plaid\n`plaid_connections_count_7d`: The number of times the Item has been connected to applications via Plaid over the past 7 days\n`plaid_connections_count_30d`: The number of times the Item has been connected to applications via Plaid over the past 30 days\n`total_plaid_connections_count`: The number of times the Item has been connected to applications via Plaid\n`is_savings_or_money_market_account`: Indicates whether the ACH transaction funding account is a savings/money market account\n\nFor the full list and detailed documentation of core attributes available, or to request that core attributes not be returned, contact Sales or your Plaid account manager',
  })

export type SignalEvaluateCoreAttributes = z.infer<typeof SignalEvaluateCoreAttributesSchema>

export const SignalScoresSchema = z
  .looseObject({
    bank_initiated_return_risk: BankInitiatedReturnRiskSchema.exactOptional(),
    customer_initiated_return_risk: CustomerInitiatedReturnRiskSchema.exactOptional(),
  })
  .meta({ description: 'Risk scoring details broken down by risk category.' })

export type SignalScores = z.infer<typeof SignalScoresSchema>

export const ProcessorSignalEvaluateResponseSchema = z
  .looseObject({
    core_attributes: SignalEvaluateCoreAttributesSchema.exactOptional(),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  })
  .meta({
    description:
      'ProcessorSignalEvaluateResponse defines the response schema for `/processor/signal/evaluate`',
  })

export type ProcessorSignalEvaluateResponse = z.infer<typeof ProcessorSignalEvaluateResponseSchema>

export const ProcessorSignalReturnReportRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Must be the same as the `client_transaction_id` supplied when calling `/processor/signal/evaluate`',
      }),
    processor_token: ProcessorTokenSchema,
    return_code: z
      .string()
      .meta({
        description:
          'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
      }),
    returned_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorSignalReturnReportRequest defines the request schema for `/processor/signal/return/report`',
  })

export type ProcessorSignalReturnReportRequest = z.infer<
  typeof ProcessorSignalReturnReportRequestSchema
>

export const ProcessorSignalReturnReportResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'ProcessorSignalReturnReportResponse defines the response schema for `/processor/signal/return/report`',
  })

export type ProcessorSignalReturnReportResponse = z.infer<
  typeof ProcessorSignalReturnReportResponseSchema
>

export const ProcessorStripeBankAccountTokenCreateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorStripeBankAccountTokenCreateRequest defines the request schema for `/processor/stripe/bank_account/create`',
  })

export type ProcessorStripeBankAccountTokenCreateRequest = z.infer<
  typeof ProcessorStripeBankAccountTokenCreateRequestSchema
>

export const ProcessorStripeBankAccountTokenCreateResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    stripe_bank_account_token: z
      .string()
      .meta({
        description: 'A token that can be sent to Stripe for use in making API calls to Plaid',
      }),
  })
  .meta({
    description:
      'ProcessorStripeBankAccountTokenCreateResponse defines the response schema for `/processor/stripe/bank_account/create`',
  })

export type ProcessorStripeBankAccountTokenCreateResponse = z.infer<
  typeof ProcessorStripeBankAccountTokenCreateResponseSchema
>

export const ProcessorTokenCreateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description: 'The `account_id` value obtained from the `onSuccess` callback in Link',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    processor: z
      .enum([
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
      ])
      .meta({ description: 'The processor you are integrating with.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'ProcessorTokenCreateRequest defines the request schema for `/processor/token/create`',
  })

export type ProcessorTokenCreateRequest = z.infer<typeof ProcessorTokenCreateRequestSchema>

export const ProcessorTokenCreateResponseSchema = z
  .looseObject({
    processor_token: z
      .string()
      .meta({
        description:
          'The `processor_token` that can then be used by the Plaid partner to make API requests',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'ProcessorTokenCreateResponse defines the response schema for `/processor/token/create` and `/processor/apex/processor_token/create`',
  })

export type ProcessorTokenCreateResponse = z.infer<typeof ProcessorTokenCreateResponseSchema>

export const RecaptchaRequiredErrorSchema = z
  .looseObject({
    common_causes: z
      .string()
      .meta({
        description:
          "Plaid's fraud system detects abusive traffic and considers a variety of parameters throughout Item creation requests. When a request is considered risky or possibly fraudulent, Link presents a reCAPTCHA for the user to solve.",
      }),
    display_message: z.string(),
    error_code: z.string().meta({ description: 'RECAPTCHA_REQUIRED' }),
    error_type: z.string().meta({ description: 'RECAPTCHA_ERROR' }),
    http_code: z.string().meta({ description: '400' }),
    link_user_experience: z
      .string()
      .meta({
        description:
          "Your user will be prompted to solve a Google reCAPTCHA challenge in the Link Recaptcha pane. If they solve the challenge successfully, the user's request is resubmitted and they are directed to the next Item creation step.",
      }),
    troubleshooting_steps: z
      .string()
      .meta({
        description:
          'Link will automatically guide your user through reCAPTCHA verification. As a general rule, we recommend instrumenting basic fraud monitoring to detect and protect your website from spam and abuse.\n\nIf your user cannot verify their session, please submit a Support ticket with the following identifiers: `link_session_id` or `request_id`',
      }),
  })
  .meta({
    description:
      "The request was flagged by Plaid's fraud system, and requires additional verification to ensure they are not a bot.",
  })

export type RecaptchaRequiredError = z.infer<typeof RecaptchaRequiredErrorSchema>

export const RecurringTransferIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a recurring transfer.' })

export type RecurringTransferID = z.infer<typeof RecurringTransferIDSchema>

export const RecurringCancelledWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    webhook_code: z.string().meta({ description: '`RECURRING_CANCELLED`' }),
    webhook_type: z.string().meta({ description: '`TRANSFER`' }),
  })
  .meta({ description: 'Fired when a recurring transfer is cancelled by Plaid.' })

export type RecurringCancelledWebhook = z.infer<typeof RecurringCancelledWebhookSchema>

export const TransferIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a transfer.' })

export type TransferID = z.infer<typeof TransferIDSchema>

export const RecurringNewTransferWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    transfer_id: TransferIDSchema,
    webhook_code: z.string().meta({ description: '`RECURRING_NEW_TRANSFER`' }),
    webhook_type: z.string().meta({ description: '`TRANSFER`' }),
  })
  .meta({ description: 'Fired when a new transfer of a recurring transfer is originated.' })

export type RecurringNewTransferWebhook = z.infer<typeof RecurringNewTransferWebhookSchema>

export const RecurringTransactionFrequencySchema = z
  .enum(['UNKNOWN', 'WEEKLY', 'BIWEEKLY', 'SEMI_MONTHLY', 'MONTHLY'])
  .meta({
    description:
      'Describes the frequency of the transaction stream.\n\n`WEEKLY`: Assigned to a transaction stream that occurs approximately every week.\n\n`BIWEEKLY`: Assigned to a transaction stream that occurs approximately every 2 weeks.\n\n`SEMI_MONTHLY`: Assigned to a transaction stream that occurs approximately twice per month. This frequency is typically seen for inflow transaction streams.\n\n`MONTHLY`: Assigned to a transaction stream that occurs approximately every month.\n\n`UNKNOWN`: Assigned to a transaction stream that does not fit any of the pre-defined frequencies.',
  })

export type RecurringTransactionFrequency = z.infer<typeof RecurringTransactionFrequencySchema>

export const RecurringTransactionsUpdateWebhookSchema = z
  .looseObject({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` for accounts that have new or updated recurring transactions data.',
      }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`RECURRING_TRANSACTIONS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      'Fired when recurring transactions data is updated. This includes when a new recurring stream is detected or when a new transaction is added to an existing recurring stream. The `RECURRING_TRANSACTIONS_UPDATE` webhook will also fire when one or more attributes of the recurring stream changes, which is usually a result of the addition, update, or removal of transactions to the stream.\n\nAfter receipt of this webhook, the updated data can be fetched from `/transactions/recurring/get`.',
  })

export type RecurringTransactionsUpdateWebhook = z.infer<
  typeof RecurringTransactionsUpdateWebhookSchema
>

export const TransferAmountSchema = z
  .string()
  .meta({
    description:
      'The amount of the transfer (decimal string with two digits of precision e.g. "10.00").',
  })

export type TransferAmount = z.infer<typeof TransferAmountSchema>

export const TransferFundingAccountIDResponseSchema = z
  .string()
  .meta({
    description:
      'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited.',
  })

export type TransferFundingAccountIDResponse = z.infer<
  typeof TransferFundingAccountIDResponseSchema
>

export const TransferNetworkSchema = z
  .enum(['ach', 'same-day-ach', 'rtp'])
  .meta({
    description:
      'The network or rails used for the transfer.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  })

export type TransferNetwork = z.infer<typeof TransferNetworkSchema>

export const TransferScheduleIntervalCountSchema = z
  .int()
  .meta({
    description:
      'The number of recurring `interval_units` between originations. The recurring interval(before holiday adjustment) is calculated by multiplying `interval_unit` and `interval_count`.\nFor instance, to schedule a recurring transfer which originates once every two weeks, set `interval_unit` = `week` and `interval_count` = 2.',
  })

export type TransferScheduleIntervalCount = z.infer<typeof TransferScheduleIntervalCountSchema>

export const TransferScheduleIntervalUnitSchema = z
  .enum(['week', 'month'])
  .meta({ description: 'The unit of the recurring interval.' })

export type TransferScheduleIntervalUnit = z.infer<typeof TransferScheduleIntervalUnitSchema>

export const TransferRecurringScheduleSchema = z
  .object({
    end_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will end on the last `interval_execution_day` on or before the `end_date`.\nIf the `interval_execution_day` between the start date and the end date (inclusive) is also the same day that `/transfer/recurring/create` was called, the bank *may* make a payment on that day, but it is not guaranteed to do so.',
      })
      .exactOptional(),
    interval_count: TransferScheduleIntervalCountSchema,
    interval_execution_day: z
      .int()
      .meta({
        description:
          'The day of the interval on which to schedule the transfer.\n\nIf the `interval_unit` is `week`, `interval_execution_day` should be an integer from 1 (Monday) to 5 (Friday).\n\nIf the `interval_unit` is `month`, `interval_execution_day` should be an integer indicating which day of the month to make the transfer on. Integers from 1 to 28 can be used to make a transfer on that day of the month. Negative integers from -1 to -5 can be used to make a transfer relative to the end of the month. To make a transfer on the last day of the month, use -1; to make the transfer on the second-to-last day, use -2, and so on.\n\nThe transfer will be originated on next available banking day if the designated day is a non banking day.',
      }),
    interval_unit: TransferScheduleIntervalUnitSchema,
    start_date: z.iso
      .date()
      .meta({
        description:
          'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD). The recurring transfer will begin on the first `interval_execution_day` on or after the `start_date`.\n\nIf the first `interval_execution_day` on or after the start date is also the same day that `/transfer/recurring/create` was called, the bank *may* make the first payment on that day, but it is not guaranteed to do so.',
      }),
  })
  .meta({ description: 'The schedule that the recurring transfer will be executed on.' })

export type TransferRecurringSchedule = z.infer<typeof TransferRecurringScheduleSchema>

export const TransferRecurringStatusSchema = z
  .enum(['active', 'cancelled', 'expired'])
  .meta({
    description:
      'The status of the recurring transfer.\n\n`active`: The recurring transfer is currently active.\n`cancelled`: The recurring transfer was cancelled by the client or Plaid.\n`expired`: The recurring transfer has completed all originations according to its recurring schedule.',
  })

export type TransferRecurringStatus = z.infer<typeof TransferRecurringStatusSchema>

export const TransferTypeSchema = z
  .enum(['debit', 'credit'])
  .meta({
    description:
      'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into the origination account; a `credit` indicates a transfer of money out of the origination account.',
  })

export type TransferType = z.infer<typeof TransferTypeSchema>

export const TransferUserAddressInResponseSchema = z
  .looseObject({
    city: z.string().nullable().meta({ description: 'Ex. "San Francisco"' }),
    country: z.string().nullable().meta({ description: 'A two-letter country code (e.g., "US").' }),
    postal_code: z.string().nullable().meta({ description: 'The postal code (e.g., "94103").' }),
    region: z.string().nullable().meta({ description: 'The state or province (e.g., "CA").' }),
    street: z
      .string()
      .nullable()
      .meta({ description: 'The street number and name (i.e., "100 Market St.").' }),
  })
  .nullable()
  .meta({ description: 'The address associated with the account holder.' })

export type TransferUserAddressInResponse = z.infer<typeof TransferUserAddressInResponseSchema>

export const TransferUserInResponseSchema = z
  .looseObject({
    address: TransferUserAddressInResponseSchema,
    email_address: z.string().nullable().meta({ description: "The user's email address." }),
    legal_name: z.string().meta({ description: "The user's legal name." }),
    phone_number: z.string().nullable().meta({ description: "The user's phone number." }),
  })
  .meta({ description: 'The legal name and other information for the account holder.' })

export type TransferUserInResponse = z.infer<typeof TransferUserInResponseSchema>

export const RecurringTransferSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
      }),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
      }),
    description: z.string().meta({ description: 'The description of the recurring transfer.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    network: TransferNetworkSchema,
    next_origination_date: z.iso
      .date()
      .meta({
        description:
          'A date in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DD).\n\nThe next transfer origination date after bank holiday adjustment.',
      }),
    origination_account_id: z
      .string()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account that was used for this transfer.',
        deprecated: true,
      }),
    recurring_transfer_id: RecurringTransferIDSchema,
    schedule: TransferRecurringScheduleSchema,
    status: TransferRecurringStatusSchema,
    test_clock_id: z
      .string()
      .nullable()
      .meta({ description: 'Plaid’s unique identifier for a test clock.' })
      .exactOptional(),
    transfer_ids: z.array(TransferIDSchema),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  })
  .meta({ description: 'Represents a recurring transfer within the Transfers API.' })

export type RecurringTransfer = z.infer<typeof RecurringTransferSchema>

export const RecurringTransferNullableSchema = z
  .intersection(RecurringTransferSchema, z.object({}).nullable())
  .meta({ description: 'Represents a recurring transfer within the Transfers API.' })

export type RecurringTransferNullable = z.infer<typeof RecurringTransferNullableSchema>

export const TransferAuthorizationDecisionSchema = z
  .enum(['approved', 'declined'])
  .meta({
    description:
      "\nA decision regarding the proposed transfer.\n\n`approved` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`declined` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  })

export type TransferAuthorizationDecision = z.infer<typeof TransferAuthorizationDecisionSchema>

export const TransferAuthorizationDecisionRationaleCodeSchema = z
  .enum([
    'NSF',
    'RISK',
    'TRANSFER_LIMIT_REACHED',
    'MANUALLY_VERIFIED_ITEM',
    'ITEM_LOGIN_REQUIRED',
    'PAYMENT_PROFILE_LOGIN_REQUIRED',
    'ERROR',
    'MIGRATED_ACCOUNT_ITEM',
  ])
  .meta({
    description:
      'A code representing the rationale for approving or declining the proposed transfer. Possible values are:\n\n`MANUALLY_VERIFIED_ITEM` – Item created via same-day micro deposits, limited information available. Plaid will offer `approved` as a transaction decision.\n\n`ITEM_LOGIN_REQUIRED` – Unable to collect the account information due to Item staleness. Can be rectified using Link in update mode. Plaid will offer `approved` as a transaction decision.\n\n`PAYMENT_PROFILE_LOGIN_REQUIRED` - Unable to collect the account information due to invalid login when using Payment Profiles. Can be rectified using update mode for Payment Profile. Plaid will offer `approved` as a transaction decision.\n\n`ERROR` – Unable to collect the account information due to an error. Plaid will offer `approved` as a transaction decision.\n\n`NSF` – Transaction likely to result in a return due to insufficient funds. Plaid will offer `declined` as a transaction decision.\n\n`RISK` - Transaction is high-risk. Plaid will offer `declined` as a transaction decision.\n\n`TRANSFER_LIMIT_REACHED` - One or several transfer limits are reached, e.g. monthly transfer limit. Plaid will offer `declined` as a transaction decision.\n\n`MIGRATED_ACCOUNT_ITEM` - Item created via `/transfer/account_migration` endpoint, limited information available. Plaid will offer `approved` as a transaction decision.',
  })

export type TransferAuthorizationDecisionRationaleCode = z.infer<
  typeof TransferAuthorizationDecisionRationaleCodeSchema
>

export const RecurringTransferSkippedWebhookSchema = z
  .looseObject({
    authorization_decision: TransferAuthorizationDecisionSchema,
    authorization_decision_rationale_code:
      TransferAuthorizationDecisionRationaleCodeSchema.exactOptional(),
    environment: WebhookEnvironmentValuesSchema,
    recurring_transfer_id: RecurringTransferIDSchema,
    skipped_origination_date: z.iso
      .date()
      .meta({
        description:
          'The planned date on which Plaid is unable to originate a new ACH transaction of the recurring transfer. This will be of the form YYYY-MM-DD.',
      }),
    webhook_code: z.string().meta({ description: '`RECURRING_TRANSFER_SKIPPED`' }),
    webhook_type: z.string().meta({ description: '`TRANSFER`' }),
  })
  .meta({
    description:
      'Fired when Plaid is unable to originate a new ACH transaction of the recurring transfer on the planned date.',
  })

export type RecurringTransferSkippedWebhook = z.infer<typeof RecurringTransferSkippedWebhookSchema>

export const RemovedTransactionSchema = z
  .object({
    transaction_id: z
      .string()
      .meta({ description: 'The ID of the removed transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'A representation of a removed transaction' })

export type RemovedTransaction = z.infer<typeof RemovedTransactionSchema>

export const SandboxBankTransferFireWebhookRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    webhook: z.string().meta({ description: 'The URL to which the webhook should be sent.' }),
  })
  .meta({ description: 'Defines the request schema for `/sandbox/bank_transfer/fire_webhook`' })

export type SandboxBankTransferFireWebhookRequest = z.infer<
  typeof SandboxBankTransferFireWebhookRequestSchema
>

export const SandboxBankTransferFireWebhookResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/bank_transfer/fire_webhook`' })

export type SandboxBankTransferFireWebhookResponse = z.infer<
  typeof SandboxBankTransferFireWebhookResponseSchema
>

export const SandboxBankTransferSimulateRequestSchema = z
  .object({
    bank_transfer_id: BankTransferIDSchema,
    client_id: APIClientIDSchema.exactOptional(),
    event_type: z
      .string()
      .meta({
        description:
          'The asynchronous event to be simulated. May be: `posted`, `failed`, or `reversed`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `reversed`\n',
      }),
    failure_reason: BankTransferFailureSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/sandbox/bank_transfer/simulate`' })

export type SandboxBankTransferSimulateRequest = z.infer<
  typeof SandboxBankTransferSimulateRequestSchema
>

export const SandboxBankTransferSimulateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/bank_transfer/simulate`' })

export type SandboxBankTransferSimulateResponse = z.infer<
  typeof SandboxBankTransferSimulateResponseSchema
>

export const SandboxIncomeFireWebhookRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    item_id: z.string().meta({ description: 'The Item ID associated with the verification.' }),
    secret: APISecretSchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
    verification_status: z
      .enum([
        'VERIFICATION_STATUS_PROCESSING_COMPLETE',
        'VERIFICATION_STATUS_PROCESSING_FAILED',
        'VERIFICATION_STATUS_PENDING_APPROVAL',
      ])
      .meta({
        description:
          '`VERIFICATION_STATUS_PROCESSING_COMPLETE`: The income verification status processing has completed. If the user uploaded multiple documents, this webhook will fire when all documents have finished processing. Call the `/income/verification/paystubs/get` endpoint and check the document metadata to see which documents were successfully parsed.\n\n`VERIFICATION_STATUS_PROCESSING_FAILED`: A failure occurred when attempting to process the verification documentation.\n\n`VERIFICATION_STATUS_PENDING_APPROVAL`: (deprecated) The income verification has been sent to the user for review.',
      }),
    webhook: z.string().meta({ description: 'The URL to which the webhook should be sent.' }),
  })
  .meta({
    description:
      'SandboxIncomeFireWebhookRequest defines the request schema for `/sandbox/income/fire_webhook`',
  })

export type SandboxIncomeFireWebhookRequest = z.infer<typeof SandboxIncomeFireWebhookRequestSchema>

export const SandboxIncomeFireWebhookResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'SandboxIncomeFireWebhookResponse defines the response schema for `/sandbox/income/fire_webhook`',
  })

export type SandboxIncomeFireWebhookResponse = z.infer<
  typeof SandboxIncomeFireWebhookResponseSchema
>

export const WebhookTypeSchema = z
  .enum(['AUTH', 'HOLDINGS', 'INVESTMENTS_TRANSACTIONS', 'ITEM', 'LIABILITIES', 'TRANSACTIONS'])
  .meta({ description: 'The webhook types that can be fired by this test endpoint.' })

export type WebhookType = z.infer<typeof WebhookTypeSchema>

export const SandboxItemFireWebhookRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    webhook_code: z
      .enum([
        'DEFAULT_UPDATE',
        'NEW_ACCOUNTS_AVAILABLE',
        'AUTH_DATA_UPDATE',
        'RECURRING_TRANSACTIONS_UPDATE',
        'SYNC_UPDATES_AVAILABLE',
      ])
      .meta({ description: 'The webhook codes that can be fired by this test endpoint.' }),
    webhook_type: WebhookTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'SandboxItemFireWebhookRequest defines the request schema for `/sandbox/item/fire_webhook`',
  })

export type SandboxItemFireWebhookRequest = z.infer<typeof SandboxItemFireWebhookRequestSchema>

export const SandboxItemFireWebhookResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    webhook_fired: z
      .boolean()
      .meta({
        description: 'Value is `true`  if the test` webhook_code`  was successfully fired.',
      }),
  })
  .meta({
    description:
      'SandboxItemFireWebhookResponse defines the response schema for `/sandbox/item/fire_webhook`',
  })

export type SandboxItemFireWebhookResponse = z.infer<typeof SandboxItemFireWebhookResponseSchema>

export const SandboxItemResetLoginRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'SandboxItemResetLoginRequest defines the request schema for `/sandbox/item/reset_login`',
  })

export type SandboxItemResetLoginRequest = z.infer<typeof SandboxItemResetLoginRequestSchema>

export const SandboxItemResetLoginResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    reset_login: z.boolean().meta({ description: '`true` if the call succeeded' }),
  })
  .meta({
    description:
      'SandboxItemResetLoginResponse defines the response schema for `/sandbox/item/reset_login`',
  })

export type SandboxItemResetLoginResponse = z.infer<typeof SandboxItemResetLoginResponseSchema>

export const SandboxItemSetVerificationStatusRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description: 'The `account_id` of the account whose verification status is to be modified',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    verification_status: z
      .enum(['automatically_verified', 'verification_expired'])
      .meta({ description: 'The verification status to set the account to.' }),
  })
  .meta({
    description:
      'SandboxItemSetVerificationStatusRequest defines the request schema for `/sandbox/item/set_verification_status`',
  })

export type SandboxItemSetVerificationStatusRequest = z.infer<
  typeof SandboxItemSetVerificationStatusRequestSchema
>

export const SandboxItemSetVerificationStatusResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'SandboxItemSetVerificationStatusResponse defines the response schema for `/sandbox/item/set_verification_status`',
  })

export type SandboxItemSetVerificationStatusResponse = z.infer<
  typeof SandboxItemSetVerificationStatusResponseSchema
>

export const SandboxOauthSelectAccountsRequestSchema = z
  .object({ accounts: z.array(z.string()), oauth_state_id: z.string() })
  .meta({ description: 'Defines the request schema for `sandbox/oauth/select_accounts`' })

export type SandboxOauthSelectAccountsRequest = z.infer<
  typeof SandboxOauthSelectAccountsRequestSchema
>

export const SandboxOauthSelectAccountsResponseSchema = z
  .any()
  .meta({ description: 'Defines the response schema for `/sandbox/oauth/select_accounts`' })

export type SandboxOauthSelectAccountsResponse = z.infer<
  typeof SandboxOauthSelectAccountsResponseSchema
>

export const SandboxOverridePasswordSchema = z
  .string()
  .nullable()
  .default('pass_good')
  .meta({
    description:
      'Test password to use for the creation of the Sandbox Item. Default value is `pass_good`.',
  })

export type SandboxOverridePassword = z.infer<typeof SandboxOverridePasswordSchema>

export const SandboxOverrideUsernameSchema = z
  .string()
  .nullable()
  .default('user_good')
  .meta({
    description:
      'Test username to use for the creation of the Sandbox Item. Default value is `user_good`.',
  })

export type SandboxOverrideUsername = z.infer<typeof SandboxOverrideUsernameSchema>

export const SandboxPaymentProfileResetLoginRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    payment_profile_token: PaymentProfileTokenSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'SandboxPaymentProfileResetLoginRequest defines the request schema for `/sandbox/payment_profile/reset_login`',
  })

export type SandboxPaymentProfileResetLoginRequest = z.infer<
  typeof SandboxPaymentProfileResetLoginRequestSchema
>

export const SandboxPaymentProfileResetLoginResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    reset_login: z.boolean().meta({ description: '`true` if the call succeeded' }),
  })
  .meta({
    description:
      'SandboxPaymentProfileResetLoginResponse defines the response schema for `/sandbox/payment_profile/reset_login`',
  })

export type SandboxPaymentProfileResetLoginResponse = z.infer<
  typeof SandboxPaymentProfileResetLoginResponseSchema
>

export const SandboxProcessorTokenCreateRequestOptionsSchema = z
  .object({
    override_password: SandboxOverridePasswordSchema.exactOptional(),
    override_username: SandboxOverrideUsernameSchema.exactOptional(),
  })
  .meta({
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  })

export type SandboxProcessorTokenCreateRequestOptions = z.infer<
  typeof SandboxProcessorTokenCreateRequestOptionsSchema
>

export const SandboxProcessorTokenCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    institution_id: z
      .string()
      .meta({ description: 'The ID of the institution the Item will be associated with' }),
    options: SandboxProcessorTokenCreateRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'SandboxProcessorTokenCreateRequest defines the request schema for `/sandbox/processor_token/create`',
  })

export type SandboxProcessorTokenCreateRequest = z.infer<
  typeof SandboxProcessorTokenCreateRequestSchema
>

export const SandboxProcessorTokenCreateResponseSchema = z
  .looseObject({
    processor_token: z
      .string()
      .meta({
        description: 'A processor token that can be used to call the `/processor/` endpoints.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'SandboxProcessorTokenCreateResponse defines the response schema for `/sandbox/processor_token/create`',
  })

export type SandboxProcessorTokenCreateResponse = z.infer<
  typeof SandboxProcessorTokenCreateResponseSchema
>

export const SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema = z
  .object({
    days_requested: z
      .int()
      .meta({ description: 'The number of days of data to request for the Bank Income product' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies options for Bank Income. This field is required if `income_verification` is included in the `initial_products` array and `bank` is specified in `income_source_types`.',
  })

export type SandboxPublicTokenCreateRequestIncomeVerificationBankIncome = z.infer<
  typeof SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema
>

export const SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema = z
  .object({
    bank_income: SandboxPublicTokenCreateRequestIncomeVerificationBankIncomeSchema.exactOptional(),
    income_source_types: z
      .array(IncomeVerificationSourceTypeSchema)
      .meta({
        description:
          'The types of source income data that users will be permitted to share. Options include `bank` and `payroll`. Currently you can only specify one of these options.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of parameters for income verification options. This field is required if `income_verification` is included in the `initial_products` array.',
  })

export type SandboxPublicTokenCreateRequestOptionsIncomeVerification = z.infer<
  typeof SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema
>

export const SandboxPublicTokenCreateRequestOptionsTransactionsSchema = z
  .object({
    end_date: z.iso
      .date()
      .meta({
        description:
          'The most recent date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          'The earliest date for which to fetch transaction history. Dates should be formatted as YYYY-MM-DD.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional set of parameters corresponding to transactions options.' })

export type SandboxPublicTokenCreateRequestOptionsTransactions = z.infer<
  typeof SandboxPublicTokenCreateRequestOptionsTransactionsSchema
>

export const SandboxPublicTokenCreateRequestOptionsSchema = z
  .object({
    income_verification:
      SandboxPublicTokenCreateRequestOptionsIncomeVerificationSchema.exactOptional(),
    override_password: SandboxOverridePasswordSchema.exactOptional(),
    override_username: SandboxOverrideUsernameSchema.exactOptional(),
    transactions: SandboxPublicTokenCreateRequestOptionsTransactionsSchema.exactOptional(),
    webhook: z
      .string()
      .meta({ description: 'Specify a webhook to associate with the new Item.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional set of options to be used when configuring the Item. If specified, must not be `null`.',
  })

export type SandboxPublicTokenCreateRequestOptions = z.infer<
  typeof SandboxPublicTokenCreateRequestOptionsSchema
>

export const SandboxPublicTokenCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    initial_products: z
      .array(ProductsSchema)
      .min(1)
      .meta({
        description:
          'The products to initially pull for the Item. May be any products that the specified `institution_id`  supports. This array may not be empty.',
      }),
    institution_id: z
      .string()
      .meta({ description: 'The ID of the institution the Item will be associated with' }),
    options: SandboxPublicTokenCreateRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user_token: UserTokenSchema.exactOptional(),
  })
  .meta({
    description:
      'SandboxPublicTokenCreateRequest defines the request schema for `/sandbox/public_token/create`',
  })

export type SandboxPublicTokenCreateRequest = z.infer<typeof SandboxPublicTokenCreateRequestSchema>

export const SandboxPublicTokenCreateResponseSchema = z
  .looseObject({
    public_token: z
      .string()
      .meta({
        description:
          'A public token that can be exchanged for an access token using `/item/public_token/exchange`',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'SandboxPublicTokenCreateResponse defines the response schema for `/sandbox/public_token/create`',
  })

export type SandboxPublicTokenCreateResponse = z.infer<
  typeof SandboxPublicTokenCreateResponseSchema
>

export const SandboxTransferFireWebhookRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    webhook: z.string().meta({ description: 'The URL to which the webhook should be sent.' }),
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/fire_webhook`' })

export type SandboxTransferFireWebhookRequest = z.infer<
  typeof SandboxTransferFireWebhookRequestSchema
>

export const SandboxTransferFireWebhookResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/fire_webhook`' })

export type SandboxTransferFireWebhookResponse = z.infer<
  typeof SandboxTransferFireWebhookResponseSchema
>

export const SandboxTransferRepaymentSimulateRequestSchema = z
  .object({ client_id: APIClientIDSchema.exactOptional(), secret: APISecretSchema.exactOptional() })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/repayment/simulate`' })

export type SandboxTransferRepaymentSimulateRequest = z.infer<
  typeof SandboxTransferRepaymentSimulateRequestSchema
>

export const SandboxTransferRepaymentSimulateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/repayment/simulate`' })

export type SandboxTransferRepaymentSimulateResponse = z.infer<
  typeof SandboxTransferRepaymentSimulateResponseSchema
>

export const TransferFailureSchema = z
  .looseObject({
    ach_return_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ACH return code, e.g. `R01`.  A return code will be provided if and only if the transfer status is `returned`. For a full listing of ACH return codes, see [Transfer errors](https://plaid.com/docs/errors/transfer/#ach-return-codes).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the reason for the failure or reversal.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The failure reason if the event type for a transfer is `"failed"` or `"returned"`. Null value otherwise.',
  })

export type TransferFailure = z.infer<typeof TransferFailureSchema>

export const SandboxTransferSimulateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    event_type: z
      .string()
      .meta({
        description:
          'The asynchronous event to be simulated. May be: `posted`, `settled`, `failed`, or `returned`.\n\nAn error will be returned if the event type is incompatible with the current transfer status. Compatible status --> event type transitions include:\n\n`pending` --> `failed`\n\n`pending` --> `posted`\n\n`posted` --> `returned`\n\n`posted` --> `settled`\n',
      }),
    failure_reason: TransferFailureSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transfer_id: TransferIDSchema,
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/simulate`' })

export type SandboxTransferSimulateRequest = z.infer<typeof SandboxTransferSimulateRequestSchema>

export const SandboxTransferSimulateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/simulate`' })

export type SandboxTransferSimulateResponse = z.infer<typeof SandboxTransferSimulateResponseSchema>

export const SandboxTransferSweepSimulateRequestSchema = z
  .object({ client_id: APIClientIDSchema.exactOptional(), secret: APISecretSchema.exactOptional() })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/sweep/simulate`' })

export type SandboxTransferSweepSimulateRequest = z.infer<
  typeof SandboxTransferSweepSimulateRequestSchema
>

export const TransferSweepSchema = z
  .looseObject({
    amount: z
      .string()
      .meta({
        description:
          'Signed decimal amount of the sweep as it appears on your sweep account ledger (e.g. "-10.00")\n\nIf amount is not present, the sweep was net-settled to zero and outstanding debits and credits between the sweep account and Plaid are balanced.',
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime when the sweep occurred, in RFC 3339 format.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: z.string().meta({ description: 'Identifier of the sweep.' }),
    iso_currency_code: z.string().meta({ description: 'The currency of the sweep, e.g. "USD".' }),
    settled: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date when the sweep settled, in the YYYY-MM-DD format.' }),
  })
  .meta({
    description:
      'Describes a sweep of funds to / from the sweep account.\n\nA sweep is associated with many sweep events (events of type `swept` or `return_swept`) which can be retrieved by invoking the `/transfer/event/list` endpoint with the corresponding `sweep_id`.\n\n`swept` events occur when the transfer amount is credited or debited from your sweep account, depending on the `type` of the transfer. `return_swept` events occur when a transfer is returned and Plaid undoes the credit or debit.\n\nThe total sum of the `swept` and `return_swept` events is equal to the `amount` of the sweep Plaid creates and matches the amount of the entry on your sweep account ledger.',
  })

export type TransferSweep = z.infer<typeof TransferSweepSchema>

export const SimulatedTransferSweepSchema = z
  .intersection(TransferSweepSchema, z.object({}).nullable())
  .meta({
    description:
      'A sweep returned from the `/sandbox/transfer/sweep/simulate` endpoint.\nCan be null if there are no transfers to include in a sweep.',
  })

export type SimulatedTransferSweep = z.infer<typeof SimulatedTransferSweepSchema>

export const SandboxTransferSweepSimulateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, sweep: SimulatedTransferSweepSchema.exactOptional() })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/sweep/simulate`' })

export type SandboxTransferSweepSimulateResponse = z.infer<
  typeof SandboxTransferSweepSimulateResponseSchema
>

export const VirtualTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The virtual timestamp on the test clock. This will be of the form `2006-01-02T15:04:05Z`.',
  })

export type VirtualTime = z.infer<typeof VirtualTimeSchema>

export const TransferTestClockIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a test clock.' })

export type TransferTestClockID = z.infer<typeof TransferTestClockIDSchema>

export const SandboxTransferTestClockAdvanceRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    new_virtual_time: VirtualTimeSchema,
    secret: APISecretSchema.exactOptional(),
    test_clock_id: TransferTestClockIDSchema,
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/test_clock/advance`' })

export type SandboxTransferTestClockAdvanceRequest = z.infer<
  typeof SandboxTransferTestClockAdvanceRequestSchema
>

export const SandboxTransferTestClockAdvanceResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/test_clock/advance`' })

export type SandboxTransferTestClockAdvanceResponse = z.infer<
  typeof SandboxTransferTestClockAdvanceResponseSchema
>

export const SandboxTransferTestClockCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    virtual_time: VirtualTimeSchema,
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/test_clock/create`' })

export type SandboxTransferTestClockCreateRequest = z.infer<
  typeof SandboxTransferTestClockCreateRequestSchema
>

export const TransferTestClockSchema = z
  .looseObject({ test_clock_id: TransferTestClockIDSchema, virtual_time: VirtualTimeSchema })
  .meta({ description: 'Defines the test clock for a transfer.' })

export type TransferTestClock = z.infer<typeof TransferTestClockSchema>

export const SandboxTransferTestClockCreateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, test_clock: TransferTestClockSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/test_clock/create`' })

export type SandboxTransferTestClockCreateResponse = z.infer<
  typeof SandboxTransferTestClockCreateResponseSchema
>

export const SandboxTransferTestClockGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    test_clock_id: TransferTestClockIDSchema,
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/test_clock/get`' })

export type SandboxTransferTestClockGetRequest = z.infer<
  typeof SandboxTransferTestClockGetRequestSchema
>

export const SandboxTransferTestClockGetResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, test_clock: TransferTestClockSchema })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/test_clock/get`' })

export type SandboxTransferTestClockGetResponse = z.infer<
  typeof SandboxTransferTestClockGetResponseSchema
>

export const SandboxTransferTestClockListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of test clocks to return.' })
      .exactOptional(),
    end_virtual_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of test clocks to skip before returning results.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_virtual_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start virtual timestamp of test clocks to return. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/sandbox/transfer/test_clock/list`' })

export type SandboxTransferTestClockListRequest = z.infer<
  typeof SandboxTransferTestClockListRequestSchema
>

export const SandboxTransferTestClockListResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, test_clocks: z.array(TransferTestClockSchema) })
  .meta({ description: 'Defines the response schema for `/sandbox/transfer/test_clock/list`' })

export type SandboxTransferTestClockListResponse = z.infer<
  typeof SandboxTransferTestClockListResponseSchema
>

export const ScreeningHitAnalysisSchema = z
  .object({
    dates_of_birth: MatchSummaryCodeSchema.exactOptional(),
    documents: MatchSummaryCodeSchema.exactOptional(),
    locations: MatchSummaryCodeSchema.exactOptional(),
    names: MatchSummaryCodeSchema.exactOptional(),
    search_terms_version: z
      .number()
      .meta({
        description:
          "The version of the screening's `search_terms` that were compared when the screening hit was added. screening hits are immutable once they have been reviewed. If changes are detected due to updates to the screening's `search_terms`, the associated program, or the list's source data prior to review, the screening hit will be updated to reflect those changes.",
        examples: [1],
      }),
  })
  .meta({
    description:
      'Analysis information describing why a screening hit matched the provided user information',
  })

export type ScreeningHitAnalysis = z.infer<typeof ScreeningHitAnalysisSchema>

export const ScreeningHitDateOfBirthItemSchema = z
  .object({ analysis: MatchSummarySchema.exactOptional(), data: DateRangeSchema.exactOptional() })
  .meta({ description: 'Analyzed date of birth for the associated hit' })

export type ScreeningHitDateOfBirthItem = z.infer<typeof ScreeningHitDateOfBirthItemSchema>

export const WatchlistScreeningDocumentTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The kind of official document represented by this object.\n\n`birth_certificate` - A certificate of birth\n\n`drivers_license` - A license to operate a motor vehicle\n\n`immigration_number` - Immigration or residence documents\n\n`military_id` - Identification issued by a military group\n\n`other` - Any document not covered by other categories\n\n`passport` - An official passport issue by a government\n\n`personal_identification` - Any generic personal identification that is not covered by other categories\n\n`ration_card` - Identification that entitles the holder to rations\n\n`ssn` - United States Social Security Number\n\n`student_id` - Identification issued by an educational institution\n\n`tax_id` - Identification issued for the purpose of collecting taxes\n\n`travel_document` - Visas, entry permits, refugee documents, etc.\n\n`voter_id` - Identification issued for the purpose of voting',
    examples: ['passport'],
  })

export type WatchlistScreeningDocumentType = z.infer<typeof WatchlistScreeningDocumentTypeSchema>

export const WatchlistScreeningDocumentSchema = z
  .object({
    number: WatchlistScreeningDocumentValueSchema,
    type: WatchlistScreeningDocumentTypeSchema,
  })
  .meta({
    description:
      'An official document, usually issued by a governing body or institution, with an associated identifier.',
  })

export type WatchlistScreeningDocument = z.infer<typeof WatchlistScreeningDocumentSchema>

export const ScreeningHitDocumentsItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: WatchlistScreeningDocumentSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed document information for the associated hit' })

export type ScreeningHitDocumentsItems = z.infer<typeof ScreeningHitDocumentsItemsSchema>

export const ScreeningHitNamesItemsSchema = z
  .object({
    analysis: MatchSummarySchema.exactOptional(),
    data: IndividualScreeningHitNamesSchema.exactOptional(),
  })
  .meta({ description: 'Analyzed name information for the associated hit' })

export type ScreeningHitNamesItems = z.infer<typeof ScreeningHitNamesItemsSchema>

export const ScreeningHitDataSchema = z
  .object({
    dates_of_birth: z
      .array(ScreeningHitDateOfBirthItemSchema)
      .meta({ description: 'Dates of birth associated with the watchlist hit' })
      .exactOptional(),
    documents: z
      .array(ScreeningHitDocumentsItemsSchema)
      .meta({ description: 'Documents associated with the watchlist hit' })
      .exactOptional(),
    locations: z
      .array(GenericScreeningHitLocationItemsSchema)
      .meta({ description: 'Locations associated with the watchlist hit' })
      .exactOptional(),
    names: z
      .array(ScreeningHitNamesItemsSchema)
      .meta({ description: 'Names associated with the watchlist hit' })
      .exactOptional(),
  })
  .meta({ description: 'Information associated with the watchlist hit' })

export type ScreeningHitData = z.infer<typeof ScreeningHitDataSchema>

export const ScreeningStatusUpdatedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    screening_id: z.string().meta({ description: 'The ID of the associated screening.' }),
    webhook_code: z.string().meta({ description: '`STATUS_UPDATED`' }),
    webhook_type: z.string().meta({ description: '`SCREENING`' }),
  })
  .meta({
    description:
      'Fired when an individual screening status has changed, which can occur manually via the dashboard or during ongoing monitoring.',
  })

export type ScreeningStatusUpdatedWebhook = z.infer<typeof ScreeningStatusUpdatedWebhookSchema>

export const SignalDecisionReportRequestSchema = z
  .object({
    amount_instantly_available: z
      .number()
      .nullable()
      .meta({
        description:
          'The amount (in USD) made available to your customers instantly following the debit transaction. It could be a partial amount of the requested transaction (example: 102.05).',
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
      }),
    days_funds_on_hold: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'The actual number of days (hold time) since the ACH debit transaction that you wait before making funds available to your customers. The holding time could affect the ACH return rate.\n\nFor example, use 0 if you make funds available to your customers instantly or the same day following the debit transaction, or 1 if you make funds available the next day following the debit initialization.',
      })
      .exactOptional(),
    decision_outcome: SignalDecisionOutcomeSchema.exactOptional(),
    initiated: z
      .boolean()
      .meta({
        description:
          '`true` if the ACH transaction was initiated, `false` otherwise.\n\nThis field must be returned as a boolean. If formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
      }),
    payment_method: SignalPaymentMethodSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'SignalDecisionReportRequest defines the request schema for `/signal/decision/report`',
  })

export type SignalDecisionReportRequest = z.infer<typeof SignalDecisionReportRequestSchema>

export const SignalDecisionReportResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'SignalDecisionReportResponse defines the response schema for `/signal/decision/report`',
  })

export type SignalDecisionReportResponse = z.infer<typeof SignalDecisionReportResponseSchema>

export const SignalEvaluateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_id: z
      .string()
      .meta({
        description:
          'The Plaid `account_id` of the account that is the funding source for the proposed transaction. The `account_id` is returned in the `/accounts/get` endpoint as well as the [`onSuccess`](/docs/link/ios/#link-ios-onsuccess-linkSuccess-metadata-accounts-id) callback metadata.\n\nThis will return an [`INVALID_ACCOUNT_ID`](/docs/errors/invalid-input/#invalid_account_id) error if the account has been removed at the bank or if the `account_id` is no longer valid.',
      }),
    amount: z.number().meta({ description: 'The transaction amount, in USD (e.g. `102.05`)' }),
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'The unique ID that you would like to use to refer to this transaction. For your convenience mapping your internal data, you could use your internal ID/identifier for this transaction. The max length for this field is 36 characters.',
      }),
    client_user_id: z
      .string()
      .max(36)
      .meta({
        description:
          'A unique ID that identifies the end user in your system. This ID is used to correlate requests by a user with multiple Items. The max length for this field is 36 characters. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      })
      .exactOptional(),
    default_payment_method: z
      .string()
      .nullable()
      .meta({
        description:
          'The default ACH or non-ACH payment method to complete the transaction.\n`SAME_DAY_ACH`: Same Day ACH by NACHA. The debit transaction is processed and settled on the same day\n`NEXT_DAY_ACH`: Next Day ACH settlement for debit transactions, offered by some payment processors\n`STANDARD_ACH`: standard ACH by NACHA\n`REAL_TIME_PAYMENTS`: real-time payments such as RTP and FedNow\n`DEBIT_CARD`: if the default payment is over debit card networks\n`MULTIPLE_PAYMENT_METHODS`: if there is no default debit rail or there are multiple payment methods\nPossible values:  `SAME_DAY_ACH`, `NEXT_DAY_ACH`, `STANDARD_ACH`, `REAL_TIME_PAYMENTS`, `DEBIT_CARD`, `MULTIPLE_PAYMENT_METHODS`',
      })
      .exactOptional(),
    device: SignalDeviceSchema.exactOptional(),
    is_recurring: z
      .boolean()
      .nullable()
      .meta({
        description: '`true` if the ACH transaction is a recurring transaction; `false` otherwise ',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user: SignalUserSchema.exactOptional(),
    user_present: z
      .boolean()
      .nullable()
      .meta({
        description:
          '`true` if the end user is present while initiating the ACH transfer and the endpoint is being called; `false` otherwise (for example, when the ACH transfer is scheduled and the end user is not present, or you call this endpoint after the ACH transfer but before submitting the Nacha file for ACH processing).',
      })
      .exactOptional(),
  })
  .meta({ description: 'SignalEvaluateRequest defines the request schema for `/signal/evaluate`' })

export type SignalEvaluateRequest = z.infer<typeof SignalEvaluateRequestSchema>

export const SignalEvaluateResponseSchema = z
  .looseObject({
    core_attributes: SignalEvaluateCoreAttributesSchema.exactOptional(),
    request_id: RequestIDSchema,
    scores: SignalScoresSchema,
  })
  .meta({
    description: 'SignalEvaluateResponse defines the response schema for `/signal/income/evaluate`',
  })

export type SignalEvaluateResponse = z.infer<typeof SignalEvaluateResponseSchema>

export const SignalPrepareRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'SignalPrepareRequest defines the request schema for `/signal/prepare`' })

export type SignalPrepareRequest = z.infer<typeof SignalPrepareRequestSchema>

export const SignalPrepareResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'SignalPrepareResponse defines the response schema for `/signal/prepare`' })

export type SignalPrepareResponse = z.infer<typeof SignalPrepareResponseSchema>

export const SignalReturnReportRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_transaction_id: z
      .string()
      .min(1)
      .max(36)
      .meta({
        description:
          'Must be the same as the `client_transaction_id` supplied when calling `/signal/evaluate`',
      }),
    return_code: z
      .string()
      .meta({
        description:
          'Must be a valid ACH return code (e.g. "R01")\n\nIf formatted incorrectly, this will result in an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error.',
      }),
    returned_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time when you receive the returns from your payment processors, in ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`).',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'SignalReturnReportRequest defines the request schema for `/signal/return/report`',
  })

export type SignalReturnReportRequest = z.infer<typeof SignalReturnReportRequestSchema>

export const SignalReturnReportResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'SignalReturnReportResponse defines the response schema for `/signal/return/report`',
  })

export type SignalReturnReportResponse = z.infer<typeof SignalReturnReportResponseSchema>

export const StandaloneAccountTypeSchema = z
  .looseObject({
    credit: CreditAccountSchema,
    depository: DepositoryAccountSchema,
    investment: InvestmentAccountSubtypeStandaloneSchema,
    loan: LoanAccountSchema,
    other: z
      .string()
      .meta({
        description:
          'Other or unknown account type. Supported products for `other` accounts are: Balance, Transactions, Identity, and Assets.',
      }),
  })
  .meta({
    description:
      'The schema below describes the various `types` and corresponding `subtypes` that Plaid recognizes and reports for financial institution accounts.',
  })

export type StandaloneAccountType = z.infer<typeof StandaloneAccountTypeSchema>

export const UnofficialCurrencyCodeListSchema = z
  .object({
    ADA: z.string().meta({ description: 'Cardano' }),
    BAT: z.string().meta({ description: 'Basic Attention Token' }),
    BCH: z.string().meta({ description: 'Bitcoin Cash' }),
    BNB: z.string().meta({ description: 'Binance Coin' }),
    BSV: z.string().meta({ description: 'Bitcoin Satoshi Vision' }).exactOptional(),
    BTC: z.string().meta({ description: 'Bitcoin' }),
    BTG: z.string().meta({ description: 'Bitcoin Gold' }),
    CNH: z.string().meta({ description: 'Chinese Yuan (offshore)' }),
    DASH: z.string().meta({ description: 'Dash' }),
    DOGE: z.string().meta({ description: 'Dogecoin' }),
    ETC: z.string().meta({ description: 'Ethereum Classic' }),
    ETH: z.string().meta({ description: 'Ethereum' }),
    GBX: z.string().meta({ description: 'Pence sterling, i.e. British penny' }),
    LSK: z.string().meta({ description: 'Lisk' }),
    NEO: z.string().meta({ description: 'Neo' }),
    OMG: z.string().meta({ description: 'OmiseGO' }),
    QTUM: z.string().meta({ description: 'Qtum' }),
    USDT: z.string().meta({ description: 'Tether' }),
    XLM: z.string().meta({ description: 'Stellar Lumen' }),
    XMR: z.string().meta({ description: 'Monero' }),
    XRP: z.string().meta({ description: 'Ripple' }),
    ZEC: z.string().meta({ description: 'Zcash' }),
    ZRX: z.string().meta({ description: '0x' }),
  })
  .meta({ description: 'List of unofficial currency codes' })

export type UnofficialCurrencyCodeList = z.infer<typeof UnofficialCurrencyCodeListSchema>

export const StandaloneCurrencyCodeListSchema = z
  .looseObject({
    iso_currency_code: z
      .string()
      .meta({ description: 'Plaid supports all ISO 4217 currency codes.' }),
    unofficial_currency_code: UnofficialCurrencyCodeListSchema,
  })
  .meta({ description: 'The following currency codes are supported by Plaid.' })

export type StandaloneCurrencyCodeList = z.infer<typeof StandaloneCurrencyCodeListSchema>

export const StandaloneInvestmentTransactionBuyTypeSchema = z
  .object({
    assignment: z
      .string()
      .meta({ description: 'Assignment of short option holding' })
      .exactOptional(),
    buy: z
      .string()
      .meta({ description: 'Purchase to open or increase a position' })
      .exactOptional(),
    'buy to cover': z
      .string()
      .meta({ description: 'Purchase to close a short position' })
      .exactOptional(),
    contribution: z
      .string()
      .meta({ description: 'Inflow of assets into a tax-advantaged account' })
      .exactOptional(),
    'dividend reinvestment': z
      .string()
      .meta({ description: 'Purchase using proceeds from a cash dividend' })
      .exactOptional(),
    'interest reinvestment': z
      .string()
      .meta({ description: 'Purchase using proceeds from a cash interest payment' })
      .exactOptional(),
    'long-term capital gain reinvestment': z
      .string()
      .meta({ description: 'Purchase using long-term capital gain cash proceeds' })
      .exactOptional(),
    'short-term capital gain reinvestment': z
      .string()
      .meta({ description: 'Purchase using short-term capital gain cash proceeds' })
      .exactOptional(),
  })
  .meta({ description: 'Buying an investment' })

export type StandaloneInvestmentTransactionBuyType = z.infer<
  typeof StandaloneInvestmentTransactionBuyTypeSchema
>

export const StandaloneInvestmentTransactionCashTypeSchema = z
  .object({
    'account fee': z
      .string()
      .meta({ description: 'Fees paid for account maintenance' })
      .exactOptional(),
    contribution: z
      .string()
      .meta({ description: 'Inflow of assets into a tax-advantaged account' })
      .exactOptional(),
    deposit: z.string().meta({ description: 'Inflow of cash into an account' }).exactOptional(),
    dividend: z.string().meta({ description: 'Inflow of cash from a dividend' }).exactOptional(),
    interest: z.string().meta({ description: 'Inflow of cash from interest' }).exactOptional(),
    'legal fee': z
      .string()
      .meta({ description: 'Fees paid for legal charges or services' })
      .exactOptional(),
    'long-term capital gain': z
      .string()
      .meta({ description: 'Long-term capital gain received as cash' })
      .exactOptional(),
    'management fee': z
      .string()
      .meta({
        description:
          'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
      })
      .exactOptional(),
    'margin expense': z
      .string()
      .meta({ description: 'Fees paid for maintaining margin debt' })
      .exactOptional(),
    'non-qualified dividend': z
      .string()
      .meta({ description: 'Inflow of cash from a non-qualified dividend' })
      .exactOptional(),
    'non-resident tax': z
      .string()
      .meta({
        description:
          'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
      })
      .exactOptional(),
    'pending credit': z.string().meta({ description: 'Pending inflow of cash' }).exactOptional(),
    'pending debit': z.string().meta({ description: 'Pending outflow of cash' }).exactOptional(),
    'qualified dividend': z
      .string()
      .meta({ description: 'Inflow of cash from a qualified dividend' })
      .exactOptional(),
    'short-term capital gain': z
      .string()
      .meta({ description: 'Short-term capital gain received as cash' })
      .exactOptional(),
    'stock distribution': z
      .string()
      .meta({ description: 'Inflow of stock from a distribution' })
      .exactOptional(),
    tax: z.string().meta({ description: 'Taxes paid on behalf of the investor' }).exactOptional(),
    'tax withheld': z
      .string()
      .meta({ description: 'Taxes withheld on behalf of the customer' })
      .exactOptional(),
    'transfer fee': z
      .string()
      .meta({ description: 'Fees incurred for transfer of a holding or account' })
      .exactOptional(),
    'trust fee': z
      .string()
      .meta({ description: 'Fees related to administration of a trust account' })
      .exactOptional(),
    'unqualified gain': z
      .string()
      .meta({ description: 'Unqualified capital gain received as cash' })
      .exactOptional(),
    withdrawal: z.string().meta({ description: 'Outflow of cash from an account' }).exactOptional(),
  })
  .meta({ description: 'Activity that modifies a cash position' })

export type StandaloneInvestmentTransactionCashType = z.infer<
  typeof StandaloneInvestmentTransactionCashTypeSchema
>

export const StandaloneInvestmentTransactionFeeTypeSchema = z
  .object({
    'account fee': z
      .string()
      .meta({ description: 'Fees paid for account maintenance' })
      .exactOptional(),
    adjustment: z
      .string()
      .meta({ description: 'Increase or decrease in quantity of item' })
      .exactOptional(),
    dividend: z.string().meta({ description: 'Inflow of cash from a dividend' }).exactOptional(),
    interest: z.string().meta({ description: 'Inflow of cash from interest' }).exactOptional(),
    'interest receivable': z
      .string()
      .meta({ description: 'Inflow of cash from interest receivable' })
      .exactOptional(),
    'legal fee': z
      .string()
      .meta({ description: 'Fees paid for legal charges or services' })
      .exactOptional(),
    'long-term capital gain': z
      .string()
      .meta({ description: 'Long-term capital gain received as cash' })
      .exactOptional(),
    'management fee': z
      .string()
      .meta({
        description:
          'Fees paid for investment management of a mutual fund or other pooled investment vehicle',
      })
      .exactOptional(),
    'margin expense': z
      .string()
      .meta({ description: 'Fees paid for maintaining margin debt' })
      .exactOptional(),
    'non-qualified dividend': z
      .string()
      .meta({ description: 'Inflow of cash from a non-qualified dividend' })
      .exactOptional(),
    'non-resident tax': z
      .string()
      .meta({
        description:
          'Taxes paid on behalf of the investor for non-residency in investment jurisdiction',
      })
      .exactOptional(),
    'qualified dividend': z
      .string()
      .meta({ description: 'Inflow of cash from a qualified dividend' })
      .exactOptional(),
    'return of principal': z
      .string()
      .meta({ description: 'Repayment of loan principal' })
      .exactOptional(),
    'short-term capital gain': z
      .string()
      .meta({ description: 'Short-term capital gain received as cash' })
      .exactOptional(),
    'stock distribution': z
      .string()
      .meta({ description: 'Inflow of stock from a distribution' })
      .exactOptional(),
    tax: z.string().meta({ description: 'Taxes paid on behalf of the investor' }).exactOptional(),
    'tax withheld': z
      .string()
      .meta({ description: 'Taxes withheld on behalf of the customer' })
      .exactOptional(),
    'transfer fee': z
      .string()
      .meta({ description: 'Fees incurred for transfer of a holding or account' })
      .exactOptional(),
    'trust fee': z
      .string()
      .meta({ description: 'Fees related to administration of a trust account' })
      .exactOptional(),
    'unqualified gain': z
      .string()
      .meta({ description: 'Unqualified capital gain received as cash' })
      .exactOptional(),
  })
  .meta({ description: 'Fees on the account, e.g. commission, bookkeeping, options-related.' })

export type StandaloneInvestmentTransactionFeeType = z.infer<
  typeof StandaloneInvestmentTransactionFeeTypeSchema
>

export const StandaloneInvestmentTransactionSellTypeSchema = z
  .object({
    distribution: z
      .string()
      .meta({ description: 'Outflow of assets from a tax-advantaged account' })
      .exactOptional(),
    exercise: z
      .string()
      .meta({ description: 'Exercise of an option or warrant contract' })
      .exactOptional(),
    sell: z
      .string()
      .meta({ description: 'Sell to close or decrease an existing holding' })
      .exactOptional(),
    'sell short': z.string().meta({ description: 'Sell to open a short position' }).exactOptional(),
  })
  .meta({ description: 'Selling an investment' })

export type StandaloneInvestmentTransactionSellType = z.infer<
  typeof StandaloneInvestmentTransactionSellTypeSchema
>

export const StandaloneInvestmentTransactionTransferTypeSchema = z
  .object({
    adjustment: z
      .string()
      .meta({ description: 'Increase or decrease in quantity of item' })
      .exactOptional(),
    assignment: z
      .string()
      .meta({ description: 'Assignment of short option holding' })
      .exactOptional(),
    exercise: z
      .string()
      .meta({ description: 'Exercise of an option or warrant contract' })
      .exactOptional(),
    expire: z
      .string()
      .meta({ description: 'Expiration of an option or warrant contract' })
      .exactOptional(),
    merger: z
      .string()
      .meta({
        description: 'Stock exchanged at a pre-defined ratio as part of a merger between companies',
      })
      .exactOptional(),
    request: z
      .string()
      .meta({ description: 'Request fiat or cryptocurrency to an address or email' })
      .exactOptional(),
    send: z
      .string()
      .meta({ description: 'Inflow or outflow of fiat or cryptocurrency to an address or email' })
      .exactOptional(),
    'spin off': z
      .string()
      .meta({ description: 'Inflow of stock from spin-off transaction of an existing holding' })
      .exactOptional(),
    split: z
      .string()
      .meta({ description: 'Inflow of stock from a forward split of an existing holding' })
      .exactOptional(),
    trade: z
      .string()
      .meta({ description: 'Trade of one cryptocurrency for another' })
      .exactOptional(),
    transfer: z
      .string()
      .meta({ description: 'Movement of assets into or out of an account' })
      .exactOptional(),
  })
  .meta({
    description:
      'Activity that modifies a position, but not through buy/sell activity e.g. options exercise, portfolio transfer',
  })

export type StandaloneInvestmentTransactionTransferType = z.infer<
  typeof StandaloneInvestmentTransactionTransferTypeSchema
>

export const StandaloneInvestmentTransactionTypeSchema = z
  .looseObject({
    buy: StandaloneInvestmentTransactionBuyTypeSchema,
    cancel: z.string().meta({ description: 'A cancellation of a pending transaction' }),
    cash: StandaloneInvestmentTransactionCashTypeSchema,
    fee: StandaloneInvestmentTransactionFeeTypeSchema,
    sell: StandaloneInvestmentTransactionSellTypeSchema,
    transfer: StandaloneInvestmentTransactionTransferTypeSchema,
  })
  .meta({
    description:
      'Valid values for investment transaction types and subtypes. Note that transactions representing inflow of cash will appear as negative amounts, outflow of cash will appear as positive amounts.',
  })

export type StandaloneInvestmentTransactionType = z.infer<
  typeof StandaloneInvestmentTransactionTypeSchema
>

export const SyncUpdatesAvailableWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    historical_update_complete: z
      .boolean()
      .meta({ description: 'Indicates if historical pull information is available.' }),
    initial_update_complete: z
      .boolean()
      .meta({ description: 'Indicates if initial pull information is available.' }),
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`SYNC_UPDATES_AVAILABLE`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      "Fired when an Item's transactions change. This can be due to any event resulting in new changes, such as an initial 30-day transactions fetch upon the initialization of an Item with transactions, the backfill of historical transactions that occurs shortly after, or when changes are populated from a regularly-scheduled transactions update job. It is recommended to listen for the `SYNC_UPDATES_AVAILABLE` webhook when using the `/transactions/sync` endpoint. Note that when using `/transactions/sync` the older webhooks `INITIAL_UPDATE`, `HISTORICAL_UPDATE`, `DEFAULT_UPDATE`, and `TRANSACTIONS_REMOVED`, which are intended for use with `/transactions/get`, will also continue to be sent in order to maintain backwards compatibility. It is not necessary to listen for and respond to those webhooks when using `/transactions/sync`.\n\nAfter receipt of this webhook, the new changes can be fetched for the Item from `/transactions/sync`.\n\nNote that to receive this webhook for an Item, `/transactions/sync` must have been called at least once on that Item. This means that, unlike the `INITIAL_UPDATE` and `HISTORICAL_UPDATE` webhooks, it will not fire immediately upon Item creation. If `/transactions/sync` is called on an Item that was *not* initialized with Transactions, the webhook will fire twice: once the first 30 days of transactions data has been fetched, and a second time when all available historical transactions data has been fetched.\n\nThis webhook will typically not fire in the Sandbox environment, due to the lack of dynamic transactions data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`.",
  })

export type SyncUpdatesAvailableWebhook = z.infer<typeof SyncUpdatesAvailableWebhookSchema>

export const TransactionCounterpartySchema = z
  .looseObject({
    logo_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG filepath.',
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the counterparty, such as the merchant or the financial institution, as extracted by Plaid from the raw description.',
      }),
    type: CounterpartyTypeSchema,
    website: z
      .string()
      .nullable()
      .meta({ description: 'The website associated with the counterparty.' }),
  })
  .meta({
    description:
      'The counterparty, such as the merchant or financial institution, is extracted by Plaid from the raw description.',
  })

export type TransactionCounterparty = z.infer<typeof TransactionCounterpartySchema>

export const TransactionCodeSchema = z
  .enum([
    'adjustment',
    'atm',
    'bank charge',
    'bill payment',
    'cash',
    'cashback',
    'cheque',
    'direct debit',
    'interest',
    'purchase',
    'standing order',
    'transfer',
  ])
  .nullable()
  .meta({
    description:
      'An identifier classifying the transaction type.\n\nThis field is only populated for European institutions. For institutions in the US and Canada, this field is set to `null`.\n\n`adjustment:` Bank adjustment\n\n`atm:` Cash deposit or withdrawal via an automated teller machine\n\n`bank charge:` Charge or fee levied by the institution\n\n`bill payment`: Payment of a bill\n\n`cash:` Cash deposit or withdrawal\n\n`cashback:` Cash withdrawal while making a debit card purchase\n\n`cheque:` Document ordering the payment of money to another person or organization\n\n`direct debit:` Automatic withdrawal of funds initiated by a third party at a regular interval\n\n`interest:` Interest earned or incurred\n\n`purchase:` Purchase made with a debit or credit card\n\n`standing order:` Payment instructed by the account holder to a third party at a regular interval\n\n`transfer:` Transfer of money between accounts',
  })

export type TransactionCode = z.infer<typeof TransactionCodeSchema>

export const TransactionSchema = z
  .intersection(
    TransactionBaseSchema,
    z
      .looseObject({
        authorized_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The date that the transaction was authorized. Dates are returned in an [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DD` ).',
          }),
        authorized_datetime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Date and time when a transaction was authorized in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
          }),
        counterparties: z
          .array(TransactionCounterpartySchema)
          .meta({
            description:
              'The counterparties present in the transaction. Counterparties, such as the financial institutions, are extracted by Plaid from the raw description.',
          })
          .exactOptional(),
        datetime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Date and time when a transaction was posted in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n\nThis field is returned for select financial institutions and comes as provided by the institution. It may contain default time values (such as 00:00:00). This field is only populated in API version 2019-05-29 and later.',
          }),
        payment_channel: z
          .enum(['online', 'in store', 'other'])
          .meta({
            description:
              'The channel used to make a payment.\n`online:` transactions that took place online.\n\n`in store:` transactions that were made at a physical location.\n\n`other:` transactions that relate to banks, e.g. fees or deposits.\n\nThis field replaces the `transaction_type` field.\n',
          }),
        personal_finance_category: PersonalFinanceCategorySchema.exactOptional(),
        personal_finance_category_icon_url: z
          .string()
          .meta({
            description:
              'A link to the icon associated with the primary personal finance category. The logo will always be 100x100 pixels.',
          })
          .exactOptional(),
        transaction_code: TransactionCodeSchema,
      })
      .refine((val) =>
        [
          'account_owner',
          'pending_transaction_id',
          'payment_meta',
          'name',
          'location',
          'category_id',
          'category',
        ].every((key) => key in val),
      ),
  )
  .meta({ description: 'A representation of a transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionStreamAmountSchema = z
  .looseObject({
    amount: z
      .number()
      .meta({ description: 'Represents the numerical value of an amount.' })
      .exactOptional(),
    iso_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The ISO-4217 currency code of the amount. Always `null` if `unofficial_currency_code` is non-`null`.\n\nSee the [currency code schema](https://plaid.com/docs/api/accounts#currency-code-schema) for a full listing of supported `iso_currency_code`s.',
      })
      .exactOptional(),
    unofficial_currency_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unofficial currency code of the amount. Always `null` if `iso_currency_code` is non-`null`. Unofficial currency codes are used for currencies that do not have official ISO currency codes, such as cryptocurrencies and the currencies of certain countries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object with data pertaining to an amount on the transaction stream.' })

export type TransactionStreamAmount = z.infer<typeof TransactionStreamAmountSchema>

export const TransactionStreamStatusSchema = z
  .enum(['UNKNOWN', 'MATURE', 'EARLY_DETECTION', 'TOMBSTONED'])
  .meta({
    description:
      'The current status of the transaction stream.\n\n`MATURE`: A `MATURE` recurring stream should have at least 3 transactions and happen on a regular cadence.\n\n`EARLY_DETECTION`: When a recurring transaction first appears in the transaction history and before it fulfills the requirement of a mature stream, the status will be `EARLY_DETECTION`.\n\n`TOMBSTONED`: A stream that was previously in the `EARLY_DETECTION` status will move to the `TOMBSTONED` status when no further transactions were found at the next expected date.\n\n`UNKNOWN`: A stream is assigned an `UNKNOWN` status when none of the other statuses are applicable.',
  })

export type TransactionStreamStatus = z.infer<typeof TransactionStreamStatusSchema>

export const TransactionStreamSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The ID of the account to which the stream belongs' }),
    average_amount: TransactionStreamAmountSchema,
    category: z
      .array(z.string())
      .meta({
        description:
          'A hierarchical array of the categories to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
    category_id: z
      .string()
      .meta({
        description:
          'The ID of the category to which this transaction belongs. See [Categories](https://plaid.com/docs/api/products/transactions/#categoriesget).',
      }),
    description: z.string().meta({ description: 'A description of the transaction stream.' }),
    first_date: z.iso
      .date()
      .meta({ description: 'The posted date of the earliest transaction in the stream.' }),
    frequency: RecurringTransactionFrequencySchema,
    is_active: z
      .boolean()
      .meta({ description: 'Indicates whether the transaction stream is still live.' }),
    last_amount: TransactionStreamAmountSchema,
    last_date: z.iso
      .date()
      .meta({ description: 'The posted date of the latest transaction in the stream.' }),
    merchant_name: z
      .string()
      .nullable()
      .meta({ description: 'The merchant associated with the transaction stream.' }),
    personal_finance_category: PersonalFinanceCategorySchema.exactOptional(),
    status: TransactionStreamStatusSchema,
    stream_id: z.string().meta({ description: 'A unique id for the stream' }),
    transaction_ids: z
      .array(z.string())
      .meta({
        description:
          'An array of Plaid transaction IDs belonging to the stream, sorted by posted date.',
      }),
  })
  .meta({ description: 'A grouping of related transactions' })

export type TransactionStream = z.infer<typeof TransactionStreamSchema>

export const TransactionsRuleFieldSchema = z
  .enum(['TRANSACTION_ID', 'NAME'])
  .meta({ description: 'Transaction field for which the rule is defined.' })

export type TransactionsRuleField = z.infer<typeof TransactionsRuleFieldSchema>

export const TransactionsRuleTypeSchema = z
  .enum(['EXACT_MATCH', 'SUBSTRING_MATCH'])
  .meta({
    description:
      "Transaction rule's match type. For TRANSACTION_ID field, EXACT_MATCH is available.\nMatches are case sensitive.\n",
  })

export type TransactionsRuleType = z.infer<typeof TransactionsRuleTypeSchema>

export const TransactionsRuleDetailsSchema = z
  .object({
    field: TransactionsRuleFieldSchema,
    query: z
      .string()
      .meta({
        description:
          'For TRANSACTION_ID field, provide transaction_id. For NAME field, provide a string pattern.\n',
      }),
    type: TransactionsRuleTypeSchema,
  })
  .meta({ description: 'A representation of transactions rule details.' })

export type TransactionsRuleDetails = z.infer<typeof TransactionsRuleDetailsSchema>

export const TransactionsCategoryRuleSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time when a rule was created in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format ( `YYYY-MM-DDTHH:mm:ssZ` ).\n',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'A unique identifier of the rule created' }).exactOptional(),
    item_id: z
      .string()
      .meta({ description: 'A unique identifier of the Item the rule was created for.' })
      .exactOptional(),
    personal_finance_category: z
      .string()
      .meta({
        description:
          'Personal finance category unique identifier.\n\nIn the personal finance category taxonomy, this field is represented by the detailed category field.\n',
      })
      .exactOptional(),
    rule_details: TransactionsRuleDetailsSchema.exactOptional(),
  })
  .meta({ description: 'A representation of a transactions category rule.' })

export type TransactionsCategoryRule = z.infer<typeof TransactionsCategoryRuleSchema>

export const TransactionsEnhanceGetRequestSchema = z
  .object({
    account_type: z
      .string()
      .meta({
        description:
          'The type of account for the requested transactions (`depository` or `credit`).',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transactions: z
      .array(ClientProvidedRawTransactionSchema)
      .meta({ description: 'An array of raw transactions to be enhanced.' }),
  })
  .meta({
    description:
      'TransactionsEnhanceGetRequest defines the request schema for `/transactions/enhance`.',
  })

export type TransactionsEnhanceGetRequest = z.infer<typeof TransactionsEnhanceGetRequestSchema>

export const TransactionsEnhanceGetResponseSchema = z
  .looseObject({
    enhanced_transactions: z
      .array(ClientProvidedEnhancedTransactionSchema)
      .meta({ description: 'An array of enhanced transactions.' }),
  })
  .meta({
    description:
      'TransactionsEnhanceGetResponse defines the response schema for `/beta/transactions/v1/enhance`.',
  })

export type TransactionsEnhanceGetResponse = z.infer<typeof TransactionsEnhanceGetResponseSchema>

export const TransactionsEnrichRequestOptionsSchema = z
  .object({
    include_legacy_category: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Include `legacy_category` and `legacy_category_id` in the response (in addition to the default `personal_finance_category`).\n\nCategories are based on Plaid's legacy taxonomy. For a full list of legacy categories, see [`/categories/get`](https://plaid.com/docs/api/products/transactions/#categoriesget).",
      })
      .exactOptional(),
  })
  .meta({ description: 'An optional object to be used with the request.' })

export type TransactionsEnrichRequestOptions = z.infer<
  typeof TransactionsEnrichRequestOptionsSchema
>

export const TransactionsEnrichGetRequestSchema = z
  .object({
    account_type: z
      .string()
      .meta({
        description:
          'The account type for the requested transactions (either `depository` or `credit`).',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    options: TransactionsEnrichRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transactions: z
      .array(ClientProvidedTransactionSchema)
      .meta({
        description:
          'An array of transaction objects to be enriched by Plaid. Maximum of 100 transactions per request.',
      }),
  })
  .meta({
    description:
      'TransactionsEnrichGetRequest defines the request schema for `/transactions/enrich`.',
  })

export type TransactionsEnrichGetRequest = z.infer<typeof TransactionsEnrichGetRequestSchema>

export const TransactionsEnrichGetResponseSchema = z
  .looseObject({
    enriched_transactions: z
      .array(ClientProvidedEnrichedTransactionSchema)
      .meta({ description: 'A list of enriched transactions.' }),
    request_id: RequestIDSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsEnrichGetResponse defines the response schema for `/transactions/enrich`.',
  })

export type TransactionsEnrichGetResponse = z.infer<typeof TransactionsEnrichGetResponseSchema>

export const TransactionsGetRequestOptionsSchema = z
  .object({
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      })
      .exactOptional(),
    count: z
      .int()
      .min(1)
      .max(500)
      .default(100)
      .meta({ description: 'The number of transactions to fetch.' })
      .exactOptional(),
    include_logo_and_counterparty_beta: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Include counterparties and extran merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
      })
      .exactOptional(),
    include_original_description: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
      })
      .exactOptional(),
    include_personal_finance_category: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
      })
      .exactOptional(),
    include_personal_finance_category_beta: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Please use [`include_personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-request-options-include-personal-finance-category) instead.',
        deprecated: true,
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of transactions to skip. The default value is 0.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  })

export type TransactionsGetRequestOptions = z.infer<typeof TransactionsGetRequestOptionsSchema>

export const TransactionsGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    end_date: z.iso
      .date()
      .meta({
        description:
          'The latest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
      }),
    options: TransactionsGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .date()
      .meta({
        description:
          'The earliest date for which data should be returned. Dates should be formatted as YYYY-MM-DD.',
      }),
  })
  .meta({
    description: 'TransactionsGetRequest defines the request schema for `/transactions/get`',
  })

export type TransactionsGetRequest = z.infer<typeof TransactionsGetRequestSchema>

export const TransactionsGetResponseSchema = z
  .looseObject({
    accounts: z
      .array(AccountBaseSchema)
      .meta({
        description:
          'An array containing the `accounts` associated with the Item for which transactions are being returned. Each transaction can be mapped to its corresponding account via the `account_id` field.',
      }),
    item: ItemSchema,
    request_id: RequestIDSchema,
    total_transactions: z
      .int()
      .meta({
        description:
          'The total number of transactions available within the date range specified. If `total_transactions` is larger than the size of the `transactions` array, more transactions are available and can be fetched via manipulating the `offset` parameter.',
      }),
    transactions: z
      .array(TransactionSchema)
      .meta({
        description:
          'An array containing transactions from the account. Transactions are returned in reverse chronological order, with the most recent at the beginning of the array. The maximum number of transactions returned is determined by the `count` parameter.',
      }),
  })
  .meta({
    description: 'TransactionsGetResponse defines the response schema for `/transactions/get`',
  })

export type TransactionsGetResponse = z.infer<typeof TransactionsGetResponseSchema>

export const TransactionsRecurringGetRequestOptionsSchema = z
  .object({
    include_personal_finance_category: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-get-response-transactions-personal-finance-category) object for each transaction stream in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  })

export type TransactionsRecurringGetRequestOptions = z.infer<
  typeof TransactionsRecurringGetRequestOptionsSchema
>

export const TransactionsRecurringGetRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    account_ids: z
      .array(z.string())
      .meta({
        description:
          'A list of `account_ids` to retrieve for the Item\n\nNote: An error will be returned if a provided `account_id` is not associated with the Item.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    options: TransactionsRecurringGetRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsRecurringGetRequest defines the request schema for `/transactions/recurring/get`',
  })

export type TransactionsRecurringGetRequest = z.infer<typeof TransactionsRecurringGetRequestSchema>

export const TransactionsRecurringGetResponseSchema = z
  .looseObject({
    inflow_streams: z
      .array(TransactionStreamSchema)
      .meta({ description: 'An array of depository transaction streams.' }),
    outflow_streams: z
      .array(TransactionStreamSchema)
      .meta({ description: 'An array of expense transaction streams.' }),
    request_id: RequestIDSchema,
    updated_datetime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (`YYYY-MM-DDTHH:mm:ssZ`) indicating the last time transaction streams for the given account were updated on',
      }),
  })
  .meta({
    description:
      'TransactionsRecurringGetResponse defines the response schema for `/transactions/recurring/get`',
  })

export type TransactionsRecurringGetResponse = z.infer<
  typeof TransactionsRecurringGetResponseSchema
>

export const TransactionsRefreshRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsRefreshRequest defines the request schema for `/transactions/refresh`',
  })

export type TransactionsRefreshRequest = z.infer<typeof TransactionsRefreshRequestSchema>

export const TransactionsRefreshResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'TransactionsRefreshResponse defines the response schema for `/transactions/refresh`',
  })

export type TransactionsRefreshResponse = z.infer<typeof TransactionsRefreshResponseSchema>

export const TransactionsRemovedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    removed_transactions: z
      .array(z.string())
      .meta({
        description: 'An array of `transaction_ids` corresponding to the removed transactions',
      }),
    webhook_code: z.string().meta({ description: '`TRANSACTIONS_REMOVED`' }),
    webhook_type: z.string().meta({ description: '`TRANSACTIONS`' }),
  })
  .meta({
    description:
      'Fired when transaction(s) for an Item are deleted. The deleted transaction IDs are included in the webhook payload. Plaid will typically check for deleted transaction data several times a day.\n\nThis webhook is intended for use with `/transactions/get`; if you are using the newer `/transactions/sync` endpoint, this webhook will still be fired to maintain backwards compatibility, but it is recommended to listen for and respond to the `SYNC_UPDATES_AVAILABLE` webhook instead.',
  })

export type TransactionsRemovedWebhook = z.infer<typeof TransactionsRemovedWebhookSchema>

export const TransactionsRulesCreateRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    personal_finance_category: z
      .string()
      .meta({
        description:
          'Personal finance detailed category.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n',
      }),
    rule_details: TransactionsRuleDetailsSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsRulesCreateRequest defines the request schema for `beta/transactions/rules/v1/create`',
  })

export type TransactionsRulesCreateRequest = z.infer<typeof TransactionsRulesCreateRequestSchema>

export const TransactionsRulesCreateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, rule: TransactionsCategoryRuleSchema })
  .meta({
    description:
      'TransactionsRulesCreateResponse defines the response schema for `/beta/transactions/rules/v1/create`',
  })

export type TransactionsRulesCreateResponse = z.infer<typeof TransactionsRulesCreateResponseSchema>

export const TransactionsRulesListRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsRulesListRequest defines the request schema for `/beta/transactions/rules/v1/list`',
  })

export type TransactionsRulesListRequest = z.infer<typeof TransactionsRulesListRequestSchema>

export const TransactionsRulesListResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    rules: z
      .array(TransactionsCategoryRuleSchema)
      .meta({ description: "A list of the Item's transaction rules" }),
  })
  .meta({
    description:
      'TransactionsRulesListResponse defines the response schema for `/beta/transactions/rules/v1/list`',
  })

export type TransactionsRulesListResponse = z.infer<typeof TransactionsRulesListResponseSchema>

export const TransactionsRulesRemoveRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    rule_id: z.string().meta({ description: "A rule's unique identifier" }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'TransactionsRulesRemoveRequest defines the request schema for `/beta/transactions/rules/v1/remove`',
  })

export type TransactionsRulesRemoveRequest = z.infer<typeof TransactionsRulesRemoveRequestSchema>

export const TransactionsRulesRemoveResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({
    description:
      'TransactionsRulesRemoveResponse defines the response schema for `/beta/transactions/rules/v1/remove`',
  })

export type TransactionsRulesRemoveResponse = z.infer<typeof TransactionsRulesRemoveResponseSchema>

export const TransactionsSyncRequestOptionsSchema = z
  .object({
    include_logo_and_counterparty_beta: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Include counterparties and extra merchant fields in the transaction. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
      })
      .exactOptional(),
    include_original_description: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'Include the raw unparsed transaction description from the financial institution. This field is disabled by default. If you need this information in addition to the parsed data provided, contact your Plaid Account Manager.',
      })
      .exactOptional(),
    include_personal_finance_category: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Include the [`personal_finance_category`](https://plaid.com/docs/api/products/transactions/#transactions-sync-response-added-personal-finance-category) object in the response.\n\nSee the [`taxonomy csv file`](https://plaid.com/documents/transactions-personal-finance-category-taxonomy.csv) for a full list of personal finance categories.\n\nWe’re introducing Category Rules - a new beta endpoint that will enable you to change the `personal_finance_category` for a transaction based on your users’ needs. When rules are set, the selected category will override the Plaid provided category. To learn more, send a note to transactions-feedback@plaid.com.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An optional object to be used with the request. If specified, `options` must not be `null`.',
  })

export type TransactionsSyncRequestOptions = z.infer<typeof TransactionsSyncRequestOptionsSchema>

export const TransactionsSyncRequestSchema = z
  .object({
    access_token: AccessTokenSchema,
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(500)
      .default(100)
      .meta({ description: 'The number of transaction updates to fetch.' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'The cursor value represents the last update requested. Providing it will cause the response to only return changes after this update.\nIf omitted, the entire history of updates will be returned, starting with the first-added transactions on the item.\nNote: The upper-bound length of this cursor is 256 characters of base64.',
      })
      .exactOptional(),
    options: TransactionsSyncRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description: 'TransactionsSyncRequest defines the request schema for `/transactions/sync`',
  })

export type TransactionsSyncRequest = z.infer<typeof TransactionsSyncRequestSchema>

export const TransactionsSyncResponseSchema = z
  .looseObject({
    added: z
      .array(TransactionSchema)
      .meta({
        description:
          'Transactions that have been added to the Item since `cursor` ordered by ascending last modified time.',
      }),
    has_more: z
      .boolean()
      .meta({
        description:
          'Represents if more than requested count of transaction updates exist. If true, the additional updates can be fetched by making an additional request with `cursor` set to `next_cursor`. If `has_more` is true, it’s important to pull all available pages, to make it less likely for underlying data changes to conflict with pagination.',
      }),
    modified: z
      .array(TransactionSchema)
      .meta({
        description:
          'Transactions that have been modified on the Item since `cursor` ordered by ascending last modified time.',
      }),
    next_cursor: z
      .string()
      .meta({
        description:
          'Cursor used for fetching any future updates after the latest update provided in this response. The cursor obtained after all pages have been pulled (indicated by `has_more` being `false`) will be valid for at least 1 year. This cursor should be persisted for later calls. If transactions are not yet available, this will be an empty string.',
      }),
    removed: z
      .array(RemovedTransactionSchema)
      .meta({
        description:
          'Transactions that have been removed from the Item since `cursor` ordered by ascending last modified time.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({
    description: 'TransactionsSyncResponse defines the response schema for `/transactions/sync`',
  })

export type TransactionsSyncResponse = z.infer<typeof TransactionsSyncResponseSchema>

export const TransferAuthorizationGuaranteeDecisionSchema = z
  .enum(['GUARANTEED', 'NOT_GUARANTEED'])
  .nullable()
  .meta({
    description:
      'Indicates whether the transfer is guaranteed by Plaid (Guarantee customers only). This field will contain either `GUARANTEED` or `NOT_GUARANTEED` indicating whether Plaid will guarantee the transfer. If the transfer is not guaranteed, additional information will be provided in the `guarantee_decision_rationale` field. Refer to the `code` field in `guarantee_decision_rationale` for details.',
  })

export type TransferAuthorizationGuaranteeDecision = z.infer<
  typeof TransferAuthorizationGuaranteeDecisionSchema
>

export const TransferAuthorizationGuaranteeDecisionRationaleCodeSchema = z
  .enum([
    'RETURN_BANK',
    'RETURN_CUSTOMER',
    'GUARANTEE_LIMIT_REACHED',
    'RISK_ESTIMATE_UNAVAILABLE',
    'REQUIRED_PARAM_MISSING',
  ])
  .meta({
    description:
      'A code representing the reason Plaid declined to guarantee this transfer:\n\n`RETURN_BANK`: The risk of a bank-initiated return (for example, an R01/NSF) is too high to guarantee this transfer.\n\n`RETURN_CUSTOMER`: The risk of a customer-initiated return (for example, a R10/Unauthorized) is too high to guarantee this transfer.\n\n`GUARANTEE_LIMIT_REACHED`: This transfer is low-risk, but Guarantee has exhausted an internal limit on the number or rate of guarantees that applies to this transfer.\n\n`RISK_ESTIMATE_UNAVAILABLE`: A risk estimate is unavailable for this Item.\n\n`REQUIRED_PARAM_MISSING`: Required fields are missing.',
  })

export type TransferAuthorizationGuaranteeDecisionRationaleCode = z.infer<
  typeof TransferAuthorizationGuaranteeDecisionRationaleCodeSchema
>

export const TransferAuthorizationGuaranteeDecisionRationaleSchema = z
  .looseObject({
    code: TransferAuthorizationGuaranteeDecisionRationaleCodeSchema,
    description: z
      .string()
      .meta({
        description: 'A human-readable description of why the transfer cannot be guaranteed.',
      }),
  })
  .nullable()
  .meta({
    description:
      "The rationale for Plaid's decision to not guarantee a transfer. Will be `null` unless `guarantee_decision` is `NOT_GUARANTEED`.",
  })

export type TransferAuthorizationGuaranteeDecisionRationale = z.infer<
  typeof TransferAuthorizationGuaranteeDecisionRationaleSchema
>

export const TransferMetadataSchema = z
  .record(z.string(), z.string())
  .nullable()
  .meta({
    description:
      'The Metadata object is a mapping of client-provided string fields to any string value. The following limitations apply:\nThe JSON values must be Strings (no nested JSON objects allowed)\nOnly ASCII characters may be used\nMaximum of 50 key/value pairs\nMaximum key length of 40 characters\nMaximum value length of 500 characters\n',
  })

export type TransferMetadata = z.infer<typeof TransferMetadataSchema>

export const TransferRefundAmountSchema = z
  .string()
  .meta({
    description:
      'The amount of the refund (decimal string with two digits of precision e.g. "10.00").',
  })

export type TransferRefundAmount = z.infer<typeof TransferRefundAmountSchema>

export const TransferRefundIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a refund.' })

export type TransferRefundID = z.infer<typeof TransferRefundIDSchema>

export const TransferRefundStatusSchema = z
  .enum(['pending', 'posted', 'cancelled', 'failed'])
  .meta({
    description:
      'The status of the refund.\n\n`pending`: A new refund was created; it is in the pending state.\n`posted`: The refund has been successfully submitted to the payment network.\n`cancelled`: The refund was cancelled by the client.\n`failed`: The refund failed or was returned.',
  })

export type TransferRefundStatus = z.infer<typeof TransferRefundStatusSchema>

export const TransferIDForRefundSchema = z
  .string()
  .meta({ description: 'The ID of the transfer to refund.' })

export type TransferIDForRefund = z.infer<typeof TransferIDForRefundSchema>

export const TransferRefundSchema = z
  .looseObject({
    amount: TransferRefundAmountSchema,
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this refund was created. This will be of the form `2006-01-02T15:04:05Z`',
      }),
    id: TransferRefundIDSchema,
    status: TransferRefundStatusSchema,
    transfer_id: TransferIDForRefundSchema,
  })
  .meta({ description: 'Represents a refund within the Transfers API.' })

export type TransferRefund = z.infer<typeof TransferRefundSchema>

export const TransferStatusSchema = z
  .enum(['pending', 'posted', 'settled', 'cancelled', 'failed', 'returned'])
  .meta({
    description:
      'The status of the transfer.\n\n`pending`: A new transfer was created; it is in the pending state.\n`posted`: The transfer has been successfully submitted to the payment network.\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n`cancelled`: The transfer was cancelled by the client.\n`failed`: The transfer failed, no funds were moved.\n`returned`: A posted transfer was returned.',
  })

export type TransferStatus = z.infer<typeof TransferStatusSchema>

export const TransferSweepStatusSchema = z
  .enum(['unswept', 'swept', 'swept_settled', 'return_swept'])
  .nullable()
  .meta({
    description:
      "The status of the sweep for the transfer.\n\n`unswept`: The transfer hasn't been swept yet.\n`swept`: The transfer was swept to the sweep account.\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n`return_swept`: The transfer was returned, funds were pulled back or pushed back to the sweep account.\n`null`: The transfer will never be swept (e.g. if the transfer is cancelled or returned before being swept)",
  })

export type TransferSweepStatus = z.infer<typeof TransferSweepStatusSchema>

export const TransferSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
      })
      .exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    cancellable: z
      .boolean()
      .meta({ description: 'When `true`, you can still cancel this transfer.' }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this transfer was created. This will be of the form `2006-01-02T15:04:05Z`',
      }),
    description: z.string().meta({ description: 'The description of the transfer.' }),
    expected_settlement_date: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'An estimation of the settlement date which can be useful when the transfer is `pending`. Only set for ACH transfers and is `null` for non-ACH transfers. This will be of the form YYYY-MM-DD.',
      }),
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: TransferIDSchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: TransferMetadataSchema,
    network: TransferNetworkSchema,
    origination_account_id: z
      .string()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account that was used for this transfer.',
        deprecated: true,
      }),
    originator_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
    recurring_transfer_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the recurring transfer if this transfer belongs to a recurring transfer.',
      }),
    refunds: z
      .array(TransferRefundSchema)
      .meta({ description: 'A list of refunds associated with this transfer.' }),
    standard_return_window: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date 3 business days from settlement date indicating the following ACH returns can no longer happen: R01, R02, R03, R29. This will be of the form YYYY-MM-DD.',
      }),
    status: TransferStatusSchema,
    sweep_status: TransferSweepStatusSchema.exactOptional(),
    type: TransferTypeSchema,
    unauthorized_return_window: z.iso
      .date()
      .nullable()
      .meta({
        description:
          'The date 61 business days from settlement date indicating the following ACH returns can no longer happen: R05, R07, R10, R11, R51, R33, R37, R38, R51, R52, R53. This will be of the form YYYY-MM-DD.',
      }),
    user: TransferUserInResponseSchema,
  })
  .meta({ description: 'Represents a transfer within the Transfers API.' })

export type Transfer = z.infer<typeof TransferSchema>

export const TransferAccessTokenSchema = z
  .string()
  .meta({
    description:
      'The Plaid `access_token` for the account that will be debited or credited. Required if not using `payment_profile_token`.',
  })

export type TransferAccessToken = z.infer<typeof TransferAccessTokenSchema>

export const TransferAccountIDSchema = z
  .string()
  .meta({
    description:
      'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
  })

export type TransferAccountID = z.infer<typeof TransferAccountIDSchema>

export const TransferAuthorizationDecisionRationaleSchema = z
  .looseObject({
    code: TransferAuthorizationDecisionRationaleCodeSchema,
    description: z
      .string()
      .meta({
        description:
          'A human-readable description of the code associated with a transfer approval or transfer decline.',
      }),
  })
  .nullable()
  .meta({
    description:
      "The rationale for Plaid's decision regarding a proposed transfer. It is always set for `declined` decisions, and may or may not be null for `approved` decisions.",
  })

export type TransferAuthorizationDecisionRationale = z.infer<
  typeof TransferAuthorizationDecisionRationaleSchema
>

export const TransferAuthorizationIDSchema = z
  .string()
  .meta({ description: 'Plaid’s unique identifier for a transfer authorization.' })

export type TransferAuthorizationID = z.infer<typeof TransferAuthorizationIDSchema>

export const TransferAuthorizationProposedTransferSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({
        description: 'The Plaid `account_id` for the account that will be debited or credited.',
      })
      .exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount. The default value is "USD".' }),
    network: z.string().meta({ description: 'The network or rails used for the transfer.' }),
    origination_account_id: z
      .string()
      .meta({
        description:
          "Plaid's unique identifier for the origination account that was used for this transfer.",
        deprecated: true,
      }),
    originator_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid client ID that is the originator of this transfer. Only present if created on behalf of another client as a third-party sender (TPS).',
      }),
    type: TransferTypeSchema,
    user: TransferUserInResponseSchema,
  })
  .meta({ description: 'Details regarding the proposed transfer.' })

export type TransferAuthorizationProposedTransfer = z.infer<
  typeof TransferAuthorizationProposedTransferSchema
>

export const TransferAuthorizationSchema = z
  .looseObject({
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime representing when the authorization was created, in the format `2006-01-02T15:04:05Z`.',
      }),
    decision: TransferAuthorizationDecisionSchema,
    decision_rationale: TransferAuthorizationDecisionRationaleSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: TransferAuthorizationIDSchema,
    proposed_transfer: TransferAuthorizationProposedTransferSchema,
  })
  .meta({ description: 'Contains the authorization decision for a proposed transfer.' })

export type TransferAuthorization = z.infer<typeof TransferAuthorizationSchema>

export const TransferAuthorizationDeviceSchema = z
  .looseObject({
    ip_address: z
      .string()
      .meta({
        description:
          'The IP address of the device being used to initiate the authorization. Required for Guarantee.',
      })
      .exactOptional(),
    user_agent: z
      .string()
      .meta({
        description:
          'The user agent of the device being used to initiate the authorization. Required for Guarantee.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the device being used to initiate the authorization.' })

export type TransferAuthorizationDevice = z.infer<typeof TransferAuthorizationDeviceSchema>

export const TransferFundingAccountIDRequestSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The id of the funding account to use, available in the Plaid Dashboard. This determines which of your business checking accounts will be credited or debited. Defaults to the account configured during onboarding.',
  })

export type TransferFundingAccountIDRequest = z.infer<typeof TransferFundingAccountIDRequestSchema>

export const TransferAuthorizationIdempotencyKeySchema = z
  .string()
  .max(50)
  .nullable()
  .meta({
    description:
      'A random key provided by the client, per unique authorization. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create an authorization fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single authorization is created.\n\nFailure to provide this key may result in duplicate charges.\n\nRequired for guaranteed ACH customers.',
  })

export type TransferAuthorizationIdempotencyKey = z.infer<
  typeof TransferAuthorizationIdempotencyKeySchema
>

export const TransferPaymentProfileTokenSchema = z
  .string()
  .meta({
    description:
      'The payment profile token associated with the Payment Profile that will be debited or credited. Required if not using `access_token`.',
  })

export type TransferPaymentProfileToken = z.infer<typeof TransferPaymentProfileTokenSchema>

export const TransferUserAddressInRequestSchema = z
  .looseObject({
    city: z.string().meta({ description: 'Ex. "San Francisco"' }).exactOptional(),
    country: z
      .string()
      .meta({ description: 'A two-letter country code (e.g., "US").' })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'The postal code (e.g., "94103").' })
      .exactOptional(),
    region: z.string().meta({ description: 'The state or province (e.g., "CA").' }).exactOptional(),
    street: z
      .string()
      .meta({ description: 'The street number and name (i.e., "100 Market St.").' })
      .exactOptional(),
  })
  .meta({
    description:
      'The address associated with the account holder. Providing this data will improve the likelihood that Plaid will be able to guarantee the transfer, if applicable.',
  })

export type TransferUserAddressInRequest = z.infer<typeof TransferUserAddressInRequestSchema>

export const TransferAuthorizationUserInRequestSchema = z
  .looseObject({
    address: TransferUserAddressInRequestSchema.exactOptional(),
    email_address: z
      .string()
      .meta({
        description:
          "The user's email address. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      })
      .exactOptional(),
    legal_name: z.string().meta({ description: "The user's legal name." }),
    phone_number: z
      .string()
      .meta({
        description:
          "The user's phone number. In order to qualify for a guaranteed transfer, at least one of `phone_number` or `email_address` must be provided.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The legal name and other information for the account holder.' })

export type TransferAuthorizationUserInRequest = z.infer<
  typeof TransferAuthorizationUserInRequestSchema
>

export const TransferAuthorizationCreateRequestSchema = z
  .object({
    access_token: TransferAccessTokenSchema.exactOptional(),
    account_id: TransferAccountIDSchema.exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    beacon_session_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The unique identifier returned by Plaid's [beacon](https://plaid.com/docs/transfer/guarantee/#using-a-beacon) when it is run on your webpage. Required for Guarantee customers who are not using [Transfer UI](https://plaid.com/docs/transfer/using-transfer-ui/) and have a web checkout experience.",
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    device: TransferAuthorizationDeviceSchema.exactOptional(),
    funding_account_id: TransferFundingAccountIDRequestSchema.exactOptional(),
    idempotency_key: TransferAuthorizationIdempotencyKeySchema.exactOptional(),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount. The default value is "USD".' })
      .exactOptional(),
    network: TransferNetworkSchema,
    origination_account_id: z
      .string()
      .meta({
        description:
          "Plaid's unique identifier for the origination account for this authorization. If not specified, the default account will be used.",
        deprecated: true,
      })
      .exactOptional(),
    originator_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid client ID that is the originator of this transfer. Only needed if creating transfers on behalf of another client as a third-party sender (TPS).',
      })
      .exactOptional(),
    payment_profile_token: TransferPaymentProfileTokenSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    type: TransferTypeSchema,
    user: TransferAuthorizationUserInRequestSchema,
    user_present: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Required for Guarantee. If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
      })
      .exactOptional(),
    with_guarantee: z
      .boolean()
      .nullable()
      .default(true)
      .meta({
        description:
          'If set to `false`, Plaid will not offer a `guarantee_decision` for this request(Guarantee customers only).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/authorization/create`' })

export type TransferAuthorizationCreateRequest = z.infer<
  typeof TransferAuthorizationCreateRequestSchema
>

export const TransferAuthorizationCreateResponseSchema = z
  .looseObject({ authorization: TransferAuthorizationSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/authorization/create`' })

export type TransferAuthorizationCreateResponse = z.infer<
  typeof TransferAuthorizationCreateResponseSchema
>

export const TransferCancelRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transfer_id: TransferIDSchema,
  })
  .meta({ description: 'Defines the request schema for `/transfer/cancel`' })

export type TransferCancelRequest = z.infer<typeof TransferCancelRequestSchema>

export const TransferCancelResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/cancel`' })

export type TransferCancelResponse = z.infer<typeof TransferCancelResponseSchema>

export const TransferCapabilitiesGetRequestSchema = z
  .object({
    access_token: TransferAccessTokenSchema.exactOptional(),
    account_id: TransferAccountIDSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    payment_profile_token: PaymentProfileTokenSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/capabilities/get`' })

export type TransferCapabilitiesGetRequest = z.infer<typeof TransferCapabilitiesGetRequestSchema>

export const TransferCapabilitiesGetResponseSchema = z
  .looseObject({
    institution_supported_networks: InstitutionSupportedNetworksSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/capabilities/get`' })

export type TransferCapabilitiesGetResponse = z.infer<typeof TransferCapabilitiesGetResponseSchema>

export const TransferCreateIdempotencyKeySchema = z
  .string()
  .max(50)
  .meta({
    description:
      'Deprecated. `authorization_id` is now used as idempotency instead.\n\nA random key provided by the client, per unique transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a transfer fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single transfer is created.',
    deprecated: true,
  })

export type TransferCreateIdempotencyKey = z.infer<typeof TransferCreateIdempotencyKeySchema>

export const TransferUserInRequestDeprecatedSchema = z
  .looseObject({
    address: TransferUserAddressInRequestSchema.exactOptional(),
    email_address: z.string().meta({ description: "The user's email address." }).exactOptional(),
    legal_name: z.string().meta({ description: "The user's legal name." }).exactOptional(),
    phone_number: z.string().meta({ description: "The user's phone number." }).exactOptional(),
  })
  .nullable()
  .meta({
    description: 'The legal name and other information for the account holder.',
    deprecated: true,
  })

export type TransferUserInRequestDeprecated = z.infer<typeof TransferUserInRequestDeprecatedSchema>

export const TransferCreateRequestSchema = z
  .object({
    access_token: TransferAccessTokenSchema.exactOptional(),
    account_id: TransferAccountIDSchema.exactOptional(),
    ach_class: ACHClassSchema.meta({ deprecated: true }).exactOptional(),
    amount: TransferAmountSchema.exactOptional(),
    authorization_id: z
      .string()
      .meta({
        description:
          'Plaid’s unique identifier for a transfer authorization. This parameter also serves the purpose of acting as an idempotency identifier.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    description: z
      .string()
      .max(10)
      .meta({ description: 'The transfer description. Maximum of 10 characters.' }),
    idempotency_key: TransferCreateIdempotencyKeySchema.exactOptional(),
    iso_currency_code: z
      .string()
      .meta({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      })
      .exactOptional(),
    metadata: TransferMetadataSchema.exactOptional(),
    network: TransferNetworkSchema.meta({ deprecated: true }).exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account for this transfer. If you have more than one origination account, this value must be specified. Otherwise, this field should be left blank.',
        deprecated: true,
      })
      .exactOptional(),
    payment_profile_token: TransferPaymentProfileTokenSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    type: TransferTypeSchema.meta({ deprecated: true }).exactOptional(),
    user: TransferUserInRequestDeprecatedSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/create`' })

export type TransferCreateRequest = z.infer<typeof TransferCreateRequestSchema>

export const TransferCreateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer: TransferSchema })
  .meta({ description: 'Defines the response schema for `/transfer/create`' })

export type TransferCreateResponse = z.infer<typeof TransferCreateResponseSchema>

export const TransferDeviceSchema = z
  .looseObject({
    ip_address: z
      .string()
      .meta({
        description: 'The IP address of the device being used to initiate the authorization.',
      }),
    user_agent: z
      .string()
      .meta({
        description: 'The user agent of the device being used to initiate the authorization.',
      }),
  })
  .meta({ description: 'Information about the device being used to initiate the authorization.' })

export type TransferDevice = z.infer<typeof TransferDeviceSchema>

export const TransferEventTypeSchema = z
  .enum([
    'pending',
    'cancelled',
    'failed',
    'posted',
    'settled',
    'returned',
    'swept',
    'swept_settled',
    'return_swept',
  ])
  .meta({
    description:
      'The type of event that this transfer represents.\n\n`pending`: A new transfer was created; it is in the pending state.\n\n`cancelled`: The transfer was cancelled by the client.\n\n`failed`: The transfer failed, no funds were moved.\n\n`posted`: The transfer has been successfully submitted to the payment network.\n\n`settled`: Credits are available to be withdrawn or debits have been deducted from the Plaid linked account.\n\n`returned`: A posted transfer was returned.\n\n`swept`: The transfer was swept to / from the sweep account.\n\n`swept_settled`: Credits are available to be withdrawn or debits have been deducted from the customer’s business checking account.\n\n`return_swept`: Due to the transfer being returned, funds were pulled from or pushed back to the sweep account.',
  })

export type TransferEventType = z.infer<typeof TransferEventTypeSchema>

export const TransferSweepAmountSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A signed amount of how much was `swept` or `return_swept` (decimal string with two digits of precision e.g. "-5.50").',
  })

export type TransferSweepAmount = z.infer<typeof TransferSweepAmountSchema>

export const TransferSweepIDSchema = z
  .string()
  .nullable()
  .meta({ description: 'Plaid’s unique identifier for a sweep.' })

export type TransferSweepID = z.infer<typeof TransferSweepIDSchema>

export const TransferEventSchema = z
  .looseObject({
    account_id: z.string().meta({ description: 'The account ID associated with the transfer.' }),
    event_id: z
      .int()
      .min(0)
      .meta({
        description:
          'Plaid’s unique identifier for this event. IDs are sequential unsigned 64-bit integers.',
      }),
    event_type: TransferEventTypeSchema,
    failure_reason: TransferFailureSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the origination account that this balance belongs to.',
        deprecated: true,
      }),
    originator_client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid client ID that is the originator of the transfer that this event applies to. Only present if the transfer was created on behalf of another client as a third-party sender (TPS).',
      }),
    refund_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Plaid’s unique identifier for a refund. A non-null value indicates the event is for the associated refund of the transfer.',
      }),
    sweep_amount: TransferSweepAmountSchema,
    sweep_id: TransferSweepIDSchema,
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime when this event occurred. This will be of the form `2006-01-02T15:04:05Z`.',
      }),
    transfer_amount: TransferAmountSchema,
    transfer_id: TransferIDSchema,
    transfer_type: TransferTypeSchema,
  })
  .meta({ description: 'Represents an event in the Transfers API.' })

export type TransferEvent = z.infer<typeof TransferEventSchema>

export const TransferEventListTransferTypeSchema = z
  .enum(['debit', 'credit'])
  .nullable()
  .meta({
    description:
      'The type of transfer. This will be either `debit` or `credit`.  A `debit` indicates a transfer of money into your origination account; a `credit` indicates a transfer of money out of your origination account.',
  })

export type TransferEventListTransferType = z.infer<typeof TransferEventListTransferTypeSchema>

export const TransferEventListRequestSchema = z
  .object({
    account_id: z
      .string()
      .nullable()
      .meta({
        description: 'The account ID to get events for all transactions to/from an account.',
      })
      .exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({
        description:
          'The maximum number of transfer events to return. If the number of events matching the above parameters is greater than `count`, the most recent events will be returned.',
      })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    event_types: z
      .array(TransferEventTypeSchema)
      .meta({ description: 'Filter events by event type.' })
      .exactOptional(),
    funding_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter transfer events to only those with the specified `funding_account_id`.',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .nullable()
      .default(0)
      .meta({
        description:
          'The offset into the list of transfer events. When `count`=25 and `offset`=0, the first 25 events will be returned. When `count`=25 and `offset`=25, the next 25 events will be returned.',
      })
      .exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The origination account ID to get events for transfers from a specific origination account.',
        deprecated: true,
      })
      .exactOptional(),
    originator_client_id: z
      .string()
      .nullable()
      .meta({
        description: 'Filter transfer events to only those with the specified originator client.',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    sweep_id: z
      .string()
      .meta({ description: 'Plaid’s unique identifier for a sweep.' })
      .exactOptional(),
    transfer_id: z
      .string()
      .nullable()
      .meta({ description: 'Plaid’s unique identifier for a transfer.' })
      .exactOptional(),
    transfer_type: TransferEventListTransferTypeSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/event/list`' })

export type TransferEventListRequest = z.infer<typeof TransferEventListRequestSchema>

export const TransferEventListResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer_events: z.array(TransferEventSchema) })
  .meta({ description: 'Defines the response schema for `/transfer/event/list`' })

export type TransferEventListResponse = z.infer<typeof TransferEventListResponseSchema>

export const TransferEventSyncRequestSchema = z
  .object({
    after_id: z
      .int()
      .min(0)
      .meta({
        description:
          'The latest (largest) `event_id` fetched via the sync endpoint, or 0 initially.',
      }),
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of transfer events to return.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/event/sync`' })

export type TransferEventSyncRequest = z.infer<typeof TransferEventSyncRequestSchema>

export const TransferEventSyncResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer_events: z.array(TransferEventSchema) })
  .meta({ description: 'Defines the response schema for `/transfer/event/sync`' })

export type TransferEventSyncResponse = z.infer<typeof TransferEventSyncResponseSchema>

export const TransferEventsUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    webhook_code: z.string().meta({ description: '`TRANSFER_EVENTS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`TRANSFER`' }),
  })
  .meta({
    description:
      'Fired when new transfer events are available. Receiving this webhook indicates you should fetch the new events from `/transfer/event/sync`.',
  })

export type TransferEventsUpdateWebhook = z.infer<typeof TransferEventsUpdateWebhookSchema>

export const TransferGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transfer_id: TransferIDSchema,
  })
  .meta({ description: 'Defines the request schema for `/transfer/get`' })

export type TransferGetRequest = z.infer<typeof TransferGetRequestSchema>

export const TransferGetResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer: TransferSchema })
  .meta({ description: 'Defines the response schema for `/transfer/get`' })

export type TransferGetResponse = z.infer<typeof TransferGetResponseSchema>

export const TransferIntentAuthorizationDecisionSchema = z
  .enum(['APPROVED', 'DECLINED'])
  .nullable()
  .meta({
    description:
      "\nA decision regarding the proposed transfer.\n\n`APPROVED` – The proposed transfer has received the end user's consent and has been approved for processing by Plaid. The `decision_rationale` field is set if Plaid was unable to fetch the account information. You may proceed with the transfer, but further review is recommended (i.e., use Link in update to re-authenticate your user when `decision_rationale.code` is `ITEM_LOGIN_REQUIRED`). Refer to the `code` field in the `decision_rationale` object for details.\n\n`DECLINED` – Plaid reviewed the proposed transfer and declined processing. Refer to the `code` field in the `decision_rationale` object for details.",
  })

export type TransferIntentAuthorizationDecision = z.infer<
  typeof TransferIntentAuthorizationDecisionSchema
>

export const TransferIntentCreateModeSchema = z
  .enum(['PAYMENT', 'DISBURSEMENT'])
  .meta({
    description:
      "The direction of the flow of transfer funds.\n\n`PAYMENT`: Transfers funds from an end user's account to your business account.\n\n`DISBURSEMENT`: Transfers funds from your business account to an end user's account.",
  })

export type TransferIntentCreateMode = z.infer<typeof TransferIntentCreateModeSchema>

export const TransferIntentCreateNetworkSchema = z
  .enum(['ach', 'same-day-ach'])
  .default('same-day-ach')
  .meta({
    description:
      'The network or rails used for the transfer. Defaults to `same-day-ach`.\n\nFor transfers submitted as either `ach` or `same-day-ach` the cutoff for same-day is 9:30 AM Pacific Time and the cutoff for next-day transfers is 5:30 PM Pacific Time. It is recommended to submit a transfer at least 15 minutes before the cutoff time in order to ensure that it will be processed before the cutoff. Any transfer that is indicated as `same-day-ach` and that misses the same-day cutoff, but is submitted in time for the next-day cutoff, will be sent over next-day rails and will not incur same-day charges. Note that both legs of the transfer will be downgraded if applicable.',
  })

export type TransferIntentCreateNetwork = z.infer<typeof TransferIntentCreateNetworkSchema>

export const TransferIntentStatusSchema = z
  .enum(['PENDING', 'SUCCEEDED', 'FAILED'])
  .meta({
    description:
      'The status of the transfer intent.\n\n`PENDING`: The transfer intent is pending.\n`SUCCEEDED`: The transfer intent was successfully created.\n`FAILED`: The transfer intent was unable to be created.',
  })

export type TransferIntentStatus = z.infer<typeof TransferIntentStatusSchema>

export const TransferIntentCreateSchema = z
  .looseObject({
    account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
      })
      .exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
      }),
    description: z
      .string()
      .meta({ description: 'A description for the underlying transfer. Maximum of 8 characters.' }),
    funding_account_id: TransferFundingAccountIDResponseSchema,
    id: z
      .string()
      .meta({ description: "Plaid's unique identifier for the transfer intent object." }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: TransferMetadataSchema.exactOptional(),
    mode: TransferIntentCreateModeSchema,
    network: TransferIntentCreateNetworkSchema.exactOptional(),
    origination_account_id: z
      .string()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
        deprecated: true,
      }),
    require_guarantee: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
      })
      .exactOptional(),
    status: TransferIntentStatusSchema,
    user: TransferUserInResponseSchema,
  })
  .meta({ description: 'Represents a transfer intent within Transfer UI.' })

export type TransferIntentCreate = z.infer<typeof TransferIntentCreateSchema>

export const TransferUserInRequestSchema = z
  .looseObject({
    address: TransferUserAddressInRequestSchema.exactOptional(),
    email_address: z.string().meta({ description: "The user's email address." }).exactOptional(),
    legal_name: z.string().meta({ description: "The user's legal name." }),
    phone_number: z.string().meta({ description: "The user's phone number." }).exactOptional(),
  })
  .meta({ description: 'The legal name and other information for the account holder.' })

export type TransferUserInRequest = z.infer<typeof TransferUserInRequestSchema>

export const TransferIntentCreateRequestSchema = z
  .object({
    account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid `account_id` corresponding to the end-user account that will be debited or credited.',
      })
      .exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    description: z
      .string()
      .min(1)
      .max(8)
      .meta({ description: 'A description for the underlying transfer. Maximum of 8 characters.' }),
    funding_account_id: TransferFundingAccountIDRequestSchema.exactOptional(),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' })
      .exactOptional(),
    metadata: TransferMetadataSchema.exactOptional(),
    mode: TransferIntentCreateModeSchema,
    network: TransferIntentCreateNetworkSchema.exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Plaid’s unique identifier for the origination account for the intent. If not provided, the default account will be used.',
        deprecated: true,
      })
      .exactOptional(),
    require_guarantee: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description:
          'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
      })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    user: TransferUserInRequestSchema,
  })
  .meta({ description: 'Defines the request schema for `/transfer/intent/create`' })

export type TransferIntentCreateRequest = z.infer<typeof TransferIntentCreateRequestSchema>

export const TransferIntentCreateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer_intent: TransferIntentCreateSchema })
  .meta({ description: 'Defines the response schema for `/transfer/intent/create`' })

export type TransferIntentCreateResponse = z.infer<typeof TransferIntentCreateResponseSchema>

export const TransferIntentGetFailureReasonSchema = z
  .looseObject({
    error_code: z
      .string()
      .meta({
        description:
          'A code representing the reason for a failed transfer intent (i.e., an API error or the authorization being declined).',
      })
      .exactOptional(),
    error_message: z
      .string()
      .meta({
        description:
          'A human-readable description of the code associated with a failed transfer intent.',
      })
      .exactOptional(),
    error_type: z
      .string()
      .meta({ description: 'A broad categorization of the error.' })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The reason for a failed transfer intent. Returned only if the transfer intent status is `failed`. Null otherwise.',
  })

export type TransferIntentGetFailureReason = z.infer<typeof TransferIntentGetFailureReasonSchema>

export const TransferIntentGetSchema = z
  .looseObject({
    account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Plaid `account_id` for the account that will be debited or credited. Returned only if `account_id` was set on intent creation.',
      })
      .exactOptional(),
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    authorization_decision: TransferIntentAuthorizationDecisionSchema,
    authorization_decision_rationale: TransferAuthorizationDecisionRationaleSchema,
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The datetime the transfer was created. This will be of the form `2006-01-02T15:04:05Z`.',
      }),
    description: z
      .string()
      .meta({ description: 'A description for the underlying transfer. Maximum of 8 characters.' }),
    failure_reason: TransferIntentGetFailureReasonSchema,
    funding_account_id: TransferFundingAccountIDResponseSchema,
    guarantee_decision: TransferAuthorizationGuaranteeDecisionSchema,
    guarantee_decision_rationale: TransferAuthorizationGuaranteeDecisionRationaleSchema,
    id: z.string().meta({ description: "Plaid's unique identifier for a transfer intent object." }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the transfer amount, e.g. "USD"' }),
    metadata: TransferMetadataSchema.exactOptional(),
    mode: TransferIntentCreateModeSchema,
    network: TransferIntentCreateNetworkSchema.exactOptional(),
    origination_account_id: z
      .string()
      .meta({
        description: 'Plaid’s unique identifier for the origination account used for the transfer.',
        deprecated: true,
      }),
    require_guarantee: z
      .boolean()
      .nullable()
      .meta({
        description:
          'When `true`, the transfer requires a `GUARANTEED` decision by Plaid to proceed (Guarantee customers only).',
      })
      .exactOptional(),
    status: TransferIntentStatusSchema,
    transfer_id: z
      .string()
      .nullable()
      .meta({
        description:
          "Plaid's unique identifier for the transfer created through the UI. Returned only if the transfer was successfully created. Null value otherwise.",
      }),
    user: TransferUserInResponseSchema,
  })
  .meta({ description: 'Represents a transfer intent within Transfer UI.' })

export type TransferIntentGet = z.infer<typeof TransferIntentGetSchema>

export const TransferIntentGetRequestSchema = z
  .looseObject({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transfer_intent_id: z
      .string()
      .meta({ description: "Plaid's unique identifier for a transfer intent object." }),
  })
  .meta({ description: 'Defines the request schema for `/transfer/intent/get`' })

export type TransferIntentGetRequest = z.infer<typeof TransferIntentGetRequestSchema>

export const TransferIntentGetResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfer_intent: TransferIntentGetSchema })
  .meta({ description: 'Defines the response schema for `/transfer/intent/get`' })

export type TransferIntentGetResponse = z.infer<typeof TransferIntentGetResponseSchema>

export const TransferListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .default(25)
      .meta({ description: 'The maximum number of transfers to return.' })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    funding_account_id: z
      .string()
      .nullable()
      .meta({
        description: 'Filter transfers to only those with the specified `funding_account_id`.',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of transfers to skip before returning results.' })
      .exactOptional(),
    origination_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter transfers to only those originated through the specified origination account.',
        deprecated: true,
      })
      .exactOptional(),
    originator_client_id: z
      .string()
      .nullable()
      .meta({ description: 'Filter transfers to only those with the specified originator client.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start datetime of transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/list`' })

export type TransferListRequest = z.infer<typeof TransferListRequestSchema>

export const TransferListResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, transfers: z.array(TransferSchema) })
  .meta({ description: 'Defines the response schema for `/transfer/list`' })

export type TransferListResponse = z.infer<typeof TransferListResponseSchema>

export const TransferMigrateAccountRequestSchema = z
  .object({
    account_number: z.string().meta({ description: "The user's account number." }),
    account_type: z
      .string()
      .meta({ description: 'The type of the bank account (`checking` or `savings`).' }),
    client_id: APIClientIDSchema.exactOptional(),
    routing_number: z.string().meta({ description: "The user's routing number." }),
    secret: APISecretSchema.exactOptional(),
    wire_routing_number: z
      .string()
      .meta({
        description:
          "The user's wire transfer routing number. This is the ABA number; for some institutions, this may differ from the ACH number used in `routing_number`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/migrate_account`' })

export type TransferMigrateAccountRequest = z.infer<typeof TransferMigrateAccountRequestSchema>

export const TransferMigrateAccountResponseSchema = z
  .looseObject({
    access_token: z
      .string()
      .meta({ description: 'The Plaid `access_token` for the newly created Item.' }),
    account_id: z
      .string()
      .meta({ description: 'The Plaid `account_id` for the newly created Item.' }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/migrate_account`' })

export type TransferMigrateAccountResponse = z.infer<typeof TransferMigrateAccountResponseSchema>

export const TransferOriginatorCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    company_name: z
      .string()
      .min(1)
      .meta({
        description:
          'The company name of the end customer being created. This will be displayed in public-facing surfaces, e.g. Plaid Dashboard.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/originator/create`' })

export type TransferOriginatorCreateRequest = z.infer<typeof TransferOriginatorCreateRequestSchema>

export const TransferOriginatorCreateResponseSchema = z
  .looseObject({
    company_name: z.string().meta({ description: 'The company name of the end customer.' }),
    originator_client_id: z
      .string()
      .meta({
        description:
          'Client ID of the originator. This identifier will be used when creating transfers and should be stored associated with end user information.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/originator/create`' })

export type TransferOriginatorCreateResponse = z.infer<
  typeof TransferOriginatorCreateResponseSchema
>

export const TransferOriginatorGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    originator_client_id: z
      .string()
      .meta({ description: 'Client ID of the end customer (i.e. the originator).' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/originator/get`' })

export type TransferOriginatorGetRequest = z.infer<typeof TransferOriginatorGetRequestSchema>

export const TransferOriginatorGetResponseSchema = z
  .looseObject({ originator: DetailedOriginatorSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/originator/get`' })

export type TransferOriginatorGetResponse = z.infer<typeof TransferOriginatorGetResponseSchema>

export const TransferOriginatorListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of originators to return.' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .nullable()
      .default(0)
      .meta({ description: 'The number of originators to skip before returning results.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/originator/list`' })

export type TransferOriginatorListRequest = z.infer<typeof TransferOriginatorListRequestSchema>

export const TransferOriginatorListResponseSchema = z
  .looseObject({ originators: z.array(OriginatorSchema), request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/originator/list`' })

export type TransferOriginatorListResponse = z.infer<typeof TransferOriginatorListResponseSchema>

export const TransferQuestionnaireCreateRequestSchema = z
  .looseObject({
    client_id: APIClientIDSchema.exactOptional(),
    originator_client_id: z.string().meta({ description: 'Client ID of the end customer.' }),
    redirect_uri: z
      .string()
      .meta({
        description:
          'URL the end customer will be redirected to after completing questions in Plaid-hosted onboarding flow.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .refine((val) =>
    ['disbursement_limits', 'payment_limits', 'transaction_frequency'].every((key) => key in val),
  )
  .meta({ description: 'Defines the request schema for `/transfer/questionnaire/create`' })

export type TransferQuestionnaireCreateRequest = z.infer<
  typeof TransferQuestionnaireCreateRequestSchema
>

export const TransferQuestionnaireCreateResponseSchema = z
  .looseObject({
    onboarding_url: z
      .string()
      .meta({
        description: 'Plaid-hosted onboarding URL that you will redirect the end customer to.',
      }),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/questionnaire/create`' })

export type TransferQuestionnaireCreateResponse = z.infer<
  typeof TransferQuestionnaireCreateResponseSchema
>

export const TransferRecurringCancelRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/recurring/cancel`' })

export type TransferRecurringCancelRequest = z.infer<typeof TransferRecurringCancelRequestSchema>

export const TransferRecurringCancelResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/recurring/cancel`' })

export type TransferRecurringCancelResponse = z.infer<typeof TransferRecurringCancelResponseSchema>

export const TransferRecurringIdempotencyKeySchema = z
  .string()
  .max(50)
  .meta({
    description:
      'A random key provided by the client, per unique recurring transfer. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a recurring fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single recurring transfer is created.',
  })

export type TransferRecurringIdempotencyKey = z.infer<typeof TransferRecurringIdempotencyKeySchema>

export const TransferRecurringCreateRequestSchema = z
  .object({
    access_token: TransferAccessTokenSchema,
    account_id: TransferAccountIDSchema,
    ach_class: ACHClassSchema.exactOptional(),
    amount: TransferAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    description: z.string().meta({ description: 'The description of the recurring transfer.' }),
    device: TransferDeviceSchema,
    funding_account_id: TransferFundingAccountIDRequestSchema.exactOptional(),
    idempotency_key: TransferRecurringIdempotencyKeySchema,
    iso_currency_code: z
      .string()
      .meta({
        description: 'The currency of the transfer amount. The default value is "USD".',
        deprecated: true,
      })
      .exactOptional(),
    network: TransferNetworkSchema,
    schedule: TransferRecurringScheduleSchema,
    secret: APISecretSchema.exactOptional(),
    test_clock_id: z
      .string()
      .nullable()
      .meta({ description: 'Plaid’s unique identifier for a test clock.' })
      .exactOptional(),
    type: TransferTypeSchema,
    user: TransferUserInRequestSchema,
    user_present: z
      .boolean()
      .nullable()
      .meta({
        description:
          'If the end user is initiating the specific transfer themselves via an interactive UI, this should be `true`; for automatic recurring payments where the end user is not actually initiating each individual transfer, it should be `false`.',
      }),
  })
  .meta({ description: 'Defines the request schema for `/transfer/recurring/create`' })

export type TransferRecurringCreateRequest = z.infer<typeof TransferRecurringCreateRequestSchema>

export const TransferRecurringCreateResponseSchema = z
  .looseObject({
    decision: TransferAuthorizationDecisionSchema,
    decision_rationale: TransferAuthorizationDecisionRationaleSchema.exactOptional(),
    recurring_transfer: RecurringTransferNullableSchema.exactOptional(),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/recurring/create`' })

export type TransferRecurringCreateResponse = z.infer<typeof TransferRecurringCreateResponseSchema>

export const TransferRecurringGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    recurring_transfer_id: RecurringTransferIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/recurring/get`' })

export type TransferRecurringGetRequest = z.infer<typeof TransferRecurringGetRequestSchema>

export const TransferRecurringGetResponseSchema = z
  .looseObject({ recurring_transfer: RecurringTransferSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/recurring/get`' })

export type TransferRecurringGetResponse = z.infer<typeof TransferRecurringGetResponseSchema>

export const TransferRecurringListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .default(25)
      .meta({ description: 'The maximum number of recurring transfers to return.' })
      .exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The end datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
    funding_account_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter recurring transfers to only those with the specified `funding_account_id`.',
      })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of recurring transfers to skip before returning results.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The start datetime of recurring transfers to list. This should be in RFC 3339 format (i.e. `2019-12-06T22:35:49Z`)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/recurring/list`' })

export type TransferRecurringListRequest = z.infer<typeof TransferRecurringListRequestSchema>

export const TransferRecurringListResponseSchema = z
  .looseObject({
    recurring_transfers: z.array(RecurringTransferSchema),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/recurring/list`' })

export type TransferRecurringListResponse = z.infer<typeof TransferRecurringListResponseSchema>

export const TransferRefundCancelRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    refund_id: TransferRefundIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/refund/cancel`' })

export type TransferRefundCancelRequest = z.infer<typeof TransferRefundCancelRequestSchema>

export const TransferRefundCancelResponseSchema = z
  .looseObject({ request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/refund/cancel`' })

export type TransferRefundCancelResponse = z.infer<typeof TransferRefundCancelResponseSchema>

export const TransferRefundIdempotencyKeySchema = z
  .string()
  .max(50)
  .meta({
    description:
      'A random key provided by the client, per unique refund. Maximum of 50 characters.\n\nThe API supports idempotency for safely retrying requests without accidentally performing the same operation twice. For example, if a request to create a refund fails due to a network connection error, you can retry the request with the same idempotency key to guarantee that only a single refund is created.',
  })

export type TransferRefundIdempotencyKey = z.infer<typeof TransferRefundIdempotencyKeySchema>

export const TransferRefundCreateRequestSchema = z
  .object({
    amount: TransferRefundAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    idempotency_key: TransferRefundIdempotencyKeySchema,
    secret: APISecretSchema.exactOptional(),
    transfer_id: TransferIDForRefundSchema,
  })
  .meta({ description: 'Defines the request schema for `/transfer/refund/create`' })

export type TransferRefundCreateRequest = z.infer<typeof TransferRefundCreateRequestSchema>

export const TransferRefundCreateResponseSchema = z
  .looseObject({ refund: TransferRefundSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/refund/create`' })

export type TransferRefundCreateResponse = z.infer<typeof TransferRefundCreateResponseSchema>

export const TransferRefundGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    refund_id: TransferRefundIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/refund/get`' })

export type TransferRefundGetRequest = z.infer<typeof TransferRefundGetRequestSchema>

export const TransferRefundGetResponseSchema = z
  .looseObject({ refund: TransferRefundSchema, request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/refund/get`' })

export type TransferRefundGetResponse = z.infer<typeof TransferRefundGetResponseSchema>

export const TransferRepaymentSchema = z
  .looseObject({
    amount: z
      .string()
      .meta({
        description: 'Decimal amount of the repayment as it appears on your account ledger.',
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The datetime when the repayment occurred, in RFC 3339 format.' }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the repayment, e.g. "USD".' }),
    repayment_id: z.string().meta({ description: 'Identifier of the repayment.' }),
  })
  .meta({
    description:
      'A repayment is created automatically after one or more guaranteed transactions receive a return. If there are multiple eligible returns in a day, they are batched together into a single repayment.\n\nRepayments are sent over ACH, with funds typically available on the next banking day.',
  })

export type TransferRepayment = z.infer<typeof TransferRepaymentSchema>

export const TransferRepaymentListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of repayments to return.' })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The end datetime of repayments to return (RFC 3339 format).' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of repayments to skip before returning results.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The start datetime of repayments to return (RFC 3339 format).' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/repayment/list`' })

export type TransferRepaymentListRequest = z.infer<typeof TransferRepaymentListRequestSchema>

export const TransferRepaymentListResponseSchema = z
  .looseObject({ repayments: z.array(TransferRepaymentSchema), request_id: RequestIDSchema })
  .meta({ description: 'Defines the response schema for `/transfer/repayments/list`' })

export type TransferRepaymentListResponse = z.infer<typeof TransferRepaymentListResponseSchema>

export const TransferRepaymentReturnSchema = z
  .looseObject({
    amount: z.string().meta({ description: 'The value of the returned transfer.' }),
    event_id: z
      .int()
      .min(0)
      .meta({
        description: 'The unique identifier of the corresponding `returned` transfer event.',
      }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The currency of the repayment, e.g. "USD".' }),
    transfer_id: z
      .string()
      .meta({ description: 'The unique identifier of the guaranteed transfer that was returned.' }),
  })
  .meta({
    description:
      'Represents a return on a Guaranteed ACH transfer that is included in the specified repayment.',
  })

export type TransferRepaymentReturn = z.infer<typeof TransferRepaymentReturnSchema>

export const TransferRepaymentReturnListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of repayments to return.' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of repayments to skip before returning results.' })
      .exactOptional(),
    repayment_id: z.string().meta({ description: 'Identifier of the repayment to query.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/repayment/return/list`' })

export type TransferRepaymentReturnListRequest = z.infer<
  typeof TransferRepaymentReturnListRequestSchema
>

export const TransferRepaymentReturnListResponseSchema = z
  .looseObject({
    repayment_returns: z.array(TransferRepaymentReturnSchema),
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Defines the response schema for `/transfer/repayments/return/list`' })

export type TransferRepaymentReturnListResponse = z.infer<
  typeof TransferRepaymentReturnListResponseSchema
>

export const TransferSweepGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    sweep_id: z.string().meta({ description: 'Plaid’s unique identifier for a sweep.' }),
  })
  .meta({ description: 'Defines the request schema for `/transfer/sweep/get`' })

export type TransferSweepGetRequest = z.infer<typeof TransferSweepGetRequestSchema>

export const TransferSweepGetResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, sweep: TransferSweepSchema })
  .meta({ description: 'Defines the response schema for `/transfer/sweep/get`' })

export type TransferSweepGetResponse = z.infer<typeof TransferSweepGetResponseSchema>

export const TransferSweepListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(25)
      .nullable()
      .default(25)
      .meta({ description: 'The maximum number of sweeps to return.' })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The end datetime of sweeps to return (RFC 3339 format).' })
      .exactOptional(),
    funding_account_id: z
      .string()
      .nullable()
      .meta({ description: 'Filter sweeps to only those with the specified `funding_account_id`.' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .default(0)
      .meta({ description: 'The number of sweeps to skip before returning results.' })
      .exactOptional(),
    originator_client_id: z
      .string()
      .nullable()
      .meta({ description: 'Filter sweeps to only those with the specified originator client.' })
      .exactOptional(),
    secret: APISecretSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The start datetime of sweeps to return (RFC 3339 format).' })
      .exactOptional(),
  })
  .meta({ description: 'Defines the request schema for `/transfer/sweep/list`' })

export type TransferSweepListRequest = z.infer<typeof TransferSweepListRequestSchema>

export const TransferSweepListResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, sweeps: z.array(TransferSweepSchema) })
  .meta({ description: 'Defines the response schema for `/transfer/sweep/list`' })

export type TransferSweepListResponse = z.infer<typeof TransferSweepListResponseSchema>

export const UpdateEntityScreeningRequestSearchTermsSchema = z
  .object({
    client_id: APIClientIDSchema,
    country: GenericCountryCodeSchema.exactOptional(),
    document_number: WatchlistScreeningDocumentValueSchema.exactOptional(),
    email_address: EmailAddressSchema.exactOptional(),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    legal_name: EntityWatchlistScreeningNameSchema.exactOptional(),
    phone_number: WatchlistScreeningPhoneNumberSchema.exactOptional(),
    secret: APISecretSchema,
    url: URLSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Search terms for editing an entity watchlist screening' })

export type UpdateEntityScreeningRequestSearchTerms = z.infer<
  typeof UpdateEntityScreeningRequestSearchTermsSchema
>

export const WatchlistScreeningIndividualNameSchema = z
  .string()
  .min(1)
  .meta({
    description: 'The legal name of the individual being screened.',
    examples: ['Aleksey Potemkin'],
  })

export type WatchlistScreeningIndividualName = z.infer<
  typeof WatchlistScreeningIndividualNameSchema
>

export const UpdateIndividualScreeningRequestSearchTermsSchema = z
  .object({
    country: GenericCountryCodeSchema.exactOptional(),
    date_of_birth: ISO8601DateSchema.exactOptional(),
    document_number: WatchlistScreeningDocumentValueSchema.exactOptional(),
    legal_name: WatchlistScreeningIndividualNameSchema.exactOptional(),
    watchlist_program_id: WatchlistProgramIDSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Search terms for editing an individual watchlist screening' })

export type UpdateIndividualScreeningRequestSearchTerms = z.infer<
  typeof UpdateIndividualScreeningRequestSearchTermsSchema
>

export const UserCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'A unique ID representing the end user. Maximum of 128 characters. Typically this will be a user ID number from your application. Personally identifiable information, such as an email address or phone number, should not be used in the `client_user_id`.',
      }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'UserCreateRequest defines the request schema for `/user/create`' })

export type UserCreateRequest = z.infer<typeof UserCreateRequestSchema>

export const UserCreateResponseSchema = z
  .looseObject({ request_id: RequestIDSchema, user_id: UserIdSchema, user_token: UserTokenSchema })
  .meta({ description: 'UserCreateResponse defines the response schema for `/user/create`' })

export type UserCreateResponse = z.infer<typeof UserCreateResponseSchema>

export const UserCustomPasswordSchema = z
  .looseObject({
    force_error: z
      .string()
      .meta({
        description:
          'An error code to force on Item creation. Possible values are:\n\n`"INSTITUTION_NOT_RESPONDING"`\n`"INSTITUTION_NO_LONGER_SUPPORTED"`\n`"INVALID_CREDENTIALS"`\n`"INVALID_MFA"`\n`"ITEM_LOCKED"`\n`"ITEM_LOGIN_REQUIRED"`\n`"ITEM_NOT_SUPPORTED"`\n`"INVALID_LINK_TOKEN"`\n`"MFA_NOT_SUPPORTED"`\n`"NO_ACCOUNTS"`\n`"PLAID_ERROR"`\n`"USER_INPUT_TIMEOUT"`\n`"USER_SETUP_REQUIRED"`',
      }),
    mfa: MFASchema,
    override_accounts: z
      .array(OverrideAccountsSchema)
      .meta({
        description:
          'An array of account overrides to configure the accounts for the Item. By default, if no override is specified, transactions and account data will be randomly generated based on the account type and subtype, and other products will have fixed or empty data.',
      }),
    recaptcha: z
      .string()
      .meta({
        description:
          'You may trigger a reCAPTCHA in Plaid Link in the Sandbox environment by using the recaptcha field. Possible values are `good` or `bad`. A value of `good` will result in successful Item creation and `bad` will result in a `RECAPTCHA_BAD` error to simulate a failed reCAPTCHA. Both values require the reCAPTCHA to be manually solved within Plaid Link.',
      }),
    seed: z
      .string()
      .meta({
        description:
          "A seed, in the form of a string, that will be used to randomly generate account and transaction data, if this data is not specified using the `override_accounts` argument. If no seed is specified, the randomly generated data will be different each time.\n\nNote that transactions data is generated relative to the Item's creation date. Different Items created on different dates with the same seed for transactions data will have different dates for the transactions. The number of days between each transaction and the Item creation will remain constant. For example, an Item created on December 15 might show a transaction on December 14. An Item created on December 20, using the same seed, would show that same transaction occurring on December 19.",
      }),
    version: z
      .string()
      .nullable()
      .meta({
        description:
          'The version of the password schema to use, possible values are 1 or 2. The default value is 2. You should only specify 1 if you know it is necessary for your test suite.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Custom test accounts are configured with a JSON configuration object formulated according to the schema below. All top level fields are optional. Sending an empty object as a configuration will result in an account configured with random balances and transaction history.',
  })

export type UserCustomPassword = z.infer<typeof UserCustomPasswordSchema>

export const UserPermissionRevokedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`USER_PERMISSION_REVOKED`' }),
    webhook_type: z.string().meta({ description: '`ITEM`' }),
  })
  .meta({
    description:
      'The `USER_PERMISSION_REVOKED` webhook is fired when an end user has used either the [my.plaid.com portal](https://my.plaid.com) or the financial institution’s consent portal to revoke the permission that they previously granted to access an Item. Once access to an Item has been revoked, it cannot be restored. If the user subsequently returns to your application, a new Item must be created for the user.',
  })

export type UserPermissionRevokedWebhook = z.infer<typeof UserPermissionRevokedWebhookSchema>

export const VerificationExpiredWebhookSchema = z
  .looseObject({
    account_id: z
      .string()
      .meta({ description: 'The `account_id` of the account associated with the webhook' }),
    environment: WebhookEnvironmentValuesSchema,
    item_id: ItemIdSchema,
    webhook_code: z.string().meta({ description: '`VERIFICATION_EXPIRED`' }),
    webhook_type: z.string().meta({ description: '`AUTH`' }),
  })
  .meta({
    description:
      'Fired when an Item was not verified via automated micro-deposits after seven days since the automated micro-deposit was made.',
  })

export type VerificationExpiredWebhook = z.infer<typeof VerificationExpiredWebhookSchema>

export const VerificationRefreshStatusSchema = z
  .enum([
    'VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED',
    'VERIFICATION_REFRESH_SUCCESSFUL',
    'VERIFICATION_REFRESH_NOT_FOUND',
  ])
  .meta({
    description:
      'The verification refresh status. One of the following:\n\n`"VERIFICATION_REFRESH_STATUS_USER_PRESENCE_REQUIRED"` User presence is required to refresh an income verification.\n`"VERIFICATION_REFRESH_SUCCESSFUL"` The income verification refresh was successful.\n`"VERIFICATION_REFRESH_NOT_FOUND"` No new data was found after the income verification refresh.',
  })

export type VerificationRefreshStatus = z.infer<typeof VerificationRefreshStatusSchema>

export const WalletBalanceSchema = z
  .looseObject({
    current: z.number().meta({ description: 'The total amount of funds in the account' }),
    iso_currency_code: z
      .string()
      .meta({ description: 'The ISO-4217 currency code of the balance' }),
  })
  .meta({ description: 'An object representing the e-wallet balance' })

export type WalletBalance = z.infer<typeof WalletBalanceSchema>

export const WalletNumbersSchema = z
  .looseObject({
    bacs: RecipientBACSSchema.exactOptional(),
    international: NumbersInternationalIBANSchema.exactOptional(),
  })
  .meta({ description: 'An object representing the e-wallet account numbers' })

export type WalletNumbers = z.infer<typeof WalletNumbersSchema>

export const WalletStatusSchema = z
  .enum(['UNKNOWN', 'ACTIVE', 'CLOSED'])
  .meta({
    description:
      'The status of the wallet.\n\n`UNKNOWN`: The wallet status is unknown.\n\n`ACTIVE`: The wallet is active and ready to send money to and receive money from.\n\n`CLOSED`: The wallet is closed. Any transactions made to or from this wallet will error.',
  })

export type WalletStatus = z.infer<typeof WalletStatusSchema>

export const WalletSchema = z
  .looseObject({
    balance: WalletBalanceSchema,
    numbers: WalletNumbersSchema,
    recipient_id: z
      .string()
      .meta({
        description: 'The ID of the recipient that corresponds to the e-wallet account numbers',
      })
      .exactOptional(),
    status: WalletStatusSchema,
    wallet_id: z.string().meta({ description: 'A unique ID identifying the e-wallet' }),
  })
  .meta({ description: 'An object representing the e-wallet' })

export type Wallet = z.infer<typeof WalletSchema>

export const WalletISOCurrencyCodeSchema = z
  .enum(['GBP', 'EUR'])
  .meta({ description: 'An ISO-4217 currency code, used with e-wallets and transactions.' })

export type WalletISOCurrencyCode = z.infer<typeof WalletISOCurrencyCodeSchema>

export const WalletCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    iso_currency_code: WalletISOCurrencyCodeSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'WalletCreateRequest defines the request schema for `/wallet/create`' })

export type WalletCreateRequest = z.infer<typeof WalletCreateRequestSchema>

export const WalletCreateResponseSchema = z
  .intersection(WalletSchema, z.object({ request_id: RequestIDSchema.exactOptional() }))
  .meta({ description: 'WalletCreateResponse defines the response schema for `/wallet/create`' })

export type WalletCreateResponse = z.infer<typeof WalletCreateResponseSchema>

export const WalletGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    wallet_id: z.string().min(1).meta({ description: 'The ID of the e-wallet' }),
  })
  .meta({ description: 'WalletGetRequest defines the request schema for `/wallet/get`' })

export type WalletGetRequest = z.infer<typeof WalletGetRequestSchema>

export const WalletGetResponseSchema = z
  .intersection(WalletSchema, z.object({ request_id: RequestIDSchema.exactOptional() }))
  .meta({ description: 'WalletGetResponse defines the response schema for `/wallet/get`' })

export type WalletGetResponse = z.infer<typeof WalletGetResponseSchema>

export const WalletListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(20)
      .default(10)
      .meta({ description: 'The number of e-wallets to fetch' })
      .exactOptional(),
    cursor: z
      .string()
      .max(256)
      .meta({
        description:
          'A base64 value representing the latest e-wallet that has already been requested. Set this to `next_cursor` received from the previous `/wallet/list` request. If provided, the response will only contain e-wallets created before that e-wallet. If omitted, the response will contain e-wallets starting from the most recent, and in descending order.',
      })
      .exactOptional(),
    iso_currency_code: WalletISOCurrencyCodeSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'WalletListRequest defines the request schema for `/wallet/list`' })

export type WalletListRequest = z.infer<typeof WalletListRequestSchema>

export const WalletListResponseSchema = z
  .looseObject({
    next_cursor: z
      .string()
      .meta({
        description:
          'Cursor used for fetching e-wallets created before the latest e-wallet provided in this response',
      })
      .exactOptional(),
    request_id: RequestIDSchema,
    wallets: z.array(WalletSchema).meta({ description: 'An array of e-wallets' }),
  })
  .meta({ description: 'WalletListResponse defines the response schema for `/wallet/list`' })

export type WalletListResponse = z.infer<typeof WalletListResponseSchema>

export const WalletTransactionAmountSchema = z
  .looseObject({
    iso_currency_code: WalletISOCurrencyCodeSchema,
    value: z
      .number()
      .min(1)
      .meta({
        description:
          'The amount of the transaction. Must contain at most two digits of precision e.g. `1.23`.',
      }),
  })
  .meta({ description: 'The amount and currency of a transaction' })

export type WalletTransactionAmount = z.infer<typeof WalletTransactionAmountSchema>

export const WalletTransactionCounterpartyBACSSchema = z
  .intersection(RecipientBACSSchema, z.any())
  .meta({ description: "The account number and sort code of the counterparty's account" })

export type WalletTransactionCounterpartyBACS = z.infer<
  typeof WalletTransactionCounterpartyBACSSchema
>

export const WalletTransactionCounterpartyInternationalSchema = z
  .looseObject({ iban: NumbersIBANSchema.exactOptional() })
  .nullable()
  .meta({ description: 'International Bank Account Number for a Wallet Transaction' })

export type WalletTransactionCounterpartyInternational = z.infer<
  typeof WalletTransactionCounterpartyInternationalSchema
>

export const WalletTransactionCounterpartyNumbersSchema = z
  .looseObject({
    bacs: WalletTransactionCounterpartyBACSSchema.exactOptional(),
    international: WalletTransactionCounterpartyInternationalSchema.exactOptional(),
  })
  .meta({
    description:
      "The counterparty's bank account numbers. Exactly one of IBAN or BACS data is required.",
  })

export type WalletTransactionCounterpartyNumbers = z.infer<
  typeof WalletTransactionCounterpartyNumbersSchema
>

export const WalletTransactionCounterpartySchema = z
  .looseObject({
    name: z.string().min(1).meta({ description: 'The name of the counterparty' }),
    numbers: WalletTransactionCounterpartyNumbersSchema,
  })
  .meta({ description: "An object representing the e-wallet transaction's counterparty" })

export type WalletTransactionCounterparty = z.infer<typeof WalletTransactionCounterpartySchema>

export const WalletTransactionSchema = z
  .looseObject({
    amount: WalletTransactionAmountSchema,
    counterparty: WalletTransactionCounterpartySchema,
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the transaction was created, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format.',
      }),
    last_status_update: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of the last time the `status` was updated, in IS0 8601 format',
      }),
    payment_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The payment id that this transaction is associated with, if any. This is present only for transaction types `PIS_PAY_IN` and `REFUND`.',
      })
      .exactOptional(),
    reference: z.string().meta({ description: 'A reference for the transaction' }),
    status: WalletTransactionStatusSchema,
    transaction_id: z.string().meta({ description: 'A unique ID identifying the transaction' }),
    type: z
      .enum(['BANK_TRANSFER', 'PAYOUT', 'PIS_PAY_IN', 'REFUND', 'FUNDS_SWEEP'])
      .meta({
        description:
          "The type of the transaction. The supported transaction types that are returned are:\n`BANK_TRANSFER:` a transaction which credits an e-wallet through an external bank transfer.\n\n`PAYOUT:` a transaction which debits an e-wallet by disbursing funds to a counterparty.\n\n`PIS_PAY_IN:` a payment which credits an e-wallet through Plaid's Payment Initiation Services (PIS) APIs. For more information see the [Payment Initiation endpoints](https://plaid.com/docs/api/products/payment-initiation/).\n\n`REFUND:` a transaction which debits an e-wallet by refunding a previously initiated payment made through Plaid's [PIS APIs](https://plaid.com/docs/api/products/payment-initiation/).\n\n`FUNDS_SWEEP`: an automated transaction which debits funds from an e-wallet to a designated client-owned account.",
      }),
    wallet_id: z
      .string()
      .meta({
        description:
          'The EMI (E-Money Institution) wallet that this payment is associated with, if any. This wallet is used as an intermediary account to enable Plaid to reconcile the settlement of funds for Payment Initiation requests.',
      }),
  })
  .meta({ description: 'The transaction details' })

export type WalletTransaction = z.infer<typeof WalletTransactionSchema>

export const WalletTransactionExecuteRequestSchema = z
  .object({
    amount: WalletTransactionAmountSchema,
    client_id: APIClientIDSchema.exactOptional(),
    counterparty: WalletTransactionCounterpartySchema,
    idempotency_key: WalletTransactionIdempotencyKeySchema,
    reference: z
      .string()
      .min(6)
      .max(18)
      .meta({
        description:
          'A reference for the transaction. This must be an alphanumeric string with 6 to 18 characters and must not contain any special characters or spaces.\nEnsure that the `reference` field is unique for each transaction.',
      }),
    secret: APISecretSchema.exactOptional(),
    wallet_id: z.string().min(1).meta({ description: 'The ID of the e-wallet to debit from' }),
  })
  .meta({
    description:
      'WalletTransactionExecuteRequest defines the request schema for `/wallet/transaction/execute`',
  })

export type WalletTransactionExecuteRequest = z.infer<typeof WalletTransactionExecuteRequestSchema>

export const WalletTransactionExecuteResponseSchema = z
  .looseObject({
    request_id: RequestIDSchema,
    status: WalletTransactionStatusSchema,
    transaction_id: z.string().meta({ description: 'A unique ID identifying the transaction' }),
  })
  .meta({
    description:
      'WalletTransactionExecuteResponse defines the response schema for `/wallet/transaction/execute`',
  })

export type WalletTransactionExecuteResponse = z.infer<
  typeof WalletTransactionExecuteResponseSchema
>

export const WalletTransactionGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    transaction_id: z.string().min(1).meta({ description: 'The ID of the transaction to fetch' }),
  })
  .meta({
    description:
      'WalletTransactionGetRequest defines the request schema for `/wallet/transaction/get`',
  })

export type WalletTransactionGetRequest = z.infer<typeof WalletTransactionGetRequestSchema>

export const WalletTransactionGetResponseSchema = z
  .intersection(WalletTransactionSchema, z.object({ request_id: RequestIDSchema.exactOptional() }))
  .meta({
    description:
      'WalletTransactionGetResponse defines the response schema for `/wallet/transaction/get`',
  })

export type WalletTransactionGetResponse = z.infer<typeof WalletTransactionGetResponseSchema>

export const WalletTransactionListRequestOptionsSchema = z
  .object({
    end_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
      })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format (YYYY-MM-DDThh:mm:ssZ) for filtering transactions, inclusive of the provided date.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Additional wallet transaction options' })

export type WalletTransactionListRequestOptions = z.infer<
  typeof WalletTransactionListRequestOptionsSchema
>

export const WalletTransactionListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(200)
      .default(10)
      .meta({ description: 'The number of transactions to fetch' })
      .exactOptional(),
    cursor: z
      .string()
      .max(256)
      .meta({
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      })
      .exactOptional(),
    options: WalletTransactionListRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    wallet_id: z
      .string()
      .min(1)
      .meta({ description: 'The ID of the e-wallet to fetch transactions from' }),
  })
  .meta({
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  })

export type WalletTransactionListRequest = z.infer<typeof WalletTransactionListRequestSchema>

export const WalletTransactionListResponseSchema = z
  .looseObject({
    next_cursor: z
      .string()
      .meta({
        description:
          'Cursor used for fetching transactions created before the latest transaction provided in this response',
      })
      .exactOptional(),
    request_id: RequestIDSchema,
    transactions: z
      .array(WalletTransactionSchema)
      .meta({
        description:
          'An array of transactions of an e-wallet, associated with the given `wallet_id`',
      }),
  })
  .meta({
    description:
      'WalletTransactionListResponse defines the response schema for `/wallet/transaction/list`',
  })

export type WalletTransactionListResponse = z.infer<typeof WalletTransactionListResponseSchema>

export const WalletTransactionStatusUpdateWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    new_status: WalletTransactionStatusSchema,
    old_status: WalletTransactionStatusSchema,
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp of the update, in [ISO 8601](https://wikipedia.org/wiki/ISO_8601) format, e.g. `"2017-09-14T14:42:19.350Z"`',
      }),
    transaction_id: z
      .string()
      .meta({ description: 'The `transaction_id` for the wallet transaction being updated' }),
    webhook_code: z.string().meta({ description: '`WALLET_TRANSACTION_STATUS_UPDATE`' }),
    webhook_type: z.string().meta({ description: '`WALLET`' }),
  })
  .meta({ description: 'Fired when the status of a wallet transaction has changed.' })

export type WalletTransactionStatusUpdateWebhook = z.infer<
  typeof WalletTransactionStatusUpdateWebhookSchema
>

export const WalletTransactionsListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    count: z
      .int()
      .min(1)
      .max(200)
      .default(10)
      .meta({ description: 'The number of transactions to fetch' })
      .exactOptional(),
    cursor: z
      .string()
      .max(256)
      .meta({
        description:
          'A base64 value representing the latest transaction that has already been requested. Set this to `next_cursor` received from the previous `/wallet/transaction/list` request. If provided, the response will only contain transactions created before that transaction. If omitted, the response will contain transactions starting from the most recent, and in descending order by the `created_at` time.',
      })
      .exactOptional(),
    options: WalletTransactionListRequestOptionsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    wallet_id: z
      .string()
      .min(1)
      .meta({ description: 'The ID of the e-wallet to fetch transactions from' }),
  })
  .meta({
    description:
      'WalletTransactionListRequest defines the request schema for `/wallet/transaction/list`',
  })

export type WalletTransactionsListRequest = z.infer<typeof WalletTransactionsListRequestSchema>

export const WatchlistScreeningEntityCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    search_terms: EntityWatchlistSearchTermsSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for creating an entity screening review' })

export type WatchlistScreeningEntityCreateRequest = z.infer<
  typeof WatchlistScreeningEntityCreateRequestSchema
>

export const WatchlistScreeningEntityCreateResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  })

export type WatchlistScreeningEntityCreateResponse = z.infer<
  typeof WatchlistScreeningEntityCreateResponseSchema
>

export const WatchlistScreeningEntityGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for fetching an entity watchlist screening' })

export type WatchlistScreeningEntityGetRequest = z.infer<
  typeof WatchlistScreeningEntityGetRequestSchema
>

export const WatchlistScreeningEntityGetResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  })

export type WatchlistScreeningEntityGetResponse = z.infer<
  typeof WatchlistScreeningEntityGetResponseSchema
>

export const WatchlistScreeningEntityHistoryListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing changes to entity watchlist screenings' })

export type WatchlistScreeningEntityHistoryListRequest = z.infer<
  typeof WatchlistScreeningEntityHistoryListRequestSchema
>

export const WatchlistScreeningEntityHistoryListResponseSchema = z
  .looseObject({
    entity_watchlist_screenings: z
      .array(EntityWatchlistScreeningSchema)
      .meta({ description: 'List of entity watchlist screening' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of entity watchlist screenings' })

export type WatchlistScreeningEntityHistoryListResponse = z.infer<
  typeof WatchlistScreeningEntityHistoryListResponseSchema
>

export const WatchlistScreeningEntityHitListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing hits for an entity watchlist screening' })

export type WatchlistScreeningEntityHitListRequest = z.infer<
  typeof WatchlistScreeningEntityHitListRequestSchema
>

export const WatchlistScreeningEntityHitListResponseSchema = z
  .looseObject({
    entity_watchlist_screening_hits: z
      .array(EntityWatchlistScreeningHitSchema)
      .meta({ description: 'List of entity watchlist screening hits' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of entity watchlist screening hits' })

export type WatchlistScreeningEntityHitListResponse = z.infer<
  typeof WatchlistScreeningEntityHitListResponseSchema
>

export const WatchlistScreeningEntityListRequestSchema = z
  .object({
    assignee: DashboardUserIDSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: APISecretSchema.exactOptional(),
    status: WatchlistScreeningStatusSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing entity watchlist screenings' })

export type WatchlistScreeningEntityListRequest = z.infer<
  typeof WatchlistScreeningEntityListRequestSchema
>

export const WatchlistScreeningEntityListResponseSchema = z
  .looseObject({
    entity_watchlist_screenings: z
      .array(EntityWatchlistScreeningSchema)
      .meta({ description: 'List of entity watchlist screening' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of entity watchlist screenings' })

export type WatchlistScreeningEntityListResponse = z.infer<
  typeof WatchlistScreeningEntityListResponseSchema
>

export const WatchlistScreeningEntityProgramGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    entity_watchlist_program_id: EntityWatchlistProgramIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for fetching an entity watchlist program' })

export type WatchlistScreeningEntityProgramGetRequest = z.infer<
  typeof WatchlistScreeningEntityProgramGetRequestSchema
>

export const WatchlistScreeningEntityProgramGetResponseSchema = z
  .looseObject({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: EntityWatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: z
      .boolean()
      .meta({
        description:
          'Indicator specifying whether the program is enabled and will perform daily rescans.',
        examples: [true],
      }),
    lists_enabled: z
      .array(EntityWatchlistCodeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Watchlists enabled for the associated program',
        examples: [['EU_CON']],
      }),
    name: EntityWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of entities.',
  })

export type WatchlistScreeningEntityProgramGetResponse = z.infer<
  typeof WatchlistScreeningEntityProgramGetResponseSchema
>

export const WatchlistScreeningEntityProgramListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing entity watchlist screening programs' })

export type WatchlistScreeningEntityProgramListRequest = z.infer<
  typeof WatchlistScreeningEntityProgramListRequestSchema
>

export const WatchlistScreeningEntityProgramListResponseSchema = z
  .looseObject({
    entity_watchlist_programs: z
      .array(EntityWatchlistProgramSchema)
      .meta({ description: 'List of entity watchlist screening programs' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of entity watchlist screening programs' })

export type WatchlistScreeningEntityProgramListResponse = z.infer<
  typeof WatchlistScreeningEntityProgramListResponseSchema
>

export const WatchlistScreeningEntityReviewCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    comment: ReviewCommentSchema.exactOptional(),
    confirmed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for creating a review for an entity screening' })

export type WatchlistScreeningEntityReviewCreateRequest = z.infer<
  typeof WatchlistScreeningEntityReviewCreateRequestSchema
>

export const WatchlistScreeningEntityReviewCreateResponseSchema = z
  .looseObject({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(EntityWatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    id: EntityWatchlistScreeningReviewIDSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'A review submitted by a team member for an entity watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  })

export type WatchlistScreeningEntityReviewCreateResponse = z.infer<
  typeof WatchlistScreeningEntityReviewCreateResponseSchema
>

export const WatchlistScreeningEntityReviewListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing reviews for an entity watchlist screening' })

export type WatchlistScreeningEntityReviewListRequest = z.infer<
  typeof WatchlistScreeningEntityReviewListRequestSchema
>

export const WatchlistScreeningEntityReviewListResponseSchema = z
  .looseObject({
    entity_watchlist_screening_reviews: z
      .array(EntityWatchlistScreeningReviewSchema)
      .meta({ description: 'List of entity watchlist screening reviews' }),
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
  })
  .meta({ description: 'Paginated list of entity watchlist screening reviews' })

export type WatchlistScreeningEntityReviewListResponse = z.infer<
  typeof WatchlistScreeningEntityReviewListResponseSchema
>

export const WatchlistScreeningEntityUpdateRequestResettableFieldSchema = z
  .literal('assignee')
  .meta({ description: 'The name of a field that can be reset back to null' })

export type WatchlistScreeningEntityUpdateRequestResettableField = z.infer<
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldSchema
>

export const WatchlistScreeningEntityUpdateRequestResettableFieldListSchema = z
  .array(WatchlistScreeningEntityUpdateRequestResettableFieldSchema)
  .nullable()
  .meta({ description: 'A list of fields to reset back to null' })

export type WatchlistScreeningEntityUpdateRequestResettableFieldList = z.infer<
  typeof WatchlistScreeningEntityUpdateRequestResettableFieldListSchema
>

export const WatchlistScreeningEntityUpdateRequestSchema = z
  .object({
    assignee: DashboardUserIDSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    entity_watchlist_screening_id: EntityWatchlistScreeningIDSchema,
    reset_fields: WatchlistScreeningEntityUpdateRequestResettableFieldListSchema.exactOptional(),
    search_terms: UpdateEntityScreeningRequestSearchTermsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    status: WatchlistScreeningStatusSchema.exactOptional(),
  })
  .meta({ description: 'Request input for editing an entity watchlist screening' })

export type WatchlistScreeningEntityUpdateRequest = z.infer<
  typeof WatchlistScreeningEntityUpdateRequestSchema
>

export const WatchlistScreeningEntityUpdateResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: EntityWatchlistScreeningIDSchema,
    request_id: RequestIDSchema,
    search_terms: EntityWatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The entity screening object allows you to represent an entity in your system, update its profile, and search for it on various watchlists. Note: Rejected entity screenings will not receive new hits, regardless of entity program configuration.',
  })

export type WatchlistScreeningEntityUpdateResponse = z.infer<
  typeof WatchlistScreeningEntityUpdateResponseSchema
>

export const WatchlistScreeningHitIDSchema = z
  .string()
  .meta({ description: 'ID of the associated screening hit.', examples: ['scrhit_52xR9LKo77r1Np'] })

export type WatchlistScreeningHitID = z.infer<typeof WatchlistScreeningHitIDSchema>

export const WatchlistScreeningHitSchema = z
  .object({
    analysis: ScreeningHitAnalysisSchema.exactOptional(),
    data: ScreeningHitDataSchema.exactOptional(),
    first_active: TimestampSchema,
    historical_since: TimestampNullableSchema,
    id: WatchlistScreeningHitIDSchema,
    inactive_since: TimestampNullableSchema,
    list_code: IndividualWatchlistCodeSchema,
    plaid_uid: InternalUIDSchema,
    review_status: WatchlistScreeningHitStatusSchema,
    source_uid: SourceUIDSchema,
  })
  .meta({
    description:
      'Data from a government watchlist or PEP list that has been attached to the screening.',
  })

export type WatchlistScreeningHit = z.infer<typeof WatchlistScreeningHitSchema>

export const WatchlistScreeningIndividualIDSchema = z
  .string()
  .meta({ description: 'ID of the associated screening.', examples: ['scr_52xR9LKo77r1Np'] })

export type WatchlistScreeningIndividualID = z.infer<typeof WatchlistScreeningIndividualIDSchema>

export const WatchlistScreeningSearchTermsSchema = z
  .object({
    country: GenericCountryCodeNullableSchema,
    date_of_birth: ISO8601DateNullableSchema,
    document_number: WatchlistScreeningDocumentValueNullableSchema,
    legal_name: WatchlistScreeningIndividualNameSchema,
    version: z
      .number()
      .meta({
        description:
          'The current version of the search terms. Starts at `1` and increments with each edit to `search_terms`.',
        examples: [1],
      }),
    watchlist_program_id: WatchlistProgramIDSchema,
  })
  .meta({ description: 'Search terms for creating an individual watchlist screening' })

export type WatchlistScreeningSearchTerms = z.infer<typeof WatchlistScreeningSearchTermsSchema>

export const WatchlistScreeningIndividualSchema = z
  .object({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  })

export type WatchlistScreeningIndividual = z.infer<typeof WatchlistScreeningIndividualSchema>

export const WatchlistScreeningRequestSearchTermsSchema = z
  .object({
    country: GenericCountryCodeSchema.exactOptional(),
    date_of_birth: ISO8601DateSchema.exactOptional(),
    document_number: WatchlistScreeningDocumentValueSchema.exactOptional(),
    legal_name: WatchlistScreeningIndividualNameSchema,
    watchlist_program_id: WatchlistProgramIDSchema,
  })
  .meta({ description: 'Search inputs for creating a watchlist screening' })

export type WatchlistScreeningRequestSearchTerms = z.infer<
  typeof WatchlistScreeningRequestSearchTermsSchema
>

export const WatchlistScreeningIndividualCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    search_terms: WatchlistScreeningRequestSearchTermsSchema,
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for creating an individual watchlist screening' })

export type WatchlistScreeningIndividualCreateRequest = z.infer<
  typeof WatchlistScreeningIndividualCreateRequestSchema
>

export const WatchlistScreeningIndividualCreateResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  })

export type WatchlistScreeningIndividualCreateResponse = z.infer<
  typeof WatchlistScreeningIndividualCreateResponseSchema
>

export const WatchlistScreeningIndividualGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({ description: 'Request input for fetching an individual watchlist screening' })

export type WatchlistScreeningIndividualGetRequest = z.infer<
  typeof WatchlistScreeningIndividualGetRequestSchema
>

export const WatchlistScreeningIndividualGetResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  })

export type WatchlistScreeningIndividualGetResponse = z.infer<
  typeof WatchlistScreeningIndividualGetResponseSchema
>

export const WatchlistScreeningIndividualHistoryListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({
    description: 'Request input for listing changes to watchlist screenings for individuals',
  })

export type WatchlistScreeningIndividualHistoryListRequest = z.infer<
  typeof WatchlistScreeningIndividualHistoryListRequestSchema
>

export const WatchlistScreeningIndividualHistoryListResponseSchema = z
  .looseObject({
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: z
      .array(WatchlistScreeningIndividualSchema)
      .meta({ description: 'List of individual watchlist screenings' }),
  })
  .meta({ description: 'Paginated list of individual watchlist screenings.' })

export type WatchlistScreeningIndividualHistoryListResponse = z.infer<
  typeof WatchlistScreeningIndividualHistoryListResponseSchema
>

export const WatchlistScreeningIndividualHitListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({ description: 'Request input for listing hits for an individual watchlist screening' })

export type WatchlistScreeningIndividualHitListRequest = z.infer<
  typeof WatchlistScreeningIndividualHitListRequestSchema
>

export const WatchlistScreeningIndividualHitListResponseSchema = z
  .looseObject({
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_hits: z
      .array(WatchlistScreeningHitSchema)
      .meta({ description: 'List of individual watchlist screening hits' }),
  })
  .meta({ description: 'Paginated list of individual watchlist screening hits' })

export type WatchlistScreeningIndividualHitListResponse = z.infer<
  typeof WatchlistScreeningIndividualHitListResponseSchema
>

export const WatchlistScreeningIndividualListRequestSchema = z
  .object({
    assignee: DashboardUserIDSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    status: WatchlistScreeningStatusSchema.exactOptional(),
    watchlist_program_id: WatchlistProgramIDSchema,
  })
  .meta({ description: 'Request input for listinging watchlist screenings for individuals' })

export type WatchlistScreeningIndividualListRequest = z.infer<
  typeof WatchlistScreeningIndividualListRequestSchema
>

export const WatchlistScreeningIndividualListResponseSchema = z
  .looseObject({
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screenings: z
      .array(WatchlistScreeningIndividualSchema)
      .meta({ description: 'List of individual watchlist screenings' }),
  })
  .meta({ description: 'Paginated list of individual watchlist screenings.' })

export type WatchlistScreeningIndividualListResponse = z.infer<
  typeof WatchlistScreeningIndividualListResponseSchema
>

export const WatchlistScreeningIndividualProgramGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    watchlist_program_id: WatchlistProgramIDSchema,
  })
  .meta({ description: 'Request input for fetching an individual watchlist program' })

export type WatchlistScreeningIndividualProgramGetRequest = z.infer<
  typeof WatchlistScreeningIndividualProgramGetRequestSchema
>

export const WatchlistScreeningIndividualProgramGetResponseSchema = z
  .looseObject({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    created_at: TimestampSchema,
    id: WatchlistProgramIDSchema,
    is_archived: ProgramArchivedSchema,
    is_rescanning_enabled: z
      .boolean()
      .meta({
        description:
          'Indicator specifying whether the program is enabled and will perform daily rescans.',
        examples: [true],
      }),
    lists_enabled: z
      .array(IndividualWatchlistCodeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Watchlists enabled for the associated program',
        examples: [['US_SDN']],
      }),
    name: IndividualWatchlistScreeningProgramNameSchema,
    name_sensitivity: ProgramNameSensitivitySchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'A program that configures the active lists, search parameters, and other behavior for initial and ongoing screening of individuals.',
  })

export type WatchlistScreeningIndividualProgramGetResponse = z.infer<
  typeof WatchlistScreeningIndividualProgramGetResponseSchema
>

export const WatchlistScreeningIndividualProgramListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({ description: 'Request input for listing watchlist screening programs for individuals' })

export type WatchlistScreeningIndividualProgramListRequest = z.infer<
  typeof WatchlistScreeningIndividualProgramListRequestSchema
>

export const WatchlistScreeningIndividualProgramListResponseSchema = z
  .looseObject({
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_programs: z
      .array(IndividualWatchlistProgramSchema)
      .meta({ description: 'List of individual watchlist screening programs' }),
  })
  .meta({ description: 'Paginated list of individual watchlist screening programs' })

export type WatchlistScreeningIndividualProgramListResponse = z.infer<
  typeof WatchlistScreeningIndividualProgramListResponseSchema
>

export const WatchlistScreeningIndividualReviewCreateRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    comment: ReviewCommentSchema.exactOptional(),
    confirmed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits to mark as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits to mark as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    secret: APISecretSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({ description: 'Request input for creating a screening review' })

export type WatchlistScreeningIndividualReviewCreateRequest = z.infer<
  typeof WatchlistScreeningIndividualReviewCreateRequestSchema
>

export const WatchlistScreeningReviewIDSchema = z
  .string()
  .meta({ description: 'ID of the associated review.', examples: ['rev_aCLNRxK3UVzn2r'] })

export type WatchlistScreeningReviewID = z.infer<typeof WatchlistScreeningReviewIDSchema>

export const WatchlistScreeningIndividualReviewCreateResponseSchema = z
  .looseObject({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    id: WatchlistScreeningReviewIDSchema,
    request_id: RequestIDSchema,
  })
  .meta({
    description:
      'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  })

export type WatchlistScreeningIndividualReviewCreateResponse = z.infer<
  typeof WatchlistScreeningIndividualReviewCreateResponseSchema
>

export const WatchlistScreeningIndividualReviewListRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    cursor: CursorSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({ description: 'Request input for listing reviews for an individual watchlist screening' })

export type WatchlistScreeningIndividualReviewListRequest = z.infer<
  typeof WatchlistScreeningIndividualReviewListRequestSchema
>

export const WatchlistScreeningReviewSchema = z
  .object({
    audit_trail: WatchlistScreeningAuditTrailSchema,
    comment: ReviewCommentSchema,
    confirmed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a true positive after thorough manual review. These hits will never recur or be updated once dismissed. In most cases, confirmed hits indicate that the customer should be rejected.',
      }),
    dismissed_hits: z
      .array(WatchlistScreeningHitIDSchema)
      .meta({
        description:
          'Hits marked as a false positive after thorough manual review. These hits will never recur or be updated once dismissed.',
      }),
    id: WatchlistScreeningReviewIDSchema,
  })
  .meta({
    description:
      'A review submitted by a team member for an individual watchlist screening. A review can be either a comment on the current screening state, actions taken\nagainst hits attached to the watchlist screening, or both.',
  })

export type WatchlistScreeningReview = z.infer<typeof WatchlistScreeningReviewSchema>

export const WatchlistScreeningIndividualReviewListResponseSchema = z
  .looseObject({
    next_cursor: CursorSchema,
    request_id: RequestIDSchema,
    watchlist_screening_reviews: z
      .array(WatchlistScreeningReviewSchema)
      .meta({ description: 'List of screening reviews' }),
  })
  .meta({ description: 'Paginated list of screening reviews' })

export type WatchlistScreeningIndividualReviewListResponse = z.infer<
  typeof WatchlistScreeningIndividualReviewListResponseSchema
>

export const WatchlistScreeningIndividualUpdateRequestResettableFieldSchema = z
  .literal('assignee')
  .meta({ description: 'The name of a field that can be reset back to null' })

export type WatchlistScreeningIndividualUpdateRequestResettableField = z.infer<
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldSchema
>

export const WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema = z
  .array(WatchlistScreeningIndividualUpdateRequestResettableFieldSchema)
  .nullable()
  .meta({ description: 'A list of fields to reset back to null' })

export type WatchlistScreeningIndividualUpdateRequestResettableFieldList = z.infer<
  typeof WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema
>

export const WatchlistScreeningIndividualUpdateRequestSchema = z
  .object({
    assignee: DashboardUserIDSchema.exactOptional(),
    client_id: APIClientIDSchema.exactOptional(),
    client_user_id: ClientUserIDSchema.exactOptional(),
    reset_fields:
      WatchlistScreeningIndividualUpdateRequestResettableFieldListSchema.exactOptional(),
    search_terms: UpdateIndividualScreeningRequestSearchTermsSchema.exactOptional(),
    secret: APISecretSchema.exactOptional(),
    status: WatchlistScreeningStatusSchema.exactOptional(),
    watchlist_screening_id: WatchlistScreeningIndividualIDSchema,
  })
  .meta({ description: 'Request input for editing an individual watchlist screening' })

export type WatchlistScreeningIndividualUpdateRequest = z.infer<
  typeof WatchlistScreeningIndividualUpdateRequestSchema
>

export const WatchlistScreeningIndividualUpdateResponseSchema = z
  .looseObject({
    assignee: DashboardUserIDNullableSchema,
    audit_trail: WatchlistScreeningAuditTrailSchema,
    client_user_id: ClientUserIDNullableSchema,
    id: WatchlistScreeningIndividualIDSchema,
    request_id: RequestIDSchema,
    search_terms: WatchlistScreeningSearchTermsSchema,
    status: WatchlistScreeningStatusSchema,
  })
  .meta({
    description:
      'The screening object allows you to represent a customer in your system, update their profile, and search for them on various watchlists. Note: Rejected customers will not receive new hits, regardless of program configuration.',
  })

export type WatchlistScreeningIndividualUpdateResponse = z.infer<
  typeof WatchlistScreeningIndividualUpdateResponseSchema
>

export const WebhookUpdateAcknowledgedWebhookSchema = z
  .looseObject({
    environment: WebhookEnvironmentValuesSchema,
    error: PlaidErrorSchema.exactOptional(),
    item_id: ItemIdSchema,
    new_webhook_url: z.string().meta({ description: 'The new webhook URL' }),
    webhook_code: z.string().meta({ description: '`WEBHOOK_UPDATE_ACKNOWLEDGED`' }),
    webhook_type: z.string().meta({ description: '`ITEM`' }),
  })
  .meta({
    description:
      "Fired when an Item's webhook is updated. This will be sent to the newly specified webhook.",
  })

export type WebhookUpdateAcknowledgedWebhook = z.infer<
  typeof WebhookUpdateAcknowledgedWebhookSchema
>

export const WebhookVerificationKeyGetRequestSchema = z
  .object({
    client_id: APIClientIDSchema.exactOptional(),
    key_id: z.string().meta({ description: 'The key ID ( `kid` ) from the JWT header.' }),
    secret: APISecretSchema.exactOptional(),
  })
  .meta({
    description:
      'WebhookVerificationKeyGetRequest defines the request schema for `/webhook_verification_key/get`',
  })

export type WebhookVerificationKeyGetRequest = z.infer<
  typeof WebhookVerificationKeyGetRequestSchema
>

export const WebhookVerificationKeyGetResponseSchema = z
  .looseObject({ key: JWKPublicKeySchema, request_id: RequestIDSchema })
  .meta({
    description:
      'WebhookVerificationKeyGetResponse defines the response schema for `/webhook_verification_key/get`',
  })

export type WebhookVerificationKeyGetResponse = z.infer<
  typeof WebhookVerificationKeyGetResponseSchema
>

export const ClientIdSecurityScheme = { in: 'header', name: 'PLAID-CLIENT-ID', type: 'apiKey' }
export const PlaidVersionSecurityScheme = { in: 'header', name: 'Plaid-Version', type: 'apiKey' }
export const SecretSecurityScheme = { in: 'header', name: 'PLAID-SECRET', type: 'apiKey' }

export const postAccountsBalanceGetHandler = defineHandler({
  json: AccountsBalanceGetRequestSchema,
  response: AccountsGetResponseSchema,
})

export const postAccountsGetHandler = defineHandler({
  json: AccountsGetRequestSchema,
  response: AccountsGetResponseSchema,
})

export const postApplicationGetHandler = defineHandler({
  json: ApplicationGetRequestSchema,
  response: ApplicationGetResponseSchema,
})

export const postAssetReportAuditCopyCreateHandler = defineHandler({
  json: AssetReportAuditCopyCreateRequestSchema,
  response: AssetReportAuditCopyCreateResponseSchema,
})

export const postAssetReportAuditCopyGetHandler = defineHandler({
  json: AssetReportAuditCopyGetRequestSchema,
  response: AssetReportGetResponseSchema,
})

export const postAssetReportAuditCopyRemoveHandler = defineHandler({
  json: AssetReportAuditCopyRemoveRequestSchema,
  response: AssetReportAuditCopyRemoveResponseSchema,
})

export const postAssetReportCreateHandler = defineHandler({
  json: AssetReportCreateRequestSchema,
  response: AssetReportCreateResponseSchema,
})

export const postAssetReportFilterHandler = defineHandler({
  json: AssetReportFilterRequestSchema,
  response: AssetReportFilterResponseSchema,
})

export const postAssetReportGetHandler = defineHandler({
  json: AssetReportGetRequestSchema,
  response: AssetReportGetResponseSchema,
})

export const postAssetReportPdfGetHandler = defineHandler({ json: AssetReportPDFGetRequestSchema })

export const postAssetReportRefreshHandler = defineHandler({
  json: AssetReportRefreshRequestSchema,
  response: AssetReportRefreshResponseSchema,
})

export const postAssetReportRemoveHandler = defineHandler({
  json: AssetReportRemoveRequestSchema,
  response: AssetReportRemoveResponseSchema,
})

export const postAuthGetHandler = defineHandler({
  json: AuthGetRequestSchema,
  response: AuthGetResponseSchema,
})

export const postBankTransferBalanceGetHandler = defineHandler({
  json: BankTransferBalanceGetRequestSchema,
  response: BankTransferBalanceGetResponseSchema,
})

export const postBankTransferCancelHandler = defineHandler({
  json: BankTransferCancelRequestSchema,
  response: BankTransferCancelResponseSchema,
})

export const postBankTransferCreateHandler = defineHandler({
  json: BankTransferCreateRequestSchema,
  response: BankTransferCreateResponseSchema,
})

export const postBankTransferEventListHandler = defineHandler({
  json: BankTransferEventListRequestSchema,
  response: BankTransferEventListResponseSchema,
})

export const postBankTransferEventSyncHandler = defineHandler({
  json: BankTransferEventSyncRequestSchema,
  response: BankTransferEventSyncResponseSchema,
})

export const postBankTransferGetHandler = defineHandler({
  json: BankTransferGetRequestSchema,
  response: BankTransferGetResponseSchema,
})

export const postBankTransferListHandler = defineHandler({
  json: BankTransferListRequestSchema,
  response: BankTransferListResponseSchema,
})

export const postBankTransferMigrateAccountHandler = defineHandler({
  json: BankTransferMigrateAccountRequestSchema,
  response: BankTransferMigrateAccountResponseSchema,
})

export const postBankTransferSweepGetHandler = defineHandler({
  json: BankTransferSweepGetRequestSchema,
  response: BankTransferSweepGetResponseSchema,
})

export const postBankTransferSweepListHandler = defineHandler({
  json: BankTransferSweepListRequestSchema,
  response: BankTransferSweepListResponseSchema,
})

export const postBetaCreditV1BankEmploymentGetHandler = defineHandler({
  json: CreditBankEmploymentGetRequestSchema,
  response: CreditBankEmploymentGetResponseSchema,
})

export const postBetaTransactionsRulesV1CreateHandler = defineHandler({
  json: TransactionsRulesCreateRequestSchema,
  response: TransactionsRulesCreateResponseSchema,
})

export const postBetaTransactionsRulesV1ListHandler = defineHandler({
  json: TransactionsRulesListRequestSchema,
  response: TransactionsRulesListResponseSchema,
})

export const postBetaTransactionsRulesV1RemoveHandler = defineHandler({
  json: TransactionsRulesRemoveRequestSchema,
  response: TransactionsRulesRemoveResponseSchema,
})

export const postBetaTransactionsV1EnhanceHandler = defineHandler({
  json: TransactionsEnhanceGetRequestSchema,
  response: TransactionsEnhanceGetResponseSchema,
})

export const postCategoriesGetHandler = defineHandler({
  json: CategoriesGetRequestSchema,
  response: CategoriesGetResponseSchema,
})

export const postCreditAssetReportFreddieMacGetHandler = defineHandler({
  json: AssetReportFreddieGetRequestSchema,
  response: AssetReportFreddieGetResponseSchema,
})

export const postCreditAuditCopyTokenCreateHandler = defineHandler({
  json: CreditAuditCopyTokenCreateRequestSchema,
  response: CreditAuditCopyTokenCreateResponseSchema,
})

export const postCreditAuditCopyTokenRemoveHandler = defineHandler({
  json: CreditAuditCopyTokenRemoveRequestSchema,
  response: CreditAuditCopyTokenRemoveResponseSchema,
})

export const postCreditAuditCopyTokenUpdateHandler = defineHandler({
  json: CreditAuditCopyTokenUpdateRequestSchema,
  response: CreditAuditCopyTokenUpdateResponseSchema,
})

export const postCreditBankIncomeGetHandler = defineHandler({
  json: CreditBankIncomeGetRequestSchema,
  response: CreditBankIncomeGetResponseSchema,
})

export const postCreditBankIncomePdfGetHandler = defineHandler({
  json: CreditBankIncomePDFGetRequestSchema,
})

export const postCreditBankIncomeRefreshHandler = defineHandler({
  json: CreditBankIncomeRefreshRequestSchema,
  response: CreditBankIncomeRefreshResponseSchema,
})

export const postCreditEmploymentGetHandler = defineHandler({
  json: CreditEmploymentGetRequestSchema,
  response: CreditEmploymentGetResponseSchema,
})

export const postCreditFreddieMacReportsGetHandler = defineHandler({
  json: CreditFreddieMacReportsGetRequestSchema,
  response: CreditFreddieMacReportsGetResponseSchema,
})

export const postCreditPayrollIncomeGetHandler = defineHandler({
  json: CreditPayrollIncomeGetRequestSchema,
  response: CreditPayrollIncomeGetResponseSchema,
})

export const postCreditPayrollIncomePrecheckHandler = defineHandler({
  json: CreditPayrollIncomePrecheckRequestSchema,
  response: CreditPayrollIncomePrecheckResponseSchema,
})

export const postCreditPayrollIncomeRefreshHandler = defineHandler({
  json: CreditPayrollIncomeRefreshRequestSchema,
  response: CreditPayrollIncomeRefreshResponseSchema,
})

export const postCreditRelayCreateHandler = defineHandler({
  json: CreditRelayCreateRequestSchema,
  response: CreditRelayCreateResponseSchema,
})

export const postCreditRelayGetHandler = defineHandler({
  json: CreditRelayGetRequestSchema,
  response: AssetReportGetResponseSchema,
})

export const postCreditRelayRefreshHandler = defineHandler({
  json: CreditRelayRefreshRequestSchema,
  response: CreditRelayRefreshResponseSchema,
})

export const postCreditRelayRemoveHandler = defineHandler({
  json: CreditRelayRemoveRequestSchema,
  response: CreditRelayRemoveResponseSchema,
})

export const postCreditSessionsGetHandler = defineHandler({
  json: CreditSessionsGetRequestSchema,
  response: CreditSessionsGetResponseSchema,
})

export const postDashboardUserGetHandler = defineHandler({
  json: DashboardUserGetRequestSchema,
  response: DashboardUserGetResponseSchema,
})

export const postDashboardUserListHandler = defineHandler({
  json: DashboardUserListRequestSchema,
  response: DashboardUserListResponseSchema,
})

export const postDepositSwitchAltCreateHandler = defineHandler({
  json: DepositSwitchAltCreateRequestSchema,
  response: DepositSwitchAltCreateResponseSchema,
})

export const postDepositSwitchCreateHandler = defineHandler({
  json: DepositSwitchCreateRequestSchema,
  response: DepositSwitchCreateResponseSchema,
})

export const postDepositSwitchGetHandler = defineHandler({
  json: DepositSwitchGetRequestSchema,
  response: DepositSwitchGetResponseSchema,
})

export const postDepositSwitchTokenCreateHandler = defineHandler({
  json: DepositSwitchTokenCreateRequestSchema,
  response: DepositSwitchTokenCreateResponseSchema,
})

export const postEmployersSearchHandler = defineHandler({
  json: EmployersSearchRequestSchema,
  response: EmployersSearchResponseSchema,
})

export const postEmploymentVerificationGetHandler = defineHandler({
  json: EmploymentVerificationGetRequestSchema,
  response: EmploymentVerificationGetResponseSchema,
})

export const postFdxNotificationsHandler = defineHandler({ json: FDXNotificationSchema })

export const postIdentityGetHandler = defineHandler({
  json: IdentityGetRequestSchema,
  response: IdentityGetResponseSchema,
})

export const postIdentityMatchHandler = defineHandler({
  json: IdentityMatchRequestSchema,
  response: IdentityMatchResponseSchema,
})

export const postIdentityVerificationCreateHandler = defineHandler({
  json: IdentityVerificationCreateRequestSchema,
  response: IdentityVerificationCreateResponseSchema,
})

export const postIdentityVerificationGetHandler = defineHandler({
  json: IdentityVerificationGetRequestSchema,
  response: IdentityVerificationGetResponseSchema,
})

export const postIdentityVerificationListHandler = defineHandler({
  json: IdentityVerificationListRequestSchema,
  response: IdentityVerificationListResponseSchema,
})

export const postIdentityVerificationRetryHandler = defineHandler({
  json: IdentityVerificationRetryRequestSchema,
  response: IdentityVerificationRetryResponseSchema,
})

export const postIncomeVerificationCreateHandler = defineHandler({
  json: IncomeVerificationCreateRequestSchema,
  response: IncomeVerificationCreateResponseSchema,
})

export const postIncomeVerificationDocumentsDownloadHandler = defineHandler({
  json: IncomeVerificationDocumentsDownloadRequestSchema,
})

export const postIncomeVerificationPaystubsGetHandler = defineHandler({
  json: IncomeVerificationPaystubsGetRequestSchema,
  response: IncomeVerificationPaystubsGetResponseSchema,
})

export const postIncomeVerificationPrecheckHandler = defineHandler({
  json: IncomeVerificationPrecheckRequestSchema,
  response: IncomeVerificationPrecheckResponseSchema,
})

export const postIncomeVerificationTaxformsGetHandler = defineHandler({
  json: IncomeVerificationTaxformsGetRequestSchema,
  response: IncomeVerificationTaxformsGetResponseSchema,
})

export const postInstitutionsGetHandler = defineHandler({
  json: InstitutionsGetRequestSchema,
  response: InstitutionsGetResponseSchema,
})

export const postInstitutionsGetByIdHandler = defineHandler({
  json: InstitutionsGetByIdRequestSchema,
  response: InstitutionsGetByIdResponseSchema,
})

export const postInstitutionsSearchHandler = defineHandler({
  json: InstitutionsSearchRequestSchema,
  response: InstitutionsSearchResponseSchema,
})

export const postInvestmentsHoldingsGetHandler = defineHandler({
  json: InvestmentsHoldingsGetRequestSchema,
  response: InvestmentsHoldingsGetResponseSchema,
})

export const postInvestmentsTransactionsGetHandler = defineHandler({
  json: InvestmentsTransactionsGetRequestSchema,
  response: InvestmentsTransactionsGetResponseSchema,
})

export const postItemAccessTokenInvalidateHandler = defineHandler({
  json: ItemAccessTokenInvalidateRequestSchema,
  response: ItemAccessTokenInvalidateResponseSchema,
})

export const postItemActivityListHandler = defineHandler({
  json: ItemActivityListRequestSchema,
  response: ItemActivityListResponseSchema,
})

export const postItemApplicationListHandler = defineHandler({
  json: ItemApplicationListRequestSchema,
  response: ItemApplicationListResponseSchema,
})

export const postItemApplicationScopesUpdateHandler = defineHandler({
  json: ItemApplicationScopesUpdateRequestSchema,
  response: ItemApplicationScopesUpdateResponseSchema,
})

export const postItemGetHandler = defineHandler({
  json: ItemGetRequestSchema,
  response: ItemGetResponseSchema,
})

export const postItemImportHandler = defineHandler({
  json: ItemImportRequestSchema,
  response: ItemImportResponseSchema,
})

export const postItemPublicTokenCreateHandler = defineHandler({
  json: ItemPublicTokenCreateRequestSchema,
  response: ItemPublicTokenCreateResponseSchema,
})

export const postItemPublicTokenExchangeHandler = defineHandler({
  json: ItemPublicTokenExchangeRequestSchema,
  response: ItemPublicTokenExchangeResponseSchema,
})

export const postItemRemoveHandler = defineHandler({
  json: ItemRemoveRequestSchema,
  response: ItemRemoveResponseSchema,
})

export const postItemWebhookUpdateHandler = defineHandler({
  json: ItemWebhookUpdateRequestSchema,
  response: ItemWebhookUpdateResponseSchema,
})

export const postLiabilitiesGetHandler = defineHandler({
  json: LiabilitiesGetRequestSchema,
  response: LiabilitiesGetResponseSchema,
})

export const postLinkOauthCorrelationIdExchangeHandler = defineHandler({
  json: LinkOAuthCorrelationIdExchangeRequestSchema,
  response: LinkOAuthCorrelationIdExchangeResponseSchema,
})

export const postLinkTokenCreateHandler = defineHandler({
  json: LinkTokenCreateRequestSchema,
  response: LinkTokenCreateResponseSchema,
})

export const postLinkTokenGetHandler = defineHandler({
  json: LinkTokenGetRequestSchema,
  response: LinkTokenGetResponseSchema,
})

export const postLinkDeliveryCreateHandler = defineHandler({
  json: LinkDeliveryCreateRequestSchema,
  response: LinkDeliveryCreateResponseSchema,
})

export const postLinkDeliveryGetHandler = defineHandler({
  json: LinkDeliveryGetRequestSchema,
  response: LinkDeliveryGetResponseSchema,
})

export const postPartnerCustomerCreateHandler = defineHandler({
  json: PartnerCustomerCreateRequestSchema,
  response: PartnerCustomerCreateResponseSchema,
})

export const postPartnerCustomerEnableHandler = defineHandler({
  json: PartnerCustomerEnableRequestSchema,
  response: PartnerCustomerEnableResponseSchema,
})

export const postPartnerCustomerGetHandler = defineHandler({
  json: PartnerCustomerGetRequestSchema,
  response: PartnerCustomerGetResponseSchema,
})

export const postPartnerCustomerOauthInstitutionsGetHandler = defineHandler({
  json: PartnerCustomerOAuthInstitutionsGetRequestSchema,
  response: PartnerCustomerOAuthInstitutionsGetResponseSchema,
})

export const postPartnerCustomerRemoveHandler = defineHandler({
  json: PartnerCustomerRemoveRequestSchema,
  response: PartnerCustomerRemoveResponseSchema,
})

export const postPaymentInitiationConsentCreateHandler = defineHandler({
  json: PaymentInitiationConsentCreateRequestSchema,
  response: PaymentInitiationConsentCreateResponseSchema,
})

export const postPaymentInitiationConsentGetHandler = defineHandler({
  json: PaymentInitiationConsentGetRequestSchema,
  response: PaymentInitiationConsentGetResponseSchema,
})

export const postPaymentInitiationConsentPaymentExecuteHandler = defineHandler({
  json: PaymentInitiationConsentPaymentExecuteRequestSchema,
  response: PaymentInitiationConsentPaymentExecuteResponseSchema,
})

export const postPaymentInitiationConsentRevokeHandler = defineHandler({
  json: PaymentInitiationConsentRevokeRequestSchema,
  response: PaymentInitiationConsentRevokeResponseSchema,
})

export const postPaymentInitiationPaymentCreateHandler = defineHandler({
  json: PaymentInitiationPaymentCreateRequestSchema,
  response: PaymentInitiationPaymentCreateResponseSchema,
})

export const postPaymentInitiationPaymentGetHandler = defineHandler({
  json: PaymentInitiationPaymentGetRequestSchema,
  response: PaymentInitiationPaymentGetResponseSchema,
})

export const postPaymentInitiationPaymentListHandler = defineHandler({
  json: PaymentInitiationPaymentListRequestSchema,
  response: PaymentInitiationPaymentListResponseSchema,
})

export const postPaymentInitiationPaymentReverseHandler = defineHandler({
  json: PaymentInitiationPaymentReverseRequestSchema,
  response: PaymentInitiationPaymentReverseResponseSchema,
})

export const postPaymentInitiationPaymentTokenCreateHandler = defineHandler({
  json: PaymentInitiationPaymentTokenCreateRequestSchema,
  response: PaymentInitiationPaymentTokenCreateResponseSchema,
})

export const postPaymentInitiationRecipientCreateHandler = defineHandler({
  json: PaymentInitiationRecipientCreateRequestSchema,
  response: PaymentInitiationRecipientCreateResponseSchema,
})

export const postPaymentInitiationRecipientGetHandler = defineHandler({
  json: PaymentInitiationRecipientGetRequestSchema,
  response: PaymentInitiationRecipientGetResponseSchema,
})

export const postPaymentInitiationRecipientListHandler = defineHandler({
  json: PaymentInitiationRecipientListRequestSchema,
  response: PaymentInitiationRecipientListResponseSchema,
})

export const postPaymentProfileCreateHandler = defineHandler({
  json: PaymentProfileCreateRequestSchema,
  response: PaymentProfileCreateResponseSchema,
})

export const postPaymentProfileGetHandler = defineHandler({
  json: PaymentProfileGetRequestSchema,
  response: PaymentProfileGetResponseSchema,
})

export const postPaymentProfileRemoveHandler = defineHandler({
  json: PaymentProfileRemoveRequestSchema,
  response: PaymentProfileRemoveResponseSchema,
})

export const postProcessorApexProcessorTokenCreateHandler = defineHandler({
  json: ProcessorApexProcessorTokenCreateRequestSchema,
  response: ProcessorTokenCreateResponseSchema,
})

export const postProcessorAuthGetHandler = defineHandler({
  json: ProcessorAuthGetRequestSchema,
  response: ProcessorAuthGetResponseSchema,
})

export const postProcessorBalanceGetHandler = defineHandler({
  json: ProcessorBalanceGetRequestSchema,
  response: ProcessorBalanceGetResponseSchema,
})

export const postProcessorBankTransferCreateHandler = defineHandler({
  json: ProcessorBankTransferCreateRequestSchema,
  response: ProcessorBankTransferCreateResponseSchema,
})

export const postProcessorIdentityGetHandler = defineHandler({
  json: ProcessorIdentityGetRequestSchema,
  response: ProcessorIdentityGetResponseSchema,
})

export const postProcessorSignalDecisionReportHandler = defineHandler({
  json: ProcessorSignalDecisionReportRequestSchema,
  response: ProcessorSignalDecisionReportResponseSchema,
})

export const postProcessorSignalEvaluateHandler = defineHandler({
  json: ProcessorSignalEvaluateRequestSchema,
  response: ProcessorSignalEvaluateResponseSchema,
})

export const postProcessorSignalReturnReportHandler = defineHandler({
  json: ProcessorSignalReturnReportRequestSchema,
  response: ProcessorSignalReturnReportResponseSchema,
})

export const postProcessorStripeBankAccountTokenCreateHandler = defineHandler({
  json: ProcessorStripeBankAccountTokenCreateRequestSchema,
  response: ProcessorStripeBankAccountTokenCreateResponseSchema,
})

export const postProcessorTokenCreateHandler = defineHandler({
  json: ProcessorTokenCreateRequestSchema,
  response: ProcessorTokenCreateResponseSchema,
})

export const postSandboxBankTransferFireWebhookHandler = defineHandler({
  json: SandboxBankTransferFireWebhookRequestSchema,
  response: SandboxBankTransferFireWebhookResponseSchema,
})

export const postSandboxBankTransferSimulateHandler = defineHandler({
  json: SandboxBankTransferSimulateRequestSchema,
  response: SandboxBankTransferSimulateResponseSchema,
})

export const postSandboxIncomeFireWebhookHandler = defineHandler({
  json: SandboxIncomeFireWebhookRequestSchema,
  response: SandboxIncomeFireWebhookResponseSchema,
})

export const postSandboxItemFireWebhookHandler = defineHandler({
  json: SandboxItemFireWebhookRequestSchema,
  response: SandboxItemFireWebhookResponseSchema,
})

export const postSandboxItemResetLoginHandler = defineHandler({
  json: SandboxItemResetLoginRequestSchema,
  response: SandboxItemResetLoginResponseSchema,
})

export const postSandboxItemSetVerificationStatusHandler = defineHandler({
  json: SandboxItemSetVerificationStatusRequestSchema,
  response: SandboxItemSetVerificationStatusResponseSchema,
})

export const postSandboxOauthSelectAccountsHandler = defineHandler({
  json: SandboxOauthSelectAccountsRequestSchema,
  response: SandboxOauthSelectAccountsResponseSchema,
})

export const postSandboxPaymentProfileResetLoginHandler = defineHandler({
  json: SandboxPaymentProfileResetLoginRequestSchema,
  response: SandboxPaymentProfileResetLoginResponseSchema,
})

export const postSandboxProcessorTokenCreateHandler = defineHandler({
  json: SandboxProcessorTokenCreateRequestSchema,
  response: SandboxProcessorTokenCreateResponseSchema,
})

export const postSandboxPublicTokenCreateHandler = defineHandler({
  json: SandboxPublicTokenCreateRequestSchema,
  response: SandboxPublicTokenCreateResponseSchema,
})

export const postSandboxTransferFireWebhookHandler = defineHandler({
  json: SandboxTransferFireWebhookRequestSchema,
  response: SandboxTransferFireWebhookResponseSchema,
})

export const postSandboxTransferRepaymentSimulateHandler = defineHandler({
  json: SandboxTransferRepaymentSimulateRequestSchema,
  response: SandboxTransferRepaymentSimulateResponseSchema,
})

export const postSandboxTransferSimulateHandler = defineHandler({
  json: SandboxTransferSimulateRequestSchema,
  response: SandboxTransferSimulateResponseSchema,
})

export const postSandboxTransferSweepSimulateHandler = defineHandler({
  json: SandboxTransferSweepSimulateRequestSchema,
  response: SandboxTransferSweepSimulateResponseSchema,
})

export const postSandboxTransferTestClockAdvanceHandler = defineHandler({
  json: SandboxTransferTestClockAdvanceRequestSchema,
  response: SandboxTransferTestClockAdvanceResponseSchema,
})

export const postSandboxTransferTestClockCreateHandler = defineHandler({
  json: SandboxTransferTestClockCreateRequestSchema,
  response: SandboxTransferTestClockCreateResponseSchema,
})

export const postSandboxTransferTestClockGetHandler = defineHandler({
  json: SandboxTransferTestClockGetRequestSchema,
  response: SandboxTransferTestClockGetResponseSchema,
})

export const postSandboxTransferTestClockListHandler = defineHandler({
  json: SandboxTransferTestClockListRequestSchema,
  response: SandboxTransferTestClockListResponseSchema,
})

export const postSignalDecisionReportHandler = defineHandler({
  json: SignalDecisionReportRequestSchema,
  response: SignalDecisionReportResponseSchema,
})

export const postSignalEvaluateHandler = defineHandler({
  json: SignalEvaluateRequestSchema,
  response: SignalEvaluateResponseSchema,
})

export const postSignalPrepareHandler = defineHandler({
  json: SignalPrepareRequestSchema,
  response: SignalPrepareResponseSchema,
})

export const postSignalReturnReportHandler = defineHandler({
  json: SignalReturnReportRequestSchema,
  response: SignalReturnReportResponseSchema,
})

export const postTransactionsEnrichHandler = defineHandler({
  json: TransactionsEnrichGetRequestSchema,
  response: TransactionsEnrichGetResponseSchema,
})

export const postTransactionsGetHandler = defineHandler({
  json: TransactionsGetRequestSchema,
  response: TransactionsGetResponseSchema,
})

export const postTransactionsRecurringGetHandler = defineHandler({
  json: TransactionsRecurringGetRequestSchema,
  response: TransactionsRecurringGetResponseSchema,
})

export const postTransactionsRefreshHandler = defineHandler({
  json: TransactionsRefreshRequestSchema,
  response: TransactionsRefreshResponseSchema,
})

export const postTransactionsSyncHandler = defineHandler({
  json: TransactionsSyncRequestSchema,
  response: TransactionsSyncResponseSchema,
})

export const postTransferAuthorizationCreateHandler = defineHandler({
  json: TransferAuthorizationCreateRequestSchema,
  response: TransferAuthorizationCreateResponseSchema,
})

export const postTransferCancelHandler = defineHandler({
  json: TransferCancelRequestSchema,
  response: TransferCancelResponseSchema,
})

export const postTransferCapabilitiesGetHandler = defineHandler({
  json: TransferCapabilitiesGetRequestSchema,
  response: TransferCapabilitiesGetResponseSchema,
})

export const postTransferCreateHandler = defineHandler({
  json: TransferCreateRequestSchema,
  response: TransferCreateResponseSchema,
})

export const postTransferEventListHandler = defineHandler({
  json: TransferEventListRequestSchema,
  response: TransferEventListResponseSchema,
})

export const postTransferEventSyncHandler = defineHandler({
  json: TransferEventSyncRequestSchema,
  response: TransferEventSyncResponseSchema,
})

export const postTransferGetHandler = defineHandler({
  json: TransferGetRequestSchema,
  response: TransferGetResponseSchema,
})

export const postTransferIntentCreateHandler = defineHandler({
  json: TransferIntentCreateRequestSchema,
  response: TransferIntentCreateResponseSchema,
})

export const postTransferIntentGetHandler = defineHandler({
  json: TransferIntentGetRequestSchema,
  response: TransferIntentGetResponseSchema,
})

export const postTransferListHandler = defineHandler({
  json: TransferListRequestSchema,
  response: TransferListResponseSchema,
})

export const postTransferMigrateAccountHandler = defineHandler({
  json: TransferMigrateAccountRequestSchema,
  response: TransferMigrateAccountResponseSchema,
})

export const postTransferOriginatorCreateHandler = defineHandler({
  json: TransferOriginatorCreateRequestSchema,
  response: TransferOriginatorCreateResponseSchema,
})

export const postTransferOriginatorGetHandler = defineHandler({
  json: TransferOriginatorGetRequestSchema,
  response: TransferOriginatorGetResponseSchema,
})

export const postTransferOriginatorListHandler = defineHandler({
  json: TransferOriginatorListRequestSchema,
  response: TransferOriginatorListResponseSchema,
})

export const postTransferQuestionnaireCreateHandler = defineHandler({
  json: TransferQuestionnaireCreateRequestSchema,
  response: TransferQuestionnaireCreateResponseSchema,
})

export const postTransferRecurringCancelHandler = defineHandler({
  json: TransferRecurringCancelRequestSchema,
  response: TransferRecurringCancelResponseSchema,
})

export const postTransferRecurringCreateHandler = defineHandler({
  json: TransferRecurringCreateRequestSchema,
  response: TransferRecurringCreateResponseSchema,
})

export const postTransferRecurringGetHandler = defineHandler({
  json: TransferRecurringGetRequestSchema,
  response: TransferRecurringGetResponseSchema,
})

export const postTransferRecurringListHandler = defineHandler({
  json: TransferRecurringListRequestSchema,
  response: TransferRecurringListResponseSchema,
})

export const postTransferRefundCancelHandler = defineHandler({
  json: TransferRefundCancelRequestSchema,
  response: TransferRefundCancelResponseSchema,
})

export const postTransferRefundCreateHandler = defineHandler({
  json: TransferRefundCreateRequestSchema,
  response: TransferRefundCreateResponseSchema,
})

export const postTransferRefundGetHandler = defineHandler({
  json: TransferRefundGetRequestSchema,
  response: TransferRefundGetResponseSchema,
})

export const postTransferRepaymentListHandler = defineHandler({
  json: TransferRepaymentListRequestSchema,
  response: TransferRepaymentListResponseSchema,
})

export const postTransferRepaymentReturnListHandler = defineHandler({
  json: TransferRepaymentReturnListRequestSchema,
  response: TransferRepaymentReturnListResponseSchema,
})

export const postTransferSweepGetHandler = defineHandler({
  json: TransferSweepGetRequestSchema,
  response: TransferSweepGetResponseSchema,
})

export const postTransferSweepListHandler = defineHandler({
  json: TransferSweepListRequestSchema,
  response: TransferSweepListResponseSchema,
})

export const postUserCreateHandler = defineHandler({
  json: UserCreateRequestSchema,
  response: UserCreateResponseSchema,
})

export const postWalletCreateHandler = defineHandler({
  json: WalletCreateRequestSchema,
  response: WalletCreateResponseSchema,
})

export const postWalletGetHandler = defineHandler({
  json: WalletGetRequestSchema,
  response: WalletGetResponseSchema,
})

export const postWalletListHandler = defineHandler({
  json: WalletListRequestSchema,
  response: WalletListResponseSchema,
})

export const postWalletTransactionExecuteHandler = defineHandler({
  json: WalletTransactionExecuteRequestSchema,
  response: WalletTransactionExecuteResponseSchema,
})

export const postWalletTransactionGetHandler = defineHandler({
  json: WalletTransactionGetRequestSchema,
  response: WalletTransactionGetResponseSchema,
})

export const postWalletTransactionListHandler = defineHandler({
  json: WalletTransactionListRequestSchema,
  response: WalletTransactionListResponseSchema,
})

export const postWatchlistScreeningEntityCreateHandler = defineHandler({
  json: WatchlistScreeningEntityCreateRequestSchema,
  response: WatchlistScreeningEntityCreateResponseSchema,
})

export const postWatchlistScreeningEntityGetHandler = defineHandler({
  json: WatchlistScreeningEntityGetRequestSchema,
  response: WatchlistScreeningEntityGetResponseSchema,
})

export const postWatchlistScreeningEntityHistoryListHandler = defineHandler({
  json: WatchlistScreeningEntityHistoryListRequestSchema,
  response: WatchlistScreeningEntityHistoryListResponseSchema,
})

export const postWatchlistScreeningEntityHitListHandler = defineHandler({
  json: WatchlistScreeningEntityHitListRequestSchema,
  response: WatchlistScreeningEntityHitListResponseSchema,
})

export const postWatchlistScreeningEntityListHandler = defineHandler({
  json: WatchlistScreeningEntityListRequestSchema,
  response: WatchlistScreeningEntityListResponseSchema,
})

export const postWatchlistScreeningEntityProgramGetHandler = defineHandler({
  json: WatchlistScreeningEntityProgramGetRequestSchema,
  response: WatchlistScreeningEntityProgramGetResponseSchema,
})

export const postWatchlistScreeningEntityProgramListHandler = defineHandler({
  json: WatchlistScreeningEntityProgramListRequestSchema,
  response: WatchlistScreeningEntityProgramListResponseSchema,
})

export const postWatchlistScreeningEntityReviewCreateHandler = defineHandler({
  json: WatchlistScreeningEntityReviewCreateRequestSchema,
  response: WatchlistScreeningEntityReviewCreateResponseSchema,
})

export const postWatchlistScreeningEntityReviewListHandler = defineHandler({
  json: WatchlistScreeningEntityReviewListRequestSchema,
  response: WatchlistScreeningEntityReviewListResponseSchema,
})

export const postWatchlistScreeningEntityUpdateHandler = defineHandler({
  json: WatchlistScreeningEntityUpdateRequestSchema,
  response: WatchlistScreeningEntityUpdateResponseSchema,
})

export const postWatchlistScreeningIndividualCreateHandler = defineHandler({
  json: WatchlistScreeningIndividualCreateRequestSchema,
  response: WatchlistScreeningIndividualCreateResponseSchema,
})

export const postWatchlistScreeningIndividualGetHandler = defineHandler({
  json: WatchlistScreeningIndividualGetRequestSchema,
  response: WatchlistScreeningIndividualGetResponseSchema,
})

export const postWatchlistScreeningIndividualHistoryListHandler = defineHandler({
  json: WatchlistScreeningIndividualHistoryListRequestSchema,
  response: WatchlistScreeningIndividualHistoryListResponseSchema,
})

export const postWatchlistScreeningIndividualHitListHandler = defineHandler({
  json: WatchlistScreeningIndividualHitListRequestSchema,
  response: WatchlistScreeningIndividualHitListResponseSchema,
})

export const postWatchlistScreeningIndividualListHandler = defineHandler({
  json: WatchlistScreeningIndividualListRequestSchema,
  response: WatchlistScreeningIndividualListResponseSchema,
})

export const postWatchlistScreeningIndividualProgramGetHandler = defineHandler({
  json: WatchlistScreeningIndividualProgramGetRequestSchema,
  response: WatchlistScreeningIndividualProgramGetResponseSchema,
})

export const postWatchlistScreeningIndividualProgramListHandler = defineHandler({
  json: WatchlistScreeningIndividualProgramListRequestSchema,
  response: WatchlistScreeningIndividualProgramListResponseSchema,
})

export const postWatchlistScreeningIndividualReviewCreateHandler = defineHandler({
  json: WatchlistScreeningIndividualReviewCreateRequestSchema,
  response: WatchlistScreeningIndividualReviewCreateResponseSchema,
})

export const postWatchlistScreeningIndividualReviewListHandler = defineHandler({
  json: WatchlistScreeningIndividualReviewListRequestSchema,
  response: WatchlistScreeningIndividualReviewListResponseSchema,
})

export const postWatchlistScreeningIndividualUpdateHandler = defineHandler({
  json: WatchlistScreeningIndividualUpdateRequestSchema,
  response: WatchlistScreeningIndividualUpdateResponseSchema,
})

export const postWebhookVerificationKeyGetHandler = defineHandler({
  json: WebhookVerificationKeyGetRequestSchema,
  response: WebhookVerificationKeyGetResponseSchema,
})
