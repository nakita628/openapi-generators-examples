import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessTokensSchema = type({
  'appId?': type('string').describe(
    'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
  ),
  'url?': type('string').describe(
    'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
  ),
  'value?': type('string').describe(
    'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
  ),
})

export type AccessTokens = typeof AccessTokensSchema.infer

export const MoneySchema = type({
  amount: 'number',
  currency: type.enumerated(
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
  ),
})

export type Money = typeof MoneySchema.infer

export const AccountAddressSchema = type({
  'address1?': 'string',
  'address2?': 'string',
  'address3?': 'string',
  'city?': 'string',
  'country?': 'string',
  'sourceType?': 'string',
  'state?': 'string',
  'street?': 'string',
  'type?':
    "'HOME' | 'BUSINESS' | 'POBOX' | 'RETAIL' | 'OFFICE' | 'SMALL_BUSINESS' | 'COMMUNICATION' | 'PERMANENT' | 'STATEMENT_ADDRESS' | 'PAYMENT' | 'PAYOFF' | 'UNKNOWN'",
  'zip?': 'string',
})

export type AccountAddress = typeof AccountAddressSchema.infer

export const AutoRefreshSchema = type({
  'additionalStatus?': type(
    "'SCHEDULED' | 'TEMP_ERROR' | 'SITE_BLOCKING' | 'SITE_NOT_SUPPORTED' | 'REAL_TIME_MFA_REQUIRED' | 'USER_ACTION_REQUIRED' | 'UNSUBSCRIBED' | 'MANUAL_ACCOUNT'",
  ).describe(
    'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
  ),
  'asOfDate?': type('string').describe(
    'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'status?': type("'ENABLED' | 'DISABLED'").describe(
    'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
  ),
})

export type AutoRefresh = typeof AutoRefreshSchema.infer

export const BankTransferCodeSchema = type({
  'id?': type('string').describe(
    "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
  ),
  'type?': type("'BSB' | 'IFSC' | 'ROUTING_NUMBER' | 'SORT_CODE'").describe(
    'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
  ),
})

export type BankTransferCode = typeof BankTransferCodeSchema.infer

export const CoverageAmountSchema = type({
  'cover?': MoneySchema,
  'limitType?': type("'IN_NETWORK' | 'OUT_NETWORK'").describe(
    'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
  ),
  'met?': MoneySchema,
  'type?': type(
    "'DEDUCTIBLE' | 'OUT_OF_POCKET' | 'ANNUAL_BENEFIT' | 'MAX_BENEFIT' | 'COVERAGE_AMOUNT' | 'MONTHLY_BENEFIT' | 'OTHER'",
  ).describe(
    'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
  ),
  'unitType?': type("'PER_FAMILY' | 'PER_MEMBER'").describe(
    'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
  ),
})

export type CoverageAmount = typeof CoverageAmountSchema.infer

export const CoverageSchema = type({
  'amount?': type(CoverageAmountSchema)
    .array()
    .describe(
      'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'endDate?': type('string').describe(
    'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'planType?': type("'PPO' | 'HMO' | 'UNKNOWN'").describe(
    'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
  ),
  'startDate?': type('string').describe(
    'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'type?': type(
    "'VISION' | 'DENTAL' | 'MEDICAL' | 'HEALTH' | 'DEATH_COVER' | 'TOTAL_PERMANENT_DISABILITY' | 'ACCIDENTAL_DEATH_COVER' | 'INCOME_PROTECTION' | 'DEATH_TOTAL_PERMANENT_DISABILITY' | 'OTHER'",
  ).describe(
    'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
  ),
})

export type Coverage = typeof CoverageSchema.infer

export const AccountDatasetSchema = type({
  'additionalStatus?': type
    .enumerated(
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
    )
    .describe(
      'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
    ),
  'lastUpdateAttempt?': type('string').describe(
    'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'name?': type("'BASIC_AGG_DATA' | 'ADVANCE_AGG_DATA' | 'ACCT_PROFILE' | 'DOCUMENT'").describe(
    'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
  'nextUpdateScheduled?': type('string').describe(
    'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'updateEligibility?': type(
    "'ALLOW_UPDATE' | 'ALLOW_UPDATE_WITH_CREDENTIALS' | 'DISALLOW_UPDATE'",
  ).describe(
    'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
  ),
})

export type AccountDataset = typeof AccountDatasetSchema.infer

export const FullAccountNumberListSchema = type({
  'paymentAccountNumber?': type('string').describe(
    'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'unmaskedAccountNumber?': type('string').describe(
    'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
})

export type FullAccountNumberList = typeof FullAccountNumberListSchema.infer

export const IdentifierSchema = type({
  'type?': type("'NIE' | 'DNI' | 'EIN' | 'BN' | 'AADHAR' | 'NIN' | 'NRIC'").describe(
    'Type of Identifier',
  ),
  'value?': type('string').describe('Value of the identifier'),
})

export type Identifier = typeof IdentifierSchema.infer

export const NameSchema = type({
  'first?': 'string',
  'fullName?': 'string',
  'last?': 'string',
  'middle?': 'string',
})

export type Name = typeof NameSchema.infer

export const AccountHolderSchema = type({
  'gender?': type('string').describe(
    'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'identifier?': type(IdentifierSchema)
    .array()
    .describe(
      'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'name?': NameSchema,
  'ownership?': type(
    "'PRIMARY' | 'SECONDARY' | 'CUSTODIAN' | 'OTHERS' | 'POWER_OF_ATTORNEY' | 'TRUSTEE' | 'JOINT_OWNER' | 'BENEFICIARY' | 'AAS' | 'BUSINESS' | 'DBA' | 'TRUST'",
  ).describe(
    'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
  ),
})

export type AccountHolder = typeof AccountHolderSchema.infer

export const LoanPayoffDetailsSchema = type({
  'outstandingBalance?': MoneySchema,
  'payByDate?': type('string').describe(
    'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
  ),
  'payoffAmount?': MoneySchema,
})

export type LoanPayoffDetails = typeof LoanPayoffDetailsSchema.infer

export const PaymentIdentifierSchema = type({
  'type?': type("'REFERENCE_NUMBER' | 'PLATFORM_CODE'").describe('Type of Identifier'),
  'value?': type('string').describe('Value of the identifier'),
})

export type PaymentIdentifier = typeof PaymentIdentifierSchema.infer

export const PaymentBankTransferCodeSchema = type({
  'id?': type('string').describe('Value of the identifier'),
  'type?': type("'ROUTING_NUMBER' | 'BSB' | 'IFSC' | 'SORT_CODE'").describe(
    'Type of BankTransferCode',
  ),
})

export type PaymentBankTransferCode = typeof PaymentBankTransferCodeSchema.infer

export const PaymentProfileSchema = type({
  'address?': type(AccountAddressSchema)
    .array()
    .describe(
      'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'identifier?': PaymentIdentifierSchema,
  'paymentBankTransferCode?': PaymentBankTransferCodeSchema,
})

export type PaymentProfile = typeof PaymentProfileSchema.infer

export const EmailSchema = type({
  'type?': "'PRIMARY' | 'SECONDARY' | 'PERSONAL' | 'WORK' | 'OTHERS'",
  'value?': 'string',
})

export type Email = typeof EmailSchema.infer

export const PhoneNumberSchema = type({
  'type?': type("'HOME' | 'WORK' | 'LANDLINE' | 'MOBILE'").describe('type of phone number'),
  'value?': type('string').describe('Phone Number'),
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const AccountProfileSchema = type({
  'address?': type(AccountAddressSchema)
    .array()
    .describe(
      'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'email?': type(EmailSchema)
    .array()
    .describe(
      'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'identifier?': type(IdentifierSchema)
    .array()
    .describe(
      'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'phoneNumber?': type(PhoneNumberSchema)
    .array()
    .describe(
      'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
})

export type AccountProfile = typeof AccountProfileSchema.infer

export const RewardBalanceSchema = type({
  'balance?': type('number').describe(
    'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'balanceToLevel?': type('string').describe(
    'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'balanceToReward?': type('string').describe(
    'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'balanceType?': type(
    "'EXPIRING_BALANCE' | 'BALANCE_TO_LEVEL' | 'BALANCE_TO_REWARD' | 'BALANCE' | 'TOTAL_BALANCE'",
  ).describe(
    'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'description?': type('string').describe(
    'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'expiryDate?': type('string').describe(
    'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'units?': type('string').describe(
    'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
})

export type RewardBalance = typeof RewardBalanceSchema.infer

export const AccountSchema = type({
  '401kLoan?': MoneySchema,
  'CONTAINER?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  ).describe(
    'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'accountName?': type('string').describe(
    'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'accountNumber?': type('string').describe(
    'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'accountStatus?': type("'ACTIVE' | 'INACTIVE' | 'TO_BE_CLOSED' | 'CLOSED' | 'DELETED'").describe(
    'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'accountType?': type('string').describe(
    'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'address?': AccountAddressSchema,
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'amountDue?': MoneySchema,
  'annualPercentageYield?': type('number').describe(
    'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'annuityBalance?': MoneySchema,
  'apr?': type('number').describe(
    'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'associatedProviderAccountId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'autoRefresh?': AutoRefreshSchema,
  'availableBalance?': MoneySchema,
  'availableCash?': MoneySchema,
  'availableCredit?': MoneySchema,
  'balance?': MoneySchema,
  'bankTransferCode?': type(BankTransferCodeSchema)
    .array()
    .describe(
      'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'cash?': MoneySchema,
  'cashApr?': type('number').describe(
    'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'cashValue?': MoneySchema,
  'classification?': type(
    "'OTHER' | 'PERSONAL' | 'CORPORATE' | 'SMALL_BUSINESS' | 'TRUST' | 'ADD_ON_CARD' | 'VIRTUAL_CARD'",
  ).describe(
    'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'collateral?': type('string').describe(
    'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'coverage?': type(CoverageSchema)
    .array()
    .describe(
      'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'createdDate?': type('string').describe(
    'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'currentBalance?': MoneySchema,
  'currentLevel?': type('string').describe(
    'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'deathBenefit?': MoneySchema,
  'derivedApr?': type('number').describe(
    'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'displayedName?': type('string').describe(
    'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'dueDate?': type('string').describe(
    'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'enrollmentDate?': type('string').describe(
    'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'escrowBalance?': MoneySchema,
  'estimatedDate?': type('string').describe(
    'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'expirationDate?': type('string').describe(
    'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'faceAmount?': MoneySchema,
  'frequency?': type(
    "'DAILY' | 'ONE_TIME' | 'WEEKLY' | 'EVERY_2_WEEKS' | 'SEMI_MONTHLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUALLY' | 'ANNUALLY' | 'EVERY_2_MONTHS' | 'EBILL' | 'FIRST_DAY_MONTHLY' | 'LAST_DAY_MONTHLY' | 'EVERY_4_WEEKS' | 'UNKNOWN' | 'OTHER'",
  ).describe(
    'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'fullAccountNumber?': type('string').describe(
    'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
  ),
  'fullAccountNumberList?': FullAccountNumberListSchema,
  'guarantor?': type('string').describe(
    'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'holder?': type(AccountHolderSchema)
    .array()
    .describe(
      'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'homeInsuranceType?': type("'HOME_OWNER' | 'RENTAL' | 'RENTER' | 'UNKNOWN' | 'OTHER'").describe(
    'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'homeValue?': MoneySchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'includeInNetWorth?': type('boolean').describe(
    'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'interestPaidLastYear?': MoneySchema,
  'interestPaidYTD?': MoneySchema,
  'interestRate?': type('number').describe(
    '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'interestRateType?': type("'FIXED' | 'VARIABLE' | 'UNKNOWN' | 'OTHER'").describe(
    'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'isAsset?': type('boolean').describe(
    'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'isManual?': type('boolean').describe(
    'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastEmployeeContributionAmount?': MoneySchema,
  'lastEmployeeContributionDate?': type('string').describe(
    'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastPayment?': MoneySchema,
  'lastPaymentAmount?': MoneySchema,
  'lastPaymentDate?': type('string').describe(
    'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lender?': type('string').describe(
    'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lifeInsuranceType?': type(
    "'OTHER' | 'TERM_LIFE_INSURANCE' | 'UNIVERSAL_LIFE_INSURANCE' | 'WHOLE_LIFE_INSURANCE' | 'VARIABLE_LIFE_INSURANCE' | 'ULIP' | 'ENDOWMENT'",
  ).describe(
    'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'loanPayByDate?': type('string').describe(
    'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'loanPayoffAmount?': MoneySchema,
  'loanPayoffDetails?': LoanPayoffDetailsSchema,
  'marginBalance?': MoneySchema,
  'maturityAmount?': MoneySchema,
  'maturityDate?': type('string').describe(
    'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'memo?': type('string').describe(
    'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'minimumAmountDue?': MoneySchema,
  'moneyMarketBalance?': MoneySchema,
  'nextLevel?': type('string').describe(
    'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'nickname?': type('string').describe(
    'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'originalLoanAmount?': MoneySchema,
  'originationDate?': type('string').describe(
    'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'overDraftLimit?': MoneySchema,
  'paymentProfile?': PaymentProfileSchema,
  'policyEffectiveDate?': type('string').describe(
    'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyFromDate?': type('string').describe(
    'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyStatus?': type("'ACTIVE' | 'INACTIVE' | 'OTHER'").describe(
    'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'policyTerm?': type('string').describe(
    'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyToDate?': type('string').describe(
    'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'premium?': MoneySchema,
  'premiumPaymentTerm?': type('string').describe(
    'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'primaryRewardUnit?': type('string').describe(
    'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'principalBalance?': MoneySchema,
  'profile?': AccountProfileSchema,
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'providerId?': type('string').describe(
    'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'providerName?': type('string').describe(
    'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'recurringPayment?': MoneySchema,
  'remainingBalance?': MoneySchema,
  'repaymentPlanType?': type(
    "'STANDARD' | 'GRADUATED' | 'EXTENDED' | 'INCOME_BASED' | 'INCOME_CONTINGENT' | 'INCOME_SENSITIVE' | 'PAY_AS_YOU_EARN' | 'REVISED_PAY_AS_YOU_EARN'",
  ).describe(
    'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
  ),
  'rewardBalance?': type(RewardBalanceSchema)
    .array()
    .describe(
      'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'runningBalance?': MoneySchema,
  'shortBalance?': MoneySchema,
  'sourceAccountStatus?': type(
    "'IN_REPAYMENT' | 'DEFAULTED' | 'IN_SCHOOL' | 'IN_GRACE_PERIOD' | 'DELINQUENCY' | 'DEFERMENT' | 'FORBEARANCE'",
  ).describe(
    'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
  ),
  'sourceId?': type('string').describe(
    'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'term?': type('string').describe(
    'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'totalCashLimit?': MoneySchema,
  'totalCreditLimit?': MoneySchema,
  'totalCreditLine?': MoneySchema,
  'totalUnvestedBalance?': MoneySchema,
  'totalVestedBalance?': MoneySchema,
  'userClassification?': type("'BUSINESS' | 'PERSONAL'").describe(
    '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
  ),
  'valuationType?': type("'SYSTEM' | 'MANUAL'").describe(
    'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type Account = typeof AccountSchema.infer

export const HistoricalBalanceSchema = type({
  'asOfDate?': type('string').describe(
    'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
  ),
  'balance?': MoneySchema,
  'dataSourceType?': type("'S' | 'C' | 'CF'").describe(
    'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
  ),
  'date?': type('string').describe(
    'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
  ),
  'isAsset?': type('boolean').describe(
    'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
  ),
})

export type HistoricalBalance = typeof HistoricalBalanceSchema.infer

export const AccountHistorySchema = type({
  'historicalBalances?': type(HistoricalBalanceSchema).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AccountHistory = typeof AccountHistorySchema.infer

export const AccountHistoricalBalancesResponseSchema = type({
  'account?': type(AccountHistorySchema).array(),
})

export type AccountHistoricalBalancesResponse = typeof AccountHistoricalBalancesResponseSchema.infer

export const AccountResponseSchema = type({ 'account?': type(AccountSchema).array() })

export type AccountResponse = typeof AccountResponseSchema.infer

export const ApiKeyOutputSchema = type({
  'createdDate?': type('string').describe(
    'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
  ),
  'expiresIn?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    ),
  'key?': type('string').describe(
    'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
  ),
  'publicKey?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    ),
})

export type ApiKeyOutput = typeof ApiKeyOutputSchema.infer

export const ApiKeyRequestSchema = type({
  'publicKey?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    ),
})

export type ApiKeyRequest = typeof ApiKeyRequestSchema.infer

export const ApiKeyResponseSchema = type({
  'apiKey?': type(ApiKeyOutputSchema)
    .array()
    .describe(
      'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
    ),
})

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

export const AssetClassificationSchema = type({
  'allocation?': type('number').describe(
    'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'classificationType?': type('string').describe(
    'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'classificationValue?': type('string').describe(
    'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type AssetClassification = typeof AssetClassificationSchema.infer

export const AssetClassificationListSchema = type({
  'classificationType?': type('string').describe(
    'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'classificationValue?': type('string[]').describe(
    'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type AssetClassificationList = typeof AssetClassificationListSchema.infer

export const TransactionDaysSchema = type({
  'fullAccountNumberFields?': type("'paymentAccountNumber' | 'unmaskedAccountNumber'").array(),
  'numberOfTransactionDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TransactionDays = typeof TransactionDaysSchema.infer

export const ContainerAttributesSchema = type({
  'BANK?': TransactionDaysSchema,
  'CREDITCARD?': TransactionDaysSchema,
  'INSURANCE?': TransactionDaysSchema,
  'INVESTMENT?': TransactionDaysSchema,
  'LOAN?': TransactionDaysSchema,
})

export type ContainerAttributes = typeof ContainerAttributesSchema.infer

export const AttributeSchema = type({
  'container?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  )
    .array()
    .describe(
      'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
    ),
  'containerAttributes?': ContainerAttributesSchema,
  'fromDate?': type('string').describe(
    'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
  ),
  'fromFinYear?': type('string').describe(
    'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
  ),
  'name?': type(
    "'BASIC_ACCOUNT_INFO' | 'TRANSACTIONS' | 'STATEMENTS' | 'HOLDINGS' | 'ACCOUNT_DETAILS' | 'TAX' | 'EBILLS' | 'FULL_ACCT_NUMBER' | 'BANK_TRANSFER_CODE' | 'HOLDER_NAME' | 'HOLDER_DETAILS' | 'PAYMENT_PROFILE' | 'PAYMENT_DETAILS' | 'INTEREST_DETAILS' | 'COVERAGE'",
  ).describe(
    'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
  ),
  'toDate?': type('string').describe(
    'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
  ),
  'toFinYear?': type('string').describe(
    'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
  ),
})

export type Attribute = typeof AttributeSchema.infer

export const CapabilitySchema = type({
  'container?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  ).array(),
  'name?': 'string',
})

export type Capability = typeof CapabilitySchema.infer

export const ClientCredentialTokenSchema = type({
  'accessToken?': type('string').describe(
    'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
  ),
  'expiresIn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
  ),
  'issuedAt?': type('string').describe(
    'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
  ),
})

export type ClientCredentialToken = typeof ClientCredentialTokenSchema.infer

export const ClientCredentialTokenResponseSchema = type({ 'token?': ClientCredentialTokenSchema })

export type ClientCredentialTokenResponse = typeof ClientCredentialTokenResponseSchema.infer

export const CobrandSchema = type({
  cobrandLogin: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    ),
  cobrandPassword: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    ),
  'locale?': type('string')
    .and(/[a-z]{2}_[A-Z]{2}/)
    .describe(
      "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
    ),
})

export type Cobrand = typeof CobrandSchema.infer

export const CobrandLoginRequestSchema = type({ cobrand: CobrandSchema })

export type CobrandLoginRequest = typeof CobrandLoginRequestSchema.infer

export const CobrandSessionSchema = type({ 'cobSession?': 'string' })

export type CobrandSession = typeof CobrandSessionSchema.infer

export const CobrandLoginResponseSchema = type({
  'applicationId?': type('string').describe(
    'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
  ),
  'cobrandId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
    ),
  'locale?': type('string').describe(
    "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
  ),
  'session?': CobrandSessionSchema,
})

export type CobrandLoginResponse = typeof CobrandLoginResponseSchema.infer

export const CobrandNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    ),
  'name?': type("'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'").describe(
    'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
  ),
})

export type CobrandNotificationEvent = typeof CobrandNotificationEventSchema.infer

export const CobrandNotificationResponseSchema = type({
  'event?': type(CobrandNotificationEventSchema).array(),
})

export type CobrandNotificationResponse = typeof CobrandNotificationResponseSchema.infer

export const CobrandPublicKeyResponseSchema = type({
  'keyAlias?': type('string').describe(
    'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
  ),
  'keyAsPemString?': type('string').describe(
    'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
  ),
})

export type CobrandPublicKeyResponse = typeof CobrandPublicKeyResponseSchema.infer

export const ConfigsNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    ),
  'name?': type("'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'").describe(
    'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
  ),
})

export type ConfigsNotificationEvent = typeof ConfigsNotificationEventSchema.infer

export const ConfigsNotificationResponseSchema = type({
  'event?': type(ConfigsNotificationEventSchema).array(),
})

export type ConfigsNotificationResponse = typeof ConfigsNotificationResponseSchema.infer

export const ConfigsPublicKeySchema = type({
  'alias?': type('string').describe(
    'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
  ),
  'key?': type('string').describe(
    'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
  ),
})

export type ConfigsPublicKey = typeof ConfigsPublicKeySchema.infer

export const ConfigsPublicKeyResponseSchema = type({ 'publicKey?': ConfigsPublicKeySchema })

export type ConfigsPublicKeyResponse = typeof ConfigsPublicKeyResponseSchema.infer

export const ContactSchema = type({
  'email?': type('string').describe(
    'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
  ),
  'phone?': type('string').describe(
    'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
  ),
})

export type Contact = typeof ContactSchema.infer

export const CoordinatesSchema = type({
  'latitude?': type('number').describe(
    'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
  ),
  'longitude?': type('number').describe(
    'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
  ),
})

export type Coordinates = typeof CoordinatesSchema.infer

export const CreateAccountInfoSchema = type({
  accountName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'accountNumber?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  accountType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    ),
  'address?': AccountAddressSchema,
  'amountDue?': MoneySchema,
  'balance?': MoneySchema,
  'dueDate?': 'string',
  'frequency?':
    "'DAILY' | 'ONE_TIME' | 'WEEKLY' | 'EVERY_2_WEEKS' | 'SEMI_MONTHLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUALLY' | 'ANNUALLY' | 'EVERY_2_MONTHS' | 'EBILL' | 'FIRST_DAY_MONTHLY' | 'LAST_DAY_MONTHLY' | 'EVERY_4_WEEKS' | 'UNKNOWN' | 'OTHER'",
  'homeValue?': MoneySchema,
  'includeInNetWorth?': 'string',
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  'valuationType?': "'SYSTEM' | 'MANUAL'",
})

export type CreateAccountInfo = typeof CreateAccountInfoSchema.infer

export const CreateAccountRequestSchema = type({ account: CreateAccountInfoSchema })

export type CreateAccountRequest = typeof CreateAccountRequestSchema.infer

export const CreateCobrandNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    ),
})

export type CreateCobrandNotificationEvent = typeof CreateCobrandNotificationEventSchema.infer

export const CreateCobrandNotificationEventRequestSchema = type({
  event: CreateCobrandNotificationEventSchema,
})

export type CreateCobrandNotificationEventRequest =
  typeof CreateCobrandNotificationEventRequestSchema.infer

export const CreateConfigsNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    ),
})

export type CreateConfigsNotificationEvent = typeof CreateConfigsNotificationEventSchema.infer

export const CreateConfigsNotificationEventRequestSchema = type({
  event: CreateConfigsNotificationEventSchema,
})

export type CreateConfigsNotificationEventRequest =
  typeof CreateConfigsNotificationEventRequestSchema.infer

export const CreatedAccountInfoSchema = type({
  'accountName?': 'string',
  'accountNumber?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CreatedAccountInfo = typeof CreatedAccountInfoSchema.infer

export const CreatedAccountResponseSchema = type({
  'account?': type(CreatedAccountInfoSchema).array(),
})

export type CreatedAccountResponse = typeof CreatedAccountResponseSchema.infer

export const DataExtractsAccountSchema = type({
  '401kLoan?': MoneySchema,
  'CONTAINER?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  ).describe(
    'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'accountName?': type('string').describe(
    'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'accountNumber?': type('string').describe(
    'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'accountStatus?': type("'ACTIVE' | 'INACTIVE' | 'TO_BE_CLOSED' | 'CLOSED' | 'DELETED'").describe(
    'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'accountType?': type('string').describe(
    'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'address?': AccountAddressSchema,
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'amountDue?': MoneySchema,
  'annualPercentageYield?': type('number').describe(
    'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'annuityBalance?': MoneySchema,
  'apr?': type('number').describe(
    'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'associatedProviderAccountId?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'availableBalance?': MoneySchema,
  'availableCash?': MoneySchema,
  'availableCredit?': MoneySchema,
  'balance?': MoneySchema,
  'bankTransferCode?': type(BankTransferCodeSchema)
    .array()
    .describe(
      'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'cash?': MoneySchema,
  'cashApr?': type('number').describe(
    'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'cashValue?': MoneySchema,
  'classification?': type(
    "'OTHER' | 'PERSONAL' | 'CORPORATE' | 'SMALL_BUSINESS' | 'TRUST' | 'ADD_ON_CARD' | 'VIRTUAL_CARD'",
  ).describe(
    'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'collateral?': type('string').describe(
    'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'coverage?': type(CoverageSchema)
    .array()
    .describe(
      'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'createdDate?': type('string').describe(
    'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'currentBalance?': MoneySchema,
  'currentLevel?': type('string').describe(
    'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'deathBenefit?': MoneySchema,
  'derivedApr?': type('number').describe(
    'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'displayedName?': type('string').describe(
    'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'dueDate?': type('string').describe(
    'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'enrollmentDate?': type('string').describe(
    'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'escrowBalance?': MoneySchema,
  'estimatedDate?': type('string').describe(
    'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'expirationDate?': type('string').describe(
    'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'faceAmount?': MoneySchema,
  'frequency?': type(
    "'DAILY' | 'ONE_TIME' | 'WEEKLY' | 'EVERY_2_WEEKS' | 'SEMI_MONTHLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUALLY' | 'ANNUALLY' | 'EVERY_2_MONTHS' | 'EBILL' | 'FIRST_DAY_MONTHLY' | 'LAST_DAY_MONTHLY' | 'EVERY_4_WEEKS' | 'UNKNOWN' | 'OTHER'",
  ).describe(
    'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'guarantor?': type('string').describe(
    'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'homeInsuranceType?': type("'HOME_OWNER' | 'RENTAL' | 'RENTER' | 'UNKNOWN' | 'OTHER'").describe(
    'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'homeValue?': MoneySchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'includeInNetWorth?': type('boolean').describe(
    'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'interestPaidLastYear?': MoneySchema,
  'interestPaidYTD?': MoneySchema,
  'interestRate?': type('number').describe(
    '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'interestRateType?': type("'FIXED' | 'VARIABLE' | 'UNKNOWN' | 'OTHER'").describe(
    'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'isAsset?': type('boolean').describe(
    'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'isDeleted?': type('boolean').describe(
    'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'isManual?': type('boolean').describe(
    'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastEmployeeContributionAmount?': MoneySchema,
  'lastEmployeeContributionDate?': type('string').describe(
    'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastPayment?': MoneySchema,
  'lastPaymentAmount?': MoneySchema,
  'lastPaymentDate?': type('string').describe(
    'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lender?': type('string').describe(
    'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lifeInsuranceType?': type(
    "'OTHER' | 'TERM_LIFE_INSURANCE' | 'UNIVERSAL_LIFE_INSURANCE' | 'WHOLE_LIFE_INSURANCE' | 'VARIABLE_LIFE_INSURANCE' | 'ULIP' | 'ENDOWMENT'",
  ).describe(
    'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'loanPayByDate?': type('string').describe(
    'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'loanPayoffAmount?': MoneySchema,
  'loanPayoffDetails?': LoanPayoffDetailsSchema,
  'marginBalance?': MoneySchema,
  'maturityAmount?': MoneySchema,
  'maturityDate?': type('string').describe(
    'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'memo?': type('string').describe(
    'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'minimumAmountDue?': MoneySchema,
  'moneyMarketBalance?': MoneySchema,
  'nextLevel?': type('string').describe(
    'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'nickname?': type('string').describe(
    'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'originalLoanAmount?': MoneySchema,
  'originationDate?': type('string').describe(
    'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'overDraftLimit?': MoneySchema,
  'policyEffectiveDate?': type('string').describe(
    'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyFromDate?': type('string').describe(
    'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyStatus?': type("'ACTIVE' | 'INACTIVE' | 'OTHER'").describe(
    'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'policyTerm?': type('string').describe(
    'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'policyToDate?': type('string').describe(
    'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'premium?': MoneySchema,
  'premiumPaymentTerm?': type('string').describe(
    'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'primaryRewardUnit?': type('string').describe(
    'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'principalBalance?': MoneySchema,
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'providerId?': type('string').describe(
    'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'providerName?': type('string').describe(
    'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'recurringPayment?': MoneySchema,
  'remainingBalance?': MoneySchema,
  'repaymentPlanType?': type(
    "'STANDARD' | 'GRADUATED' | 'EXTENDED' | 'INCOME_BASED' | 'INCOME_CONTINGENT' | 'INCOME_SENSITIVE' | 'PAY_AS_YOU_EARN' | 'REVISED_PAY_AS_YOU_EARN'",
  ).describe(
    'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
  ),
  'rewardBalance?': type(RewardBalanceSchema)
    .array()
    .describe(
      'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'runningBalance?': MoneySchema,
  'shortBalance?': MoneySchema,
  'sourceAccountStatus?': type(
    "'IN_REPAYMENT' | 'DEFAULTED' | 'IN_SCHOOL' | 'IN_GRACE_PERIOD' | 'DELINQUENCY' | 'DEFERMENT' | 'FORBEARANCE'",
  ).describe(
    'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
  ),
  'sourceId?': type('string').describe(
    'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'term?': type('string').describe(
    'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'totalCashLimit?': MoneySchema,
  'totalCreditLimit?': MoneySchema,
  'totalCreditLine?': MoneySchema,
  'totalUnvestedBalance?': MoneySchema,
  'totalVestedBalance?': MoneySchema,
  'userClassification?': type("'BUSINESS' | 'PERSONAL'").describe(
    '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
  ),
  'valuationType?': type("'SYSTEM' | 'MANUAL'").describe(
    'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type DataExtractsAccount = typeof DataExtractsAccountSchema.infer

export const DataExtractsEventLinksSchema = type({
  'href?': 'string',
  'methodType?': 'string',
  'rel?': 'string',
})

export type DataExtractsEventLinks = typeof DataExtractsEventLinksSchema.infer

export const DataExtractsUserSchema = type({ 'loginName?': 'string' })

export type DataExtractsUser = typeof DataExtractsUserSchema.infer

export const DataExtractsEventUserDataSchema = type({
  'links?': type(DataExtractsEventLinksSchema).array(),
  'user?': DataExtractsUserSchema,
})

export type DataExtractsEventUserData = typeof DataExtractsEventUserDataSchema.infer

export const DataExtractsEventDataSchema = type({
  'fromDate?': 'string',
  'toDate?': 'string',
  'userCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'userData?': type(DataExtractsEventUserDataSchema).array(),
})

export type DataExtractsEventData = typeof DataExtractsEventDataSchema.infer

export const DataExtractsEventSchema = type({
  'data?': DataExtractsEventDataSchema,
  'info?': 'string',
})

export type DataExtractsEvent = typeof DataExtractsEventSchema.infer

export const DataExtractsEventResponseSchema = type({ 'event?': DataExtractsEventSchema })

export type DataExtractsEventResponse = typeof DataExtractsEventResponseSchema.infer

export const DataExtractsHoldingSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'accruedIncome?': MoneySchema,
  'accruedInterest?': MoneySchema,
  'contractQuantity?': type('number').describe(
    'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'costBasis?': MoneySchema,
  'couponRate?': type('number').describe(
    'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'createdDate?': type('string').describe(
    'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'cusipNumber?': type('string').describe(
    'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'description?': type('string').describe(
    'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'enrichedDescription?': type('string').describe(
    'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'exercisedQuantity?': type('number').describe(
    'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'expirationDate?': type('string').describe(
    'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'grantDate?': type('string').describe(
    'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'holdingType?': type
    .enumerated(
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
    )
    .describe('Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'interestRate?': type('number').describe(
    'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isShort?': type('boolean').describe(
    'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isin?': type('string').describe(
    'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'lastUpdated?': type('string').describe(
    'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'matchStatus?': type('string').describe(
    'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'maturityDate?': type('string').describe(
    'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'optionType?': type("'put' | 'call' | 'unknown' | 'other'").describe(
    'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
  ),
  'price?': MoneySchema,
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
    ),
  'quantity?': type('number').describe(
    'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityStyle?': type('string').describe(
    'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityType?': type('string').describe(
    'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sedol?': type('string').describe(
    'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'spread?': MoneySchema,
  'strikePrice?': MoneySchema,
  'symbol?': type('string').describe(
    'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'term?': type('string').describe(
    'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedQuantity?': type('number').describe(
    'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedValue?': MoneySchema,
  'value?': MoneySchema,
  'vestedQuantity?': type('number').describe(
    'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedSharesExercisable?': type('number').describe(
    'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedValue?': MoneySchema,
  'vestingDate?': type('string').describe(
    'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type DataExtractsHolding = typeof DataExtractsHoldingSchema.infer

export const DataExtractsProviderAccountSchema = type({
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'createdDate?': type('string').describe(
    'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'isDeleted?': type('boolean').describe(
    'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'isManual?': type('boolean').describe(
    'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'providerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'requestId?': type('string').describe(
    'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'status?': type(
    "'LOGIN_IN_PROGRESS' | 'USER_INPUT_REQUIRED' | 'IN_PROGRESS' | 'PARTIAL_SUCCESS' | 'SUCCESS' | 'FAILED' | 'MIGRATION_IN_PROGRESS'",
  ).describe(
    'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type DataExtractsProviderAccount = typeof DataExtractsProviderAccountSchema.infer

export const DescriptionSchema = type({
  'consumer?': type('string').describe(
    'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
  ),
  'original?': type('string').describe(
    'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
  ),
  'security?': type('string').describe(
    'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'simple?': type('string').describe(
    'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
  ),
})

export type Description = typeof DescriptionSchema.infer

export const MerchantSchema = type({
  'address?': AccountAddressSchema,
  'categoryLabel?': type('string[]').describe(
    'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
  ),
  'contact?': ContactSchema,
  'coordinates?': CoordinatesSchema,
  'id?': type('string').describe(
    'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'name?': type('string').describe(
    'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'source?': type("'YODLEE' | 'FACTUAL'").describe(
    'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'website?': type('string').describe(
    'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
  ),
})

export type Merchant = typeof MerchantSchema.infer

export const DataExtractsTransactionSchema = type({
  'CONTAINER?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  ).describe(
    "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
  ),
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'amount?': MoneySchema,
  'baseType?': type("'CREDIT' | 'DEBIT'").describe(
    'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'category?': type('string').describe(
    'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'categorySource?': type("'SYSTEM' | 'USER'").describe(
    'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'categoryType?': type(
    "'TRANSFER' | 'DEFERRED_COMPENSATION' | 'UNCATEGORIZE' | 'INCOME' | 'EXPENSE'",
  ).describe(
    'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'checkNumber?': type('string').describe(
    'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
  ),
  'commission?': MoneySchema,
  'createdDate?': 'string',
  'cusipNumber?': type('string').describe(
    'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'date?': type('string').describe(
    'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'description?': DescriptionSchema,
  'detailCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
    ),
  'highLevelCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'holdingDescription?': type('string').describe(
    'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'interest?': MoneySchema,
  'isDeleted?': type('boolean').describe(
    'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'isManual?': type('boolean').describe(
    'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'isin?': type('string').describe(
    'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'lastUpdated?': 'string',
  'memo?': type('string').describe(
    'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'merchant?': MerchantSchema,
  'parentCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'postDate?': type('string').describe(
    'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
  ),
  'price?': MoneySchema,
  'principal?': MoneySchema,
  'quantity?': type('number').describe(
    'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'runningBalance?': MoneySchema,
  'sedol?': type('string').describe(
    'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'settleDate?': type('string').describe(
    'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'sourceId?': type('string').describe(
    'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
  ),
  'sourceType?': type("'AGGREGATED' | 'MANUAL'").describe(
    'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
  ),
  'status?': type("'POSTED' | 'PENDING' | 'SCHEDULED' | 'FAILED' | 'CLEARED'").describe(
    'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'subType?': type
    .enumerated(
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
    )
    .describe(
      'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'symbol?': type('string').describe(
    'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
  ),
  'transactionDate?': type('string').describe(
    'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'type?': type('string').describe(
    'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
  ),
  'valoren?': type('string').describe(
    'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type DataExtractsTransaction = typeof DataExtractsTransactionSchema.infer

export const DataExtractsUserDataSchema = type({
  'account?': type(DataExtractsAccountSchema).array(),
  'holding?': type(DataExtractsHoldingSchema).array(),
  'providerAccount?': type(DataExtractsProviderAccountSchema).array(),
  'totalTransactionsCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'transaction?': type(DataExtractsTransactionSchema).array(),
  'user?': DataExtractsUserSchema,
})

export type DataExtractsUserData = typeof DataExtractsUserDataSchema.infer

export const DataExtractsUserDataResponseSchema = type({
  'userData?': type(DataExtractsUserDataSchema).array(),
})

export type DataExtractsUserDataResponse = typeof DataExtractsUserDataResponseSchema.infer

export const DerivedCategorySummaryDetailsSchema = type({
  'creditTotal?': MoneySchema,
  'date?': type('string').describe(
    'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
  ),
  'debitTotal?': MoneySchema,
})

export type DerivedCategorySummaryDetails = typeof DerivedCategorySummaryDetailsSchema.infer

export const DerivedTransactionsLinksSchema = type({
  'transactions?': type('string').describe(
    'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
  ),
})

export type DerivedTransactionsLinks = typeof DerivedTransactionsLinksSchema.infer

export const DerivedCategorySummarySchema = type({
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
    ),
  'categoryName?': type('string').describe(
    'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
  ),
  'creditTotal?': MoneySchema,
  'debitTotal?': MoneySchema,
  'details?': type(DerivedCategorySummaryDetailsSchema)
    .array()
    .describe(
      'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
    ),
  'links?': DerivedTransactionsLinksSchema,
})

export type DerivedCategorySummary = typeof DerivedCategorySummarySchema.infer

export const DerivedHoldingSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'accruedIncome?': MoneySchema,
  'accruedInterest?': MoneySchema,
  'assetClassification?': AssetClassificationSchema,
  'contractQuantity?': type('number').describe(
    'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'costBasis?': MoneySchema,
  'couponRate?': type('number').describe(
    'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'createdDate?': type('string').describe(
    'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'cusipNumber?': type('string').describe(
    'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'description?': type('string').describe(
    'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'enrichedDescription?': type('string').describe(
    'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'exercisedQuantity?': type('number').describe(
    'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'expirationDate?': type('string').describe(
    'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'grantDate?': type('string').describe(
    'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'holdingType?': type
    .enumerated(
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
    )
    .describe('Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'interestRate?': type('number').describe(
    'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isShort?': type('boolean').describe(
    'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isin?': type('string').describe(
    'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'lastUpdated?': type('string').describe(
    'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'matchStatus?': type('string').describe(
    'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'maturityDate?': type('string').describe(
    'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'optionType?': type("'put' | 'call' | 'unknown' | 'other'").describe(
    'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
  ),
  'price?': MoneySchema,
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
    ),
  'quantity?': type('number').describe(
    'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityStyle?': type('string').describe(
    'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityType?': type('string').describe(
    'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sedol?': type('string').describe(
    'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'spread?': MoneySchema,
  'strikePrice?': MoneySchema,
  'symbol?': type('string').describe(
    'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'term?': type('string').describe(
    'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedQuantity?': type('number').describe(
    'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedValue?': MoneySchema,
  'value?': MoneySchema,
  'vestedQuantity?': type('number').describe(
    'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedSharesExercisable?': type('number').describe(
    'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedValue?': MoneySchema,
  'vestingDate?': type('string').describe(
    'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type DerivedHolding = typeof DerivedHoldingSchema.infer

export const DerivedHoldingsAccountSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'value?': MoneySchema,
})

export type DerivedHoldingsAccount = typeof DerivedHoldingsAccountSchema.infer

export const DerivedHoldingsSummarySchema = type({
  'account?': type(DerivedHoldingsAccountSchema)
    .array()
    .describe(
      'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'classificationType?': type('string').describe(
    'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'classificationValue?': type('string').describe(
    'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'holding?': type(DerivedHoldingSchema)
    .array()
    .describe(
      'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'value?': MoneySchema,
})

export type DerivedHoldingsSummary = typeof DerivedHoldingsSummarySchema.infer

export const DerivedHoldingsLinksSchema = type({ 'holdings?': 'string' })

export type DerivedHoldingsLinks = typeof DerivedHoldingsLinksSchema.infer

export const DerivedHoldingSummaryResponseSchema = type({
  'holdingSummary?': type(DerivedHoldingsSummarySchema).array(),
  'link?': DerivedHoldingsLinksSchema,
})

export type DerivedHoldingSummaryResponse = typeof DerivedHoldingSummaryResponseSchema.infer

export const DerivedNetworthHistoricalBalanceSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'asOfDate?': type('string').describe(
    'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
  ),
  'balance?': MoneySchema,
  'dataSourceType?': type("'S' | 'C' | 'CF'").describe(
    'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
  ),
  'date?': type('string').describe(
    'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
  ),
  'isAsset?': type('boolean').describe(
    'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
  ),
})

export type DerivedNetworthHistoricalBalance = typeof DerivedNetworthHistoricalBalanceSchema.infer

export const DerivedNetworthSchema = type({
  'asset?': MoneySchema,
  'date?': type('string').describe(
    'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
  ),
  'historicalBalances?': type(DerivedNetworthHistoricalBalanceSchema)
    .array()
    .describe(
      'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
    ),
  'liability?': MoneySchema,
  'networth?': MoneySchema,
})

export type DerivedNetworth = typeof DerivedNetworthSchema.infer

export const DerivedNetworthResponseSchema = type({
  'networth?': type(DerivedNetworthSchema).array(),
})

export type DerivedNetworthResponse = typeof DerivedNetworthResponseSchema.infer

export const DerivedTransactionsSummarySchema = type({
  'categorySummary?': type(DerivedCategorySummarySchema)
    .array()
    .describe(
      'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
    ),
  'categoryType?': type(
    "'TRANSFER' | 'DEFERRED_COMPENSATION' | 'UNCATEGORIZE' | 'INCOME' | 'EXPENSE'",
  ).describe(
    'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
  ),
  'creditTotal?': MoneySchema,
  'debitTotal?': MoneySchema,
  'links?': DerivedTransactionsLinksSchema,
})

export type DerivedTransactionsSummary = typeof DerivedTransactionsSummarySchema.infer

export const DerivedTransactionSummaryResponseSchema = type({
  'links?': DerivedTransactionsLinksSchema,
  'transactionSummary?': type(DerivedTransactionsSummarySchema).array(),
})

export type DerivedTransactionSummaryResponse = typeof DerivedTransactionSummaryResponseSchema.infer

export const DetailCategorySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'name?': type('string').describe(
    'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
})

export type DetailCategory = typeof DetailCategorySchema.infer

export const DocumentSchema = type({
  'accountID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
    ),
  'docType?': type("'STMT' | 'TAX' | 'EBILL'").describe(
    'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'formType?': type('string').describe(
    'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'id?': type('string').describe(
    "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
  ),
  'lastUpdated?': type('string').describe(
    'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'name?': type('string').describe(
    'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'source?': type('string').describe(
    'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'status?': type('string').describe(
    'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
})

export type Document = typeof DocumentSchema.infer

export const DocumentDownloadSchema = type({
  'docContent?': type('string').describe(
    'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
  ),
  'id?': type('string').describe(
    "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
  ),
})

export type DocumentDownload = typeof DocumentDownloadSchema.infer

export const DocumentDownloadResponseSchema = type({
  'document?': type(DocumentDownloadSchema).array(),
})

export type DocumentDownloadResponse = typeof DocumentDownloadResponseSchema.infer

export const DocumentResponseSchema = type({ 'document?': type(DocumentSchema).array() })

export type DocumentResponse = typeof DocumentResponseSchema.infer

export const EvaluateAccountAddressSchema = type({
  'address1?': 'string',
  'address2?': 'string',
  'address3?': 'string',
  'city?': 'string',
  'country?': 'string',
  'sourceType?': 'string',
  'state?': 'string',
  street: 'string',
  'type?':
    "'HOME' | 'BUSINESS' | 'POBOX' | 'RETAIL' | 'OFFICE' | 'SMALL_BUSINESS' | 'COMMUNICATION' | 'PERMANENT' | 'STATEMENT_ADDRESS' | 'PAYMENT' | 'PAYOFF' | 'UNKNOWN'",
  'zip?': 'string',
})

export type EvaluateAccountAddress = typeof EvaluateAccountAddressSchema.infer

export const EvaluateAddressRequestSchema = type({ address: EvaluateAccountAddressSchema })

export type EvaluateAddressRequest = typeof EvaluateAddressRequestSchema.infer

export const EvaluateAddressResponseSchema = type({
  'address?': type(AccountAddressSchema).array(),
  'isValidAddress?': 'boolean',
})

export type EvaluateAddressResponse = typeof EvaluateAddressResponseSchema.infer

export const OptionSchema = type({
  'displayText?': type('string').describe(
    'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'isSelected?': type('boolean').describe(
    'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'optionValue?': type('string').describe(
    'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
})

export type Option = typeof OptionSchema.infer

export const FieldSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'image?': type('string').describe(
    'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'isOptional?': type('boolean').describe(
    'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'isValueProvided?': type('boolean').describe(
    'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
  ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'name?': type('string').describe(
    'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'option?': type(OptionSchema)
    .array()
    .describe(
      'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'prefix?': type('string').describe(
    'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'suffix?': type('string').describe(
    'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'type?': type("'text' | 'password' | 'option' | 'checkbox' | 'radio' | 'image'").describe(
    'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
  ),
  'value?': type('string').describe(
    'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'valueEditable?': type('string').describe(
    'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
})

export type Field = typeof FieldSchema.infer

export const FieldOperationSchema = type({
  'field?': type("'amount' | 'description'").describe(
    'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
  ),
  'operation?': type(
    "'numberEquals' | 'numberLessThan' | 'numberLessThanEquals' | 'numberGreaterThan' | 'numberGreaterThanEquals' | 'stringEquals' | 'stringContains'",
  ).describe(
    'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
  ),
  'value?': type({}).describe(
    'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
  ),
})

export type FieldOperation = typeof FieldOperationSchema.infer

export const HoldingSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'accruedIncome?': MoneySchema,
  'accruedInterest?': MoneySchema,
  'assetClassification?': type(AssetClassificationSchema)
    .array()
    .describe(
      'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
    ),
  'contractQuantity?': type('number').describe(
    'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'costBasis?': MoneySchema,
  'couponRate?': type('number').describe(
    'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'createdDate?': type('string').describe(
    'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'cusipNumber?': type('string').describe(
    'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'description?': type('string').describe(
    'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'enrichedDescription?': type('string').describe(
    'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'exercisedQuantity?': type('number').describe(
    'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'expirationDate?': type('string').describe(
    'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'grantDate?': type('string').describe(
    'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'holdingType?': type
    .enumerated(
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
    )
    .describe('Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'interestRate?': type('number').describe(
    'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isShort?': type('boolean').describe(
    'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'isin?': type('string').describe(
    'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'lastUpdated?': type('string').describe(
    'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'matchStatus?': type('string').describe(
    'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'maturityDate?': type('string').describe(
    'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'optionType?': type("'put' | 'call' | 'unknown' | 'other'").describe(
    'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
  ),
  'price?': MoneySchema,
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
    ),
  'quantity?': type('number').describe(
    'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityStyle?': type('string').describe(
    'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'securityType?': type('string').describe(
    'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sedol?': type('string').describe(
    'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'spread?': MoneySchema,
  'strikePrice?': MoneySchema,
  'symbol?': type('string').describe(
    'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'term?': type('string').describe(
    'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedQuantity?': type('number').describe(
    'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'unvestedValue?': MoneySchema,
  'value?': MoneySchema,
  'vestedQuantity?': type('number').describe(
    'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedSharesExercisable?': type('number').describe(
    'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'vestedValue?': MoneySchema,
  'vestingDate?': type('string').describe(
    'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type Holding = typeof HoldingSchema.infer

export const HoldingAssetClassificationListResponseSchema = type({
  'assetClassificationList?': type(AssetClassificationListSchema).array(),
})

export type HoldingAssetClassificationListResponse =
  typeof HoldingAssetClassificationListResponseSchema.infer

export const HoldingResponseSchema = type({ 'holding?': type(HoldingSchema).array() })

export type HoldingResponse = typeof HoldingResponseSchema.infer

export const StockExchangeDetailSchema = type({
  'countryCode?': type('string').describe(
    'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'currencyCode?': type('string').describe(
    'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'exchangeCode?': type('string').describe(
    'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'symbol?': type('string').describe(
    'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
})

export type StockExchangeDetail = typeof StockExchangeDetailSchema.infer

export const SecuritySchema = type({
  'accrualMethod?': type('string').describe(
    'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'agencyFactor?': type('number').describe(
    'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'callDate?': type('string').describe(
    'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'callPrice?': type('number').describe(
    'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'cdscFundFlag?': type('boolean').describe(
    'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'closedFlag?': type('boolean').describe(
    '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'cusip?': type('string').describe(
    'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'description?': type('string').describe(
    'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'federalTaxable?': type('boolean').describe(
    'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'firmEligible?': type('string').describe(
    '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'firstCouponDate?': type('string').describe(
    'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'frequency?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'fundFamily?': type('string').describe(
    'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'gicsSector?': type('string').describe(
    'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'incomeCurrency?': type('string').describe(
    'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'interestRate?': type('number').describe(
    "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
  ),
  'isDummySecurity?': type('boolean').describe(
    'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'isEnvestnetDummySecurity?': type('boolean').describe(
    'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'isSyntheticSecurity?': type('boolean').describe(
    'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'isin?': type('string').describe(
    'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'issueDate?': type('string').describe(
    'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'issueTypeMultiplier?': type('number').describe(
    'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'lastCouponDate?': type('string').describe(
    'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'lastModifiedDate?': type('string').describe(
    'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'maturityDate?': type('string').describe(
    'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'minimumPurchase?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'moodyRating?': type('string').describe(
    'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sAndPRating?': type('string').describe(
    'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sector?': type('string').describe(
    'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'sedol?': type('string').describe(
    'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'shareClass?': type('string').describe(
    'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'stateTaxable?': type('boolean').describe(
    'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'stockExchangeDetails?': type(StockExchangeDetailSchema)
    .array()
    .describe(
      'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
    ),
  'style?': type('string').describe(
    'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'subSector?': type('string').describe(
    'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'tradeCurrencyCode?': type('string').describe(
    'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
  'type?': type('string').describe(
    'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
  ),
})

export type Security = typeof SecuritySchema.infer

export const SecurityHoldingSchema = type({ 'id?': 'string', 'security?': SecuritySchema })

export type SecurityHolding = typeof SecurityHoldingSchema.infer

export const HoldingSecuritiesResponseSchema = type({
  'holding?': type(SecurityHoldingSchema).array(),
})

export type HoldingSecuritiesResponse = typeof HoldingSecuritiesResponseSchema.infer

export const HoldingTypeListResponseSchema = type({
  'holdingType?': type(
    type.enumerated(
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
    ),
  ).array(),
})

export type HoldingTypeListResponse = typeof HoldingTypeListResponseSchema.infer

export const RowSchema = type({
  'field?': type(FieldSchema)
    .array()
    .describe(
      'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'fieldRowChoice?': type('string').describe(
    'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'form?': type('string').describe(
    'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'id?': type('string').describe(
    'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'label?': type('string').describe(
    'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
})

export type Row = typeof RowSchema.infer

export const LoginFormSchema = type({
  'forgetPasswordURL?': type('string').describe(
    'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'formType?': type("'login' | 'questionAndAnswer' | 'token' | 'image'").describe(
    'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
  ),
  'help?': type('string').describe(
    'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'loginHelp?': type('string').describe(
    'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
  ),
  'mfaInfoText?': type('string').describe(
    "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
  ),
  'mfaInfoTitle?': type('string').describe(
    'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'mfaTimeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
  'row?': type(RowSchema)
    .array()
    .describe(
      'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
    ),
})

export type LoginForm = typeof LoginFormSchema.infer

export const ProfileSchema = type({
  'address?': type(AccountAddressSchema)
    .array()
    .describe(
      'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'email?': type(EmailSchema)
    .array()
    .describe(
      'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'gender?': type('string').describe(
    'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
  ),
  'identifier?': type(IdentifierSchema)
    .array()
    .describe(
      'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
  'name?': NameSchema,
  'phoneNumber?': type(PhoneNumberSchema)
    .array()
    .describe(
      'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
    ),
})

export type Profile = typeof ProfileSchema.infer

export const ProviderAccountPreferencesSchema = type({
  'isAutoRefreshEnabled?': type('boolean').describe(
    'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
  ),
  'isDataExtractsEnabled?': type('boolean').describe(
    'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
  ),
  'linkedProviderAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
    ),
})

export type ProviderAccountPreferences = typeof ProviderAccountPreferencesSchema.infer

export const ProviderAccountSchema = type({
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'consentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    ),
  'createdDate?': type('string').describe(
    'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'isManual?': type('boolean').describe(
    'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'preferences?': ProviderAccountPreferencesSchema,
  'providerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'requestId?': type('string').describe(
    'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'status?': type(
    "'LOGIN_IN_PROGRESS' | 'USER_INPUT_REQUIRED' | 'IN_PROGRESS' | 'PARTIAL_SUCCESS' | 'SUCCESS' | 'FAILED' | 'MIGRATION_IN_PROGRESS'",
  ).describe(
    'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type ProviderAccount = typeof ProviderAccountSchema.infer

export const ProviderAccountDetailSchema = type({
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  consentId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    ),
  'createdDate?': type('string').describe(
    'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'isManual?': type('boolean').describe(
    'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'loginForm?': type(LoginFormSchema)
    .array()
    .describe(
      'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'preferences?': ProviderAccountPreferencesSchema,
  'providerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'requestId?': type('string').describe(
    'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'status?': type(
    "'LOGIN_IN_PROGRESS' | 'USER_INPUT_REQUIRED' | 'IN_PROGRESS' | 'PARTIAL_SUCCESS' | 'SUCCESS' | 'FAILED' | 'MIGRATION_IN_PROGRESS'",
  ).describe(
    'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type ProviderAccountDetail = typeof ProviderAccountDetailSchema.infer

export const ProviderAccountDetailResponseSchema = type({
  'providerAccount?': type(ProviderAccountDetailSchema).array(),
})

export type ProviderAccountDetailResponse = typeof ProviderAccountDetailResponseSchema.infer

export const ProviderAccountPreferencesRequestSchema = type({
  'preferences?': ProviderAccountPreferencesSchema,
})

export type ProviderAccountPreferencesRequest = typeof ProviderAccountPreferencesRequestSchema.infer

export const ProviderAccountProfileSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
    ),
  'profile?': type(ProfileSchema)
    .array()
    .describe(
      'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
    ),
})

export type ProviderAccountProfile = typeof ProviderAccountProfileSchema.infer

export const ProvidersDatasetSchema = type({
  'attribute?': type(AttributeSchema)
    .array()
    .describe(
      'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'name?': type("'BASIC_AGG_DATA' | 'ADVANCE_AGG_DATA' | 'ACCT_PROFILE' | 'DOCUMENT'").describe(
    'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
})

export type ProvidersDataset = typeof ProvidersDatasetSchema.infer

export const ProviderAccountRequestSchema = type({
  'aggregationSource?': "'SYSTEM' | 'USER'",
  'consentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
    ),
  'dataset?': type(ProvidersDatasetSchema).array(),
  'datasetName?': type(
    "'BASIC_AGG_DATA' | 'ADVANCE_AGG_DATA' | 'ACCT_PROFILE' | 'DOCUMENT'",
  ).array(),
  field: type(FieldSchema).array(),
  'preferences?': ProviderAccountPreferencesSchema,
})

export type ProviderAccountRequest = typeof ProviderAccountRequestSchema.infer

export const ProviderAccountResponseSchema = type({
  'providerAccount?': type(ProviderAccountSchema).array(),
})

export type ProviderAccountResponse = typeof ProviderAccountResponseSchema.infer

export const ProviderAccountUserProfileResponseSchema = type({
  'providerAccount?': type(ProviderAccountProfileSchema).array(),
})

export type ProviderAccountUserProfileResponse =
  typeof ProviderAccountUserProfileResponseSchema.infer

export const ProviderDetailSchema = type({
  'PRIORITY?': type("'POPULAR' | 'SUGGESTED' | 'COBRAND' | 'SEARCH' | 'ALL'").describe(
    'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
  'accountType?': type("'CURRENT' | 'BROKERAGE_CASH'")
    .array()
    .describe(
      'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'associatedProviderIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
    ),
  'authParameter?': type("'authorizationCode' | 'idToken' | 'authResponse'")
    .array()
    .describe(
      'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'authType?': type("'OAUTH' | 'CREDENTIALS' | 'MFA_CREDENTIALS'").describe(
    'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
  'baseUrl?': type('string').describe(
    "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'capability?': type(CapabilitySchema)
    .array()
    .describe(
      'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
    ),
  'countryISOCode?': type('string').describe(
    'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'dataset?': type(ProvidersDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'favicon?': type('string').describe(
    'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'help?': type('string').describe(
    'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'isAddedByUser?': type('string').describe(
    'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'isAutoRefreshEnabled?': type('boolean').describe(
    'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'isConsentRequired?': type('boolean').describe(
    'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'languageISOCode?': type('string').describe(
    "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'lastModified?': type('string').describe(
    'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'loginForm?': type(LoginFormSchema)
    .array()
    .describe(
      'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
    ),
  'loginUrl?': type('string').describe(
    "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'logo?': type('string').describe(
    'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'name?': type('string').describe(
    'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'primaryLanguageISOCode?': type('string').describe(
    'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'status?': type("'Supported' | 'Beta' | 'Unsupported'").describe(
    'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
})

export type ProviderDetail = typeof ProviderDetailSchema.infer

export const ProviderDetailResponseSchema = type({
  'provider?': type(ProviderDetailSchema).array(),
})

export type ProviderDetailResponse = typeof ProviderDetailResponseSchema.infer

export const ProvidersSchema = type({
  'PRIORITY?': type("'POPULAR' | 'SUGGESTED' | 'COBRAND' | 'SEARCH' | 'ALL'").describe(
    'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
  'accountType?': type("'CURRENT' | 'BROKERAGE_CASH'")
    .array()
    .describe(
      'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'associatedProviderIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
    ),
  'authParameter?': type("'authorizationCode' | 'idToken' | 'authResponse'")
    .array()
    .describe(
      'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'authType?': type("'OAUTH' | 'CREDENTIALS' | 'MFA_CREDENTIALS'").describe(
    'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
  ),
  'baseUrl?': type('string').describe(
    "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'capability?': type(CapabilitySchema)
    .array()
    .describe(
      'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
    ),
  'countryISOCode?': type('string').describe(
    'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'dataset?': type(ProvidersDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'favicon?': type('string').describe(
    'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'forgetPasswordUrl?': type('string').describe(
    'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
  ),
  'help?': type('string').describe(
    'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
    ),
  'isAddedByUser?': type('string').describe(
    'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'isAutoRefreshEnabled?': type('boolean').describe(
    'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'isConsentRequired?': type('boolean').describe(
    'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'languageISOCode?': type('string').describe(
    "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'lastModified?': type('string').describe(
    'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'loginHelp?': type('string').describe(
    'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
  ),
  'loginUrl?': type('string').describe(
    "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
  ),
  'logo?': type('string').describe(
    'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'name?': type('string').describe(
    'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'primaryLanguageISOCode?': type('string').describe(
    'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
  'status?': type("'Supported' | 'Beta' | 'Unsupported'").describe(
    'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
  ),
})

export type Providers = typeof ProvidersSchema.infer

export const ProviderResponseSchema = type({ 'provider?': type(ProvidersSchema).array() })

export type ProviderResponse = typeof ProviderResponseSchema.infer

export const TotalCountSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TotalCount = typeof TotalCountSchema.infer

export const ProvidersCountSchema = type({ 'TOTAL?': TotalCountSchema })

export type ProvidersCount = typeof ProvidersCountSchema.infer

export const ProvidersCountResponseSchema = type({ 'provider?': ProvidersCountSchema })

export type ProvidersCountResponse = typeof ProvidersCountResponseSchema.infer

export const RuleClauseSchema = type({
  'field?': type("'amount' | 'description'").describe(
    'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'fieldValue?': type('string').describe(
    'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'operation?': type(
    "'numberEquals' | 'numberLessThan' | 'numberLessThanEquals' | 'numberGreaterThan' | 'numberGreaterThanEquals' | 'stringEquals' | 'stringContains'",
  ).describe(
    'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'ruleClauseId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'userDefinedRuleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
})

export type RuleClause = typeof RuleClauseSchema.infer

export const StatementSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
    ),
  'amountDue?': MoneySchema,
  'apr?': type('number').describe(
    'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'billingPeriodEnd?': type('string').describe(
    'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'billingPeriodStart?': type('string').describe(
    'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'cashAdvance?': MoneySchema,
  'cashApr?': type('number').describe(
    'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'dueDate?': type('string').describe(
    'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
    ),
  'interestAmount?': MoneySchema,
  'isLatest?': type('boolean').describe(
    'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'lastPaymentAmount?': MoneySchema,
  'lastPaymentDate?': type('string').describe(
    'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'lastUpdated?': type('string').describe(
    'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
  'loanBalance?': MoneySchema,
  'minimumPayment?': MoneySchema,
  'newCharges?': MoneySchema,
  'principalAmount?': MoneySchema,
  'statementDate?': type('string').describe(
    'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
  ),
})

export type Statement = typeof StatementSchema.infer

export const StatementResponseSchema = type({ 'statement?': type(StatementSchema).array() })

export type StatementResponse = typeof StatementResponseSchema.infer

export const TransactionSchema = type({
  'CONTAINER?': type(
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  ).describe(
    "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
  ),
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'amount?': MoneySchema,
  'baseType?': type("'CREDIT' | 'DEBIT'").describe(
    'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'category?': type('string').describe(
    'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'categoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'categorySource?': type("'SYSTEM' | 'USER'").describe(
    'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'categoryType?': type(
    "'TRANSFER' | 'DEFERRED_COMPENSATION' | 'UNCATEGORIZE' | 'INCOME' | 'EXPENSE'",
  ).describe(
    'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'checkNumber?': type('string').describe(
    'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
  ),
  'commission?': MoneySchema,
  'createdDate?': 'string',
  'cusipNumber?': type('string').describe(
    'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'date?': type('string').describe(
    'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'description?': DescriptionSchema,
  'detailCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
    ),
  'highLevelCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'holdingDescription?': type('string').describe(
    'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'interest?': MoneySchema,
  'isManual?': type('boolean').describe(
    'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'isin?': type('string').describe(
    'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'lastUpdated?': 'string',
  'memo?': type('string').describe(
    'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'merchant?': MerchantSchema,
  'parentCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'postDate?': type('string').describe(
    'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
  ),
  'price?': MoneySchema,
  'principal?': MoneySchema,
  'quantity?': type('number').describe(
    'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'runningBalance?': MoneySchema,
  'sedol?': type('string').describe(
    'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'settleDate?': type('string').describe(
    'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
  ),
  'sourceId?': type('string').describe(
    'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
  ),
  'sourceType?': type("'AGGREGATED' | 'MANUAL'").describe(
    'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
  ),
  'status?': type("'POSTED' | 'PENDING' | 'SCHEDULED' | 'FAILED' | 'CLEARED'").describe(
    'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  'subType?': type
    .enumerated(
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
    )
    .describe(
      'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
    ),
  'symbol?': type('string').describe(
    'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
  ),
  'transactionDate?': type('string').describe(
    'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
  ),
  'type?': type('string').describe(
    'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
  ),
  'valoren?': type('string').describe(
    'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
  ),
})

export type Transaction = typeof TransactionSchema.infer

export const TransactionCategorizationRuleSchema = type({
  'categoryLevelId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
  ),
  'memId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'ruleClauses?': type(RuleClauseSchema)
    .array()
    .describe(
      'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'rulePriority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'transactionCategorisationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'userDefinedRuleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
})

export type TransactionCategorizationRule = typeof TransactionCategorizationRuleSchema.infer

export const TransactionCategorizationRuleInfoSchema = type({
  categoryId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ruleClause: type(FieldOperationSchema).array(),
  'source?': "'SYSTEM' | 'USER'",
})

export type TransactionCategorizationRuleInfo = typeof TransactionCategorizationRuleInfoSchema.infer

export const TransactionCategorizationRuleRequestSchema = type({
  rule: TransactionCategorizationRuleInfoSchema,
})

export type TransactionCategorizationRuleRequest =
  typeof TransactionCategorizationRuleRequestSchema.infer

export const TransactionCategorizationRuleResponseSchema = type({
  'txnRules?': type(TransactionCategorizationRuleSchema).array(),
})

export type TransactionCategorizationRuleResponse =
  typeof TransactionCategorizationRuleResponseSchema.infer

export const TransactionCategorySchema = type({
  'category?': type('string').describe(
    'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'classification?': type("'PERSONAL' | 'BUSINESS'").describe(
    'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
  ),
  'defaultCategoryName?': type('string').describe(
    'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
  ),
  'defaultHighLevelCategoryName?': type('string').describe(
    'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
  ),
  'detailCategory?': type(DetailCategorySchema)
    .array()
    .describe(
      'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'highLevelCategoryId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'highLevelCategoryName?': type('string').describe(
    'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
    ),
  'source?': type("'SYSTEM' | 'USER'").describe(
    'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
  ),
  'type?': type(
    "'TRANSFER' | 'DEFERRED_COMPENSATION' | 'UNCATEGORIZE' | 'INCOME' | 'EXPENSE'",
  ).describe(
    'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
  ),
})

export type TransactionCategory = typeof TransactionCategorySchema.infer

export const TransactionCategoryRequestSchema = type({
  'categoryName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  parentCategoryId:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'source?': 'string',
})

export type TransactionCategoryRequest = typeof TransactionCategoryRequestSchema.infer

export const TransactionCategoryResponseSchema = type({
  'transactionCategory?': type(TransactionCategorySchema).array(),
})

export type TransactionCategoryResponse = typeof TransactionCategoryResponseSchema.infer

export const TransactionTotalSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type TransactionTotal = typeof TransactionTotalSchema.infer

export const TransactionCountSchema = type({ 'TOTAL?': TransactionTotalSchema })

export type TransactionCount = typeof TransactionCountSchema.infer

export const TransactionCountResponseSchema = type({ 'transaction?': TransactionCountSchema })

export type TransactionCountResponse = typeof TransactionCountResponseSchema.infer

export const UpdateTransactionSchema = type({
  categoryId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  categorySource: "'SYSTEM' | 'USER'",
  container:
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  'description?': DescriptionSchema,
  'memo?': 'string',
})

export type UpdateTransaction = typeof UpdateTransactionSchema.infer

export const TransactionRequestSchema = type({ transaction: UpdateTransactionSchema })

export type TransactionRequest = typeof TransactionRequestSchema.infer

export const TransactionResponseSchema = type({ 'transaction?': type(TransactionSchema).array() })

export type TransactionResponse = typeof TransactionResponseSchema.infer

export const UpdateAccountInfoSchema = type({
  'accountName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'accountNumber?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'accountStatus?': "'ACTIVE' | 'INACTIVE' | 'TO_BE_CLOSED' | 'CLOSED' | 'DELETED'",
  'address?': AccountAddressSchema,
  'amountDue?': MoneySchema,
  'balance?': MoneySchema,
  'container?':
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  'dueDate?': 'string',
  'frequency?':
    "'DAILY' | 'ONE_TIME' | 'WEEKLY' | 'EVERY_2_WEEKS' | 'SEMI_MONTHLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUALLY' | 'ANNUALLY' | 'EVERY_2_MONTHS' | 'EBILL' | 'FIRST_DAY_MONTHLY' | 'LAST_DAY_MONTHLY' | 'EVERY_4_WEEKS' | 'UNKNOWN' | 'OTHER'",
  'homeValue?': MoneySchema,
  'includeInNetWorth?': 'string',
  'isEbillEnrolled?': 'string',
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  'nickname?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
})

export type UpdateAccountInfo = typeof UpdateAccountInfoSchema.infer

export const UpdateAccountRequestSchema = type({ account: UpdateAccountInfoSchema })

export type UpdateAccountRequest = typeof UpdateAccountRequestSchema.infer

export const UpdateCategoryRequestSchema = type({
  'categoryName?': 'string',
  'highLevelCategoryName?': 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
  source: "'SYSTEM' | 'USER'",
})

export type UpdateCategoryRequest = typeof UpdateCategoryRequestSchema.infer

export const UpdateCobrandNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
    ),
})

export type UpdateCobrandNotificationEvent = typeof UpdateCobrandNotificationEventSchema.infer

export const UpdateCobrandNotificationEventRequestSchema = type({
  event: UpdateCobrandNotificationEventSchema,
})

export type UpdateCobrandNotificationEventRequest =
  typeof UpdateCobrandNotificationEventRequestSchema.infer

export const UpdateConfigsNotificationEventSchema = type({
  'callbackUrl?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
    ),
})

export type UpdateConfigsNotificationEvent = typeof UpdateConfigsNotificationEventSchema.infer

export const UpdateConfigsNotificationEventRequestSchema = type({
  event: UpdateConfigsNotificationEventSchema,
})

export type UpdateConfigsNotificationEventRequest =
  typeof UpdateConfigsNotificationEventRequestSchema.infer

export const UserAddressSchema = type({
  'address1?': 'string',
  'address2?': 'string',
  'address3?': 'string',
  'city?': 'string',
  'country?': 'string',
  'state?': 'string',
  'zip?': 'string',
})

export type UserAddress = typeof UserAddressSchema.infer

export const UserRequestPreferencesSchema = type({
  'currency?': type
    .enumerated(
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
    )
    .describe(
      'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
    ),
  'dateFormat?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
    ),
  'locale?': type("'en_US' | 'en_ES' | 'fr_CA' | 'zh_CN'").describe(
    'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
  ),
  'timeZone?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
    ),
})

export type UserRequestPreferences = typeof UserRequestPreferencesSchema.infer

export const UpdateUserRegistrationSchema = type({
  'address?': UserAddressSchema,
  'email?': 'string',
  'name?': NameSchema,
  'preferences?': UserRequestPreferencesSchema,
  'segmentName?': 'string',
})

export type UpdateUserRegistration = typeof UpdateUserRegistrationSchema.infer

export const UpdateUserRequestSchema = type({ user: UpdateUserRegistrationSchema })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const VerificationBankTransferCodeSchema = type({
  'id?': type('string').describe(
    "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
  ),
  'type?': type("'BSB' | 'IFSC' | 'ROUTING_NUMBER' | 'SORT_CODE'").describe(
    'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
  ),
})

export type VerificationBankTransferCode = typeof VerificationBankTransferCodeSchema.infer

export const VerificationAccountSchema = type({
  'accountName?': 'string',
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters')),
  accountType: "'SAVINGS' | 'CHECKING'",
  bankTransferCode: VerificationBankTransferCodeSchema,
})

export type VerificationAccount = typeof VerificationAccountSchema.infer

export const VerificationTransactionSchema = type({
  amount: MoneySchema,
  baseType: "'CREDIT' | 'DEBIT'",
})

export type VerificationTransaction = typeof VerificationTransactionSchema.infer

export const UpdateVerificationSchema = type({
  'account?': VerificationAccountSchema,
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'reason?': type(
    "'DATA_NOT_AVAILABLE' | 'ACCOUNT_HOLDER_MISMATCH' | 'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE' | 'BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'EXPIRED' | 'DATA_MISMATCH' | 'INSTRUCTION_GENERATION_ERROR'",
  ).describe(
    'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  transaction: type(VerificationTransactionSchema).array(),
  'verificationDate?': type('string').describe(
    'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  'verificationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'verificationStatus?': type("'INITIATED' | 'DEPOSITED' | 'SUCCESS' | 'FAILED'").describe(
    'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
  'verificationType?': type("'MATCHING' | 'CHALLENGE_DEPOSIT'").describe(
    'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
})

export type UpdateVerification = typeof UpdateVerificationSchema.infer

export const UpdateVerificationRequestSchema = type({ 'verification?': UpdateVerificationSchema })

export type UpdateVerificationRequest = typeof UpdateVerificationRequestSchema.infer

export const UpdatedProviderAccountSchema = type({
  'aggregationSource?': type("'SYSTEM' | 'USER'").describe(
    'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
  'createdDate?': type('string').describe(
    'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'dataset?': type(AccountDatasetSchema)
    .array()
    .describe(
      'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'isManual?': type('boolean').describe(
    'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'lastUpdated?': type('string').describe(
    'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
  ),
  'loginForm?': type(LoginFormSchema)
    .array()
    .describe(
      'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    ),
  'oauthMigrationStatus?': type("'IN_PROGRESS' | 'TO_BE_MIGRATED' | 'COMPLETED'").describe(
    'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
  ),
  'providerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
    ),
  'requestId?': type('string').describe(
    'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
  ),
  'status?': type(
    "'LOGIN_IN_PROGRESS' | 'USER_INPUT_REQUIRED' | 'IN_PROGRESS' | 'PARTIAL_SUCCESS' | 'SUCCESS' | 'FAILED' | 'MIGRATION_IN_PROGRESS'",
  ).describe(
    'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
  ),
})

export type UpdatedProviderAccount = typeof UpdatedProviderAccountSchema.infer

export const UpdatedProviderAccountResponseSchema = type({
  'providerAccount?': type(UpdatedProviderAccountSchema).array(),
})

export type UpdatedProviderAccountResponse = typeof UpdatedProviderAccountResponseSchema.infer

export const UserResponsePreferencesSchema = type({
  'currency?': type
    .enumerated(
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
    )
    .describe(
      'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
    ),
  'dateFormat?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
    ),
  'locale?': type("'en_US' | 'en_ES' | 'fr_CA' | 'zh_CN'").describe(
    'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
  ),
  'timeZone?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
    ),
})

export type UserResponsePreferences = typeof UserResponsePreferencesSchema.infer

export const UserSessionSchema = type({
  'userSession?': type('string').describe(
    'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
  ),
})

export type UserSession = typeof UserSessionSchema.infer

export const UserSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
    ),
  'loginName?': type('string').describe(
    'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
  ),
  'name?': NameSchema,
  'preferences?': UserResponsePreferencesSchema,
  'roleType?': "'INDIVIDUAL'",
  'session?': UserSessionSchema,
})

export type User = typeof UserSchema.infer

export const UserAccessTokenSchema = type({ 'accessTokens?': type(AccessTokensSchema).array() })

export type UserAccessToken = typeof UserAccessTokenSchema.infer

export const UserAccessTokensResponseSchema = type({ 'user?': UserAccessTokenSchema })

export type UserAccessTokensResponse = typeof UserAccessTokensResponseSchema.infer

export const UserDetailSchema = type({
  'address?': UserAddressSchema,
  'email?': type('string').describe(
    'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
    ),
  'loginName?': type('string').describe(
    'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
  ),
  'name?': NameSchema,
  'preferences?': UserResponsePreferencesSchema,
  'roleType?': "'INDIVIDUAL'",
  'segmentName?': 'string',
})

export type UserDetail = typeof UserDetailSchema.infer

export const UserDetailResponseSchema = type({ 'user?': UserDetailSchema })

export type UserDetailResponse = typeof UserDetailResponseSchema.infer

export const UserRegistrationSchema = type({
  'address?': UserAddressSchema,
  'email?': 'string',
  loginName: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'name?': NameSchema,
  'preferences?': UserRequestPreferencesSchema,
  'segmentName?': 'string',
})

export type UserRegistration = typeof UserRegistrationSchema.infer

export const UserRequestSchema = type({ user: UserRegistrationSchema })

export type UserRequest = typeof UserRequestSchema.infer

export const UserResponseSchema = type({ 'user?': UserSchema })

export type UserResponse = typeof UserResponseSchema.infer

export const VerificationSchema = type({
  'account?': VerificationAccountSchema,
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'reason?': type(
    "'DATA_NOT_AVAILABLE' | 'ACCOUNT_HOLDER_MISMATCH' | 'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE' | 'BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'EXPIRED' | 'DATA_MISMATCH' | 'INSTRUCTION_GENERATION_ERROR'",
  ).describe(
    'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  'verificationDate?': type('string').describe(
    'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  'verificationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'verificationStatus?': type("'INITIATED' | 'DEPOSITED' | 'SUCCESS' | 'FAILED'").describe(
    'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
  'verificationType?': type("'MATCHING' | 'CHALLENGE_DEPOSIT'").describe(
    'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
})

export type Verification = typeof VerificationSchema.infer

export const VerificationRequestSchema = type({ verification: VerificationSchema })

export type VerificationRequest = typeof VerificationRequestSchema.infer

export const VerificationResponseSchema = type({
  'verification?': type(VerificationSchema).array(),
})

export type VerificationResponse = typeof VerificationResponseSchema.infer

export const VerificationStatusSchema = type({
  'account?': VerificationAccountSchema,
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'reason?': type(
    "'DATA_NOT_AVAILABLE' | 'ACCOUNT_HOLDER_MISMATCH' | 'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE' | 'BANK_TRANSFER_CODE_NOT_AVAILABLE' | 'EXPIRED' | 'DATA_MISMATCH' | 'INSTRUCTION_GENERATION_ERROR'",
  ).describe(
    'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  'remainingAttempts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'verificationDate?': type('string').describe(
    'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
  ),
  'verificationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
    ),
  'verificationStatus?': type("'INITIATED' | 'DEPOSITED' | 'SUCCESS' | 'FAILED'").describe(
    'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
  'verificationType?': type("'MATCHING' | 'CHALLENGE_DEPOSIT'").describe(
    'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
  ),
})

export type VerificationStatus = typeof VerificationStatusSchema.infer

export const VerificationStatusResponseSchema = type({
  'verification?': type(VerificationStatusSchema).array(),
})

export type VerificationStatusResponse = typeof VerificationStatusResponseSchema.infer

export const VerifiedAccountSchema = type({
  'accountNumber?': type('string').describe(
    'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
  ),
  'accountType?': type('string').describe(
    'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
  ),
  'bankTransferCode?': type(BankTransferCodeSchema)
    .array()
    .describe(
      'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
    ),
  'fullAccountNumber?': 'string',
  'holder?': type(AccountHolderSchema).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'providerAccountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
    ),
  'providerName?': type('string').describe(
    '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
  ),
})

export type VerifiedAccount = typeof VerifiedAccountSchema.infer

export const VerifyTransactionCriteriaSchema = type({
  amount: 'number',
  'baseType?': type("'CREDIT' | 'DEBIT'").describe(
    'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
  ),
  date: 'string',
  'dateVariance?': 'string',
  'keyword?': 'string',
  'matched?': type("'COMPLETE' | 'NONE'").describe(
    'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
  ),
  'verifiedTransaction?': type(TransactionSchema).array(),
})

export type VerifyTransactionCriteria = typeof VerifyTransactionCriteriaSchema.infer

export const VerifyAccountSchema = type({
  'account?': type(VerifiedAccountSchema).array(),
  'transactionCriteria?': type(VerifyTransactionCriteriaSchema).array(),
})

export type VerifyAccount = typeof VerifyAccountSchema.infer

export const VerifyAccountRequestSchema = type({
  'accountId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'container?':
    "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
  transactionCriteria: type(VerifyTransactionCriteriaSchema).array(),
})

export type VerifyAccountRequest = typeof VerifyAccountRequestSchema.infer

export const VerifyAccountResponseSchema = type({ 'verifyAccount?': VerifyAccountSchema })

export type VerifyAccountResponse = typeof VerifyAccountResponseSchema.infer

export const YodleeErrorSchema = type({
  'errorCode?': 'string',
  'errorMessage?': 'string',
  'referenceCode?': 'string',
})

export type YodleeError = typeof YodleeErrorSchema.infer

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'container?': 'string',
      'include?': 'string',
      'providerAccountId?': 'string',
      'requestId?': 'string',
      'status?': 'string',
    })['~standard'],
  },
})

export const postAccountsHandler = defineHandler({
  json: { '~standard': CreateAccountRequestSchema['~standard'] },
})

export const postAccountsEvaluateAddressHandler = defineHandler({
  json: { '~standard': EvaluateAddressRequestSchema['~standard'] },
})

export const getAccountsHistoricalBalancesHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'fromDate?': 'string',
      'includeCF?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'interval?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'toDate?': 'string',
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
})

export const putAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UpdateAccountRequestSchema['~standard'] },
})

export const deleteAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getAuthApiKeyHandler = defineHandler({})

export const postAuthApiKeyHandler = defineHandler({
  json: { '~standard': ApiKeyRequestSchema['~standard'] },
})

export const deleteAuthApiKeyKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const postAuthTokenHandler = defineHandler({})

export const deleteAuthTokenHandler = defineHandler({})

export const getCobrandConfigNotificationsEventsHandler = defineHandler({
  query: {
    '~standard': type({ 'eventName?': "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
})

export const putCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateCobrandNotificationEventRequestSchema['~standard'] },
})

export const postCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
  json: { '~standard': CreateCobrandNotificationEventRequestSchema['~standard'] },
})

export const deleteCobrandConfigNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
})

export const postCobrandLoginHandler = defineHandler({
  json: { '~standard': CobrandLoginRequestSchema['~standard'] },
})

export const postCobrandLogoutHandler = defineHandler({})

export const getCobrandPublicKeyHandler = defineHandler({})

export const getConfigsNotificationsEventsHandler = defineHandler({
  query: {
    '~standard': type({ 'eventName?': "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
})

export const putConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateConfigsNotificationEventRequestSchema['~standard'] },
})

export const postConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
  json: { '~standard': CreateConfigsNotificationEventRequestSchema['~standard'] },
})

export const deleteConfigsNotificationsEventsEventNameHandler = defineHandler({
  param: {
    '~standard': type({ eventName: "'REFRESH' | 'DATA_UPDATES' | 'AUTO_REFRESH_UPDATES'" })[
      '~standard'
    ],
  },
})

export const getConfigsPublicKeyHandler = defineHandler({})

export const getDataExtractsEventsHandler = defineHandler({
  query: {
    '~standard': type({ eventName: 'string', fromDate: 'string', toDate: 'string' })['~standard'],
  },
})

export const getDataExtractsUserDataHandler = defineHandler({
  query: {
    '~standard': type({ fromDate: 'string', loginName: 'string', toDate: 'string' })['~standard'],
  },
})

export const getDerivedHoldingSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'accountIds?': 'string',
      'classificationType?': 'string',
      'include?': 'string',
    })['~standard'],
  },
})

export const getDerivedNetworthHandler = defineHandler({
  query: {
    '~standard': type({
      'accountIds?': 'string',
      'container?': 'string',
      'fromDate?': 'string',
      'include?': 'string',
      'interval?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'toDate?': 'string',
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getDerivedTransactionSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'categoryId?': 'string',
      'categoryType?': 'string',
      'fromDate?': 'string',
      groupBy: 'string',
      'include?': 'string',
      'includeUserCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'interval?': 'string',
      'toDate?': 'string',
    })['~standard'],
  },
})

export const getDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'Keyword?': 'string',
      'accountId?': 'string',
      'docType?': 'string',
      'fromDate?': 'string',
      'toDate?': 'string',
    })['~standard'],
  },
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
})

export const getHoldingsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'assetClassification.classificationType?': 'string',
      'classificationValue?': 'string',
      'include?': 'string',
      'providerAccountId?': 'string',
    })['~standard'],
  },
})

export const getHoldingsAssetClassificationListHandler = defineHandler({})

export const getHoldingsHoldingTypeListHandler = defineHandler({})

export const getHoldingsSecuritiesHandler = defineHandler({
  query: { '~standard': type({ 'holdingId?': 'string' })['~standard'] },
})

export const getProviderAccountsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string', 'providerIds?': 'string' })['~standard'] },
})

export const putProviderAccountsHandler = defineHandler({
  query: { '~standard': type({ providerAccountIds: 'string' })['~standard'] },
  json: { '~standard': ProviderAccountRequestSchema['~standard'] },
})

export const getProviderAccountsProfileHandler = defineHandler({
  query: { '~standard': type({ 'providerAccountId?': 'string' })['~standard'] },
})

export const getProviderAccountsProviderAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      providerAccountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'include?': 'string', 'requestId?': 'string' })['~standard'] },
})

export const deleteProviderAccountsProviderAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      providerAccountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const putProviderAccountsProviderAccountIdPreferencesHandler = defineHandler({
  param: {
    '~standard': type({
      providerAccountId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProviderAccountPreferencesRequestSchema['~standard'] },
})

export const getProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'capability?': 'string',
      'dataset$filter?': 'string',
      'fullAccountNumberFields?': 'string',
      'institutionId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': 'string',
      'priority?': 'string',
      'providerId?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getProvidersCountHandler = defineHandler({
  query: {
    '~standard': type({
      'capability?': 'string',
      'dataset$filter?': 'string',
      'fullAccountNumberFields?': 'string',
      'name?': 'string',
      'priority?': 'string',
    })['~standard'],
  },
})

export const getProvidersProviderIdHandler = defineHandler({
  param: {
    '~standard': type({
      providerId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'container?': 'string',
      'fromDate?': 'string',
      'isLatest?': 'string',
      'status?': 'string',
    })['~standard'],
  },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'baseType?': 'string',
      'categoryId?': 'string',
      'categoryType?': 'string',
      'container?': 'string',
      'detailCategoryId?': 'string',
      'fromDate?': 'string',
      'highLevelCategoryId?': 'string',
      'keyword?': 'string',
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'toDate?': 'string',
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': 'string',
    })['~standard'],
  },
})

export const getTransactionsCategoriesHandler = defineHandler({})

export const putTransactionsCategoriesHandler = defineHandler({
  json: { '~standard': UpdateCategoryRequestSchema['~standard'] },
})

export const postTransactionsCategoriesHandler = defineHandler({
  json: { '~standard': TransactionCategoryRequestSchema['~standard'] },
})

export const getTransactionsCategoriesRulesHandler = defineHandler({})

export const postTransactionsCategoriesRulesHandler = defineHandler({
  query: { '~standard': type({ 'action?': 'string', 'ruleParam?': 'string' })['~standard'] },
})

export const putTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': TransactionCategorizationRuleRequestSchema['~standard'] },
})

export const postTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ action: "'run'" })['~standard'] },
})

export const deleteTransactionsCategoriesRulesRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      ruleId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getTransactionsCategoriesTxnRulesHandler = defineHandler({})

export const deleteTransactionsCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      categoryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getTransactionsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'baseType?': 'string',
      'categoryId?': 'string',
      'categoryType?': 'string',
      'container?': 'string',
      'detailCategoryId?': 'string',
      'fromDate?': 'string',
      'highLevelCategoryId?': 'string',
      'keyword?': 'string',
      'toDate?': 'string',
      'type?': 'string',
    })['~standard'],
  },
})

export const putTransactionsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      transactionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': TransactionRequestSchema['~standard'] },
})

export const getUserHandler = defineHandler({})

export const putUserHandler = defineHandler({
  json: { '~standard': UpdateUserRequestSchema['~standard'] },
})

export const getUserAccessTokensHandler = defineHandler({
  query: { '~standard': type({ appIds: 'string' })['~standard'] },
})

export const postUserLogoutHandler = defineHandler({})

export const postUserRegisterHandler = defineHandler({
  json: { '~standard': UserRequestSchema['~standard'] },
})

export const postUserSamlLoginHandler = defineHandler({
  query: {
    '~standard': type({ issuer: 'string', samlResponse: 'string', 'source?': 'string' })[
      '~standard'
    ],
  },
})

export const deleteUserUnregisterHandler = defineHandler({})

export const getVerificationHandler = defineHandler({
  query: {
    '~standard': type({
      'accountId?': 'string',
      'providerAccountId?': 'string',
      'verificationType?': 'string',
    })['~standard'],
  },
})

export const putVerificationHandler = defineHandler({
  json: { '~standard': UpdateVerificationRequestSchema['~standard'] },
})

export const postVerificationHandler = defineHandler({
  json: { '~standard': VerificationRequestSchema['~standard'] },
})

export const postVerifyAccountProviderAccountIdHandler = defineHandler({
  param: { '~standard': type({ providerAccountId: 'string' })['~standard'] },
  json: { '~standard': VerifyAccountRequestSchema['~standard'] },
})
