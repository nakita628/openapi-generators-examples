import * as z from 'zod'

export const AccessTokensSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccessTokens' })

export type AccessTokens = z.infer<typeof AccessTokensSchema>

export const MoneySchema = z
  .object({
    amount: z.number(),
    currency: z.enum([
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
  .meta({ ref: 'Money' })

export type Money = z.infer<typeof MoneySchema>

export const AccountAddressSchema = z
  .object({
    address1: z.string().exactOptional(),
    address2: z.string().exactOptional(),
    address3: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    sourceType: z.string().exactOptional(),
    state: z.string().exactOptional(),
    street: z.string().exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({ ref: 'AccountAddress' })

export type AccountAddress = z.infer<typeof AccountAddressSchema>

export const AutoRefreshSchema = z
  .object({
    additionalStatus: z
      .enum([
        'SCHEDULED',
        'TEMP_ERROR',
        'SITE_BLOCKING',
        'SITE_NOT_SUPPORTED',
        'REAL_TIME_MFA_REQUIRED',
        'USER_ACTION_REQUIRED',
        'UNSUBSCRIBED',
        'MANUAL_ACCOUNT',
      ])
      .meta({
        description:
          'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    asOfDate: z
      .string()
      .meta({
        description:
          'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({
        description:
          'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AutoRefresh' })

export type AutoRefresh = z.infer<typeof AutoRefreshSchema>

export const BankTransferCodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      })
      .exactOptional(),
    type: z
      .enum(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE'])
      .meta({
        description:
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankTransferCode' })

export type BankTransferCode = z.infer<typeof BankTransferCodeSchema>

export const CoverageAmountSchema = z
  .object({
    cover: MoneySchema.exactOptional(),
    limitType: z
      .enum(['IN_NETWORK', 'OUT_NETWORK'])
      .meta({
        description:
          'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    met: MoneySchema.exactOptional(),
    type: z
      .enum([
        'DEDUCTIBLE',
        'OUT_OF_POCKET',
        'ANNUAL_BENEFIT',
        'MAX_BENEFIT',
        'COVERAGE_AMOUNT',
        'MONTHLY_BENEFIT',
        'OTHER',
      ])
      .meta({
        description:
          'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    unitType: z
      .enum(['PER_FAMILY', 'PER_MEMBER'])
      .meta({
        description:
          'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CoverageAmount' })

export type CoverageAmount = z.infer<typeof CoverageAmountSchema>

export const CoverageSchema = z
  .object({
    amount: z
      .array(CoverageAmountSchema)
      .meta({
        description:
          'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    planType: z
      .enum(['PPO', 'HMO', 'UNKNOWN'])
      .meta({
        description:
          'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Coverage' })

export type Coverage = z.infer<typeof CoverageSchema>

export const AccountDatasetSchema = z
  .object({
    additionalStatus: z
      .enum([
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
      ])
      .meta({
        description:
          'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdateAttempt: z
      .string()
      .meta({
        description:
          'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .enum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'])
      .meta({
        description:
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    nextUpdateScheduled: z
      .string()
      .meta({
        description:
          'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    updateEligibility: z
      .enum(['ALLOW_UPDATE', 'ALLOW_UPDATE_WITH_CREDENTIALS', 'DISALLOW_UPDATE'])
      .meta({
        description:
          'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccountDataset' })

export type AccountDataset = z.infer<typeof AccountDatasetSchema>

export const FullAccountNumberListSchema = z
  .object({
    paymentAccountNumber: z
      .string()
      .meta({
        description:
          'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    unmaskedAccountNumber: z
      .string()
      .meta({
        description:
          'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'FullAccountNumberList' })

export type FullAccountNumberList = z.infer<typeof FullAccountNumberListSchema>

export const IdentifierSchema = z
  .object({
    type: z
      .enum(['NIE', 'DNI', 'EIN', 'BN', 'AADHAR', 'NIN', 'NRIC'])
      .meta({ description: 'Type of Identifier', readOnly: true })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Value of the identifier', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const NameSchema = z
  .object({
    first: z.string().exactOptional(),
    fullName: z.string().exactOptional(),
    last: z.string().exactOptional(),
    middle: z.string().exactOptional(),
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const AccountHolderSchema = z
  .object({
    gender: z
      .string()
      .meta({
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    identifier: z
      .array(IdentifierSchema)
      .meta({
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: NameSchema.exactOptional(),
    ownership: z
      .enum([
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
      ])
      .meta({
        description:
          'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccountHolder' })

export type AccountHolder = z.infer<typeof AccountHolderSchema>

export const LoanPayoffDetailsSchema = z
  .object({
    outstandingBalance: MoneySchema.exactOptional(),
    payByDate: z
      .string()
      .meta({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    payoffAmount: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'LoanPayoffDetails' })

export type LoanPayoffDetails = z.infer<typeof LoanPayoffDetailsSchema>

export const PaymentIdentifierSchema = z
  .object({
    type: z
      .enum(['REFERENCE_NUMBER', 'PLATFORM_CODE'])
      .meta({ description: 'Type of Identifier', readOnly: true })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Value of the identifier', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentIdentifier' })

export type PaymentIdentifier = z.infer<typeof PaymentIdentifierSchema>

export const PaymentBankTransferCodeSchema = z
  .object({
    id: z.string().meta({ description: 'Value of the identifier', readOnly: true }).exactOptional(),
    type: z
      .enum(['ROUTING_NUMBER', 'BSB', 'IFSC', 'SORT_CODE'])
      .meta({ description: 'Type of BankTransferCode', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentBankTransferCode' })

export type PaymentBankTransferCode = z.infer<typeof PaymentBankTransferCodeSchema>

export const PaymentProfileSchema = z
  .object({
    address: z
      .array(AccountAddressSchema)
      .meta({
        description:
          'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      })
      .exactOptional(),
    identifier: PaymentIdentifierSchema.exactOptional(),
    paymentBankTransferCode: PaymentBankTransferCodeSchema.exactOptional(),
  })
  .meta({ ref: 'PaymentProfile' })

export type PaymentProfile = z.infer<typeof PaymentProfileSchema>

export const EmailSchema = z
  .object({
    type: z
      .enum(['PRIMARY', 'SECONDARY', 'PERSONAL', 'WORK', 'OTHERS'])
      .meta({ readOnly: true })
      .exactOptional(),
    value: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z
  .object({
    type: z
      .enum(['HOME', 'WORK', 'LANDLINE', 'MOBILE'])
      .meta({ description: 'type of phone number', readOnly: true })
      .exactOptional(),
    value: z.string().meta({ description: 'Phone Number', readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const AccountProfileSchema = z
  .object({
    address: z
      .array(AccountAddressSchema)
      .meta({
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    email: z
      .array(EmailSchema)
      .meta({
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    identifier: z
      .array(IdentifierSchema)
      .meta({
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    phoneNumber: z
      .array(PhoneNumberSchema)
      .meta({
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccountProfile' })

export type AccountProfile = z.infer<typeof AccountProfileSchema>

export const RewardBalanceSchema = z
  .object({
    balance: z
      .number()
      .meta({
        description:
          'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    balanceToLevel: z
      .string()
      .meta({
        description:
          'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    balanceToReward: z
      .string()
      .meta({
        description:
          'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    balanceType: z
      .enum([
        'EXPIRING_BALANCE',
        'BALANCE_TO_LEVEL',
        'BALANCE_TO_REWARD',
        'BALANCE',
        'TOTAL_BALANCE',
      ])
      .meta({
        description:
          'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    expiryDate: z
      .string()
      .meta({
        description:
          'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RewardBalance' })

export type RewardBalance = z.infer<typeof RewardBalanceSchema>

export const AccountSchema = z
  .object({
    '401kLoan': MoneySchema.exactOptional(),
    CONTAINER: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .meta({
        description:
          'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountName: z
      .string()
      .meta({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    accountStatus: z
      .enum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'])
      .meta({
        description:
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    address: AccountAddressSchema.exactOptional(),
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    amountDue: MoneySchema.exactOptional(),
    annualPercentageYield: z
      .number()
      .meta({
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    annuityBalance: MoneySchema.exactOptional(),
    apr: z
      .number()
      .meta({
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    associatedProviderAccountId: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    autoRefresh: AutoRefreshSchema.exactOptional(),
    availableBalance: MoneySchema.exactOptional(),
    availableCash: MoneySchema.exactOptional(),
    availableCredit: MoneySchema.exactOptional(),
    balance: MoneySchema.exactOptional(),
    bankTransferCode: z
      .array(BankTransferCodeSchema)
      .meta({
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    cash: MoneySchema.exactOptional(),
    cashApr: z
      .number()
      .meta({
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      })
      .exactOptional(),
    cashValue: MoneySchema.exactOptional(),
    classification: z
      .enum([
        'OTHER',
        'PERSONAL',
        'CORPORATE',
        'SMALL_BUSINESS',
        'TRUST',
        'ADD_ON_CARD',
        'VIRTUAL_CARD',
      ])
      .meta({
        description:
          'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    collateral: z
      .string()
      .meta({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    coverage: z
      .array(CoverageSchema)
      .meta({
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    currentBalance: MoneySchema.exactOptional(),
    currentLevel: z
      .string()
      .meta({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    deathBenefit: MoneySchema.exactOptional(),
    derivedApr: z
      .number()
      .meta({
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    displayedName: z
      .string()
      .meta({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dueDate: z
      .string()
      .meta({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    enrollmentDate: z
      .string()
      .meta({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    escrowBalance: MoneySchema.exactOptional(),
    estimatedDate: z
      .string()
      .meta({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    faceAmount: MoneySchema.exactOptional(),
    frequency: z
      .enum([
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
      ])
      .meta({
        description:
          'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    fullAccountNumber: z
      .string()
      .meta({
        description:
          'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
        readOnly: true,
      })
      .exactOptional(),
    fullAccountNumberList: FullAccountNumberListSchema.exactOptional(),
    guarantor: z
      .string()
      .meta({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    holder: z
      .array(AccountHolderSchema)
      .meta({
        description:
          'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    homeInsuranceType: z
      .enum(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER'])
      .meta({
        description:
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    homeValue: MoneySchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    includeInNetWorth: z
      .boolean()
      .meta({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    interestPaidLastYear: MoneySchema.exactOptional(),
    interestPaidYTD: MoneySchema.exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    interestRateType: z
      .enum(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER'])
      .meta({
        description:
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    isAsset: z
      .boolean()
      .meta({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastEmployeeContributionAmount: MoneySchema.exactOptional(),
    lastEmployeeContributionDate: z
      .string()
      .meta({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastPayment: MoneySchema.exactOptional(),
    lastPaymentAmount: MoneySchema.exactOptional(),
    lastPaymentDate: z
      .string()
      .meta({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lender: z
      .string()
      .meta({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lifeInsuranceType: z
      .enum([
        'OTHER',
        'TERM_LIFE_INSURANCE',
        'UNIVERSAL_LIFE_INSURANCE',
        'WHOLE_LIFE_INSURANCE',
        'VARIABLE_LIFE_INSURANCE',
        'ULIP',
        'ENDOWMENT',
      ])
      .meta({
        description:
          'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    loanPayByDate: z
      .string()
      .meta({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loanPayoffAmount: MoneySchema.exactOptional(),
    loanPayoffDetails: LoanPayoffDetailsSchema.exactOptional(),
    marginBalance: MoneySchema.exactOptional(),
    maturityAmount: MoneySchema.exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    memo: z
      .string()
      .meta({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    minimumAmountDue: MoneySchema.exactOptional(),
    moneyMarketBalance: MoneySchema.exactOptional(),
    nextLevel: z
      .string()
      .meta({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    nickname: z
      .string()
      .meta({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    originalLoanAmount: MoneySchema.exactOptional(),
    originationDate: z
      .string()
      .meta({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    overDraftLimit: MoneySchema.exactOptional(),
    paymentProfile: PaymentProfileSchema.exactOptional(),
    policyEffectiveDate: z
      .string()
      .meta({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyFromDate: z
      .string()
      .meta({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyStatus: z
      .enum(['ACTIVE', 'INACTIVE', 'OTHER'])
      .meta({
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    policyTerm: z
      .string()
      .meta({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyToDate: z
      .string()
      .meta({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    premium: MoneySchema.exactOptional(),
    premiumPaymentTerm: z
      .string()
      .meta({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    primaryRewardUnit: z
      .string()
      .meta({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    principalBalance: MoneySchema.exactOptional(),
    profile: AccountProfileSchema.exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerId: z
      .string()
      .meta({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerName: z
      .string()
      .meta({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    recurringPayment: MoneySchema.exactOptional(),
    remainingBalance: MoneySchema.exactOptional(),
    repaymentPlanType: z
      .enum([
        'STANDARD',
        'GRADUATED',
        'EXTENDED',
        'INCOME_BASED',
        'INCOME_CONTINGENT',
        'INCOME_SENSITIVE',
        'PAY_AS_YOU_EARN',
        'REVISED_PAY_AS_YOU_EARN',
      ])
      .meta({
        description:
          'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    rewardBalance: z
      .array(RewardBalanceSchema)
      .meta({
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    runningBalance: MoneySchema.exactOptional(),
    shortBalance: MoneySchema.exactOptional(),
    sourceAccountStatus: z
      .enum([
        'IN_REPAYMENT',
        'DEFAULTED',
        'IN_SCHOOL',
        'IN_GRACE_PERIOD',
        'DELINQUENCY',
        'DEFERMENT',
        'FORBEARANCE',
      ])
      .meta({
        description:
          'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    term: z
      .string()
      .meta({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    totalCashLimit: MoneySchema.exactOptional(),
    totalCreditLimit: MoneySchema.exactOptional(),
    totalCreditLine: MoneySchema.exactOptional(),
    totalUnvestedBalance: MoneySchema.exactOptional(),
    totalVestedBalance: MoneySchema.exactOptional(),
    userClassification: z
      .enum(['BUSINESS', 'PERSONAL'])
      .meta({
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    valuationType: z
      .enum(['SYSTEM', 'MANUAL'])
      .meta({
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const HistoricalBalanceSchema = z
  .object({
    asOfDate: z
      .string()
      .meta({
        description:
          'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    balance: MoneySchema.exactOptional(),
    dataSourceType: z
      .enum(['S', 'C', 'CF'])
      .meta({
        description:
          'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAsset: z
      .boolean()
      .meta({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'HistoricalBalance' })

export type HistoricalBalance = z.infer<typeof HistoricalBalanceSchema>

export const AccountHistorySchema = z
  .object({
    historicalBalances: z.array(HistoricalBalanceSchema).meta({ readOnly: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'AccountHistory' })

export type AccountHistory = z.infer<typeof AccountHistorySchema>

export const AccountHistoricalBalancesResponseSchema = z
  .object({ account: z.array(AccountHistorySchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'AccountHistoricalBalancesResponse' })

export type AccountHistoricalBalancesResponse = z.infer<
  typeof AccountHistoricalBalancesResponseSchema
>

export const AccountResponseSchema = z
  .object({ account: z.array(AccountSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'AccountResponse' })

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const ApiKeyOutputSchema = z
  .object({
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
    expiresIn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
    publicKey: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApiKeyOutput' })

export type ApiKeyOutput = z.infer<typeof ApiKeyOutputSchema>

export const ApiKeyRequestSchema = z
  .object({
    publicKey: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApiKeyRequest' })

export type ApiKeyRequest = z.infer<typeof ApiKeyRequestSchema>

export const ApiKeyResponseSchema = z
  .object({
    apiKey: z
      .array(ApiKeyOutputSchema)
      .meta({
        description:
          'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = z.infer<typeof ApiKeyResponseSchema>

export const AssetClassificationSchema = z
  .object({
    allocation: z
      .number()
      .meta({
        description:
          'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    classificationType: z
      .string()
      .meta({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    classificationValue: z
      .string()
      .meta({
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AssetClassification' })

export type AssetClassification = z.infer<typeof AssetClassificationSchema>

export const AssetClassificationListSchema = z
  .object({
    classificationType: z
      .string()
      .meta({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    classificationValue: z
      .array(z.string())
      .meta({
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AssetClassificationList' })

export type AssetClassificationList = z.infer<typeof AssetClassificationListSchema>

export const TransactionDaysSchema = z
  .object({
    fullAccountNumberFields: z
      .array(z.enum(['paymentAccountNumber', 'unmaskedAccountNumber']))
      .exactOptional(),
    numberOfTransactionDays: z.int32().exactOptional(),
  })
  .meta({ ref: 'TransactionDays' })

export type TransactionDays = z.infer<typeof TransactionDaysSchema>

export const ContainerAttributesSchema = z
  .object({
    BANK: TransactionDaysSchema.exactOptional(),
    CREDITCARD: TransactionDaysSchema.exactOptional(),
    INSURANCE: TransactionDaysSchema.exactOptional(),
    INVESTMENT: TransactionDaysSchema.exactOptional(),
    LOAN: TransactionDaysSchema.exactOptional(),
  })
  .meta({ ref: 'ContainerAttributes' })

export type ContainerAttributes = z.infer<typeof ContainerAttributesSchema>

export const AttributeSchema = z
  .object({
    container: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    containerAttributes: ContainerAttributesSchema.exactOptional(),
    fromDate: z
      .string()
      .meta({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    fromFinYear: z
      .string()
      .meta({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .enum([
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
      ])
      .meta({
        description:
          'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    toDate: z
      .string()
      .meta({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    toFinYear: z
      .string()
      .meta({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const CapabilitySchema = z
  .object({
    container: z
      .array(
        z.enum([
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
      )
      .meta({ readOnly: true })
      .exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'Capability' })

export type Capability = z.infer<typeof CapabilitySchema>

export const ClientCredentialTokenSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        description:
          'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    expiresIn: z
      .int32()
      .meta({
        description:
          'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    issuedAt: z
      .string()
      .meta({
        description:
          'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ClientCredentialToken' })

export type ClientCredentialToken = z.infer<typeof ClientCredentialTokenSchema>

export const ClientCredentialTokenResponseSchema = z
  .object({ token: ClientCredentialTokenSchema.exactOptional() })
  .meta({ ref: 'ClientCredentialTokenResponse' })

export type ClientCredentialTokenResponse = z.infer<typeof ClientCredentialTokenResponseSchema>

export const CobrandSchema = z
  .object({
    cobrandLogin: z.string().min(1).max(2147483647),
    cobrandPassword: z.string().min(1).max(2147483647),
    locale: z
      .string()
      .regex(/[a-z]{2}_[A-Z]{2}/)
      .meta({
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Cobrand' })

export type Cobrand = z.infer<typeof CobrandSchema>

export const CobrandLoginRequestSchema = z
  .object({ cobrand: CobrandSchema })
  .meta({ ref: 'CobrandLoginRequest' })

export type CobrandLoginRequest = z.infer<typeof CobrandLoginRequestSchema>

export const CobrandSessionSchema = z
  .object({ cobSession: z.string().exactOptional() })
  .meta({ ref: 'CobrandSession' })

export type CobrandSession = z.infer<typeof CobrandSessionSchema>

export const CobrandLoginResponseSchema = z
  .object({
    applicationId: z
      .string()
      .meta({
        description:
          'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    cobrandId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    session: CobrandSessionSchema.exactOptional(),
  })
  .meta({ ref: 'CobrandLoginResponse' })

export type CobrandLoginResponse = z.infer<typeof CobrandLoginResponseSchema>

export const CobrandNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      })
      .exactOptional(),
    name: z
      .enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'])
      .meta({
        description:
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CobrandNotificationEvent' })

export type CobrandNotificationEvent = z.infer<typeof CobrandNotificationEventSchema>

export const CobrandNotificationResponseSchema = z
  .object({
    event: z.array(CobrandNotificationEventSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'CobrandNotificationResponse' })

export type CobrandNotificationResponse = z.infer<typeof CobrandNotificationResponseSchema>

export const CobrandPublicKeyResponseSchema = z
  .object({
    keyAlias: z
      .string()
      .meta({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    keyAsPemString: z
      .string()
      .meta({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CobrandPublicKeyResponse' })

export type CobrandPublicKeyResponse = z.infer<typeof CobrandPublicKeyResponseSchema>

export const ConfigsNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      })
      .exactOptional(),
    name: z
      .enum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'])
      .meta({
        description:
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConfigsNotificationEvent' })

export type ConfigsNotificationEvent = z.infer<typeof ConfigsNotificationEventSchema>

export const ConfigsNotificationResponseSchema = z
  .object({
    event: z.array(ConfigsNotificationEventSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ConfigsNotificationResponse' })

export type ConfigsNotificationResponse = z.infer<typeof ConfigsNotificationResponseSchema>

export const ConfigsPublicKeySchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConfigsPublicKey' })

export type ConfigsPublicKey = z.infer<typeof ConfigsPublicKeySchema>

export const ConfigsPublicKeyResponseSchema = z
  .object({ publicKey: ConfigsPublicKeySchema.exactOptional() })
  .meta({ ref: 'ConfigsPublicKeyResponse' })

export type ConfigsPublicKeyResponse = z.infer<typeof ConfigsPublicKeyResponseSchema>

export const ContactSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      })
      .exactOptional(),
    phone: z
      .string()
      .meta({
        description:
          'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const CoordinatesSchema = z
  .object({
    latitude: z
      .number()
      .meta({
        description:
          'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      })
      .exactOptional(),
    longitude: z
      .number()
      .meta({
        description:
          'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Coordinates' })

export type Coordinates = z.infer<typeof CoordinatesSchema>

export const CreateAccountInfoSchema = z
  .object({
    accountName: z.string().min(1).max(100),
    accountNumber: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .min(0)
      .max(100)
      .exactOptional(),
    accountType: z.string().min(1).max(2147483647),
    address: AccountAddressSchema.exactOptional(),
    amountDue: MoneySchema.exactOptional(),
    balance: MoneySchema.exactOptional(),
    dueDate: z.string().exactOptional(),
    frequency: z
      .enum([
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
      ])
      .exactOptional(),
    homeValue: MoneySchema.exactOptional(),
    includeInNetWorth: z.string().exactOptional(),
    memo: z.string().min(0).max(250).exactOptional(),
    nickname: z.string().min(0).max(50).exactOptional(),
    valuationType: z.enum(['SYSTEM', 'MANUAL']).exactOptional(),
  })
  .meta({ ref: 'CreateAccountInfo' })

export type CreateAccountInfo = z.infer<typeof CreateAccountInfoSchema>

export const CreateAccountRequestSchema = z
  .object({ account: CreateAccountInfoSchema })
  .meta({ ref: 'CreateAccountRequest' })

export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>

export const CreateCobrandNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateCobrandNotificationEvent' })

export type CreateCobrandNotificationEvent = z.infer<typeof CreateCobrandNotificationEventSchema>

export const CreateCobrandNotificationEventRequestSchema = z
  .object({ event: CreateCobrandNotificationEventSchema })
  .meta({ ref: 'CreateCobrandNotificationEventRequest' })

export type CreateCobrandNotificationEventRequest = z.infer<
  typeof CreateCobrandNotificationEventRequestSchema
>

export const CreateConfigsNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateConfigsNotificationEvent' })

export type CreateConfigsNotificationEvent = z.infer<typeof CreateConfigsNotificationEventSchema>

export const CreateConfigsNotificationEventRequestSchema = z
  .object({ event: CreateConfigsNotificationEventSchema })
  .meta({ ref: 'CreateConfigsNotificationEventRequest' })

export type CreateConfigsNotificationEventRequest = z.infer<
  typeof CreateConfigsNotificationEventRequestSchema
>

export const CreatedAccountInfoSchema = z
  .object({
    accountName: z.string().meta({ readOnly: true }).exactOptional(),
    accountNumber: z.string().meta({ readOnly: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'CreatedAccountInfo' })

export type CreatedAccountInfo = z.infer<typeof CreatedAccountInfoSchema>

export const CreatedAccountResponseSchema = z
  .object({ account: z.array(CreatedAccountInfoSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'CreatedAccountResponse' })

export type CreatedAccountResponse = z.infer<typeof CreatedAccountResponseSchema>

export const DataExtractsAccountSchema = z
  .object({
    '401kLoan': MoneySchema.exactOptional(),
    CONTAINER: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .meta({
        description:
          'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountName: z
      .string()
      .meta({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    accountStatus: z
      .enum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'])
      .meta({
        description:
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    address: AccountAddressSchema.exactOptional(),
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    amountDue: MoneySchema.exactOptional(),
    annualPercentageYield: z
      .number()
      .meta({
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    annuityBalance: MoneySchema.exactOptional(),
    apr: z
      .number()
      .meta({
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    associatedProviderAccountId: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    availableBalance: MoneySchema.exactOptional(),
    availableCash: MoneySchema.exactOptional(),
    availableCredit: MoneySchema.exactOptional(),
    balance: MoneySchema.exactOptional(),
    bankTransferCode: z
      .array(BankTransferCodeSchema)
      .meta({
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    cash: MoneySchema.exactOptional(),
    cashApr: z
      .number()
      .meta({
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      })
      .exactOptional(),
    cashValue: MoneySchema.exactOptional(),
    classification: z
      .enum([
        'OTHER',
        'PERSONAL',
        'CORPORATE',
        'SMALL_BUSINESS',
        'TRUST',
        'ADD_ON_CARD',
        'VIRTUAL_CARD',
      ])
      .meta({
        description:
          'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    collateral: z
      .string()
      .meta({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    coverage: z
      .array(CoverageSchema)
      .meta({
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    currentBalance: MoneySchema.exactOptional(),
    currentLevel: z
      .string()
      .meta({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    deathBenefit: MoneySchema.exactOptional(),
    derivedApr: z
      .number()
      .meta({
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    displayedName: z
      .string()
      .meta({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dueDate: z
      .string()
      .meta({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    enrollmentDate: z
      .string()
      .meta({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    escrowBalance: MoneySchema.exactOptional(),
    estimatedDate: z
      .string()
      .meta({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    faceAmount: MoneySchema.exactOptional(),
    frequency: z
      .enum([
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
      ])
      .meta({
        description:
          'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    guarantor: z
      .string()
      .meta({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    homeInsuranceType: z
      .enum(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER'])
      .meta({
        description:
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    homeValue: MoneySchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    includeInNetWorth: z
      .boolean()
      .meta({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    interestPaidLastYear: MoneySchema.exactOptional(),
    interestPaidYTD: MoneySchema.exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    interestRateType: z
      .enum(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER'])
      .meta({
        description:
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    isAsset: z
      .boolean()
      .meta({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isDeleted: z
      .boolean()
      .meta({
        description:
          'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastEmployeeContributionAmount: MoneySchema.exactOptional(),
    lastEmployeeContributionDate: z
      .string()
      .meta({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastPayment: MoneySchema.exactOptional(),
    lastPaymentAmount: MoneySchema.exactOptional(),
    lastPaymentDate: z
      .string()
      .meta({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lender: z
      .string()
      .meta({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lifeInsuranceType: z
      .enum([
        'OTHER',
        'TERM_LIFE_INSURANCE',
        'UNIVERSAL_LIFE_INSURANCE',
        'WHOLE_LIFE_INSURANCE',
        'VARIABLE_LIFE_INSURANCE',
        'ULIP',
        'ENDOWMENT',
      ])
      .meta({
        description:
          'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    loanPayByDate: z
      .string()
      .meta({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loanPayoffAmount: MoneySchema.exactOptional(),
    loanPayoffDetails: LoanPayoffDetailsSchema.exactOptional(),
    marginBalance: MoneySchema.exactOptional(),
    maturityAmount: MoneySchema.exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    memo: z
      .string()
      .meta({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    minimumAmountDue: MoneySchema.exactOptional(),
    moneyMarketBalance: MoneySchema.exactOptional(),
    nextLevel: z
      .string()
      .meta({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    nickname: z
      .string()
      .meta({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    originalLoanAmount: MoneySchema.exactOptional(),
    originationDate: z
      .string()
      .meta({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    overDraftLimit: MoneySchema.exactOptional(),
    policyEffectiveDate: z
      .string()
      .meta({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyFromDate: z
      .string()
      .meta({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyStatus: z
      .enum(['ACTIVE', 'INACTIVE', 'OTHER'])
      .meta({
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    policyTerm: z
      .string()
      .meta({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    policyToDate: z
      .string()
      .meta({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    premium: MoneySchema.exactOptional(),
    premiumPaymentTerm: z
      .string()
      .meta({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    primaryRewardUnit: z
      .string()
      .meta({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    principalBalance: MoneySchema.exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerId: z
      .string()
      .meta({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerName: z
      .string()
      .meta({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    recurringPayment: MoneySchema.exactOptional(),
    remainingBalance: MoneySchema.exactOptional(),
    repaymentPlanType: z
      .enum([
        'STANDARD',
        'GRADUATED',
        'EXTENDED',
        'INCOME_BASED',
        'INCOME_CONTINGENT',
        'INCOME_SENSITIVE',
        'PAY_AS_YOU_EARN',
        'REVISED_PAY_AS_YOU_EARN',
      ])
      .meta({
        description:
          'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    rewardBalance: z
      .array(RewardBalanceSchema)
      .meta({
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    runningBalance: MoneySchema.exactOptional(),
    shortBalance: MoneySchema.exactOptional(),
    sourceAccountStatus: z
      .enum([
        'IN_REPAYMENT',
        'DEFAULTED',
        'IN_SCHOOL',
        'IN_GRACE_PERIOD',
        'DELINQUENCY',
        'DEFERMENT',
        'FORBEARANCE',
      ])
      .meta({
        description:
          'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    term: z
      .string()
      .meta({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    totalCashLimit: MoneySchema.exactOptional(),
    totalCreditLimit: MoneySchema.exactOptional(),
    totalCreditLine: MoneySchema.exactOptional(),
    totalUnvestedBalance: MoneySchema.exactOptional(),
    totalVestedBalance: MoneySchema.exactOptional(),
    userClassification: z
      .enum(['BUSINESS', 'PERSONAL'])
      .meta({
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    valuationType: z
      .enum(['SYSTEM', 'MANUAL'])
      .meta({
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DataExtractsAccount' })

export type DataExtractsAccount = z.infer<typeof DataExtractsAccountSchema>

export const DataExtractsEventLinksSchema = z
  .object({
    href: z.string().meta({ readOnly: true }).exactOptional(),
    methodType: z.string().meta({ readOnly: true }).exactOptional(),
    rel: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DataExtractsEventLinks' })

export type DataExtractsEventLinks = z.infer<typeof DataExtractsEventLinksSchema>

export const DataExtractsUserSchema = z
  .object({ loginName: z.string().meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'DataExtractsUser' })

export type DataExtractsUser = z.infer<typeof DataExtractsUserSchema>

export const DataExtractsEventUserDataSchema = z
  .object({
    links: z.array(DataExtractsEventLinksSchema).meta({ readOnly: true }).exactOptional(),
    user: DataExtractsUserSchema.exactOptional(),
  })
  .meta({ ref: 'DataExtractsEventUserData' })

export type DataExtractsEventUserData = z.infer<typeof DataExtractsEventUserDataSchema>

export const DataExtractsEventDataSchema = z
  .object({
    fromDate: z.string().meta({ readOnly: true }).exactOptional(),
    toDate: z.string().meta({ readOnly: true }).exactOptional(),
    userCount: z.int32().meta({ readOnly: true }).exactOptional(),
    userData: z.array(DataExtractsEventUserDataSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DataExtractsEventData' })

export type DataExtractsEventData = z.infer<typeof DataExtractsEventDataSchema>

export const DataExtractsEventSchema = z
  .object({
    data: DataExtractsEventDataSchema.exactOptional(),
    info: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DataExtractsEvent' })

export type DataExtractsEvent = z.infer<typeof DataExtractsEventSchema>

export const DataExtractsEventResponseSchema = z
  .object({ event: DataExtractsEventSchema.exactOptional() })
  .meta({ ref: 'DataExtractsEventResponse' })

export type DataExtractsEventResponse = z.infer<typeof DataExtractsEventResponseSchema>

export const DataExtractsHoldingSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    accruedIncome: MoneySchema.exactOptional(),
    accruedInterest: MoneySchema.exactOptional(),
    contractQuantity: z
      .number()
      .meta({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    costBasis: MoneySchema.exactOptional(),
    couponRate: z
      .number()
      .meta({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cusipNumber: z
      .string()
      .meta({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    enrichedDescription: z
      .string()
      .meta({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    exercisedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    grantDate: z
      .string()
      .meta({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    holdingType: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isShort: z
      .boolean()
      .meta({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    matchStatus: z
      .string()
      .meta({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    optionType: z
      .enum(['put', 'call', 'unknown', 'other'])
      .meta({
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    price: MoneySchema.exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityStyle: z
      .string()
      .meta({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityType: z
      .string()
      .meta({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    spread: MoneySchema.exactOptional(),
    strikePrice: MoneySchema.exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    term: z
      .string()
      .meta({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedQuantity: z
      .number()
      .meta({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedValue: MoneySchema.exactOptional(),
    value: MoneySchema.exactOptional(),
    vestedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedSharesExercisable: z
      .number()
      .meta({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedValue: MoneySchema.exactOptional(),
    vestingDate: z
      .string()
      .meta({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DataExtractsHolding' })

export type DataExtractsHolding = z.infer<typeof DataExtractsHoldingSchema>

export const DataExtractsProviderAccountSchema = z
  .object({
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isDeleted: z
      .boolean()
      .meta({
        description:
          'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'LOGIN_IN_PROGRESS',
        'USER_INPUT_REQUIRED',
        'IN_PROGRESS',
        'PARTIAL_SUCCESS',
        'SUCCESS',
        'FAILED',
        'MIGRATION_IN_PROGRESS',
      ])
      .meta({
        description:
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DataExtractsProviderAccount' })

export type DataExtractsProviderAccount = z.infer<typeof DataExtractsProviderAccountSchema>

export const DescriptionSchema = z
  .object({
    consumer: z
      .string()
      .meta({
        description:
          'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      })
      .exactOptional(),
    original: z
      .string()
      .meta({
        description:
          'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    security: z
      .string()
      .meta({
        description:
          'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    simple: z
      .string()
      .meta({
        description:
          'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const MerchantSchema = z
  .object({
    address: AccountAddressSchema.exactOptional(),
    categoryLabel: z
      .array(z.string())
      .meta({
        description:
          'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    contact: ContactSchema.exactOptional(),
    coordinates: CoordinatesSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    source: z
      .enum(['YODLEE', 'FACTUAL'])
      .meta({
        description:
          'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description:
          'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Merchant' })

export type Merchant = z.infer<typeof MerchantSchema>

export const DataExtractsTransactionSchema = z
  .object({
    CONTAINER: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .meta({
        description:
          "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
        readOnly: true,
      })
      .exactOptional(),
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    amount: MoneySchema.exactOptional(),
    baseType: z
      .enum(['CREDIT', 'DEBIT'])
      .meta({
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    categorySource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryType: z
      .enum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'])
      .meta({
        description:
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    checkNumber: z
      .string()
      .meta({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      })
      .exactOptional(),
    commission: MoneySchema.exactOptional(),
    createdDate: z.string().meta({ readOnly: true }).exactOptional(),
    cusipNumber: z
      .string()
      .meta({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: DescriptionSchema.exactOptional(),
    detailCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      })
      .exactOptional(),
    highLevelCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    holdingDescription: z
      .string()
      .meta({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    interest: MoneySchema.exactOptional(),
    isDeleted: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z.string().meta({ readOnly: true }).exactOptional(),
    memo: z
      .string()
      .meta({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    merchant: MerchantSchema.exactOptional(),
    parentCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    postDate: z
      .string()
      .meta({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    price: MoneySchema.exactOptional(),
    principal: MoneySchema.exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    runningBalance: MoneySchema.exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    settleDate: z
      .string()
      .meta({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      })
      .exactOptional(),
    sourceType: z
      .enum(['AGGREGATED', 'MANUAL'])
      .meta({
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED'])
      .meta({
        description:
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    subType: z
      .enum([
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
      ])
      .meta({
        description:
          'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    transactionDate: z
      .string()
      .meta({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    valoren: z
      .string()
      .meta({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DataExtractsTransaction' })

export type DataExtractsTransaction = z.infer<typeof DataExtractsTransactionSchema>

export const DataExtractsUserDataSchema = z
  .object({
    account: z.array(DataExtractsAccountSchema).meta({ readOnly: true }).exactOptional(),
    holding: z.array(DataExtractsHoldingSchema).meta({ readOnly: true }).exactOptional(),
    providerAccount: z
      .array(DataExtractsProviderAccountSchema)
      .meta({ readOnly: true })
      .exactOptional(),
    totalTransactionsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    transaction: z.array(DataExtractsTransactionSchema).meta({ readOnly: true }).exactOptional(),
    user: DataExtractsUserSchema.exactOptional(),
  })
  .meta({ ref: 'DataExtractsUserData' })

export type DataExtractsUserData = z.infer<typeof DataExtractsUserDataSchema>

export const DataExtractsUserDataResponseSchema = z
  .object({
    userData: z.array(DataExtractsUserDataSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'DataExtractsUserDataResponse' })

export type DataExtractsUserDataResponse = z.infer<typeof DataExtractsUserDataResponseSchema>

export const DerivedCategorySummaryDetailsSchema = z
  .object({
    creditTotal: MoneySchema.exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    debitTotal: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'DerivedCategorySummaryDetails' })

export type DerivedCategorySummaryDetails = z.infer<typeof DerivedCategorySummaryDetailsSchema>

export const DerivedTransactionsLinksSchema = z
  .object({
    transactions: z
      .string()
      .meta({
        description:
          'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DerivedTransactionsLinks' })

export type DerivedTransactionsLinks = z.infer<typeof DerivedTransactionsLinksSchema>

export const DerivedCategorySummarySchema = z
  .object({
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryName: z
      .string()
      .meta({
        description:
          'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    creditTotal: MoneySchema.exactOptional(),
    debitTotal: MoneySchema.exactOptional(),
    details: z
      .array(DerivedCategorySummaryDetailsSchema)
      .meta({
        description:
          'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    links: DerivedTransactionsLinksSchema.exactOptional(),
  })
  .meta({ ref: 'DerivedCategorySummary' })

export type DerivedCategorySummary = z.infer<typeof DerivedCategorySummarySchema>

export const DerivedHoldingSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    accruedIncome: MoneySchema.exactOptional(),
    accruedInterest: MoneySchema.exactOptional(),
    assetClassification: AssetClassificationSchema.exactOptional(),
    contractQuantity: z
      .number()
      .meta({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    costBasis: MoneySchema.exactOptional(),
    couponRate: z
      .number()
      .meta({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cusipNumber: z
      .string()
      .meta({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    enrichedDescription: z
      .string()
      .meta({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    exercisedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    grantDate: z
      .string()
      .meta({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    holdingType: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isShort: z
      .boolean()
      .meta({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    matchStatus: z
      .string()
      .meta({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    optionType: z
      .enum(['put', 'call', 'unknown', 'other'])
      .meta({
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    price: MoneySchema.exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityStyle: z
      .string()
      .meta({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityType: z
      .string()
      .meta({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    spread: MoneySchema.exactOptional(),
    strikePrice: MoneySchema.exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    term: z
      .string()
      .meta({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedQuantity: z
      .number()
      .meta({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedValue: MoneySchema.exactOptional(),
    value: MoneySchema.exactOptional(),
    vestedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedSharesExercisable: z
      .number()
      .meta({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedValue: MoneySchema.exactOptional(),
    vestingDate: z
      .string()
      .meta({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DerivedHolding' })

export type DerivedHolding = z.infer<typeof DerivedHoldingSchema>

export const DerivedHoldingsAccountSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    value: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'DerivedHoldingsAccount' })

export type DerivedHoldingsAccount = z.infer<typeof DerivedHoldingsAccountSchema>

export const DerivedHoldingsSummarySchema = z
  .object({
    account: z
      .array(DerivedHoldingsAccountSchema)
      .meta({
        description:
          'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    classificationType: z
      .string()
      .meta({
        description:
          'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    classificationValue: z
      .string()
      .meta({
        description:
          'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    holding: z
      .array(DerivedHoldingSchema)
      .meta({
        description:
          'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    value: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'DerivedHoldingsSummary' })

export type DerivedHoldingsSummary = z.infer<typeof DerivedHoldingsSummarySchema>

export const DerivedHoldingsLinksSchema = z
  .object({ holdings: z.string().meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'DerivedHoldingsLinks' })

export type DerivedHoldingsLinks = z.infer<typeof DerivedHoldingsLinksSchema>

export const DerivedHoldingSummaryResponseSchema = z
  .object({
    holdingSummary: z.array(DerivedHoldingsSummarySchema).meta({ readOnly: true }).exactOptional(),
    link: DerivedHoldingsLinksSchema.exactOptional(),
  })
  .meta({ ref: 'DerivedHoldingSummaryResponse' })

export type DerivedHoldingSummaryResponse = z.infer<typeof DerivedHoldingSummaryResponseSchema>

export const DerivedNetworthHistoricalBalanceSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    asOfDate: z
      .string()
      .meta({
        description:
          'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    balance: MoneySchema.exactOptional(),
    dataSourceType: z
      .enum(['S', 'C', 'CF'])
      .meta({
        description:
          'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAsset: z
      .boolean()
      .meta({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DerivedNetworthHistoricalBalance' })

export type DerivedNetworthHistoricalBalance = z.infer<
  typeof DerivedNetworthHistoricalBalanceSchema
>

export const DerivedNetworthSchema = z
  .object({
    asset: MoneySchema.exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    historicalBalances: z
      .array(DerivedNetworthHistoricalBalanceSchema)
      .meta({
        description:
          'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    liability: MoneySchema.exactOptional(),
    networth: MoneySchema.exactOptional(),
  })
  .meta({ ref: 'DerivedNetworth' })

export type DerivedNetworth = z.infer<typeof DerivedNetworthSchema>

export const DerivedNetworthResponseSchema = z
  .object({ networth: z.array(DerivedNetworthSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'DerivedNetworthResponse' })

export type DerivedNetworthResponse = z.infer<typeof DerivedNetworthResponseSchema>

export const DerivedTransactionsSummarySchema = z
  .object({
    categorySummary: z
      .array(DerivedCategorySummarySchema)
      .meta({
        description:
          'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryType: z
      .enum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'])
      .meta({
        description:
          'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    creditTotal: MoneySchema.exactOptional(),
    debitTotal: MoneySchema.exactOptional(),
    links: DerivedTransactionsLinksSchema.exactOptional(),
  })
  .meta({ ref: 'DerivedTransactionsSummary' })

export type DerivedTransactionsSummary = z.infer<typeof DerivedTransactionsSummarySchema>

export const DerivedTransactionSummaryResponseSchema = z
  .object({
    links: DerivedTransactionsLinksSchema.exactOptional(),
    transactionSummary: z
      .array(DerivedTransactionsSummarySchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'DerivedTransactionSummaryResponse' })

export type DerivedTransactionSummaryResponse = z.infer<
  typeof DerivedTransactionSummaryResponseSchema
>

export const DetailCategorySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DetailCategory' })

export type DetailCategory = z.infer<typeof DetailCategorySchema>

export const DocumentSchema = z
  .object({
    accountID: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    docType: z
      .enum(['STMT', 'TAX', 'EBILL'])
      .meta({
        description:
          'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    formType: z
      .string()
      .meta({
        description:
          'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentDownloadSchema = z
  .object({
    docContent: z
      .string()
      .meta({
        description:
          'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentDownload' })

export type DocumentDownload = z.infer<typeof DocumentDownloadSchema>

export const DocumentDownloadResponseSchema = z
  .object({ document: z.array(DocumentDownloadSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'DocumentDownloadResponse' })

export type DocumentDownloadResponse = z.infer<typeof DocumentDownloadResponseSchema>

export const DocumentResponseSchema = z
  .object({ document: z.array(DocumentSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'DocumentResponse' })

export type DocumentResponse = z.infer<typeof DocumentResponseSchema>

export const EvaluateAccountAddressSchema = z
  .object({
    address1: z.string().exactOptional(),
    address2: z.string().exactOptional(),
    address3: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    sourceType: z.string().exactOptional(),
    state: z.string().exactOptional(),
    street: z.string(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({ ref: 'EvaluateAccountAddress' })

export type EvaluateAccountAddress = z.infer<typeof EvaluateAccountAddressSchema>

export const EvaluateAddressRequestSchema = z
  .object({ address: EvaluateAccountAddressSchema })
  .meta({ ref: 'EvaluateAddressRequest' })

export type EvaluateAddressRequest = z.infer<typeof EvaluateAddressRequestSchema>

export const EvaluateAddressResponseSchema = z
  .object({
    address: z.array(AccountAddressSchema).meta({ readOnly: true }).exactOptional(),
    isValidAddress: z.boolean().exactOptional(),
  })
  .meta({ ref: 'EvaluateAddressResponse' })

export type EvaluateAddressResponse = z.infer<typeof EvaluateAddressResponseSchema>

export const OptionSchema = z
  .object({
    displayText: z
      .string()
      .meta({
        description:
          'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    isSelected: z
      .boolean()
      .meta({
        description:
          'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    optionValue: z
      .string()
      .meta({
        description:
          'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Option' })

export type Option = z.infer<typeof OptionSchema>

export const FieldSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
      })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({
        description:
          'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isValueProvided: z
      .boolean()
      .meta({
        description:
          'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    maxLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    minLength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    option: z
      .array(OptionSchema)
      .meta({
        description:
          'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['text', 'password', 'option', 'checkbox', 'radio', 'image'])
      .meta({
        description:
          'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    valueEditable: z
      .string()
      .meta({
        description:
          'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const FieldOperationSchema = z
  .object({
    field: z
      .enum(['amount', 'description'])
      .meta({
        description:
          'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    operation: z
      .enum([
        'numberEquals',
        'numberLessThan',
        'numberLessThanEquals',
        'numberGreaterThan',
        'numberGreaterThanEquals',
        'stringEquals',
        'stringContains',
      ])
      .meta({
        description:
          'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    value: z
      .object({})
      .meta({
        description:
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FieldOperation' })

export type FieldOperation = z.infer<typeof FieldOperationSchema>

export const HoldingSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    accruedIncome: MoneySchema.exactOptional(),
    accruedInterest: MoneySchema.exactOptional(),
    assetClassification: z
      .array(AssetClassificationSchema)
      .meta({
        description:
          'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    contractQuantity: z
      .number()
      .meta({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    costBasis: MoneySchema.exactOptional(),
    couponRate: z
      .number()
      .meta({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cusipNumber: z
      .string()
      .meta({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    enrichedDescription: z
      .string()
      .meta({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    exercisedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    expirationDate: z
      .string()
      .meta({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    grantDate: z
      .string()
      .meta({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    holdingType: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isShort: z
      .boolean()
      .meta({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    matchStatus: z
      .string()
      .meta({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    optionType: z
      .enum(['put', 'call', 'unknown', 'other'])
      .meta({
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    price: MoneySchema.exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityStyle: z
      .string()
      .meta({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    securityType: z
      .string()
      .meta({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    spread: MoneySchema.exactOptional(),
    strikePrice: MoneySchema.exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    term: z
      .string()
      .meta({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedQuantity: z
      .number()
      .meta({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    unvestedValue: MoneySchema.exactOptional(),
    value: MoneySchema.exactOptional(),
    vestedQuantity: z
      .number()
      .meta({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedSharesExercisable: z
      .number()
      .meta({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    vestedValue: MoneySchema.exactOptional(),
    vestingDate: z
      .string()
      .meta({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Holding' })

export type Holding = z.infer<typeof HoldingSchema>

export const HoldingAssetClassificationListResponseSchema = z
  .object({
    assetClassificationList: z
      .array(AssetClassificationListSchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'HoldingAssetClassificationListResponse' })

export type HoldingAssetClassificationListResponse = z.infer<
  typeof HoldingAssetClassificationListResponseSchema
>

export const HoldingResponseSchema = z
  .object({ holding: z.array(HoldingSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'HoldingResponse' })

export type HoldingResponse = z.infer<typeof HoldingResponseSchema>

export const StockExchangeDetailSchema = z
  .object({
    countryCode: z
      .string()
      .meta({
        description:
          'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    exchangeCode: z
      .string()
      .meta({
        description:
          'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'StockExchangeDetail' })

export type StockExchangeDetail = z.infer<typeof StockExchangeDetailSchema>

export const SecuritySchema = z
  .object({
    accrualMethod: z
      .string()
      .meta({
        description:
          'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    agencyFactor: z
      .number()
      .meta({
        description:
          'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    callDate: z
      .string()
      .meta({
        description:
          'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    callPrice: z
      .number()
      .meta({
        description:
          'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cdscFundFlag: z
      .boolean()
      .meta({
        description:
          'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    closedFlag: z
      .boolean()
      .meta({
        description:
          '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cusip: z
      .string()
      .meta({
        description:
          'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    federalTaxable: z
      .boolean()
      .meta({
        description:
          'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    firmEligible: z
      .string()
      .meta({
        description:
          '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    firstCouponDate: z
      .string()
      .meta({
        description:
          'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    frequency: z
      .int32()
      .meta({
        description:
          'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    fundFamily: z
      .string()
      .meta({
        description:
          'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    gicsSector: z
      .string()
      .meta({
        description:
          'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    incomeCurrency: z
      .string()
      .meta({
        description:
          'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    interestRate: z
      .number()
      .meta({
        description:
          "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      })
      .exactOptional(),
    isDummySecurity: z
      .boolean()
      .meta({
        description:
          'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    isEnvestnetDummySecurity: z
      .boolean()
      .meta({
        description:
          'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    isSyntheticSecurity: z
      .boolean()
      .meta({
        description:
          'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    issueDate: z
      .string()
      .meta({
        description:
          'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    issueTypeMultiplier: z
      .number()
      .meta({
        description:
          'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastCouponDate: z
      .string()
      .meta({
        description:
          'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastModifiedDate: z
      .string()
      .meta({
        description:
          'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    maturityDate: z
      .string()
      .meta({
        description:
          'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    minimumPurchase: z
      .int32()
      .meta({
        description:
          'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    moodyRating: z
      .string()
      .meta({
        description:
          'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sAndPRating: z
      .string()
      .meta({
        description:
          'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sector: z
      .string()
      .meta({
        description:
          'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    shareClass: z
      .string()
      .meta({
        description:
          'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    stateTaxable: z
      .boolean()
      .meta({
        description:
          'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    stockExchangeDetails: z
      .array(StockExchangeDetailSchema)
      .meta({
        description:
          'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    style: z
      .string()
      .meta({
        description:
          'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    subSector: z
      .string()
      .meta({
        description:
          'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    tradeCurrencyCode: z
      .string()
      .meta({
        description:
          'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Security' })

export type Security = z.infer<typeof SecuritySchema>

export const SecurityHoldingSchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    security: SecuritySchema.exactOptional(),
  })
  .meta({ ref: 'SecurityHolding' })

export type SecurityHolding = z.infer<typeof SecurityHoldingSchema>

export const HoldingSecuritiesResponseSchema = z
  .object({ holding: z.array(SecurityHoldingSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'HoldingSecuritiesResponse' })

export type HoldingSecuritiesResponse = z.infer<typeof HoldingSecuritiesResponseSchema>

export const HoldingTypeListResponseSchema = z
  .object({
    holdingType: z
      .array(
        z.enum([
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
      )
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'HoldingTypeListResponse' })

export type HoldingTypeListResponse = z.infer<typeof HoldingTypeListResponseSchema>

export const RowSchema = z
  .object({
    field: z
      .array(FieldSchema)
      .meta({
        description:
          'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    fieldRowChoice: z
      .string()
      .meta({
        description:
          'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    form: z
      .string()
      .meta({
        description:
          'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Row' })

export type Row = z.infer<typeof RowSchema>

export const LoginFormSchema = z
  .object({
    forgetPasswordURL: z
      .string()
      .meta({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    formType: z
      .enum(['login', 'questionAndAnswer', 'token', 'image'])
      .meta({
        description:
          'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    help: z
      .string()
      .meta({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
    loginHelp: z
      .string()
      .meta({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    mfaInfoText: z
      .string()
      .meta({
        description:
          "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    mfaInfoTitle: z
      .string()
      .meta({
        description:
          'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    mfaTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    row: z
      .array(RowSchema)
      .meta({
        description:
          'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LoginForm' })

export type LoginForm = z.infer<typeof LoginFormSchema>

export const ProfileSchema = z
  .object({
    address: z
      .array(AccountAddressSchema)
      .meta({
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    email: z
      .array(EmailSchema)
      .meta({
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description:
          'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    identifier: z
      .array(IdentifierSchema)
      .meta({
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: NameSchema.exactOptional(),
    phoneNumber: z
      .array(PhoneNumberSchema)
      .meta({
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const ProviderAccountPreferencesSchema = z
  .object({
    isAutoRefreshEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      })
      .exactOptional(),
    isDataExtractsEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      })
      .exactOptional(),
    linkedProviderAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderAccountPreferences' })

export type ProviderAccountPreferences = z.infer<typeof ProviderAccountPreferencesSchema>

export const ProviderAccountSchema = z
  .object({
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    consentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    preferences: ProviderAccountPreferencesSchema.exactOptional(),
    providerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'LOGIN_IN_PROGRESS',
        'USER_INPUT_REQUIRED',
        'IN_PROGRESS',
        'PARTIAL_SUCCESS',
        'SUCCESS',
        'FAILED',
        'MIGRATION_IN_PROGRESS',
      ])
      .meta({
        description:
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderAccount' })

export type ProviderAccount = z.infer<typeof ProviderAccountSchema>

export const ProviderAccountDetailSchema = z
  .object({
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    consentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginForm: z
      .array(LoginFormSchema)
      .meta({
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    preferences: ProviderAccountPreferencesSchema.exactOptional(),
    providerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'LOGIN_IN_PROGRESS',
        'USER_INPUT_REQUIRED',
        'IN_PROGRESS',
        'PARTIAL_SUCCESS',
        'SUCCESS',
        'FAILED',
        'MIGRATION_IN_PROGRESS',
      ])
      .meta({
        description:
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderAccountDetail' })

export type ProviderAccountDetail = z.infer<typeof ProviderAccountDetailSchema>

export const ProviderAccountDetailResponseSchema = z
  .object({
    providerAccount: z.array(ProviderAccountDetailSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ProviderAccountDetailResponse' })

export type ProviderAccountDetailResponse = z.infer<typeof ProviderAccountDetailResponseSchema>

export const ProviderAccountPreferencesRequestSchema = z
  .object({ preferences: ProviderAccountPreferencesSchema.exactOptional() })
  .meta({ ref: 'ProviderAccountPreferencesRequest' })

export type ProviderAccountPreferencesRequest = z.infer<
  typeof ProviderAccountPreferencesRequestSchema
>

export const ProviderAccountProfileSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    profile: z
      .array(ProfileSchema)
      .meta({
        description:
          'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderAccountProfile' })

export type ProviderAccountProfile = z.infer<typeof ProviderAccountProfileSchema>

export const ProvidersDatasetSchema = z
  .object({
    attribute: z
      .array(AttributeSchema)
      .meta({
        description:
          'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      })
      .exactOptional(),
    name: z
      .enum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'])
      .meta({
        description:
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProvidersDataset' })

export type ProvidersDataset = z.infer<typeof ProvidersDatasetSchema>

export const ProviderAccountRequestSchema = z
  .object({
    aggregationSource: z.enum(['SYSTEM', 'USER']).exactOptional(),
    consentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
      })
      .exactOptional(),
    dataset: z.array(ProvidersDatasetSchema).exactOptional(),
    datasetName: z
      .array(z.enum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']))
      .exactOptional(),
    field: z.array(FieldSchema),
    preferences: ProviderAccountPreferencesSchema.exactOptional(),
  })
  .meta({ ref: 'ProviderAccountRequest' })

export type ProviderAccountRequest = z.infer<typeof ProviderAccountRequestSchema>

export const ProviderAccountResponseSchema = z
  .object({
    providerAccount: z.array(ProviderAccountSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ProviderAccountResponse' })

export type ProviderAccountResponse = z.infer<typeof ProviderAccountResponseSchema>

export const ProviderAccountUserProfileResponseSchema = z
  .object({
    providerAccount: z.array(ProviderAccountProfileSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'ProviderAccountUserProfileResponse' })

export type ProviderAccountUserProfileResponse = z.infer<
  typeof ProviderAccountUserProfileResponseSchema
>

export const ProviderDetailSchema = z
  .object({
    PRIORITY: z
      .enum(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL'])
      .meta({
        description:
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .array(z.enum(['CURRENT', 'BROKERAGE_CASH']))
      .meta({
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    associatedProviderIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    authParameter: z
      .array(z.enum(['authorizationCode', 'idToken', 'authResponse']))
      .meta({
        description:
          'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    authType: z
      .enum(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS'])
      .meta({
        description:
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    baseUrl: z
      .string()
      .meta({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    capability: z
      .array(CapabilitySchema)
      .meta({
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      })
      .exactOptional(),
    countryISOCode: z
      .string()
      .meta({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(ProvidersDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    favicon: z
      .string()
      .meta({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    help: z
      .string()
      .meta({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAddedByUser: z
      .string()
      .meta({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAutoRefreshEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isConsentRequired: z
      .boolean()
      .meta({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    languageISOCode: z
      .string()
      .meta({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginForm: z
      .array(LoginFormSchema)
      .meta({
        description:
          'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginUrl: z
      .string()
      .meta({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    logo: z
      .string()
      .meta({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    primaryLanguageISOCode: z
      .string()
      .meta({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['Supported', 'Beta', 'Unsupported'])
      .meta({
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ProviderDetail' })

export type ProviderDetail = z.infer<typeof ProviderDetailSchema>

export const ProviderDetailResponseSchema = z
  .object({ provider: z.array(ProviderDetailSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'ProviderDetailResponse' })

export type ProviderDetailResponse = z.infer<typeof ProviderDetailResponseSchema>

export const ProvidersSchema = z
  .object({
    PRIORITY: z
      .enum(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL'])
      .meta({
        description:
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .array(z.enum(['CURRENT', 'BROKERAGE_CASH']))
      .meta({
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    associatedProviderIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    authParameter: z
      .array(z.enum(['authorizationCode', 'idToken', 'authResponse']))
      .meta({
        description:
          'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    authType: z
      .enum(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS'])
      .meta({
        description:
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    baseUrl: z
      .string()
      .meta({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    capability: z
      .array(CapabilitySchema)
      .meta({
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      })
      .exactOptional(),
    countryISOCode: z
      .string()
      .meta({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(ProvidersDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    favicon: z
      .string()
      .meta({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    forgetPasswordUrl: z
      .string()
      .meta({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    help: z
      .string()
      .meta({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAddedByUser: z
      .string()
      .meta({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isAutoRefreshEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isConsentRequired: z
      .boolean()
      .meta({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    languageISOCode: z
      .string()
      .meta({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginHelp: z
      .string()
      .meta({
        description:
          'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginUrl: z
      .string()
      .meta({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      })
      .exactOptional(),
    logo: z
      .string()
      .meta({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    primaryLanguageISOCode: z
      .string()
      .meta({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['Supported', 'Beta', 'Unsupported'])
      .meta({
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Providers' })

export type Providers = z.infer<typeof ProvidersSchema>

export const ProviderResponseSchema = z
  .object({ provider: z.array(ProvidersSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'ProviderResponse' })

export type ProviderResponse = z.infer<typeof ProviderResponseSchema>

export const TotalCountSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'TotalCount' })

export type TotalCount = z.infer<typeof TotalCountSchema>

export const ProvidersCountSchema = z
  .object({ TOTAL: TotalCountSchema.exactOptional() })
  .meta({ ref: 'ProvidersCount' })

export type ProvidersCount = z.infer<typeof ProvidersCountSchema>

export const ProvidersCountResponseSchema = z
  .object({ provider: ProvidersCountSchema.exactOptional() })
  .meta({ ref: 'ProvidersCountResponse' })

export type ProvidersCountResponse = z.infer<typeof ProvidersCountResponseSchema>

export const RuleClauseSchema = z
  .object({
    field: z
      .enum(['amount', 'description'])
      .meta({
        description:
          'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    fieldValue: z
      .string()
      .meta({
        description:
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    operation: z
      .enum([
        'numberEquals',
        'numberLessThan',
        'numberLessThanEquals',
        'numberGreaterThan',
        'numberGreaterThanEquals',
        'stringEquals',
        'stringContains',
      ])
      .meta({
        description:
          'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    ruleClauseId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    userDefinedRuleId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RuleClause' })

export type RuleClause = z.infer<typeof RuleClauseSchema>

export const StatementSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    amountDue: MoneySchema.exactOptional(),
    apr: z
      .number()
      .meta({
        description:
          'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    billingPeriodEnd: z
      .string()
      .meta({
        description:
          'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    billingPeriodStart: z
      .string()
      .meta({
        description:
          'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    cashAdvance: MoneySchema.exactOptional(),
    cashApr: z
      .number()
      .meta({
        description:
          'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    dueDate: z
      .string()
      .meta({
        description:
          'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    interestAmount: MoneySchema.exactOptional(),
    isLatest: z
      .boolean()
      .meta({
        description:
          'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastPaymentAmount: MoneySchema.exactOptional(),
    lastPaymentDate: z
      .string()
      .meta({
        description:
          'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
    loanBalance: MoneySchema.exactOptional(),
    minimumPayment: MoneySchema.exactOptional(),
    newCharges: MoneySchema.exactOptional(),
    principalAmount: MoneySchema.exactOptional(),
    statementDate: z
      .string()
      .meta({
        description:
          'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Statement' })

export type Statement = z.infer<typeof StatementSchema>

export const StatementResponseSchema = z
  .object({ statement: z.array(StatementSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'StatementResponse' })

export type StatementResponse = z.infer<typeof StatementResponseSchema>

export const TransactionSchema = z
  .object({
    CONTAINER: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .meta({
        description:
          "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
        readOnly: true,
      })
      .exactOptional(),
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    amount: MoneySchema.exactOptional(),
    baseType: z
      .enum(['CREDIT', 'DEBIT'])
      .meta({
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    categorySource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    categoryType: z
      .enum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'])
      .meta({
        description:
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    checkNumber: z
      .string()
      .meta({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      })
      .exactOptional(),
    commission: MoneySchema.exactOptional(),
    createdDate: z.string().meta({ readOnly: true }).exactOptional(),
    cusipNumber: z
      .string()
      .meta({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    date: z
      .string()
      .meta({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    description: DescriptionSchema.exactOptional(),
    detailCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      })
      .exactOptional(),
    highLevelCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    holdingDescription: z
      .string()
      .meta({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    interest: MoneySchema.exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z.string().meta({ readOnly: true }).exactOptional(),
    memo: z
      .string()
      .meta({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    merchant: MerchantSchema.exactOptional(),
    parentCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    postDate: z
      .string()
      .meta({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    price: MoneySchema.exactOptional(),
    principal: MoneySchema.exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    runningBalance: MoneySchema.exactOptional(),
    sedol: z
      .string()
      .meta({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    settleDate: z
      .string()
      .meta({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      })
      .exactOptional(),
    sourceType: z
      .enum(['AGGREGATED', 'MANUAL'])
      .meta({
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED'])
      .meta({
        description:
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    subType: z
      .enum([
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
      ])
      .meta({
        description:
          'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    transactionDate: z
      .string()
      .meta({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      })
      .exactOptional(),
    valoren: z
      .string()
      .meta({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionCategorizationRuleSchema = z
  .object({
    categoryLevelId: z
      .int32()
      .meta({
        description:
          'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    memId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    ruleClauses: z
      .array(RuleClauseSchema)
      .meta({
        description:
          'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    rulePriority: z
      .int32()
      .meta({
        description:
          'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    transactionCategorisationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    userDefinedRuleId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionCategorizationRule' })

export type TransactionCategorizationRule = z.infer<typeof TransactionCategorizationRuleSchema>

export const TransactionCategorizationRuleInfoSchema = z
  .object({
    categoryId: z.int32(),
    priority: z.int32().exactOptional(),
    ruleClause: z.array(FieldOperationSchema),
    source: z.enum(['SYSTEM', 'USER']).exactOptional(),
  })
  .meta({ ref: 'TransactionCategorizationRuleInfo' })

export type TransactionCategorizationRuleInfo = z.infer<
  typeof TransactionCategorizationRuleInfoSchema
>

export const TransactionCategorizationRuleRequestSchema = z
  .object({ rule: TransactionCategorizationRuleInfoSchema })
  .meta({ ref: 'TransactionCategorizationRuleRequest' })

export type TransactionCategorizationRuleRequest = z.infer<
  typeof TransactionCategorizationRuleRequestSchema
>

export const TransactionCategorizationRuleResponseSchema = z
  .object({
    txnRules: z.array(TransactionCategorizationRuleSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'TransactionCategorizationRuleResponse' })

export type TransactionCategorizationRuleResponse = z.infer<
  typeof TransactionCategorizationRuleResponseSchema
>

export const TransactionCategorySchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    classification: z
      .enum(['PERSONAL', 'BUSINESS'])
      .meta({
        description:
          'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    defaultCategoryName: z
      .string()
      .meta({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    defaultHighLevelCategoryName: z
      .string()
      .meta({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    detailCategory: z
      .array(DetailCategorySchema)
      .meta({
        description:
          'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    highLevelCategoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    highLevelCategoryName: z
      .string()
      .meta({
        description:
          'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      })
      .exactOptional(),
    source: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'])
      .meta({
        description:
          'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionCategory' })

export type TransactionCategory = z.infer<typeof TransactionCategorySchema>

export const TransactionCategoryRequestSchema = z
  .object({
    categoryName: z.string().min(1).max(50).exactOptional(),
    parentCategoryId: z.int32().min(1),
    source: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'TransactionCategoryRequest' })

export type TransactionCategoryRequest = z.infer<typeof TransactionCategoryRequestSchema>

export const TransactionCategoryResponseSchema = z
  .object({
    transactionCategory: z
      .array(TransactionCategorySchema)
      .meta({ readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionCategoryResponse' })

export type TransactionCategoryResponse = z.infer<typeof TransactionCategoryResponseSchema>

export const TransactionTotalSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'TransactionTotal' })

export type TransactionTotal = z.infer<typeof TransactionTotalSchema>

export const TransactionCountSchema = z
  .object({ TOTAL: TransactionTotalSchema.exactOptional() })
  .meta({ ref: 'TransactionCount' })

export type TransactionCount = z.infer<typeof TransactionCountSchema>

export const TransactionCountResponseSchema = z
  .object({ transaction: TransactionCountSchema.exactOptional() })
  .meta({ ref: 'TransactionCountResponse' })

export type TransactionCountResponse = z.infer<typeof TransactionCountResponseSchema>

export const UpdateTransactionSchema = z
  .object({
    categoryId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    categorySource: z.enum(['SYSTEM', 'USER']),
    container: z.enum([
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
    description: DescriptionSchema.exactOptional(),
    memo: z.string().exactOptional(),
  })
  .meta({ ref: 'UpdateTransaction' })

export type UpdateTransaction = z.infer<typeof UpdateTransactionSchema>

export const TransactionRequestSchema = z
  .object({ transaction: UpdateTransactionSchema })
  .meta({ ref: 'TransactionRequest' })

export type TransactionRequest = z.infer<typeof TransactionRequestSchema>

export const TransactionResponseSchema = z
  .object({ transaction: z.array(TransactionSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'TransactionResponse' })

export type TransactionResponse = z.infer<typeof TransactionResponseSchema>

export const UpdateAccountInfoSchema = z
  .object({
    accountName: z.string().min(1).max(100).exactOptional(),
    accountNumber: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .min(0)
      .max(100)
      .exactOptional(),
    accountStatus: z
      .enum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'])
      .exactOptional(),
    address: AccountAddressSchema.exactOptional(),
    amountDue: MoneySchema.exactOptional(),
    balance: MoneySchema.exactOptional(),
    container: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .exactOptional(),
    dueDate: z.string().exactOptional(),
    frequency: z
      .enum([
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
      ])
      .exactOptional(),
    homeValue: MoneySchema.exactOptional(),
    includeInNetWorth: z.string().exactOptional(),
    isEbillEnrolled: z.string().exactOptional(),
    memo: z.string().min(0).max(250).exactOptional(),
    nickname: z.string().min(0).max(50).exactOptional(),
  })
  .meta({ ref: 'UpdateAccountInfo' })

export type UpdateAccountInfo = z.infer<typeof UpdateAccountInfoSchema>

export const UpdateAccountRequestSchema = z
  .object({ account: UpdateAccountInfoSchema })
  .meta({ ref: 'UpdateAccountRequest' })

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UpdateCategoryRequestSchema = z
  .object({
    categoryName: z.string().exactOptional(),
    highLevelCategoryName: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n)),
    source: z.enum(['SYSTEM', 'USER']),
  })
  .meta({ ref: 'UpdateCategoryRequest' })

export type UpdateCategoryRequest = z.infer<typeof UpdateCategoryRequestSchema>

export const UpdateCobrandNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateCobrandNotificationEvent' })

export type UpdateCobrandNotificationEvent = z.infer<typeof UpdateCobrandNotificationEventSchema>

export const UpdateCobrandNotificationEventRequestSchema = z
  .object({ event: UpdateCobrandNotificationEventSchema })
  .meta({ ref: 'UpdateCobrandNotificationEventRequest' })

export type UpdateCobrandNotificationEventRequest = z.infer<
  typeof UpdateCobrandNotificationEventRequestSchema
>

export const UpdateConfigsNotificationEventSchema = z
  .object({
    callbackUrl: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConfigsNotificationEvent' })

export type UpdateConfigsNotificationEvent = z.infer<typeof UpdateConfigsNotificationEventSchema>

export const UpdateConfigsNotificationEventRequestSchema = z
  .object({ event: UpdateConfigsNotificationEventSchema })
  .meta({ ref: 'UpdateConfigsNotificationEventRequest' })

export type UpdateConfigsNotificationEventRequest = z.infer<
  typeof UpdateConfigsNotificationEventRequestSchema
>

export const UserAddressSchema = z
  .object({
    address1: z.string().exactOptional(),
    address2: z.string().exactOptional(),
    address3: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    state: z.string().exactOptional(),
    zip: z.string().exactOptional(),
  })
  .meta({ ref: 'UserAddress' })

export type UserAddress = z.infer<typeof UserAddressSchema>

export const UserRequestPreferencesSchema = z
  .object({
    currency: z
      .enum([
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
      ])
      .meta({
        description:
          'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    dateFormat: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      })
      .exactOptional(),
    locale: z
      .enum(['en_US', 'en_ES', 'fr_CA', 'zh_CN'])
      .meta({
        description:
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserRequestPreferences' })

export type UserRequestPreferences = z.infer<typeof UserRequestPreferencesSchema>

export const UpdateUserRegistrationSchema = z
  .object({
    address: UserAddressSchema.exactOptional(),
    email: z.string().exactOptional(),
    name: NameSchema.exactOptional(),
    preferences: UserRequestPreferencesSchema.exactOptional(),
    segmentName: z.string().exactOptional(),
  })
  .meta({ ref: 'UpdateUserRegistration' })

export type UpdateUserRegistration = z.infer<typeof UpdateUserRegistrationSchema>

export const UpdateUserRequestSchema = z
  .object({ user: UpdateUserRegistrationSchema })
  .meta({ ref: 'UpdateUserRequest' })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const VerificationBankTransferCodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      })
      .exactOptional(),
    type: z
      .enum(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE'])
      .meta({
        description:
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerificationBankTransferCode' })

export type VerificationBankTransferCode = z.infer<typeof VerificationBankTransferCodeSchema>

export const VerificationAccountSchema = z
  .object({
    accountName: z.string().exactOptional(),
    accountNumber: z.string().min(3).max(17),
    accountType: z.enum(['SAVINGS', 'CHECKING']),
    bankTransferCode: VerificationBankTransferCodeSchema,
  })
  .meta({ ref: 'VerificationAccount' })

export type VerificationAccount = z.infer<typeof VerificationAccountSchema>

export const VerificationTransactionSchema = z
  .object({ amount: MoneySchema, baseType: z.enum(['CREDIT', 'DEBIT']) })
  .meta({ ref: 'VerificationTransaction' })

export type VerificationTransaction = z.infer<typeof VerificationTransactionSchema>

export const UpdateVerificationSchema = z
  .object({
    account: VerificationAccountSchema.exactOptional(),
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    reason: z
      .enum([
        'DATA_NOT_AVAILABLE',
        'ACCOUNT_HOLDER_MISMATCH',
        'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
        'BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'EXPIRED',
        'DATA_MISMATCH',
        'INSTRUCTION_GENERATION_ERROR',
      ])
      .meta({
        description:
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    transaction: z.array(VerificationTransactionSchema),
    verificationDate: z
      .string()
      .meta({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationStatus: z
      .enum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'])
      .meta({
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
      })
      .exactOptional(),
    verificationType: z
      .enum(['MATCHING', 'CHALLENGE_DEPOSIT'])
      .meta({
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateVerification' })

export type UpdateVerification = z.infer<typeof UpdateVerificationSchema>

export const UpdateVerificationRequestSchema = z
  .object({ verification: UpdateVerificationSchema.exactOptional() })
  .meta({ ref: 'UpdateVerificationRequest' })

export type UpdateVerificationRequest = z.infer<typeof UpdateVerificationRequestSchema>

export const UpdatedProviderAccountSchema = z
  .object({
    aggregationSource: z
      .enum(['SYSTEM', 'USER'])
      .meta({
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    createdDate: z
      .string()
      .meta({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .array(AccountDatasetSchema)
      .meta({
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    isManual: z
      .boolean()
      .meta({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginForm: z
      .array(LoginFormSchema)
      .meta({
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    oauthMigrationStatus: z
      .enum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'])
      .meta({
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    providerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
        'LOGIN_IN_PROGRESS',
        'USER_INPUT_REQUIRED',
        'IN_PROGRESS',
        'PARTIAL_SUCCESS',
        'SUCCESS',
        'FAILED',
        'MIGRATION_IN_PROGRESS',
      ])
      .meta({
        description:
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdatedProviderAccount' })

export type UpdatedProviderAccount = z.infer<typeof UpdatedProviderAccountSchema>

export const UpdatedProviderAccountResponseSchema = z
  .object({
    providerAccount: z.array(UpdatedProviderAccountSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'UpdatedProviderAccountResponse' })

export type UpdatedProviderAccountResponse = z.infer<typeof UpdatedProviderAccountResponseSchema>

export const UserResponsePreferencesSchema = z
  .object({
    currency: z
      .enum([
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
      ])
      .meta({
        description:
          'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    dateFormat: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      })
      .exactOptional(),
    locale: z
      .enum(['en_US', 'en_ES', 'fr_CA', 'zh_CN'])
      .meta({
        description:
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .min(1)
      .max(2147483647)
      .meta({
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserResponsePreferences' })

export type UserResponsePreferences = z.infer<typeof UserResponsePreferencesSchema>

export const UserSessionSchema = z
  .object({
    userSession: z
      .string()
      .meta({
        description:
          'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserSession' })

export type UserSession = z.infer<typeof UserSessionSchema>

export const UserSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginName: z
      .string()
      .meta({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: NameSchema.exactOptional(),
    preferences: UserResponsePreferencesSchema.exactOptional(),
    roleType: z.literal('INDIVIDUAL').exactOptional(),
    session: UserSessionSchema.exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserAccessTokenSchema = z
  .object({ accessTokens: z.array(AccessTokensSchema).exactOptional() })
  .meta({ ref: 'UserAccessToken' })

export type UserAccessToken = z.infer<typeof UserAccessTokenSchema>

export const UserAccessTokensResponseSchema = z
  .object({ user: UserAccessTokenSchema.exactOptional() })
  .meta({ ref: 'UserAccessTokensResponse' })

export type UserAccessTokensResponse = z.infer<typeof UserAccessTokensResponseSchema>

export const UserDetailSchema = z
  .object({
    address: UserAddressSchema.exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    loginName: z
      .string()
      .meta({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    name: NameSchema.exactOptional(),
    preferences: UserResponsePreferencesSchema.exactOptional(),
    roleType: z.literal('INDIVIDUAL').exactOptional(),
    segmentName: z.string().exactOptional(),
  })
  .meta({ ref: 'UserDetail' })

export type UserDetail = z.infer<typeof UserDetailSchema>

export const UserDetailResponseSchema = z
  .object({ user: UserDetailSchema.exactOptional() })
  .meta({ ref: 'UserDetailResponse' })

export type UserDetailResponse = z.infer<typeof UserDetailResponseSchema>

export const UserRegistrationSchema = z
  .object({
    address: UserAddressSchema.exactOptional(),
    email: z.string().exactOptional(),
    loginName: z.string().min(3).max(150),
    name: NameSchema.exactOptional(),
    preferences: UserRequestPreferencesSchema.exactOptional(),
    segmentName: z.string().exactOptional(),
  })
  .meta({ ref: 'UserRegistration' })

export type UserRegistration = z.infer<typeof UserRegistrationSchema>

export const UserRequestSchema = z
  .object({ user: UserRegistrationSchema })
  .meta({ ref: 'UserRequest' })

export type UserRequest = z.infer<typeof UserRequestSchema>

export const UserResponseSchema = z
  .object({ user: UserSchema.exactOptional() })
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const VerificationSchema = z
  .object({
    account: VerificationAccountSchema.exactOptional(),
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    reason: z
      .enum([
        'DATA_NOT_AVAILABLE',
        'ACCOUNT_HOLDER_MISMATCH',
        'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
        'BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'EXPIRED',
        'DATA_MISMATCH',
        'INSTRUCTION_GENERATION_ERROR',
      ])
      .meta({
        description:
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationDate: z
      .string()
      .meta({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationStatus: z
      .enum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'])
      .meta({
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
      })
      .exactOptional(),
    verificationType: z
      .enum(['MATCHING', 'CHALLENGE_DEPOSIT'])
      .meta({
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Verification' })

export type Verification = z.infer<typeof VerificationSchema>

export const VerificationRequestSchema = z
  .object({ verification: VerificationSchema })
  .meta({ ref: 'VerificationRequest' })

export type VerificationRequest = z.infer<typeof VerificationRequestSchema>

export const VerificationResponseSchema = z
  .object({ verification: z.array(VerificationSchema).meta({ readOnly: true }).exactOptional() })
  .meta({ ref: 'VerificationResponse' })

export type VerificationResponse = z.infer<typeof VerificationResponseSchema>

export const VerificationStatusSchema = z
  .object({
    account: VerificationAccountSchema.exactOptional(),
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      })
      .exactOptional(),
    reason: z
      .enum([
        'DATA_NOT_AVAILABLE',
        'ACCOUNT_HOLDER_MISMATCH',
        'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
        'BANK_TRANSFER_CODE_NOT_AVAILABLE',
        'EXPIRED',
        'DATA_MISMATCH',
        'INSTRUCTION_GENERATION_ERROR',
      ])
      .meta({
        description:
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    remainingAttempts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ readOnly: true })
      .exactOptional(),
    verificationDate: z
      .string()
      .meta({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    verificationStatus: z
      .enum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'])
      .meta({
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
      })
      .exactOptional(),
    verificationType: z
      .enum(['MATCHING', 'CHALLENGE_DEPOSIT'])
      .meta({
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerificationStatus' })

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const VerificationStatusResponseSchema = z
  .object({
    verification: z.array(VerificationStatusSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'VerificationStatusResponse' })

export type VerificationStatusResponse = z.infer<typeof VerificationStatusResponseSchema>

export const VerifiedAccountSchema = z
  .object({
    accountNumber: z
      .string()
      .meta({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
        readOnly: true,
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
        readOnly: true,
      })
      .exactOptional(),
    bankTransferCode: z
      .array(BankTransferCodeSchema)
      .meta({
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
        readOnly: true,
      })
      .exactOptional(),
    fullAccountNumber: z.string().exactOptional(),
    holder: z.array(AccountHolderSchema).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    providerAccountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
        readOnly: true,
      })
      .exactOptional(),
    providerName: z
      .string()
      .meta({
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerifiedAccount' })

export type VerifiedAccount = z.infer<typeof VerifiedAccountSchema>

export const VerifyTransactionCriteriaSchema = z
  .object({
    amount: z.number(),
    baseType: z
      .enum(['CREDIT', 'DEBIT'])
      .meta({
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      })
      .exactOptional(),
    date: z.string(),
    dateVariance: z.string().exactOptional(),
    keyword: z.string().exactOptional(),
    matched: z
      .enum(['COMPLETE', 'NONE'])
      .meta({
        description:
          'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
        readOnly: true,
      })
      .exactOptional(),
    verifiedTransaction: z.array(TransactionSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'VerifyTransactionCriteria' })

export type VerifyTransactionCriteria = z.infer<typeof VerifyTransactionCriteriaSchema>

export const VerifyAccountSchema = z
  .object({
    account: z.array(VerifiedAccountSchema).exactOptional(),
    transactionCriteria: z.array(VerifyTransactionCriteriaSchema).exactOptional(),
  })
  .meta({ ref: 'VerifyAccount' })

export type VerifyAccount = z.infer<typeof VerifyAccountSchema>

export const VerifyAccountRequestSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    container: z
      .enum([
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ])
      .exactOptional(),
    transactionCriteria: z.array(VerifyTransactionCriteriaSchema),
  })
  .meta({ ref: 'VerifyAccountRequest' })

export type VerifyAccountRequest = z.infer<typeof VerifyAccountRequestSchema>

export const VerifyAccountResponseSchema = z
  .object({ verifyAccount: VerifyAccountSchema.exactOptional() })
  .meta({ ref: 'VerifyAccountResponse' })

export type VerifyAccountResponse = z.infer<typeof VerifyAccountResponseSchema>

export const YodleeErrorSchema = z
  .object({
    errorCode: z.string().exactOptional(),
    errorMessage: z.string().exactOptional(),
    referenceCode: z.string().exactOptional(),
  })
  .meta({ ref: 'YodleeError' })

export type YodleeError = z.infer<typeof YodleeErrorSchema>
