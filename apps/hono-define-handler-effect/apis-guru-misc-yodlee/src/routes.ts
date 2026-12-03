import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessTokensSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
    }),
  ),
})

export type AccessTokens = Schema.Schema.Type<typeof AccessTokensSchema>

export const MoneySchema = Schema.Struct({
  amount: Schema.Number,
  currency: Schema.Literals([
    'AUD',
    'BRL',
    'CAD',
    'EUR',
    'GBP',
    'HKD',
    'IDR',
    'INR',
    'JPY',
    'NZD',
    'SGD',
    'USD',
    'ZAR',
    'CNY',
    'VND',
    'MYR',
    'CHF',
  ]),
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const AccountAddressSchema = Schema.Struct({
  address1: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.String),
  address3: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  sourceType: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  street: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'HOME',
      'BUSINESS',
      'POBOX',
      'RETAIL',
      'OFFICE',
      'SMALL_BUSINESS',
      'COMMUNICATION',
      'PERMANENT',
      'STATEMENT_ADDRESS',
      'PAYMENT',
      'PAYOFF',
      'UNKNOWN',
    ]),
  ),
  zip: Schema.optionalKey(Schema.String),
})

export type AccountAddress = Schema.Schema.Type<typeof AccountAddressSchema>

export const AutoRefreshSchema = Schema.Struct({
  additionalStatus: Schema.optionalKey(
    Schema.Literals([
      'SCHEDULED',
      'TEMP_ERROR',
      'SITE_BLOCKING',
      'SITE_NOT_SUPPORTED',
      'REAL_TIME_MFA_REQUIRED',
      'USER_ACTION_REQUIRED',
      'UNSUBSCRIBED',
      'MANUAL_ACCOUNT',
    ]).annotate({
      description:
        'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  asOfDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ENABLED', 'DISABLED']).annotate({
      description:
        'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type AutoRefresh = Schema.Schema.Type<typeof AutoRefreshSchema>

export const BankTransferCodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE']).annotate({
      description:
        'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
    }),
  ),
})

export type BankTransferCode = Schema.Schema.Type<typeof BankTransferCodeSchema>

export const CoverageAmountSchema = Schema.Struct({
  cover: Schema.optionalKey(MoneySchema),
  limitType: Schema.optionalKey(
    Schema.Literals(['IN_NETWORK', 'OUT_NETWORK']).annotate({
      description:
        'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  met: Schema.optionalKey(MoneySchema),
  type: Schema.optionalKey(
    Schema.Literals([
      'DEDUCTIBLE',
      'OUT_OF_POCKET',
      'ANNUAL_BENEFIT',
      'MAX_BENEFIT',
      'COVERAGE_AMOUNT',
      'MONTHLY_BENEFIT',
      'OTHER',
    ]).annotate({
      description:
        'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  unitType: Schema.optionalKey(
    Schema.Literals(['PER_FAMILY', 'PER_MEMBER']).annotate({
      description:
        'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
})

export type CoverageAmount = Schema.Schema.Type<typeof CoverageAmountSchema>

export const CoverageSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Array(CoverageAmountSchema).annotate({
      description:
        'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  planType: Schema.optionalKey(
    Schema.Literals(['PPO', 'HMO', 'UNKNOWN']).annotate({
      description:
        'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'VISION',
      'DENTAL',
      'MEDICAL',
      'HEALTH',
      'DEATH_COVER',
      'TOTAL_PERMANENT_DISABILITY',
      'ACCIDENTAL_DEATH_COVER',
      'INCOME_PROTECTION',
      'DEATH_TOTAL_PERMANENT_DISABILITY',
      'OTHER',
    ]).annotate({
      description:
        'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
})

export type Coverage = Schema.Schema.Type<typeof CoverageSchema>

export const AccountDatasetSchema = Schema.Struct({
  additionalStatus: Schema.optionalKey(
    Schema.Literals([
      'LOGIN_IN_PROGRESS',
      'DATA_RETRIEVAL_IN_PROGRESS',
      'ACCT_SUMMARY_RECEIVED',
      'AVAILABLE_DATA_RETRIEVED',
      'PARTIAL_DATA_RETRIEVED',
      'DATA_RETRIEVAL_FAILED',
      'DATA_NOT_AVAILABLE',
      'ACCOUNT_LOCKED',
      'ADDL_AUTHENTICATION_REQUIRED',
      'BETA_SITE_DEV_IN_PROGRESS',
      'CREDENTIALS_UPDATE_NEEDED',
      'INCORRECT_CREDENTIALS',
      'PROPERTY_VALUE_NOT_AVAILABLE',
      'INVALID_ADDL_INFO_PROVIDED',
      'REQUEST_TIME_OUT',
      'SITE_BLOCKING_ERROR',
      'UNEXPECTED_SITE_ERROR',
      'SITE_NOT_SUPPORTED',
      'SITE_UNAVAILABLE',
      'TECH_ERROR',
      'USER_ACTION_NEEDED_AT_SITE',
      'SITE_SESSION_INVALIDATED',
      'NEW_AUTHENTICATION_REQUIRED',
      'DATASET_NOT_SUPPORTED',
      'ENROLLMENT_REQUIRED_FOR_DATASET',
      'CONSENT_REQUIRED',
      'CONSENT_EXPIRED',
      'CONSENT_REVOKED',
      'INCORRECT_OAUTH_TOKEN',
      'MIGRATION_IN_PROGRESS',
    ]).annotate({
      description:
        'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  lastUpdateAttempt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literals(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']).annotate({
      description:
        'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
    }),
  ),
  nextUpdateScheduled: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  updateEligibility: Schema.optionalKey(
    Schema.Literals(['ALLOW_UPDATE', 'ALLOW_UPDATE_WITH_CREDENTIALS', 'DISALLOW_UPDATE']).annotate({
      description:
        'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type AccountDataset = Schema.Schema.Type<typeof AccountDatasetSchema>

export const FullAccountNumberListSchema = Schema.Struct({
  paymentAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  unmaskedAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
})

export type FullAccountNumberList = Schema.Schema.Type<typeof FullAccountNumberListSchema>

export const IdentifierSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['NIE', 'DNI', 'EIN', 'BN', 'AADHAR', 'NIN', 'NRIC']).annotate({
      description: 'Type of Identifier',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of the identifier', readOnly: true }),
  ),
})

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const NameSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  fullName: Schema.optionalKey(Schema.String),
  last: Schema.optionalKey(Schema.String),
  middle: Schema.optionalKey(Schema.String),
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const AccountHolderSchema = Schema.Struct({
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.Array(IdentifierSchema).annotate({
      description:
        'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  ownership: Schema.optionalKey(
    Schema.Literals([
      'PRIMARY',
      'SECONDARY',
      'CUSTODIAN',
      'OTHERS',
      'POWER_OF_ATTORNEY',
      'TRUSTEE',
      'JOINT_OWNER',
      'BENEFICIARY',
      'AAS',
      'BUSINESS',
      'DBA',
      'TRUST',
    ]).annotate({
      description:
        'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type AccountHolder = Schema.Schema.Type<typeof AccountHolderSchema>

export const LoanPayoffDetailsSchema = Schema.Struct({
  outstandingBalance: Schema.optionalKey(MoneySchema),
  payByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  payoffAmount: Schema.optionalKey(MoneySchema),
})

export type LoanPayoffDetails = Schema.Schema.Type<typeof LoanPayoffDetailsSchema>

export const PaymentIdentifierSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['REFERENCE_NUMBER', 'PLATFORM_CODE']).annotate({
      description: 'Type of Identifier',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of the identifier', readOnly: true }),
  ),
})

export type PaymentIdentifier = Schema.Schema.Type<typeof PaymentIdentifierSchema>

export const PaymentBankTransferCodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of the identifier', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ROUTING_NUMBER', 'BSB', 'IFSC', 'SORT_CODE']).annotate({
      description: 'Type of BankTransferCode',
      readOnly: true,
    }),
  ),
})

export type PaymentBankTransferCode = Schema.Schema.Type<typeof PaymentBankTransferCodeSchema>

export const PaymentProfileSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(AccountAddressSchema).annotate({
      description:
        'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    }),
  ),
  identifier: Schema.optionalKey(PaymentIdentifierSchema),
  paymentBankTransferCode: Schema.optionalKey(PaymentBankTransferCodeSchema),
})

export type PaymentProfile = Schema.Schema.Type<typeof PaymentProfileSchema>

export const EmailSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['PRIMARY', 'SECONDARY', 'PERSONAL', 'WORK', 'OTHERS']).annotate({
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const PhoneNumberSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK', 'LANDLINE', 'MOBILE']).annotate({
      description: 'type of phone number',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone Number', readOnly: true }),
  ),
})

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const AccountProfileSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(AccountAddressSchema).annotate({
      description:
        'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.Array(EmailSchema).annotate({
      description:
        'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.Array(IdentifierSchema).annotate({
      description:
        'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.Array(PhoneNumberSchema).annotate({
      description:
        'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
})

export type AccountProfile = Schema.Schema.Type<typeof AccountProfileSchema>

export const RewardBalanceSchema = Schema.Struct({
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  balanceToLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  balanceToReward: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  balanceType: Schema.optionalKey(
    Schema.Literals([
      'EXPIRING_BALANCE',
      'BALANCE_TO_LEVEL',
      'BALANCE_TO_REWARD',
      'BALANCE',
      'TOTAL_BALANCE',
    ]).annotate({
      description:
        'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  expiryDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
})

export type RewardBalance = Schema.Schema.Type<typeof RewardBalanceSchema>

export const AccountSchema = Schema.Struct({
  '401kLoan': Schema.optionalKey(MoneySchema),
  CONTAINER: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]).annotate({
      description:
        'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  accountStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']).annotate({
      description:
        'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  address: Schema.optionalKey(AccountAddressSchema),
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  amountDue: Schema.optionalKey(MoneySchema),
  annualPercentageYield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  annuityBalance: Schema.optionalKey(MoneySchema),
  apr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  associatedProviderAccountId: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  autoRefresh: Schema.optionalKey(AutoRefreshSchema),
  availableBalance: Schema.optionalKey(MoneySchema),
  availableCash: Schema.optionalKey(MoneySchema),
  availableCredit: Schema.optionalKey(MoneySchema),
  balance: Schema.optionalKey(MoneySchema),
  bankTransferCode: Schema.optionalKey(
    Schema.Array(BankTransferCodeSchema).annotate({
      description:
        'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  cash: Schema.optionalKey(MoneySchema),
  cashApr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    }),
  ),
  cashValue: Schema.optionalKey(MoneySchema),
  classification: Schema.optionalKey(
    Schema.Literals([
      'OTHER',
      'PERSONAL',
      'CORPORATE',
      'SMALL_BUSINESS',
      'TRUST',
      'ADD_ON_CARD',
      'VIRTUAL_CARD',
    ]).annotate({
      description:
        'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  collateral: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  coverage: Schema.optionalKey(
    Schema.Array(CoverageSchema).annotate({
      description:
        'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  currentBalance: Schema.optionalKey(MoneySchema),
  currentLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  deathBenefit: Schema.optionalKey(MoneySchema),
  derivedApr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  displayedName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  enrollmentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  escrowBalance: Schema.optionalKey(MoneySchema),
  estimatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  faceAmount: Schema.optionalKey(MoneySchema),
  frequency: Schema.optionalKey(
    Schema.Literals([
      'DAILY',
      'ONE_TIME',
      'WEEKLY',
      'EVERY_2_WEEKS',
      'SEMI_MONTHLY',
      'MONTHLY',
      'QUARTERLY',
      'SEMI_ANNUALLY',
      'ANNUALLY',
      'EVERY_2_MONTHS',
      'EBILL',
      'FIRST_DAY_MONTHLY',
      'LAST_DAY_MONTHLY',
      'EVERY_4_WEEKS',
      'UNKNOWN',
      'OTHER',
    ]).annotate({
      description:
        'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  fullAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
      readOnly: true,
    }),
  ),
  fullAccountNumberList: Schema.optionalKey(FullAccountNumberListSchema),
  guarantor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  holder: Schema.optionalKey(
    Schema.Array(AccountHolderSchema).annotate({
      description:
        'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  homeInsuranceType: Schema.optionalKey(
    Schema.Literals(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER']).annotate({
      description:
        'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  homeValue: Schema.optionalKey(MoneySchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  includeInNetWorth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  interestPaidLastYear: Schema.optionalKey(MoneySchema),
  interestPaidYTD: Schema.optionalKey(MoneySchema),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  interestRateType: Schema.optionalKey(
    Schema.Literals(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER']).annotate({
      description:
        'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  isAsset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastEmployeeContributionAmount: Schema.optionalKey(MoneySchema),
  lastEmployeeContributionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastPayment: Schema.optionalKey(MoneySchema),
  lastPaymentAmount: Schema.optionalKey(MoneySchema),
  lastPaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lifeInsuranceType: Schema.optionalKey(
    Schema.Literals([
      'OTHER',
      'TERM_LIFE_INSURANCE',
      'UNIVERSAL_LIFE_INSURANCE',
      'WHOLE_LIFE_INSURANCE',
      'VARIABLE_LIFE_INSURANCE',
      'ULIP',
      'ENDOWMENT',
    ]).annotate({
      description:
        'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  loanPayByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  loanPayoffAmount: Schema.optionalKey(MoneySchema),
  loanPayoffDetails: Schema.optionalKey(LoanPayoffDetailsSchema),
  marginBalance: Schema.optionalKey(MoneySchema),
  maturityAmount: Schema.optionalKey(MoneySchema),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  minimumAmountDue: Schema.optionalKey(MoneySchema),
  moneyMarketBalance: Schema.optionalKey(MoneySchema),
  nextLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  originalLoanAmount: Schema.optionalKey(MoneySchema),
  originationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  overDraftLimit: Schema.optionalKey(MoneySchema),
  paymentProfile: Schema.optionalKey(PaymentProfileSchema),
  policyEffectiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyFromDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'OTHER']).annotate({
      description:
        'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  policyTerm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyToDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  premium: Schema.optionalKey(MoneySchema),
  premiumPaymentTerm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  primaryRewardUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  principalBalance: Schema.optionalKey(MoneySchema),
  profile: Schema.optionalKey(AccountProfileSchema),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  providerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  providerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  recurringPayment: Schema.optionalKey(MoneySchema),
  remainingBalance: Schema.optionalKey(MoneySchema),
  repaymentPlanType: Schema.optionalKey(
    Schema.Literals([
      'STANDARD',
      'GRADUATED',
      'EXTENDED',
      'INCOME_BASED',
      'INCOME_CONTINGENT',
      'INCOME_SENSITIVE',
      'PAY_AS_YOU_EARN',
      'REVISED_PAY_AS_YOU_EARN',
    ]).annotate({
      description:
        'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  rewardBalance: Schema.optionalKey(
    Schema.Array(RewardBalanceSchema).annotate({
      description:
        'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  runningBalance: Schema.optionalKey(MoneySchema),
  shortBalance: Schema.optionalKey(MoneySchema),
  sourceAccountStatus: Schema.optionalKey(
    Schema.Literals([
      'IN_REPAYMENT',
      'DEFAULTED',
      'IN_SCHOOL',
      'IN_GRACE_PERIOD',
      'DELINQUENCY',
      'DEFERMENT',
      'FORBEARANCE',
    ]).annotate({
      description:
        'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  totalCashLimit: Schema.optionalKey(MoneySchema),
  totalCreditLimit: Schema.optionalKey(MoneySchema),
  totalCreditLine: Schema.optionalKey(MoneySchema),
  totalUnvestedBalance: Schema.optionalKey(MoneySchema),
  totalVestedBalance: Schema.optionalKey(MoneySchema),
  userClassification: Schema.optionalKey(
    Schema.Literals(['BUSINESS', 'PERSONAL']).annotate({
      description:
        '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  valuationType: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'MANUAL']).annotate({
      description:
        'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const HistoricalBalanceSchema = Schema.Struct({
  asOfDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
      readOnly: true,
    }),
  ),
  balance: Schema.optionalKey(MoneySchema),
  dataSourceType: Schema.optionalKey(
    Schema.Literals(['S', 'C', 'CF']).annotate({
      description:
        'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
      readOnly: true,
    }),
  ),
  isAsset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
      readOnly: true,
    }),
  ),
})

export type HistoricalBalance = Schema.Schema.Type<typeof HistoricalBalanceSchema>

export const AccountHistorySchema = Schema.Struct({
  historicalBalances: Schema.optionalKey(
    Schema.Array(HistoricalBalanceSchema).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
})

export type AccountHistory = Schema.Schema.Type<typeof AccountHistorySchema>

export const AccountHistoricalBalancesResponseSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(AccountHistorySchema).annotate({ readOnly: true })),
})

export type AccountHistoricalBalancesResponse = Schema.Schema.Type<
  typeof AccountHistoricalBalancesResponseSchema
>

export const AccountResponseSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(AccountSchema).annotate({ readOnly: true })),
})

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const ApiKeyOutputSchema = Schema.Struct({
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    }),
  ),
  expiresIn: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    }),
  ),
})

export type ApiKeyOutput = Schema.Schema.Type<typeof ApiKeyOutputSchema>

export const ApiKeyRequestSchema = Schema.Struct({
  publicKey: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    }),
  ),
})

export type ApiKeyRequest = Schema.Schema.Type<typeof ApiKeyRequestSchema>

export const ApiKeyResponseSchema = Schema.Struct({
  apiKey: Schema.optionalKey(
    Schema.Array(ApiKeyOutputSchema).annotate({
      description:
        'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    }),
  ),
})

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const AssetClassificationSchema = Schema.Struct({
  allocation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  classificationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  classificationValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type AssetClassification = Schema.Schema.Type<typeof AssetClassificationSchema>

export const AssetClassificationListSchema = Schema.Struct({
  classificationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  classificationValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type AssetClassificationList = Schema.Schema.Type<typeof AssetClassificationListSchema>

export const TransactionDaysSchema = Schema.Struct({
  fullAccountNumberFields: Schema.optionalKey(
    Schema.Array(Schema.Literals(['paymentAccountNumber', 'unmaskedAccountNumber'])),
  ),
  numberOfTransactionDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TransactionDays = Schema.Schema.Type<typeof TransactionDaysSchema>

export const ContainerAttributesSchema = Schema.Struct({
  BANK: Schema.optionalKey(TransactionDaysSchema),
  CREDITCARD: Schema.optionalKey(TransactionDaysSchema),
  INSURANCE: Schema.optionalKey(TransactionDaysSchema),
  INVESTMENT: Schema.optionalKey(TransactionDaysSchema),
  LOAN: Schema.optionalKey(TransactionDaysSchema),
})

export type ContainerAttributes = Schema.Schema.Type<typeof ContainerAttributesSchema>

export const AttributeSchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ]),
    ).annotate({
      description:
        'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  containerAttributes: Schema.optionalKey(ContainerAttributesSchema),
  fromDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
      readOnly: true,
    }),
  ),
  fromFinYear: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literals([
      'BASIC_ACCOUNT_INFO',
      'TRANSACTIONS',
      'STATEMENTS',
      'HOLDINGS',
      'ACCOUNT_DETAILS',
      'TAX',
      'EBILLS',
      'FULL_ACCT_NUMBER',
      'BANK_TRANSFER_CODE',
      'HOLDER_NAME',
      'HOLDER_DETAILS',
      'PAYMENT_PROFILE',
      'PAYMENT_DETAILS',
      'INTEREST_DETAILS',
      'COVERAGE',
    ]).annotate({
      description:
        'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  toDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
      readOnly: true,
    }),
  ),
  toFinYear: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
      readOnly: true,
    }),
  ),
})

export type Attribute = Schema.Schema.Type<typeof AttributeSchema>

export const CapabilitySchema = Schema.Struct({
  container: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ]),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Capability = Schema.Schema.Type<typeof CapabilitySchema>

export const ClientCredentialTokenSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
      readOnly: true,
    }),
  ),
  expiresIn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
      readOnly: true,
    }),
  ),
  issuedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
      readOnly: true,
    }),
  ),
})

export type ClientCredentialToken = Schema.Schema.Type<typeof ClientCredentialTokenSchema>

export const ClientCredentialTokenResponseSchema = Schema.Struct({
  token: Schema.optionalKey(ClientCredentialTokenSchema),
})

export type ClientCredentialTokenResponse = Schema.Schema.Type<
  typeof ClientCredentialTokenResponseSchema
>

export const CobrandSchema = Schema.Struct({
  cobrandLogin: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ),
  cobrandPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[a-z]{2}_[A-Z]{2}/)).annotate({
      description:
        "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
    }),
  ),
})

export type Cobrand = Schema.Schema.Type<typeof CobrandSchema>

export const CobrandLoginRequestSchema = Schema.Struct({ cobrand: CobrandSchema })

export type CobrandLoginRequest = Schema.Schema.Type<typeof CobrandLoginRequestSchema>

export const CobrandSessionSchema = Schema.Struct({ cobSession: Schema.optionalKey(Schema.String) })

export type CobrandSession = Schema.Schema.Type<typeof CobrandSessionSchema>

export const CobrandLoginResponseSchema = Schema.Struct({
  applicationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
      readOnly: true,
    }),
  ),
  cobrandId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
      readOnly: true,
    }),
  ),
  session: Schema.optionalKey(CobrandSessionSchema),
})

export type CobrandLoginResponse = Schema.Schema.Type<typeof CobrandLoginResponseSchema>

export const CobrandNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']).annotate({
      description:
        'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
    }),
  ),
})

export type CobrandNotificationEvent = Schema.Schema.Type<typeof CobrandNotificationEventSchema>

export const CobrandNotificationResponseSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.Array(CobrandNotificationEventSchema).annotate({ readOnly: true }),
  ),
})

export type CobrandNotificationResponse = Schema.Schema.Type<
  typeof CobrandNotificationResponseSchema
>

export const CobrandPublicKeyResponseSchema = Schema.Struct({
  keyAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
      readOnly: true,
    }),
  ),
  keyAsPemString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
      readOnly: true,
    }),
  ),
})

export type CobrandPublicKeyResponse = Schema.Schema.Type<typeof CobrandPublicKeyResponseSchema>

export const ConfigsNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']).annotate({
      description:
        'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
    }),
  ),
})

export type ConfigsNotificationEvent = Schema.Schema.Type<typeof ConfigsNotificationEventSchema>

export const ConfigsNotificationResponseSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.Array(ConfigsNotificationEventSchema).annotate({ readOnly: true }),
  ),
})

export type ConfigsNotificationResponse = Schema.Schema.Type<
  typeof ConfigsNotificationResponseSchema
>

export const ConfigsPublicKeySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
      readOnly: true,
    }),
  ),
})

export type ConfigsPublicKey = Schema.Schema.Type<typeof ConfigsPublicKeySchema>

export const ConfigsPublicKeyResponseSchema = Schema.Struct({
  publicKey: Schema.optionalKey(ConfigsPublicKeySchema),
})

export type ConfigsPublicKeyResponse = Schema.Schema.Type<typeof ConfigsPublicKeyResponseSchema>

export const ContactSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
    }),
  ),
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CoordinatesSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
    }),
  ),
})

export type Coordinates = Schema.Schema.Type<typeof CoordinatesSchema>

export const CreateAccountInfoSchema = Schema.Struct({
  accountName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  accountType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ),
  address: Schema.optionalKey(AccountAddressSchema),
  amountDue: Schema.optionalKey(MoneySchema),
  balance: Schema.optionalKey(MoneySchema),
  dueDate: Schema.optionalKey(Schema.String),
  frequency: Schema.optionalKey(
    Schema.Literals([
      'DAILY',
      'ONE_TIME',
      'WEEKLY',
      'EVERY_2_WEEKS',
      'SEMI_MONTHLY',
      'MONTHLY',
      'QUARTERLY',
      'SEMI_ANNUALLY',
      'ANNUALLY',
      'EVERY_2_MONTHS',
      'EBILL',
      'FIRST_DAY_MONTHLY',
      'LAST_DAY_MONTHLY',
      'EVERY_4_WEEKS',
      'UNKNOWN',
      'OTHER',
    ]),
  ),
  homeValue: Schema.optionalKey(MoneySchema),
  includeInNetWorth: Schema.optionalKey(Schema.String),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  nickname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  valuationType: Schema.optionalKey(Schema.Literals(['SYSTEM', 'MANUAL'])),
})

export type CreateAccountInfo = Schema.Schema.Type<typeof CreateAccountInfoSchema>

export const CreateAccountRequestSchema = Schema.Struct({ account: CreateAccountInfoSchema })

export type CreateAccountRequest = Schema.Schema.Type<typeof CreateAccountRequestSchema>

export const CreateCobrandNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    }),
  ),
})

export type CreateCobrandNotificationEvent = Schema.Schema.Type<
  typeof CreateCobrandNotificationEventSchema
>

export const CreateCobrandNotificationEventRequestSchema = Schema.Struct({
  event: CreateCobrandNotificationEventSchema,
})

export type CreateCobrandNotificationEventRequest = Schema.Schema.Type<
  typeof CreateCobrandNotificationEventRequestSchema
>

export const CreateConfigsNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    }),
  ),
})

export type CreateConfigsNotificationEvent = Schema.Schema.Type<
  typeof CreateConfigsNotificationEventSchema
>

export const CreateConfigsNotificationEventRequestSchema = Schema.Struct({
  event: CreateConfigsNotificationEventSchema,
})

export type CreateConfigsNotificationEventRequest = Schema.Schema.Type<
  typeof CreateConfigsNotificationEventRequestSchema
>

export const CreatedAccountInfoSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  accountNumber: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
})

export type CreatedAccountInfo = Schema.Schema.Type<typeof CreatedAccountInfoSchema>

export const CreatedAccountResponseSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(CreatedAccountInfoSchema).annotate({ readOnly: true })),
})

export type CreatedAccountResponse = Schema.Schema.Type<typeof CreatedAccountResponseSchema>

export const DataExtractsAccountSchema = Schema.Struct({
  '401kLoan': Schema.optionalKey(MoneySchema),
  CONTAINER: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]).annotate({
      description:
        'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  accountStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']).annotate({
      description:
        'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  address: Schema.optionalKey(AccountAddressSchema),
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  amountDue: Schema.optionalKey(MoneySchema),
  annualPercentageYield: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  annuityBalance: Schema.optionalKey(MoneySchema),
  apr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  associatedProviderAccountId: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  availableBalance: Schema.optionalKey(MoneySchema),
  availableCash: Schema.optionalKey(MoneySchema),
  availableCredit: Schema.optionalKey(MoneySchema),
  balance: Schema.optionalKey(MoneySchema),
  bankTransferCode: Schema.optionalKey(
    Schema.Array(BankTransferCodeSchema).annotate({
      description:
        'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  cash: Schema.optionalKey(MoneySchema),
  cashApr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    }),
  ),
  cashValue: Schema.optionalKey(MoneySchema),
  classification: Schema.optionalKey(
    Schema.Literals([
      'OTHER',
      'PERSONAL',
      'CORPORATE',
      'SMALL_BUSINESS',
      'TRUST',
      'ADD_ON_CARD',
      'VIRTUAL_CARD',
    ]).annotate({
      description:
        'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  collateral: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  coverage: Schema.optionalKey(
    Schema.Array(CoverageSchema).annotate({
      description:
        'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  currentBalance: Schema.optionalKey(MoneySchema),
  currentLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  deathBenefit: Schema.optionalKey(MoneySchema),
  derivedApr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  displayedName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  enrollmentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  escrowBalance: Schema.optionalKey(MoneySchema),
  estimatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  faceAmount: Schema.optionalKey(MoneySchema),
  frequency: Schema.optionalKey(
    Schema.Literals([
      'DAILY',
      'ONE_TIME',
      'WEEKLY',
      'EVERY_2_WEEKS',
      'SEMI_MONTHLY',
      'MONTHLY',
      'QUARTERLY',
      'SEMI_ANNUALLY',
      'ANNUALLY',
      'EVERY_2_MONTHS',
      'EBILL',
      'FIRST_DAY_MONTHLY',
      'LAST_DAY_MONTHLY',
      'EVERY_4_WEEKS',
      'UNKNOWN',
      'OTHER',
    ]).annotate({
      description:
        'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  guarantor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  homeInsuranceType: Schema.optionalKey(
    Schema.Literals(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER']).annotate({
      description:
        'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  homeValue: Schema.optionalKey(MoneySchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  includeInNetWorth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  interestPaidLastYear: Schema.optionalKey(MoneySchema),
  interestPaidYTD: Schema.optionalKey(MoneySchema),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  interestRateType: Schema.optionalKey(
    Schema.Literals(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER']).annotate({
      description:
        'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  isAsset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastEmployeeContributionAmount: Schema.optionalKey(MoneySchema),
  lastEmployeeContributionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastPayment: Schema.optionalKey(MoneySchema),
  lastPaymentAmount: Schema.optionalKey(MoneySchema),
  lastPaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lifeInsuranceType: Schema.optionalKey(
    Schema.Literals([
      'OTHER',
      'TERM_LIFE_INSURANCE',
      'UNIVERSAL_LIFE_INSURANCE',
      'WHOLE_LIFE_INSURANCE',
      'VARIABLE_LIFE_INSURANCE',
      'ULIP',
      'ENDOWMENT',
    ]).annotate({
      description:
        'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  loanPayByDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  loanPayoffAmount: Schema.optionalKey(MoneySchema),
  loanPayoffDetails: Schema.optionalKey(LoanPayoffDetailsSchema),
  marginBalance: Schema.optionalKey(MoneySchema),
  maturityAmount: Schema.optionalKey(MoneySchema),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  minimumAmountDue: Schema.optionalKey(MoneySchema),
  moneyMarketBalance: Schema.optionalKey(MoneySchema),
  nextLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  originalLoanAmount: Schema.optionalKey(MoneySchema),
  originationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  overDraftLimit: Schema.optionalKey(MoneySchema),
  policyEffectiveDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyFromDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'OTHER']).annotate({
      description:
        'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  policyTerm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  policyToDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  premium: Schema.optionalKey(MoneySchema),
  premiumPaymentTerm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  primaryRewardUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  principalBalance: Schema.optionalKey(MoneySchema),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  providerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  providerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  recurringPayment: Schema.optionalKey(MoneySchema),
  remainingBalance: Schema.optionalKey(MoneySchema),
  repaymentPlanType: Schema.optionalKey(
    Schema.Literals([
      'STANDARD',
      'GRADUATED',
      'EXTENDED',
      'INCOME_BASED',
      'INCOME_CONTINGENT',
      'INCOME_SENSITIVE',
      'PAY_AS_YOU_EARN',
      'REVISED_PAY_AS_YOU_EARN',
    ]).annotate({
      description:
        'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  rewardBalance: Schema.optionalKey(
    Schema.Array(RewardBalanceSchema).annotate({
      description:
        'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  runningBalance: Schema.optionalKey(MoneySchema),
  shortBalance: Schema.optionalKey(MoneySchema),
  sourceAccountStatus: Schema.optionalKey(
    Schema.Literals([
      'IN_REPAYMENT',
      'DEFAULTED',
      'IN_SCHOOL',
      'IN_GRACE_PERIOD',
      'DELINQUENCY',
      'DEFERMENT',
      'FORBEARANCE',
    ]).annotate({
      description:
        'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  totalCashLimit: Schema.optionalKey(MoneySchema),
  totalCreditLimit: Schema.optionalKey(MoneySchema),
  totalCreditLine: Schema.optionalKey(MoneySchema),
  totalUnvestedBalance: Schema.optionalKey(MoneySchema),
  totalVestedBalance: Schema.optionalKey(MoneySchema),
  userClassification: Schema.optionalKey(
    Schema.Literals(['BUSINESS', 'PERSONAL']).annotate({
      description:
        '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  valuationType: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'MANUAL']).annotate({
      description:
        'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type DataExtractsAccount = Schema.Schema.Type<typeof DataExtractsAccountSchema>

export const DataExtractsEventLinksSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  methodType: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  rel: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DataExtractsEventLinks = Schema.Schema.Type<typeof DataExtractsEventLinksSchema>

export const DataExtractsUserSchema = Schema.Struct({
  loginName: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DataExtractsUser = Schema.Schema.Type<typeof DataExtractsUserSchema>

export const DataExtractsEventUserDataSchema = Schema.Struct({
  links: Schema.optionalKey(
    Schema.Array(DataExtractsEventLinksSchema).annotate({ readOnly: true }),
  ),
  user: Schema.optionalKey(DataExtractsUserSchema),
})

export type DataExtractsEventUserData = Schema.Schema.Type<typeof DataExtractsEventUserDataSchema>

export const DataExtractsEventDataSchema = Schema.Struct({
  fromDate: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  toDate: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  userCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  userData: Schema.optionalKey(
    Schema.Array(DataExtractsEventUserDataSchema).annotate({ readOnly: true }),
  ),
})

export type DataExtractsEventData = Schema.Schema.Type<typeof DataExtractsEventDataSchema>

export const DataExtractsEventSchema = Schema.Struct({
  data: Schema.optionalKey(DataExtractsEventDataSchema),
  info: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DataExtractsEvent = Schema.Schema.Type<typeof DataExtractsEventSchema>

export const DataExtractsEventResponseSchema = Schema.Struct({
  event: Schema.optionalKey(DataExtractsEventSchema),
})

export type DataExtractsEventResponse = Schema.Schema.Type<typeof DataExtractsEventResponseSchema>

export const DataExtractsHoldingSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  accruedIncome: Schema.optionalKey(MoneySchema),
  accruedInterest: Schema.optionalKey(MoneySchema),
  contractQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  costBasis: Schema.optionalKey(MoneySchema),
  couponRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  cusipNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  enrichedDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  exercisedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  grantDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  holdingType: Schema.optionalKey(
    Schema.Literals([
      'stock',
      'mutualFund',
      'bond',
      'CD',
      'option',
      'moneyMarketFund',
      'other',
      'remic',
      'future',
      'commodity',
      'currency',
      'unitInvestmentTrust',
      'employeeStockOption',
      'insuranceAnnuity',
      'unknown',
      'preferredStock',
      'ETF',
      'warrants',
      'ETN',
    ]).annotate({
      description: 'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isShort: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  matchStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  optionType: Schema.optionalKey(
    Schema.Literals(['put', 'call', 'unknown', 'other']).annotate({
      description:
        'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  price: Schema.optionalKey(MoneySchema),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  spread: Schema.optionalKey(MoneySchema),
  strikePrice: Schema.optionalKey(MoneySchema),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedValue: Schema.optionalKey(MoneySchema),
  value: Schema.optionalKey(MoneySchema),
  vestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedSharesExercisable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedValue: Schema.optionalKey(MoneySchema),
  vestingDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type DataExtractsHolding = Schema.Schema.Type<typeof DataExtractsHoldingSchema>

export const DataExtractsProviderAccountSchema = Schema.Struct({
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'LOGIN_IN_PROGRESS',
      'USER_INPUT_REQUIRED',
      'IN_PROGRESS',
      'PARTIAL_SUCCESS',
      'SUCCESS',
      'FAILED',
      'MIGRATION_IN_PROGRESS',
    ]).annotate({
      description:
        'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type DataExtractsProviderAccount = Schema.Schema.Type<
  typeof DataExtractsProviderAccountSchema
>

export const DescriptionSchema = Schema.Struct({
  consumer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
    }),
  ),
  original: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  security: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  simple: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      readOnly: true,
    }),
  ),
})

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const MerchantSchema = Schema.Struct({
  address: Schema.optionalKey(AccountAddressSchema),
  categoryLabel: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  contact: Schema.optionalKey(ContactSchema),
  coordinates: Schema.optionalKey(CoordinatesSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['YODLEE', 'FACTUAL']).annotate({
      description:
        'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      readOnly: true,
    }),
  ),
})

export type Merchant = Schema.Schema.Type<typeof MerchantSchema>

export const DataExtractsTransactionSchema = Schema.Struct({
  CONTAINER: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]).annotate({
      description:
        "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
      readOnly: true,
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  amount: Schema.optionalKey(MoneySchema),
  baseType: Schema.optionalKey(
    Schema.Literals(['CREDIT', 'DEBIT']).annotate({
      description:
        'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  categoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  categorySource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  categoryType: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER',
      'DEFERRED_COMPENSATION',
      'UNCATEGORIZE',
      'INCOME',
      'EXPENSE',
    ]).annotate({
      description:
        'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  checkNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
      readOnly: true,
    }),
  ),
  commission: Schema.optionalKey(MoneySchema),
  createdDate: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  cusipNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(DescriptionSchema),
  detailCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
  ),
  highLevelCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  holdingDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  interest: Schema.optionalKey(MoneySchema),
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  merchant: Schema.optionalKey(MerchantSchema),
  parentCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  postDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  price: Schema.optionalKey(MoneySchema),
  principal: Schema.optionalKey(MoneySchema),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  runningBalance: Schema.optionalKey(MoneySchema),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  settleDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
      readOnly: true,
    }),
  ),
  sourceType: Schema.optionalKey(
    Schema.Literals(['AGGREGATED', 'MANUAL']).annotate({
      description:
        'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED']).annotate({
      description:
        'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  subType: Schema.optionalKey(
    Schema.Literals([
      'AUTH_HOLD',
      'AUTH_REQUEST',
      'OVERDRAFT_CHARGE',
      'CREDIT_ADJUSTMENT',
      'PIN_DEBIT',
      'BANK_DIRECT_DEPOSIT',
      'DIVIDEND_DEPOSIT',
      'INTEREST_SAVINGS',
      'INTEREST_ADJUSTMENT',
      'ONLINE_PURCHASE',
      'PURCHASED_WITH_CHECK',
      'RECURRING_BILLING',
      'TAX_PAYMENT',
      'PAYMENT_BY_CHECK',
      'PAYMENT_PLAN',
      'FEE_REFUND',
      'WIRE_TRANSFER_CHARGE',
      'ACCOUNT_TO_ACCOUNT_TRANSFER',
      'BANK_TO_BANK_TRANSACTION',
      'BANK_TO_NON_BANK_ACCOUNT_TRANSFER',
      'CASH_WITHDRAWAL_AT_FI',
      'ATM_CASH_WITHDRAWAL',
      'AUTH_PROCESSING',
      'AUTH_RELEASE',
      'PRE_AUTH',
      'AUTH_COMPLETE',
      'AUTH_VOID',
      'BALANCE_ENQUIRY',
      'ACCOUNT_VERIFICATION',
      'PRE_AUTH_COMPLETION',
      'SERVICE_CHARGE',
      'SERVICE_CHARGE_FEE_REFUND',
      'RETURNED_CHECK_CHARGE',
      'RETURNED_CHECK_REIMBURSEMENT',
      'CASH_ADVANCE',
      'BILL_PAY_CHARGE',
      'CHECK_IMAGE_SERVICE_CHARGE',
      'OVERDRAFT_PROTECTION_CHARGE',
      'STOP_PAYMENT_CHARGE',
      'CHECKS_ORDERING_CHARGE',
      'MONTHLY_MAINTENANCE_CHARGE',
      'DEBIT_CARD_FEE',
      'CONVENIENCE_FEE',
      'PERSONAL_LOAN_CREDIT',
      'CREDIT_CARD_CREDIT',
      'AUTO_LOAN',
      'HOME_LOAN_MORTGAGE',
      'SHORT_TERM_CREDIT',
      'SIGNATURE_DEBIT',
      'CONTACT_LESS_DEBIT',
      'DEFERRED_DEPOSIT',
      'DEFERRED_BILL_PAY',
      'INSTALLMENT_PAYMENT',
      'RECURRING_SUBSCRIPTION_PAYMENT',
      'HOLD_CHECK_PAYMENT',
      'CAPITAL_GAINS_DISTIBUTION',
      'CG_LONG_TERM_DEPOSIT',
      'OPEN_SALE_DEPOSIT',
      'INTEREST__CHECK',
      'PURCHASE_VOID',
      'PURCHASE_WITH_CREDIT_CARD',
      'PURCHASE_WITH_DEBIT_CARD',
      'CHARGE_A_REPEAT_CUSTOMER',
      'DOWN_PAYMENT_OR_ANNUITY_PAYMENT_OR_DIRECT_PAYMENT',
      'FEE_PAYMENT',
      'FINANCE_CHARGE_REFUND',
      'TRANSACTION_VOID',
      'FEE_VOID',
      'DEBIT_CARD_WITHDRAWAL_AT_STORE',
      'ELECTRONIC_PAYMENT',
      'ACH_DEBIT',
      'ATM_TELLER_DEPOSIT',
      'POS_DEBIT',
      'BANK_ADJUSTMENT',
      'CHARGES_FEES',
      'INTEREST',
      'DEPOSITS_CREDITS',
      'PAYMENT',
      'PURCHASE',
      'REFUND',
      'TRANSFER',
      'WITHDRAWAL',
      'OTHER_DEPOSITS',
      'OTHER_WITHDRAWALS',
      'ADJUSTMENT',
      'FINANCE_CHARGE',
      'OTHER_CHARGES_FEES',
      'ANNUAL_FEE',
      'DEPOSIT',
      'DIRECT_DEPOSIT_SALARY',
      'INVESTMENT_INCOME_CASH',
      'SSA',
      'REWARDS',
      'CHECK_DEPOSIT',
      'MOBILE_REMOTE_DEPOSIT',
      'TELLER_DEPOSIT',
      'TAX_REFUND',
      'CREDIT_CARD_PAYMENT',
      'INSURANCE_PAYMENT',
      'UTILITIES_PAYMENT',
      'CHILD_SUPPORT',
      'LOAN',
      'PERSONAL_LOAN',
      'STUDENT_LOAN',
      'SALES_TAX',
      'REIMBURSEMENT',
      'BALANCE_TRANSFER',
      'WIRE_TRANSFER',
      'OVERDRAFT_PROTECTION',
      'DEBIT',
      'CREDIT',
      'NSF_FEES',
    ]).annotate({
      description:
        'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  transactionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
      readOnly: true,
    }),
  ),
  valoren: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type DataExtractsTransaction = Schema.Schema.Type<typeof DataExtractsTransactionSchema>

export const DataExtractsUserDataSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(DataExtractsAccountSchema).annotate({ readOnly: true })),
  holding: Schema.optionalKey(Schema.Array(DataExtractsHoldingSchema).annotate({ readOnly: true })),
  providerAccount: Schema.optionalKey(
    Schema.Array(DataExtractsProviderAccountSchema).annotate({ readOnly: true }),
  ),
  totalTransactionsCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
  transaction: Schema.optionalKey(
    Schema.Array(DataExtractsTransactionSchema).annotate({ readOnly: true }),
  ),
  user: Schema.optionalKey(DataExtractsUserSchema),
})

export type DataExtractsUserData = Schema.Schema.Type<typeof DataExtractsUserDataSchema>

export const DataExtractsUserDataResponseSchema = Schema.Struct({
  userData: Schema.optionalKey(
    Schema.Array(DataExtractsUserDataSchema).annotate({ readOnly: true }),
  ),
})

export type DataExtractsUserDataResponse = Schema.Schema.Type<
  typeof DataExtractsUserDataResponseSchema
>

export const DerivedCategorySummaryDetailsSchema = Schema.Struct({
  creditTotal: Schema.optionalKey(MoneySchema),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
      readOnly: true,
    }),
  ),
  debitTotal: Schema.optionalKey(MoneySchema),
})

export type DerivedCategorySummaryDetails = Schema.Schema.Type<
  typeof DerivedCategorySummaryDetailsSchema
>

export const DerivedTransactionsLinksSchema = Schema.Struct({
  transactions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
      readOnly: true,
    }),
  ),
})

export type DerivedTransactionsLinks = Schema.Schema.Type<typeof DerivedTransactionsLinksSchema>

export const DerivedCategorySummarySchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
  ),
  categoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
      readOnly: true,
    }),
  ),
  creditTotal: Schema.optionalKey(MoneySchema),
  debitTotal: Schema.optionalKey(MoneySchema),
  details: Schema.optionalKey(
    Schema.Array(DerivedCategorySummaryDetailsSchema).annotate({
      description:
        'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(DerivedTransactionsLinksSchema),
})

export type DerivedCategorySummary = Schema.Schema.Type<typeof DerivedCategorySummarySchema>

export const DerivedHoldingSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  accruedIncome: Schema.optionalKey(MoneySchema),
  accruedInterest: Schema.optionalKey(MoneySchema),
  assetClassification: Schema.optionalKey(AssetClassificationSchema),
  contractQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  costBasis: Schema.optionalKey(MoneySchema),
  couponRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  cusipNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  enrichedDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  exercisedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  grantDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  holdingType: Schema.optionalKey(
    Schema.Literals([
      'stock',
      'mutualFund',
      'bond',
      'CD',
      'option',
      'moneyMarketFund',
      'other',
      'remic',
      'future',
      'commodity',
      'currency',
      'unitInvestmentTrust',
      'employeeStockOption',
      'insuranceAnnuity',
      'unknown',
      'preferredStock',
      'ETF',
      'warrants',
      'ETN',
    ]).annotate({
      description: 'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isShort: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  matchStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  optionType: Schema.optionalKey(
    Schema.Literals(['put', 'call', 'unknown', 'other']).annotate({
      description:
        'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  price: Schema.optionalKey(MoneySchema),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  spread: Schema.optionalKey(MoneySchema),
  strikePrice: Schema.optionalKey(MoneySchema),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedValue: Schema.optionalKey(MoneySchema),
  value: Schema.optionalKey(MoneySchema),
  vestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedSharesExercisable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedValue: Schema.optionalKey(MoneySchema),
  vestingDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type DerivedHolding = Schema.Schema.Type<typeof DerivedHoldingSchema>

export const DerivedHoldingsAccountSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  value: Schema.optionalKey(MoneySchema),
})

export type DerivedHoldingsAccount = Schema.Schema.Type<typeof DerivedHoldingsAccountSchema>

export const DerivedHoldingsSummarySchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.Array(DerivedHoldingsAccountSchema).annotate({
      description:
        'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  classificationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  classificationValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  holding: Schema.optionalKey(
    Schema.Array(DerivedHoldingSchema).annotate({
      description:
        'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(MoneySchema),
})

export type DerivedHoldingsSummary = Schema.Schema.Type<typeof DerivedHoldingsSummarySchema>

export const DerivedHoldingsLinksSchema = Schema.Struct({
  holdings: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type DerivedHoldingsLinks = Schema.Schema.Type<typeof DerivedHoldingsLinksSchema>

export const DerivedHoldingSummaryResponseSchema = Schema.Struct({
  holdingSummary: Schema.optionalKey(
    Schema.Array(DerivedHoldingsSummarySchema).annotate({ readOnly: true }),
  ),
  link: Schema.optionalKey(DerivedHoldingsLinksSchema),
})

export type DerivedHoldingSummaryResponse = Schema.Schema.Type<
  typeof DerivedHoldingSummaryResponseSchema
>

export const DerivedNetworthHistoricalBalanceSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
  asOfDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
      readOnly: true,
    }),
  ),
  balance: Schema.optionalKey(MoneySchema),
  dataSourceType: Schema.optionalKey(
    Schema.Literals(['S', 'C', 'CF']).annotate({
      description:
        'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
      readOnly: true,
    }),
  ),
  isAsset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
      readOnly: true,
    }),
  ),
})

export type DerivedNetworthHistoricalBalance = Schema.Schema.Type<
  typeof DerivedNetworthHistoricalBalanceSchema
>

export const DerivedNetworthSchema = Schema.Struct({
  asset: Schema.optionalKey(MoneySchema),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
      readOnly: true,
    }),
  ),
  historicalBalances: Schema.optionalKey(
    Schema.Array(DerivedNetworthHistoricalBalanceSchema).annotate({
      description:
        'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
      readOnly: true,
    }),
  ),
  liability: Schema.optionalKey(MoneySchema),
  networth: Schema.optionalKey(MoneySchema),
})

export type DerivedNetworth = Schema.Schema.Type<typeof DerivedNetworthSchema>

export const DerivedNetworthResponseSchema = Schema.Struct({
  networth: Schema.optionalKey(Schema.Array(DerivedNetworthSchema).annotate({ readOnly: true })),
})

export type DerivedNetworthResponse = Schema.Schema.Type<typeof DerivedNetworthResponseSchema>

export const DerivedTransactionsSummarySchema = Schema.Struct({
  categorySummary: Schema.optionalKey(
    Schema.Array(DerivedCategorySummarySchema).annotate({
      description:
        'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
      readOnly: true,
    }),
  ),
  categoryType: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER',
      'DEFERRED_COMPENSATION',
      'UNCATEGORIZE',
      'INCOME',
      'EXPENSE',
    ]).annotate({
      description:
        'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  creditTotal: Schema.optionalKey(MoneySchema),
  debitTotal: Schema.optionalKey(MoneySchema),
  links: Schema.optionalKey(DerivedTransactionsLinksSchema),
})

export type DerivedTransactionsSummary = Schema.Schema.Type<typeof DerivedTransactionsSummarySchema>

export const DerivedTransactionSummaryResponseSchema = Schema.Struct({
  links: Schema.optionalKey(DerivedTransactionsLinksSchema),
  transactionSummary: Schema.optionalKey(
    Schema.Array(DerivedTransactionsSummarySchema).annotate({ readOnly: true }),
  ),
})

export type DerivedTransactionSummaryResponse = Schema.Schema.Type<
  typeof DerivedTransactionSummaryResponseSchema
>

export const DetailCategorySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
})

export type DetailCategory = Schema.Schema.Type<typeof DetailCategorySchema>

export const DocumentSchema = Schema.Struct({
  accountID: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
  ),
  docType: Schema.optionalKey(
    Schema.Literals(['STMT', 'TAX', 'EBILL']).annotate({
      description:
        'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  formType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentDownloadSchema = Schema.Struct({
  docContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
      readOnly: true,
    }),
  ),
})

export type DocumentDownload = Schema.Schema.Type<typeof DocumentDownloadSchema>

export const DocumentDownloadResponseSchema = Schema.Struct({
  document: Schema.optionalKey(Schema.Array(DocumentDownloadSchema).annotate({ readOnly: true })),
})

export type DocumentDownloadResponse = Schema.Schema.Type<typeof DocumentDownloadResponseSchema>

export const DocumentResponseSchema = Schema.Struct({
  document: Schema.optionalKey(Schema.Array(DocumentSchema).annotate({ readOnly: true })),
})

export type DocumentResponse = Schema.Schema.Type<typeof DocumentResponseSchema>

export const EvaluateAccountAddressSchema = Schema.Struct({
  address1: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.String),
  address3: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  sourceType: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  street: Schema.String,
  type: Schema.optionalKey(
    Schema.Literals([
      'HOME',
      'BUSINESS',
      'POBOX',
      'RETAIL',
      'OFFICE',
      'SMALL_BUSINESS',
      'COMMUNICATION',
      'PERMANENT',
      'STATEMENT_ADDRESS',
      'PAYMENT',
      'PAYOFF',
      'UNKNOWN',
    ]),
  ),
  zip: Schema.optionalKey(Schema.String),
})

export type EvaluateAccountAddress = Schema.Schema.Type<typeof EvaluateAccountAddressSchema>

export const EvaluateAddressRequestSchema = Schema.Struct({ address: EvaluateAccountAddressSchema })

export type EvaluateAddressRequest = Schema.Schema.Type<typeof EvaluateAddressRequestSchema>

export const EvaluateAddressResponseSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.Array(AccountAddressSchema).annotate({ readOnly: true })),
  isValidAddress: Schema.optionalKey(Schema.Boolean),
})

export type EvaluateAddressResponse = Schema.Schema.Type<typeof EvaluateAddressResponseSchema>

export const OptionSchema = Schema.Struct({
  displayText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  isSelected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  optionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
})

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const FieldSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  isValueProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
      readOnly: true,
    }),
  ),
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
  ),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  option: Schema.optionalKey(
    Schema.Array(OptionSchema).annotate({
      description:
        'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['text', 'password', 'option', 'checkbox', 'radio', 'image']).annotate({
      description:
        'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  valueEditable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FieldOperationSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.Literals(['amount', 'description']).annotate({
      description:
        'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals([
      'numberEquals',
      'numberLessThan',
      'numberLessThanEquals',
      'numberGreaterThan',
      'numberGreaterThanEquals',
      'stringEquals',
      'stringContains',
    ]).annotate({
      description:
        'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
    }),
  ),
})

export type FieldOperation = Schema.Schema.Type<typeof FieldOperationSchema>

export const HoldingSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  accruedIncome: Schema.optionalKey(MoneySchema),
  accruedInterest: Schema.optionalKey(MoneySchema),
  assetClassification: Schema.optionalKey(
    Schema.Array(AssetClassificationSchema).annotate({
      description:
        'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  contractQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  costBasis: Schema.optionalKey(MoneySchema),
  couponRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  cusipNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  enrichedDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  exercisedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  grantDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  holdingType: Schema.optionalKey(
    Schema.Literals([
      'stock',
      'mutualFund',
      'bond',
      'CD',
      'option',
      'moneyMarketFund',
      'other',
      'remic',
      'future',
      'commodity',
      'currency',
      'unitInvestmentTrust',
      'employeeStockOption',
      'insuranceAnnuity',
      'unknown',
      'preferredStock',
      'ETF',
      'warrants',
      'ETN',
    ]).annotate({
      description: 'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isShort: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  matchStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  optionType: Schema.optionalKey(
    Schema.Literals(['put', 'call', 'unknown', 'other']).annotate({
      description:
        'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  price: Schema.optionalKey(MoneySchema),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityStyle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  securityType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  spread: Schema.optionalKey(MoneySchema),
  strikePrice: Schema.optionalKey(MoneySchema),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  unvestedValue: Schema.optionalKey(MoneySchema),
  value: Schema.optionalKey(MoneySchema),
  vestedQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedSharesExercisable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  vestedValue: Schema.optionalKey(MoneySchema),
  vestingDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type Holding = Schema.Schema.Type<typeof HoldingSchema>

export const HoldingAssetClassificationListResponseSchema = Schema.Struct({
  assetClassificationList: Schema.optionalKey(
    Schema.Array(AssetClassificationListSchema).annotate({ readOnly: true }),
  ),
})

export type HoldingAssetClassificationListResponse = Schema.Schema.Type<
  typeof HoldingAssetClassificationListResponseSchema
>

export const HoldingResponseSchema = Schema.Struct({
  holding: Schema.optionalKey(Schema.Array(HoldingSchema).annotate({ readOnly: true })),
})

export type HoldingResponse = Schema.Schema.Type<typeof HoldingResponseSchema>

export const StockExchangeDetailSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  exchangeCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
})

export type StockExchangeDetail = Schema.Schema.Type<typeof StockExchangeDetailSchema>

export const SecuritySchema = Schema.Struct({
  accrualMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  agencyFactor: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  callDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  callPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  cdscFundFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  closedFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  federalTaxable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  firmEligible: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  firstCouponDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  fundFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  gicsSector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
  ),
  incomeCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  interestRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
      readOnly: true,
    }),
  ),
  isDummySecurity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  isEnvestnetDummySecurity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  isSyntheticSecurity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  issueDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  issueTypeMultiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  lastCouponDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  lastModifiedDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  maturityDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  minimumPurchase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  moodyRating: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sAndPRating: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  shareClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  stateTaxable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  stockExchangeDetails: Schema.optionalKey(
    Schema.Array(StockExchangeDetailSchema).annotate({
      description:
        'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  style: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  subSector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  tradeCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
      readOnly: true,
    }),
  ),
})

export type Security = Schema.Schema.Type<typeof SecuritySchema>

export const SecurityHoldingSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  security: Schema.optionalKey(SecuritySchema),
})

export type SecurityHolding = Schema.Schema.Type<typeof SecurityHoldingSchema>

export const HoldingSecuritiesResponseSchema = Schema.Struct({
  holding: Schema.optionalKey(Schema.Array(SecurityHoldingSchema).annotate({ readOnly: true })),
})

export type HoldingSecuritiesResponse = Schema.Schema.Type<typeof HoldingSecuritiesResponseSchema>

export const HoldingTypeListResponseSchema = Schema.Struct({
  holdingType: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'stock',
        'mutualFund',
        'bond',
        'CD',
        'option',
        'moneyMarketFund',
        'other',
        'remic',
        'future',
        'commodity',
        'currency',
        'unitInvestmentTrust',
        'employeeStockOption',
        'insuranceAnnuity',
        'unknown',
        'preferredStock',
        'ETF',
        'warrants',
        'ETN',
      ]),
    ).annotate({ readOnly: true }),
  ),
})

export type HoldingTypeListResponse = Schema.Schema.Type<typeof HoldingTypeListResponseSchema>

export const RowSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({
      description:
        'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  fieldRowChoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  form: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
})

export type Row = Schema.Schema.Type<typeof RowSchema>

export const LoginFormSchema = Schema.Struct({
  forgetPasswordURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
  formType: Schema.optionalKey(
    Schema.Literals(['login', 'questionAndAnswer', 'token', 'image']).annotate({
      description:
        'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
  ),
  loginHelp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  mfaInfoText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
      readOnly: true,
    }),
  ),
  mfaInfoTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  mfaTimeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
  ),
  row: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({
      description:
        'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    }),
  ),
})

export type LoginForm = Schema.Schema.Type<typeof LoginFormSchema>

export const ProfileSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(AccountAddressSchema).annotate({
      description:
        'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.Array(EmailSchema).annotate({
      description:
        'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
      readOnly: true,
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.Array(IdentifierSchema).annotate({
      description:
        'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  phoneNumber: Schema.optionalKey(
    Schema.Array(PhoneNumberSchema).annotate({
      description:
        'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      readOnly: true,
    }),
  ),
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const ProviderAccountPreferencesSchema = Schema.Struct({
  isAutoRefreshEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
    }),
  ),
  isDataExtractsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
    }),
  ),
  linkedProviderAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
      }),
  ),
})

export type ProviderAccountPreferences = Schema.Schema.Type<typeof ProviderAccountPreferencesSchema>

export const ProviderAccountSchema = Schema.Struct({
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  consentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  preferences: Schema.optionalKey(ProviderAccountPreferencesSchema),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'LOGIN_IN_PROGRESS',
      'USER_INPUT_REQUIRED',
      'IN_PROGRESS',
      'PARTIAL_SUCCESS',
      'SUCCESS',
      'FAILED',
      'MIGRATION_IN_PROGRESS',
    ]).annotate({
      description:
        'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type ProviderAccount = Schema.Schema.Type<typeof ProviderAccountSchema>

export const ProviderAccountDetailSchema = Schema.Struct({
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  consentId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    }),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  loginForm: Schema.optionalKey(
    Schema.Array(LoginFormSchema).annotate({
      description:
        'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  preferences: Schema.optionalKey(ProviderAccountPreferencesSchema),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'LOGIN_IN_PROGRESS',
      'USER_INPUT_REQUIRED',
      'IN_PROGRESS',
      'PARTIAL_SUCCESS',
      'SUCCESS',
      'FAILED',
      'MIGRATION_IN_PROGRESS',
    ]).annotate({
      description:
        'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type ProviderAccountDetail = Schema.Schema.Type<typeof ProviderAccountDetailSchema>

export const ProviderAccountDetailResponseSchema = Schema.Struct({
  providerAccount: Schema.optionalKey(
    Schema.Array(ProviderAccountDetailSchema).annotate({ readOnly: true }),
  ),
})

export type ProviderAccountDetailResponse = Schema.Schema.Type<
  typeof ProviderAccountDetailResponseSchema
>

export const ProviderAccountPreferencesRequestSchema = Schema.Struct({
  preferences: Schema.optionalKey(ProviderAccountPreferencesSchema),
})

export type ProviderAccountPreferencesRequest = Schema.Schema.Type<
  typeof ProviderAccountPreferencesRequestSchema
>

export const ProviderAccountProfileSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
  ),
  profile: Schema.optionalKey(
    Schema.Array(ProfileSchema).annotate({
      description:
        'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
      readOnly: true,
    }),
  ),
})

export type ProviderAccountProfile = Schema.Schema.Type<typeof ProviderAccountProfileSchema>

export const ProvidersDatasetSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.Array(AttributeSchema).annotate({
      description:
        'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    }),
  ),
  name: Schema.optionalKey(
    Schema.Literals(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']).annotate({
      description:
        'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
    }),
  ),
})

export type ProvidersDataset = Schema.Schema.Type<typeof ProvidersDatasetSchema>

export const ProviderAccountRequestSchema = Schema.Struct({
  aggregationSource: Schema.optionalKey(Schema.Literals(['SYSTEM', 'USER'])),
  consentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
      }),
  ),
  dataset: Schema.optionalKey(Schema.Array(ProvidersDatasetSchema)),
  datasetName: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']),
    ),
  ),
  field: Schema.Array(FieldSchema),
  preferences: Schema.optionalKey(ProviderAccountPreferencesSchema),
})

export type ProviderAccountRequest = Schema.Schema.Type<typeof ProviderAccountRequestSchema>

export const ProviderAccountResponseSchema = Schema.Struct({
  providerAccount: Schema.optionalKey(
    Schema.Array(ProviderAccountSchema).annotate({ readOnly: true }),
  ),
})

export type ProviderAccountResponse = Schema.Schema.Type<typeof ProviderAccountResponseSchema>

export const ProviderAccountUserProfileResponseSchema = Schema.Struct({
  providerAccount: Schema.optionalKey(
    Schema.Array(ProviderAccountProfileSchema).annotate({ readOnly: true }),
  ),
})

export type ProviderAccountUserProfileResponse = Schema.Schema.Type<
  typeof ProviderAccountUserProfileResponseSchema
>

export const ProviderDetailSchema = Schema.Struct({
  PRIORITY: Schema.optionalKey(
    Schema.Literals(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL']).annotate({
      description:
        'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CURRENT', 'BROKERAGE_CASH'])).annotate({
      description:
        'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  associatedProviderIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  authParameter: Schema.optionalKey(
    Schema.Array(Schema.Literals(['authorizationCode', 'idToken', 'authResponse'])).annotate({
      description:
        'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  authType: Schema.optionalKey(
    Schema.Literals(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS']).annotate({
      description:
        'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  capability: Schema.optionalKey(
    Schema.Array(CapabilitySchema).annotate({
      description:
        'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
      readOnly: true,
    }),
  ),
  countryISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(ProvidersDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  favicon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
  ),
  isAddedByUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  isAutoRefreshEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  isConsentRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  languageISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  loginForm: Schema.optionalKey(
    Schema.Array(LoginFormSchema).annotate({
      description:
        'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  loginUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  primaryLanguageISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['Supported', 'Beta', 'Unsupported']).annotate({
      description:
        'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
})

export type ProviderDetail = Schema.Schema.Type<typeof ProviderDetailSchema>

export const ProviderDetailResponseSchema = Schema.Struct({
  provider: Schema.optionalKey(Schema.Array(ProviderDetailSchema).annotate({ readOnly: true })),
})

export type ProviderDetailResponse = Schema.Schema.Type<typeof ProviderDetailResponseSchema>

export const ProvidersSchema = Schema.Struct({
  PRIORITY: Schema.optionalKey(
    Schema.Literals(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL']).annotate({
      description:
        'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CURRENT', 'BROKERAGE_CASH'])).annotate({
      description:
        'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  associatedProviderIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
      readOnly: true,
    }),
  ),
  authParameter: Schema.optionalKey(
    Schema.Array(Schema.Literals(['authorizationCode', 'idToken', 'authResponse'])).annotate({
      description:
        'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  authType: Schema.optionalKey(
    Schema.Literals(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS']).annotate({
      description:
        'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  capability: Schema.optionalKey(
    Schema.Array(CapabilitySchema).annotate({
      description:
        'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
      readOnly: true,
    }),
  ),
  countryISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(ProvidersDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  favicon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  forgetPasswordUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
  ),
  isAddedByUser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  isAutoRefreshEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  isConsentRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  languageISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  loginHelp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  loginUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
      readOnly: true,
    }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  primaryLanguageISOCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['Supported', 'Beta', 'Unsupported']).annotate({
      description:
        'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      readOnly: true,
    }),
  ),
})

export type Providers = Schema.Schema.Type<typeof ProvidersSchema>

export const ProviderResponseSchema = Schema.Struct({
  provider: Schema.optionalKey(Schema.Array(ProvidersSchema).annotate({ readOnly: true })),
})

export type ProviderResponse = Schema.Schema.Type<typeof ProviderResponseSchema>

export const TotalCountSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
})

export type TotalCount = Schema.Schema.Type<typeof TotalCountSchema>

export const ProvidersCountSchema = Schema.Struct({ TOTAL: Schema.optionalKey(TotalCountSchema) })

export type ProvidersCount = Schema.Schema.Type<typeof ProvidersCountSchema>

export const ProvidersCountResponseSchema = Schema.Struct({
  provider: Schema.optionalKey(ProvidersCountSchema),
})

export type ProvidersCountResponse = Schema.Schema.Type<typeof ProvidersCountResponseSchema>

export const RuleClauseSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.Literals(['amount', 'description']).annotate({
      description:
        'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  fieldValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals([
      'numberEquals',
      'numberLessThan',
      'numberLessThanEquals',
      'numberGreaterThan',
      'numberGreaterThanEquals',
      'stringEquals',
      'stringContains',
    ]).annotate({
      description:
        'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  ruleClauseId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  userDefinedRuleId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
})

export type RuleClause = Schema.Schema.Type<typeof RuleClauseSchema>

export const StatementSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
  ),
  amountDue: Schema.optionalKey(MoneySchema),
  apr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  billingPeriodEnd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  billingPeriodStart: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  cashAdvance: Schema.optionalKey(MoneySchema),
  cashApr: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
  ),
  interestAmount: Schema.optionalKey(MoneySchema),
  isLatest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  lastPaymentAmount: Schema.optionalKey(MoneySchema),
  lastPaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
  loanBalance: Schema.optionalKey(MoneySchema),
  minimumPayment: Schema.optionalKey(MoneySchema),
  newCharges: Schema.optionalKey(MoneySchema),
  principalAmount: Schema.optionalKey(MoneySchema),
  statementDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
      readOnly: true,
    }),
  ),
})

export type Statement = Schema.Schema.Type<typeof StatementSchema>

export const StatementResponseSchema = Schema.Struct({
  statement: Schema.optionalKey(Schema.Array(StatementSchema).annotate({ readOnly: true })),
})

export type StatementResponse = Schema.Schema.Type<typeof StatementResponseSchema>

export const TransactionSchema = Schema.Struct({
  CONTAINER: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]).annotate({
      description:
        "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
      readOnly: true,
    }),
  ),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  amount: Schema.optionalKey(MoneySchema),
  baseType: Schema.optionalKey(
    Schema.Literals(['CREDIT', 'DEBIT']).annotate({
      description:
        'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  categoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  categorySource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  categoryType: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER',
      'DEFERRED_COMPENSATION',
      'UNCATEGORIZE',
      'INCOME',
      'EXPENSE',
    ]).annotate({
      description:
        'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  checkNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
      readOnly: true,
    }),
  ),
  commission: Schema.optionalKey(MoneySchema),
  createdDate: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  cusipNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(DescriptionSchema),
  detailCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
  ),
  highLevelCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  holdingDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  interest: Schema.optionalKey(MoneySchema),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  memo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  merchant: Schema.optionalKey(MerchantSchema),
  parentCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
  ),
  postDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  price: Schema.optionalKey(MoneySchema),
  principal: Schema.optionalKey(MoneySchema),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  runningBalance: Schema.optionalKey(MoneySchema),
  sedol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  settleDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
      readOnly: true,
    }),
  ),
  sourceType: Schema.optionalKey(
    Schema.Literals(['AGGREGATED', 'MANUAL']).annotate({
      description:
        'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED']).annotate({
      description:
        'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  subType: Schema.optionalKey(
    Schema.Literals([
      'AUTH_HOLD',
      'AUTH_REQUEST',
      'OVERDRAFT_CHARGE',
      'CREDIT_ADJUSTMENT',
      'PIN_DEBIT',
      'BANK_DIRECT_DEPOSIT',
      'DIVIDEND_DEPOSIT',
      'INTEREST_SAVINGS',
      'INTEREST_ADJUSTMENT',
      'ONLINE_PURCHASE',
      'PURCHASED_WITH_CHECK',
      'RECURRING_BILLING',
      'TAX_PAYMENT',
      'PAYMENT_BY_CHECK',
      'PAYMENT_PLAN',
      'FEE_REFUND',
      'WIRE_TRANSFER_CHARGE',
      'ACCOUNT_TO_ACCOUNT_TRANSFER',
      'BANK_TO_BANK_TRANSACTION',
      'BANK_TO_NON_BANK_ACCOUNT_TRANSFER',
      'CASH_WITHDRAWAL_AT_FI',
      'ATM_CASH_WITHDRAWAL',
      'AUTH_PROCESSING',
      'AUTH_RELEASE',
      'PRE_AUTH',
      'AUTH_COMPLETE',
      'AUTH_VOID',
      'BALANCE_ENQUIRY',
      'ACCOUNT_VERIFICATION',
      'PRE_AUTH_COMPLETION',
      'SERVICE_CHARGE',
      'SERVICE_CHARGE_FEE_REFUND',
      'RETURNED_CHECK_CHARGE',
      'RETURNED_CHECK_REIMBURSEMENT',
      'CASH_ADVANCE',
      'BILL_PAY_CHARGE',
      'CHECK_IMAGE_SERVICE_CHARGE',
      'OVERDRAFT_PROTECTION_CHARGE',
      'STOP_PAYMENT_CHARGE',
      'CHECKS_ORDERING_CHARGE',
      'MONTHLY_MAINTENANCE_CHARGE',
      'DEBIT_CARD_FEE',
      'CONVENIENCE_FEE',
      'PERSONAL_LOAN_CREDIT',
      'CREDIT_CARD_CREDIT',
      'AUTO_LOAN',
      'HOME_LOAN_MORTGAGE',
      'SHORT_TERM_CREDIT',
      'SIGNATURE_DEBIT',
      'CONTACT_LESS_DEBIT',
      'DEFERRED_DEPOSIT',
      'DEFERRED_BILL_PAY',
      'INSTALLMENT_PAYMENT',
      'RECURRING_SUBSCRIPTION_PAYMENT',
      'HOLD_CHECK_PAYMENT',
      'CAPITAL_GAINS_DISTIBUTION',
      'CG_LONG_TERM_DEPOSIT',
      'OPEN_SALE_DEPOSIT',
      'INTEREST__CHECK',
      'PURCHASE_VOID',
      'PURCHASE_WITH_CREDIT_CARD',
      'PURCHASE_WITH_DEBIT_CARD',
      'CHARGE_A_REPEAT_CUSTOMER',
      'DOWN_PAYMENT_OR_ANNUITY_PAYMENT_OR_DIRECT_PAYMENT',
      'FEE_PAYMENT',
      'FINANCE_CHARGE_REFUND',
      'TRANSACTION_VOID',
      'FEE_VOID',
      'DEBIT_CARD_WITHDRAWAL_AT_STORE',
      'ELECTRONIC_PAYMENT',
      'ACH_DEBIT',
      'ATM_TELLER_DEPOSIT',
      'POS_DEBIT',
      'BANK_ADJUSTMENT',
      'CHARGES_FEES',
      'INTEREST',
      'DEPOSITS_CREDITS',
      'PAYMENT',
      'PURCHASE',
      'REFUND',
      'TRANSFER',
      'WITHDRAWAL',
      'OTHER_DEPOSITS',
      'OTHER_WITHDRAWALS',
      'ADJUSTMENT',
      'FINANCE_CHARGE',
      'OTHER_CHARGES_FEES',
      'ANNUAL_FEE',
      'DEPOSIT',
      'DIRECT_DEPOSIT_SALARY',
      'INVESTMENT_INCOME_CASH',
      'SSA',
      'REWARDS',
      'CHECK_DEPOSIT',
      'MOBILE_REMOTE_DEPOSIT',
      'TELLER_DEPOSIT',
      'TAX_REFUND',
      'CREDIT_CARD_PAYMENT',
      'INSURANCE_PAYMENT',
      'UTILITIES_PAYMENT',
      'CHILD_SUPPORT',
      'LOAN',
      'PERSONAL_LOAN',
      'STUDENT_LOAN',
      'SALES_TAX',
      'REIMBURSEMENT',
      'BALANCE_TRANSFER',
      'WIRE_TRANSFER',
      'OVERDRAFT_PROTECTION',
      'DEBIT',
      'CREDIT',
      'NSF_FEES',
    ]).annotate({
      description:
        'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
  transactionDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
      readOnly: true,
    }),
  ),
  valoren: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
      readOnly: true,
    }),
  ),
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionCategorizationRuleSchema = Schema.Struct({
  categoryLevelId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  memId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  ruleClauses: Schema.optionalKey(
    Schema.Array(RuleClauseSchema).annotate({
      description:
        'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  rulePriority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  transactionCategorisationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  userDefinedRuleId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
})

export type TransactionCategorizationRule = Schema.Schema.Type<
  typeof TransactionCategorizationRuleSchema
>

export const TransactionCategorizationRuleInfoSchema = Schema.Struct({
  categoryId: Schema.Number.check(Schema.isInt32()),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ruleClause: Schema.Array(FieldOperationSchema),
  source: Schema.optionalKey(Schema.Literals(['SYSTEM', 'USER'])),
})

export type TransactionCategorizationRuleInfo = Schema.Schema.Type<
  typeof TransactionCategorizationRuleInfoSchema
>

export const TransactionCategorizationRuleRequestSchema = Schema.Struct({
  rule: TransactionCategorizationRuleInfoSchema,
})

export type TransactionCategorizationRuleRequest = Schema.Schema.Type<
  typeof TransactionCategorizationRuleRequestSchema
>

export const TransactionCategorizationRuleResponseSchema = Schema.Struct({
  txnRules: Schema.optionalKey(
    Schema.Array(TransactionCategorizationRuleSchema).annotate({ readOnly: true }),
  ),
})

export type TransactionCategorizationRuleResponse = Schema.Schema.Type<
  typeof TransactionCategorizationRuleResponseSchema
>

export const TransactionCategorySchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  classification: Schema.optionalKey(
    Schema.Literals(['PERSONAL', 'BUSINESS']).annotate({
      description:
        'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  defaultCategoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  defaultHighLevelCategoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  detailCategory: Schema.optionalKey(
    Schema.Array(DetailCategorySchema).annotate({
      description:
        'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  highLevelCategoryId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  highLevelCategoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER',
      'DEFERRED_COMPENSATION',
      'UNCATEGORIZE',
      'INCOME',
      'EXPENSE',
    ]).annotate({
      description:
        'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type TransactionCategory = Schema.Schema.Type<typeof TransactionCategorySchema>

export const TransactionCategoryRequestSchema = Schema.Struct({
  categoryName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  parentCategoryId: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  source: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type TransactionCategoryRequest = Schema.Schema.Type<typeof TransactionCategoryRequestSchema>

export const TransactionCategoryResponseSchema = Schema.Struct({
  transactionCategory: Schema.optionalKey(
    Schema.Array(TransactionCategorySchema).annotate({ readOnly: true }),
  ),
})

export type TransactionCategoryResponse = Schema.Schema.Type<
  typeof TransactionCategoryResponseSchema
>

export const TransactionTotalSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type TransactionTotal = Schema.Schema.Type<typeof TransactionTotalSchema>

export const TransactionCountSchema = Schema.Struct({
  TOTAL: Schema.optionalKey(TransactionTotalSchema),
})

export type TransactionCount = Schema.Schema.Type<typeof TransactionCountSchema>

export const TransactionCountResponseSchema = Schema.Struct({
  transaction: Schema.optionalKey(TransactionCountSchema),
})

export type TransactionCountResponse = Schema.Schema.Type<typeof TransactionCountResponseSchema>

export const UpdateTransactionSchema = Schema.Struct({
  categoryId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  categorySource: Schema.Literals(['SYSTEM', 'USER']),
  container: Schema.Literals([
    'bank',
    'creditCard',
    'investment',
    'insurance',
    'loan',
    'reward',
    'realEstate',
    'otherAssets',
    'otherLiabilities',
  ]),
  description: Schema.optionalKey(DescriptionSchema),
  memo: Schema.optionalKey(Schema.String),
})

export type UpdateTransaction = Schema.Schema.Type<typeof UpdateTransactionSchema>

export const TransactionRequestSchema = Schema.Struct({ transaction: UpdateTransactionSchema })

export type TransactionRequest = Schema.Schema.Type<typeof TransactionRequestSchema>

export const TransactionResponseSchema = Schema.Struct({
  transaction: Schema.optionalKey(Schema.Array(TransactionSchema).annotate({ readOnly: true })),
})

export type TransactionResponse = Schema.Schema.Type<typeof TransactionResponseSchema>

export const UpdateAccountInfoSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  accountStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']),
  ),
  address: Schema.optionalKey(AccountAddressSchema),
  amountDue: Schema.optionalKey(MoneySchema),
  balance: Schema.optionalKey(MoneySchema),
  container: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]),
  ),
  dueDate: Schema.optionalKey(Schema.String),
  frequency: Schema.optionalKey(
    Schema.Literals([
      'DAILY',
      'ONE_TIME',
      'WEEKLY',
      'EVERY_2_WEEKS',
      'SEMI_MONTHLY',
      'MONTHLY',
      'QUARTERLY',
      'SEMI_ANNUALLY',
      'ANNUALLY',
      'EVERY_2_MONTHS',
      'EBILL',
      'FIRST_DAY_MONTHLY',
      'LAST_DAY_MONTHLY',
      'EVERY_4_WEEKS',
      'UNKNOWN',
      'OTHER',
    ]),
  ),
  homeValue: Schema.optionalKey(MoneySchema),
  includeInNetWorth: Schema.optionalKey(Schema.String),
  isEbillEnrolled: Schema.optionalKey(Schema.String),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  nickname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
})

export type UpdateAccountInfo = Schema.Schema.Type<typeof UpdateAccountInfoSchema>

export const UpdateAccountRequestSchema = Schema.Struct({ account: UpdateAccountInfoSchema })

export type UpdateAccountRequest = Schema.Schema.Type<typeof UpdateAccountRequestSchema>

export const UpdateCategoryRequestSchema = Schema.Struct({
  categoryName: Schema.optionalKey(Schema.String),
  highLevelCategoryName: Schema.optionalKey(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    ),
  source: Schema.Literals(['SYSTEM', 'USER']),
})

export type UpdateCategoryRequest = Schema.Schema.Type<typeof UpdateCategoryRequestSchema>

export const UpdateCobrandNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    }),
  ),
})

export type UpdateCobrandNotificationEvent = Schema.Schema.Type<
  typeof UpdateCobrandNotificationEventSchema
>

export const UpdateCobrandNotificationEventRequestSchema = Schema.Struct({
  event: UpdateCobrandNotificationEventSchema,
})

export type UpdateCobrandNotificationEventRequest = Schema.Schema.Type<
  typeof UpdateCobrandNotificationEventRequestSchema
>

export const UpdateConfigsNotificationEventSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    }),
  ),
})

export type UpdateConfigsNotificationEvent = Schema.Schema.Type<
  typeof UpdateConfigsNotificationEventSchema
>

export const UpdateConfigsNotificationEventRequestSchema = Schema.Struct({
  event: UpdateConfigsNotificationEventSchema,
})

export type UpdateConfigsNotificationEventRequest = Schema.Schema.Type<
  typeof UpdateConfigsNotificationEventRequestSchema
>

export const UserAddressSchema = Schema.Struct({
  address1: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.String),
  address3: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.String),
})

export type UserAddress = Schema.Schema.Type<typeof UserAddressSchema>

export const UserRequestPreferencesSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Literals([
      'AUD',
      'BRL',
      'CAD',
      'EUR',
      'GBP',
      'HKD',
      'IDR',
      'INR',
      'JPY',
      'NZD',
      'SGD',
      'USD',
      'ZAR',
      'CNY',
      'VND',
      'MYR',
      'CHF',
    ]).annotate({
      description:
        'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
    }),
  ),
  dateFormat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.Literals(['en_US', 'en_ES', 'fr_CA', 'zh_CN']).annotate({
      description:
        'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
    }),
  ),
})

export type UserRequestPreferences = Schema.Schema.Type<typeof UserRequestPreferencesSchema>

export const UpdateUserRegistrationSchema = Schema.Struct({
  address: Schema.optionalKey(UserAddressSchema),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(NameSchema),
  preferences: Schema.optionalKey(UserRequestPreferencesSchema),
  segmentName: Schema.optionalKey(Schema.String),
})

export type UpdateUserRegistration = Schema.Schema.Type<typeof UpdateUserRegistrationSchema>

export const UpdateUserRequestSchema = Schema.Struct({ user: UpdateUserRegistrationSchema })

export type UpdateUserRequest = Schema.Schema.Type<typeof UpdateUserRequestSchema>

export const VerificationBankTransferCodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE']).annotate({
      description:
        'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
    }),
  ),
})

export type VerificationBankTransferCode = Schema.Schema.Type<
  typeof VerificationBankTransferCodeSchema
>

export const VerificationAccountSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ),
  accountType: Schema.Literals(['SAVINGS', 'CHECKING']),
  bankTransferCode: VerificationBankTransferCodeSchema,
})

export type VerificationAccount = Schema.Schema.Type<typeof VerificationAccountSchema>

export const VerificationTransactionSchema = Schema.Struct({
  amount: MoneySchema,
  baseType: Schema.Literals(['CREDIT', 'DEBIT']),
})

export type VerificationTransaction = Schema.Schema.Type<typeof VerificationTransactionSchema>

export const UpdateVerificationSchema = Schema.Struct({
  account: Schema.optionalKey(VerificationAccountSchema),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'DATA_NOT_AVAILABLE',
      'ACCOUNT_HOLDER_MISMATCH',
      'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
      'BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'EXPIRED',
      'DATA_MISMATCH',
      'INSTRUCTION_GENERATION_ERROR',
    ]).annotate({
      description:
        'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  transaction: Schema.Array(VerificationTransactionSchema),
  verificationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  verificationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']).annotate({
      description:
        'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      readOnly: true,
    }),
  ),
  verificationType: Schema.optionalKey(
    Schema.Literals(['MATCHING', 'CHALLENGE_DEPOSIT']).annotate({
      description:
        'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
    }),
  ),
})

export type UpdateVerification = Schema.Schema.Type<typeof UpdateVerificationSchema>

export const UpdateVerificationRequestSchema = Schema.Struct({
  verification: Schema.optionalKey(UpdateVerificationSchema),
})

export type UpdateVerificationRequest = Schema.Schema.Type<typeof UpdateVerificationRequestSchema>

export const UpdatedProviderAccountSchema = Schema.Struct({
  aggregationSource: Schema.optionalKey(
    Schema.Literals(['SYSTEM', 'USER']).annotate({
      description:
        'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.Array(AccountDatasetSchema).annotate({
      description:
        'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  isManual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  loginForm: Schema.optionalKey(
    Schema.Array(LoginFormSchema).annotate({
      description:
        'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  oauthMigrationStatus: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']).annotate({
      description:
        'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
      readOnly: true,
    }),
  ),
  providerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'LOGIN_IN_PROGRESS',
      'USER_INPUT_REQUIRED',
      'IN_PROGRESS',
      'PARTIAL_SUCCESS',
      'SUCCESS',
      'FAILED',
      'MIGRATION_IN_PROGRESS',
    ]).annotate({
      description:
        'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
})

export type UpdatedProviderAccount = Schema.Schema.Type<typeof UpdatedProviderAccountSchema>

export const UpdatedProviderAccountResponseSchema = Schema.Struct({
  providerAccount: Schema.optionalKey(
    Schema.Array(UpdatedProviderAccountSchema).annotate({ readOnly: true }),
  ),
})

export type UpdatedProviderAccountResponse = Schema.Schema.Type<
  typeof UpdatedProviderAccountResponseSchema
>

export const UserResponsePreferencesSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Literals([
      'AUD',
      'BRL',
      'CAD',
      'EUR',
      'GBP',
      'HKD',
      'IDR',
      'INR',
      'JPY',
      'NZD',
      'SGD',
      'USD',
      'ZAR',
      'CNY',
      'VND',
      'MYR',
      'CHF',
    ]).annotate({
      description:
        'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
    }),
  ),
  dateFormat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.Literals(['en_US', 'en_ES', 'fr_CA', 'zh_CN']).annotate({
      description:
        'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
    }),
  ),
})

export type UserResponsePreferences = Schema.Schema.Type<typeof UserResponsePreferencesSchema>

export const UserSessionSchema = Schema.Struct({
  userSession: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
      readOnly: true,
    }),
  ),
})

export type UserSession = Schema.Schema.Type<typeof UserSessionSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
  ),
  loginName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  preferences: Schema.optionalKey(UserResponsePreferencesSchema),
  roleType: Schema.optionalKey(Schema.Literal('INDIVIDUAL')),
  session: Schema.optionalKey(UserSessionSchema),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserAccessTokenSchema = Schema.Struct({
  accessTokens: Schema.optionalKey(Schema.Array(AccessTokensSchema)),
})

export type UserAccessToken = Schema.Schema.Type<typeof UserAccessTokenSchema>

export const UserAccessTokensResponseSchema = Schema.Struct({
  user: Schema.optionalKey(UserAccessTokenSchema),
})

export type UserAccessTokensResponse = Schema.Schema.Type<typeof UserAccessTokensResponseSchema>

export const UserDetailSchema = Schema.Struct({
  address: Schema.optionalKey(UserAddressSchema),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
  ),
  loginName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  preferences: Schema.optionalKey(UserResponsePreferencesSchema),
  roleType: Schema.optionalKey(Schema.Literal('INDIVIDUAL')),
  segmentName: Schema.optionalKey(Schema.String),
})

export type UserDetail = Schema.Schema.Type<typeof UserDetailSchema>

export const UserDetailResponseSchema = Schema.Struct({
  user: Schema.optionalKey(UserDetailSchema),
})

export type UserDetailResponse = Schema.Schema.Type<typeof UserDetailResponseSchema>

export const UserRegistrationSchema = Schema.Struct({
  address: Schema.optionalKey(UserAddressSchema),
  email: Schema.optionalKey(Schema.String),
  loginName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  name: Schema.optionalKey(NameSchema),
  preferences: Schema.optionalKey(UserRequestPreferencesSchema),
  segmentName: Schema.optionalKey(Schema.String),
})

export type UserRegistration = Schema.Schema.Type<typeof UserRegistrationSchema>

export const UserRequestSchema = Schema.Struct({ user: UserRegistrationSchema })

export type UserRequest = Schema.Schema.Type<typeof UserRequestSchema>

export const UserResponseSchema = Schema.Struct({ user: Schema.optionalKey(UserSchema) })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const VerificationSchema = Schema.Struct({
  account: Schema.optionalKey(VerificationAccountSchema),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'DATA_NOT_AVAILABLE',
      'ACCOUNT_HOLDER_MISMATCH',
      'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
      'BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'EXPIRED',
      'DATA_MISMATCH',
      'INSTRUCTION_GENERATION_ERROR',
    ]).annotate({
      description:
        'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  verificationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  verificationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']).annotate({
      description:
        'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      readOnly: true,
    }),
  ),
  verificationType: Schema.optionalKey(
    Schema.Literals(['MATCHING', 'CHALLENGE_DEPOSIT']).annotate({
      description:
        'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
    }),
  ),
})

export type Verification = Schema.Schema.Type<typeof VerificationSchema>

export const VerificationRequestSchema = Schema.Struct({ verification: VerificationSchema })

export type VerificationRequest = Schema.Schema.Type<typeof VerificationRequestSchema>

export const VerificationResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(Schema.Array(VerificationSchema).annotate({ readOnly: true })),
})

export type VerificationResponse = Schema.Schema.Type<typeof VerificationResponseSchema>

export const VerificationStatusSchema = Schema.Struct({
  account: Schema.optionalKey(VerificationAccountSchema),
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'DATA_NOT_AVAILABLE',
      'ACCOUNT_HOLDER_MISMATCH',
      'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
      'BANK_TRANSFER_CODE_NOT_AVAILABLE',
      'EXPIRED',
      'DATA_MISMATCH',
      'INSTRUCTION_GENERATION_ERROR',
    ]).annotate({
      description:
        'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  remainingAttempts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ readOnly: true }),
  ),
  verificationDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      readOnly: true,
    }),
  ),
  verificationId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']).annotate({
      description:
        'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      readOnly: true,
    }),
  ),
  verificationType: Schema.optionalKey(
    Schema.Literals(['MATCHING', 'CHALLENGE_DEPOSIT']).annotate({
      description:
        'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
    }),
  ),
})

export type VerificationStatus = Schema.Schema.Type<typeof VerificationStatusSchema>

export const VerificationStatusResponseSchema = Schema.Struct({
  verification: Schema.optionalKey(
    Schema.Array(VerificationStatusSchema).annotate({ readOnly: true }),
  ),
})

export type VerificationStatusResponse = Schema.Schema.Type<typeof VerificationStatusResponseSchema>

export const VerifiedAccountSchema = Schema.Struct({
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
      readOnly: true,
    }),
  ),
  accountType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
      readOnly: true,
    }),
  ),
  bankTransferCode: Schema.optionalKey(
    Schema.Array(BankTransferCodeSchema).annotate({
      description:
        'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
      readOnly: true,
    }),
  ),
  fullAccountNumber: Schema.optionalKey(Schema.String),
  holder: Schema.optionalKey(Schema.Array(AccountHolderSchema)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  providerAccountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
        readOnly: true,
      }),
  ),
  providerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
      readOnly: true,
    }),
  ),
})

export type VerifiedAccount = Schema.Schema.Type<typeof VerifiedAccountSchema>

export const VerifyTransactionCriteriaSchema = Schema.Struct({
  amount: Schema.Number,
  baseType: Schema.optionalKey(
    Schema.Literals(['CREDIT', 'DEBIT']).annotate({
      description:
        'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
    }),
  ),
  date: Schema.String,
  dateVariance: Schema.optionalKey(Schema.String),
  keyword: Schema.optionalKey(Schema.String),
  matched: Schema.optionalKey(
    Schema.Literals(['COMPLETE', 'NONE']).annotate({
      description: 'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
      readOnly: true,
    }),
  ),
  verifiedTransaction: Schema.optionalKey(
    Schema.Array(TransactionSchema).annotate({ readOnly: true }),
  ),
})

export type VerifyTransactionCriteria = Schema.Schema.Type<typeof VerifyTransactionCriteriaSchema>

export const VerifyAccountSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Array(VerifiedAccountSchema)),
  transactionCriteria: Schema.optionalKey(Schema.Array(VerifyTransactionCriteriaSchema)),
})

export type VerifyAccount = Schema.Schema.Type<typeof VerifyAccountSchema>

export const VerifyAccountRequestSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  container: Schema.optionalKey(
    Schema.Literals([
      'bank',
      'creditCard',
      'investment',
      'insurance',
      'loan',
      'reward',
      'realEstate',
      'otherAssets',
      'otherLiabilities',
    ]),
  ),
  transactionCriteria: Schema.Array(VerifyTransactionCriteriaSchema),
})

export type VerifyAccountRequest = Schema.Schema.Type<typeof VerifyAccountRequestSchema>

export const VerifyAccountResponseSchema = Schema.Struct({
  verifyAccount: Schema.optionalKey(VerifyAccountSchema),
})

export type VerifyAccountResponse = Schema.Schema.Type<typeof VerifyAccountResponseSchema>

export const YodleeErrorSchema = Schema.Struct({
  errorCode: Schema.optionalKey(Schema.String),
  errorMessage: Schema.optionalKey(Schema.String),
  referenceCode: Schema.optionalKey(Schema.String),
})

export type YodleeError = Schema.Schema.Type<typeof YodleeErrorSchema>

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      container: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      providerAccountId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAccountRequestSchema),
})

export const postAccountsEvaluateAddressHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EvaluateAddressRequestSchema),
})

export const getAccountsHistoricalBalancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      includeCF: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      toDate: Schema.optionalKey(Schema.String),
      top: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
})

export const putAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAccountRequestSchema),
})

export const deleteAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getAuthApiKeyHandler = defineHandler({})

export const postAuthApiKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiKeyRequestSchema),
})

export const deleteAuthApiKeyKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const postAuthTokenHandler = defineHandler({})

export const deleteAuthTokenHandler = defineHandler({})

export const getCobrandConfigNotificationsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.optionalKey(
        Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
      ),
    }),
  ),
})

export const putCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateCobrandNotificationEventRequestSchema),
})

export const postCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCobrandNotificationEventRequestSchema),
})

export const deleteCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
})

export const postCobrandLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CobrandLoginRequestSchema),
})

export const postCobrandLogoutHandler = defineHandler({})

export const getCobrandPublicKeyHandler = defineHandler({})

export const getConfigsNotificationsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.optionalKey(
        Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
      ),
    }),
  ),
})

export const putConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateConfigsNotificationEventRequestSchema),
})

export const postConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateConfigsNotificationEventRequestSchema),
})

export const deleteConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventName: Schema.Literals(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
    }),
  ),
})

export const getConfigsPublicKeyHandler = defineHandler({})

export const getDataExtractsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ eventName: Schema.String, fromDate: Schema.String, toDate: Schema.String }),
  ),
})

export const getDataExtractsUserDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fromDate: Schema.String, loginName: Schema.String, toDate: Schema.String }),
  ),
})

export const getDerivedHoldingSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountIds: Schema.optionalKey(Schema.String),
      classificationType: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getDerivedNetworthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountIds: Schema.optionalKey(Schema.String),
      container: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      interval: Schema.optionalKey(Schema.String),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      toDate: Schema.optionalKey(Schema.String),
      top: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getDerivedTransactionSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      categoryId: Schema.optionalKey(Schema.String),
      categoryType: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      groupBy: Schema.String,
      include: Schema.optionalKey(Schema.String),
      includeUserCategory: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      interval: Schema.optionalKey(Schema.String),
      toDate: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Keyword: Schema.optionalKey(Schema.String),
      accountId: Schema.optionalKey(Schema.String),
      docType: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      toDate: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })),
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String })),
})

export const getHoldingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      'assetClassification.classificationType': Schema.optionalKey(Schema.String),
      classificationValue: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      providerAccountId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getHoldingsAssetClassificationListHandler = defineHandler({})

export const getHoldingsHoldingTypeListHandler = defineHandler({})

export const getHoldingsSecuritiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ holdingId: Schema.optionalKey(Schema.String) })),
})

export const getProviderAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      providerIds: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProviderAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ providerAccountIds: Schema.String })),
  json: Schema.toStandardSchemaV1(ProviderAccountRequestSchema),
})

export const getProviderAccountsProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ providerAccountId: Schema.optionalKey(Schema.String) }),
  ),
})

export const getProviderAccountsProviderAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerAccountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProviderAccountsProviderAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerAccountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putProviderAccountsProviderAccountIdPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerAccountId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProviderAccountPreferencesRequestSchema),
})

export const getProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      capability: Schema.optionalKey(Schema.String),
      dataset$filter: Schema.optionalKey(Schema.String),
      fullAccountNumberFields: Schema.optionalKey(Schema.String),
      institutionId: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      priority: Schema.optionalKey(Schema.String),
      providerId: Schema.optionalKey(Schema.String),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      top: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
})

export const getProvidersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      capability: Schema.optionalKey(Schema.String),
      dataset$filter: Schema.optionalKey(Schema.String),
      fullAccountNumberFields: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      priority: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      container: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      isLatest: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      baseType: Schema.optionalKey(Schema.String),
      categoryId: Schema.optionalKey(Schema.String),
      categoryType: Schema.optionalKey(Schema.String),
      container: Schema.optionalKey(Schema.String),
      detailCategoryId: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      highLevelCategoryId: Schema.optionalKey(Schema.String),
      keyword: Schema.optionalKey(Schema.String),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      toDate: Schema.optionalKey(Schema.String),
      top: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTransactionsCategoriesHandler = defineHandler({})

export const putTransactionsCategoriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateCategoryRequestSchema),
})

export const postTransactionsCategoriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionCategoryRequestSchema),
})

export const getTransactionsCategoriesRulesHandler = defineHandler({})

export const postTransactionsCategoriesRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String),
      ruleParam: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransactionCategorizationRuleRequestSchema),
})

export const postTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('run').pipe(Schema.withDecodingDefaultType(Effect.succeed('run'))),
    }),
  ),
})

export const deleteTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getTransactionsCategoriesTxnRulesHandler = defineHandler({})

export const deleteTransactionsCategoriesCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      categoryId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getTransactionsCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      baseType: Schema.optionalKey(Schema.String),
      categoryId: Schema.optionalKey(Schema.String),
      categoryType: Schema.optionalKey(Schema.String),
      container: Schema.optionalKey(Schema.String),
      detailCategoryId: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(Schema.String),
      highLevelCategoryId: Schema.optionalKey(Schema.String),
      keyword: Schema.optionalKey(Schema.String),
      toDate: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      transactionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransactionRequestSchema),
})

export const getUserHandler = defineHandler({})

export const putUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserRequestSchema),
})

export const getUserAccessTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ appIds: Schema.String })),
})

export const postUserLogoutHandler = defineHandler({})

export const postUserRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserRequestSchema),
})

export const postUserSamlLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      issuer: Schema.String,
      samlResponse: Schema.String,
      source: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteUserUnregisterHandler = defineHandler({})

export const getVerificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.optionalKey(Schema.String),
      providerAccountId: Schema.optionalKey(Schema.String),
      verificationType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putVerificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateVerificationRequestSchema),
})

export const postVerificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VerificationRequestSchema),
})

export const postVerifyAccountProviderAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerAccountId: Schema.String })),
  json: Schema.toStandardSchemaV1(VerifyAccountRequestSchema),
})
