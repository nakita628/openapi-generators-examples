import * as v from 'valibot'

export const AccessTokensSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AccessTokens' }),
)

export type AccessTokens = v.InferOutput<typeof AccessTokensSchema>

export const MoneySchema = v.pipe(
  v.object({
    amount: v.number(),
    currency: v.picklist([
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
  }),
  v.metadata({ ref: 'Money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const AccountAddressSchema = v.pipe(
  v.partial(
    v.object({
      address1: v.string(),
      address2: v.string(),
      address3: v.string(),
      city: v.string(),
      country: v.string(),
      sourceType: v.string(),
      state: v.string(),
      street: v.string(),
      type: v.picklist([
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
      zip: v.string(),
    }),
  ),
  v.metadata({ ref: 'AccountAddress' }),
)

export type AccountAddress = v.InferOutput<typeof AccountAddressSchema>

export const AutoRefreshSchema = v.pipe(
  v.partial(
    v.object({
      additionalStatus: v.pipe(
        v.picklist([
          'SCHEDULED',
          'TEMP_ERROR',
          'SITE_BLOCKING',
          'SITE_NOT_SUPPORTED',
          'REAL_TIME_MFA_REQUIRED',
          'USER_ACTION_REQUIRED',
          'UNSUBSCRIBED',
          'MANUAL_ACCOUNT',
        ]),
        v.description(
          'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      asOfDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AutoRefresh' }),
)

export type AutoRefresh = v.InferOutput<typeof AutoRefreshSchema>

export const BankTransferCodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
        ),
      ),
      type: v.pipe(
        v.picklist(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE']),
        v.description(
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BankTransferCode' }),
)

export type BankTransferCode = v.InferOutput<typeof BankTransferCodeSchema>

export const CoverageAmountSchema = v.pipe(
  v.partial(
    v.object({
      cover: MoneySchema,
      limitType: v.pipe(
        v.picklist(['IN_NETWORK', 'OUT_NETWORK']),
        v.description(
          'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      met: MoneySchema,
      type: v.pipe(
        v.picklist([
          'DEDUCTIBLE',
          'OUT_OF_POCKET',
          'ANNUAL_BENEFIT',
          'MAX_BENEFIT',
          'COVERAGE_AMOUNT',
          'MONTHLY_BENEFIT',
          'OTHER',
        ]),
        v.description(
          'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unitType: v.pipe(
        v.picklist(['PER_FAMILY', 'PER_MEMBER']),
        v.description(
          'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CoverageAmount' }),
)

export type CoverageAmount = v.InferOutput<typeof CoverageAmountSchema>

export const CoverageSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.array(CoverageAmountSchema),
        v.description(
          'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      endDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      planType: v.pipe(
        v.picklist(['PPO', 'HMO', 'UNKNOWN']),
        v.description(
          'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Coverage' }),
)

export type Coverage = v.InferOutput<typeof CoverageSchema>

export const AccountDatasetSchema = v.pipe(
  v.partial(
    v.object({
      additionalStatus: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdateAttempt: v.pipe(
        v.string(),
        v.description(
          'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.picklist(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']),
        v.description(
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
      ),
      nextUpdateScheduled: v.pipe(
        v.string(),
        v.description(
          'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateEligibility: v.pipe(
        v.picklist(['ALLOW_UPDATE', 'ALLOW_UPDATE_WITH_CREDENTIALS', 'DISALLOW_UPDATE']),
        v.description(
          'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountDataset' }),
)

export type AccountDataset = v.InferOutput<typeof AccountDatasetSchema>

export const FullAccountNumberListSchema = v.pipe(
  v.partial(
    v.object({
      paymentAccountNumber: v.pipe(
        v.string(),
        v.description(
          'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unmaskedAccountNumber: v.pipe(
        v.string(),
        v.description(
          'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'FullAccountNumberList' }),
)

export type FullAccountNumberList = v.InferOutput<typeof FullAccountNumberListSchema>

export const IdentifierSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['NIE', 'DNI', 'EIN', 'BN', 'AADHAR', 'NIN', 'NRIC']),
        v.description('Type of Identifier'),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Value of the identifier'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const NameSchema = v.pipe(
  v.partial(
    v.object({ first: v.string(), fullName: v.string(), last: v.string(), middle: v.string() }),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const AccountHolderSchema = v.pipe(
  v.partial(
    v.object({
      gender: v.pipe(
        v.string(),
        v.description(
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      identifier: v.pipe(
        v.array(IdentifierSchema),
        v.description(
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: NameSchema,
      ownership: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountHolder' }),
)

export type AccountHolder = v.InferOutput<typeof AccountHolderSchema>

export const LoanPayoffDetailsSchema = v.pipe(
  v.partial(
    v.object({
      outstandingBalance: MoneySchema,
      payByDate: v.pipe(
        v.string(),
        v.description(
          'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      payoffAmount: MoneySchema,
    }),
  ),
  v.metadata({ ref: 'LoanPayoffDetails' }),
)

export type LoanPayoffDetails = v.InferOutput<typeof LoanPayoffDetailsSchema>

export const PaymentIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['REFERENCE_NUMBER', 'PLATFORM_CODE']),
        v.description('Type of Identifier'),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        v.string(),
        v.description('Value of the identifier'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentIdentifier' }),
)

export type PaymentIdentifier = v.InferOutput<typeof PaymentIdentifierSchema>

export const PaymentBankTransferCodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Value of the identifier'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['ROUTING_NUMBER', 'BSB', 'IFSC', 'SORT_CODE']),
        v.description('Type of BankTransferCode'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBankTransferCode' }),
)

export type PaymentBankTransferCode = v.InferOutput<typeof PaymentBankTransferCodeSchema>

export const PaymentProfileSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.array(AccountAddressSchema),
        v.description(
          'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
      ),
      identifier: PaymentIdentifierSchema,
      paymentBankTransferCode: PaymentBankTransferCodeSchema,
    }),
  ),
  v.metadata({ ref: 'PaymentProfile' }),
)

export type PaymentProfile = v.InferOutput<typeof PaymentProfileSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['PRIMARY', 'SECONDARY', 'PERSONAL', 'WORK', 'OTHERS']),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['HOME', 'WORK', 'LANDLINE', 'MOBILE']),
        v.description('type of phone number'),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(v.string(), v.description('Phone Number'), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const AccountProfileSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.array(AccountAddressSchema),
        v.description(
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(
        v.array(EmailSchema),
        v.description(
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      identifier: v.pipe(
        v.array(IdentifierSchema),
        v.description(
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      phoneNumber: v.pipe(
        v.array(PhoneNumberSchema),
        v.description(
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountProfile' }),
)

export type AccountProfile = v.InferOutput<typeof AccountProfileSchema>

export const RewardBalanceSchema = v.pipe(
  v.partial(
    v.object({
      balance: v.pipe(
        v.number(),
        v.description(
          'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      balanceToLevel: v.pipe(
        v.string(),
        v.description(
          'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      balanceToReward: v.pipe(
        v.string(),
        v.description(
          'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      balanceType: v.pipe(
        v.picklist([
          'EXPIRING_BALANCE',
          'BALANCE_TO_LEVEL',
          'BALANCE_TO_REWARD',
          'BALANCE',
          'TOTAL_BALANCE',
        ]),
        v.description(
          'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expiryDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardBalance' }),
)

export type RewardBalance = v.InferOutput<typeof RewardBalanceSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      '401kLoan': MoneySchema,
      CONTAINER: v.pipe(
        v.picklist([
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
        v.description(
          'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountName: v.pipe(
        v.string(),
        v.description(
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountStatus: v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']),
        v.description(
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      address: AccountAddressSchema,
      aggregationSource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      amountDue: MoneySchema,
      annualPercentageYield: v.pipe(
        v.number(),
        v.description(
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      annuityBalance: MoneySchema,
      apr: v.pipe(
        v.number(),
        v.description(
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      associatedProviderAccountId: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      autoRefresh: AutoRefreshSchema,
      availableBalance: MoneySchema,
      availableCash: MoneySchema,
      availableCredit: MoneySchema,
      balance: MoneySchema,
      bankTransferCode: v.pipe(
        v.array(BankTransferCodeSchema),
        v.description(
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cash: MoneySchema,
      cashApr: v.pipe(
        v.number(),
        v.description(
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
      ),
      cashValue: MoneySchema,
      classification: v.pipe(
        v.picklist([
          'OTHER',
          'PERSONAL',
          'CORPORATE',
          'SMALL_BUSINESS',
          'TRUST',
          'ADD_ON_CARD',
          'VIRTUAL_CARD',
        ]),
        v.description(
          'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      collateral: v.pipe(
        v.string(),
        v.description(
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      coverage: v.pipe(
        v.array(CoverageSchema),
        v.description(
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentBalance: MoneySchema,
      currentLevel: v.pipe(
        v.string(),
        v.description(
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      deathBenefit: MoneySchema,
      derivedApr: v.pipe(
        v.number(),
        v.description(
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayedName: v.pipe(
        v.string(),
        v.description(
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dueDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrollmentDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      escrowBalance: MoneySchema,
      estimatedDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      faceAmount: MoneySchema,
      frequency: v.pipe(
        v.picklist([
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
        v.description(
          'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fullAccountNumber: v.pipe(
        v.string(),
        v.description(
          'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fullAccountNumberList: FullAccountNumberListSchema,
      guarantor: v.pipe(
        v.string(),
        v.description(
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holder: v.pipe(
        v.array(AccountHolderSchema),
        v.description(
          'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      homeInsuranceType: v.pipe(
        v.picklist(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER']),
        v.description(
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      homeValue: MoneySchema,
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      includeInNetWorth: v.pipe(
        v.boolean(),
        v.description(
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestPaidLastYear: MoneySchema,
      interestPaidYTD: MoneySchema,
      interestRate: v.pipe(
        v.number(),
        v.description(
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRateType: v.pipe(
        v.picklist(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER']),
        v.description(
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAsset: v.pipe(
        v.boolean(),
        v.description(
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastEmployeeContributionAmount: MoneySchema,
      lastEmployeeContributionDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastPayment: MoneySchema,
      lastPaymentAmount: MoneySchema,
      lastPaymentDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lender: v.pipe(
        v.string(),
        v.description(
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lifeInsuranceType: v.pipe(
        v.picklist([
          'OTHER',
          'TERM_LIFE_INSURANCE',
          'UNIVERSAL_LIFE_INSURANCE',
          'WHOLE_LIFE_INSURANCE',
          'VARIABLE_LIFE_INSURANCE',
          'ULIP',
          'ENDOWMENT',
        ]),
        v.description(
          'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loanPayByDate: v.pipe(
        v.string(),
        v.description(
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loanPayoffAmount: MoneySchema,
      loanPayoffDetails: LoanPayoffDetailsSchema,
      marginBalance: MoneySchema,
      maturityAmount: MoneySchema,
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      memo: v.pipe(
        v.string(),
        v.description(
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      minimumAmountDue: MoneySchema,
      moneyMarketBalance: MoneySchema,
      nextLevel: v.pipe(
        v.string(),
        v.description(
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      nickname: v.pipe(
        v.string(),
        v.description(
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      oauthMigrationStatus: v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      originalLoanAmount: MoneySchema,
      originationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      overDraftLimit: MoneySchema,
      paymentProfile: PaymentProfileSchema,
      policyEffectiveDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyFromDate: v.pipe(
        v.string(),
        v.description(
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyStatus: v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'OTHER']),
        v.description(
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyTerm: v.pipe(
        v.string(),
        v.description(
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyToDate: v.pipe(
        v.string(),
        v.description(
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      premium: MoneySchema,
      premiumPaymentTerm: v.pipe(
        v.string(),
        v.description(
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      primaryRewardUnit: v.pipe(
        v.string(),
        v.description(
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      principalBalance: MoneySchema,
      profile: AccountProfileSchema,
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerId: v.pipe(
        v.string(),
        v.description(
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerName: v.pipe(
        v.string(),
        v.description(
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      recurringPayment: MoneySchema,
      remainingBalance: MoneySchema,
      repaymentPlanType: v.pipe(
        v.picklist([
          'STANDARD',
          'GRADUATED',
          'EXTENDED',
          'INCOME_BASED',
          'INCOME_CONTINGENT',
          'INCOME_SENSITIVE',
          'PAY_AS_YOU_EARN',
          'REVISED_PAY_AS_YOU_EARN',
        ]),
        v.description(
          'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      rewardBalance: v.pipe(
        v.array(RewardBalanceSchema),
        v.description(
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      runningBalance: MoneySchema,
      shortBalance: MoneySchema,
      sourceAccountStatus: v.pipe(
        v.picklist([
          'IN_REPAYMENT',
          'DEFAULTED',
          'IN_SCHOOL',
          'IN_GRACE_PERIOD',
          'DELINQUENCY',
          'DEFERMENT',
          'FORBEARANCE',
        ]),
        v.description(
          'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description(
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      term: v.pipe(
        v.string(),
        v.description(
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalCashLimit: MoneySchema,
      totalCreditLimit: MoneySchema,
      totalCreditLine: MoneySchema,
      totalUnvestedBalance: MoneySchema,
      totalVestedBalance: MoneySchema,
      userClassification: v.pipe(
        v.picklist(['BUSINESS', 'PERSONAL']),
        v.description(
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      valuationType: v.pipe(
        v.picklist(['SYSTEM', 'MANUAL']),
        v.description(
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const HistoricalBalanceSchema = v.pipe(
  v.partial(
    v.object({
      asOfDate: v.pipe(
        v.string(),
        v.description(
          'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      balance: MoneySchema,
      dataSourceType: v.pipe(
        v.picklist(['S', 'C', 'CF']),
        v.description(
          'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      date: v.pipe(
        v.string(),
        v.description(
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAsset: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'HistoricalBalance' }),
)

export type HistoricalBalance = v.InferOutput<typeof HistoricalBalanceSchema>

export const AccountHistorySchema = v.pipe(
  v.partial(
    v.object({
      historicalBalances: v.pipe(v.array(HistoricalBalanceSchema), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountHistory' }),
)

export type AccountHistory = v.InferOutput<typeof AccountHistorySchema>

export const AccountHistoricalBalancesResponseSchema = v.pipe(
  v.partial(
    v.object({ account: v.pipe(v.array(AccountHistorySchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'AccountHistoricalBalancesResponse' }),
)

export type AccountHistoricalBalancesResponse = v.InferOutput<
  typeof AccountHistoricalBalancesResponseSchema
>

export const AccountResponseSchema = v.pipe(
  v.partial(v.object({ account: v.pipe(v.array(AccountSchema), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'AccountResponse' }),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const ApiKeyOutputSchema = v.pipe(
  v.partial(
    v.object({
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
      expiresIn: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
      publicKey: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiKeyOutput' }),
)

export type ApiKeyOutput = v.InferOutput<typeof ApiKeyOutputSchema>

export const ApiKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      publicKey: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiKeyRequest' }),
)

export type ApiKeyRequest = v.InferOutput<typeof ApiKeyRequestSchema>

export const ApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(
        v.array(ApiKeyOutputSchema),
        v.description(
          'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiKeyResponse' }),
)

export type ApiKeyResponse = v.InferOutput<typeof ApiKeyResponseSchema>

export const AssetClassificationSchema = v.pipe(
  v.partial(
    v.object({
      allocation: v.pipe(
        v.number(),
        v.description(
          'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classificationType: v.pipe(
        v.string(),
        v.description(
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classificationValue: v.pipe(
        v.string(),
        v.description(
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AssetClassification' }),
)

export type AssetClassification = v.InferOutput<typeof AssetClassificationSchema>

export const AssetClassificationListSchema = v.pipe(
  v.partial(
    v.object({
      classificationType: v.pipe(
        v.string(),
        v.description(
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classificationValue: v.pipe(
        v.array(v.string()),
        v.description(
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'AssetClassificationList' }),
)

export type AssetClassificationList = v.InferOutput<typeof AssetClassificationListSchema>

export const TransactionDaysSchema = v.pipe(
  v.partial(
    v.object({
      fullAccountNumberFields: v.array(
        v.picklist(['paymentAccountNumber', 'unmaskedAccountNumber']),
      ),
      numberOfTransactionDays: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionDays' }),
)

export type TransactionDays = v.InferOutput<typeof TransactionDaysSchema>

export const ContainerAttributesSchema = v.pipe(
  v.partial(
    v.object({
      BANK: TransactionDaysSchema,
      CREDITCARD: TransactionDaysSchema,
      INSURANCE: TransactionDaysSchema,
      INVESTMENT: TransactionDaysSchema,
      LOAN: TransactionDaysSchema,
    }),
  ),
  v.metadata({ ref: 'ContainerAttributes' }),
)

export type ContainerAttributes = v.InferOutput<typeof ContainerAttributesSchema>

export const AttributeSchema = v.pipe(
  v.partial(
    v.object({
      container: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      containerAttributes: ContainerAttributesSchema,
      fromDate: v.pipe(
        v.string(),
        v.description(
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fromFinYear: v.pipe(
        v.string(),
        v.description(
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      toDate: v.pipe(
        v.string(),
        v.description(
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      toFinYear: v.pipe(
        v.string(),
        v.description(
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const CapabilitySchema = v.pipe(
  v.partial(
    v.object({
      container: v.pipe(
        v.array(
          v.picklist([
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
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Capability' }),
)

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const ClientCredentialTokenSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description(
          'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expiresIn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      issuedAt: v.pipe(
        v.string(),
        v.description(
          'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientCredentialToken' }),
)

export type ClientCredentialToken = v.InferOutput<typeof ClientCredentialTokenSchema>

export const ClientCredentialTokenResponseSchema = v.pipe(
  v.partial(v.object({ token: ClientCredentialTokenSchema })),
  v.metadata({ ref: 'ClientCredentialTokenResponse' }),
)

export type ClientCredentialTokenResponse = v.InferOutput<
  typeof ClientCredentialTokenResponseSchema
>

export const CobrandSchema = v.pipe(
  v.object({
    cobrandLogin: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
    cobrandPassword: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
    locale: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-z]{2}_[A-Z]{2}/)),
        v.description(
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Cobrand' }),
)

export type Cobrand = v.InferOutput<typeof CobrandSchema>

export const CobrandLoginRequestSchema = v.pipe(
  v.object({ cobrand: CobrandSchema }),
  v.metadata({ ref: 'CobrandLoginRequest' }),
)

export type CobrandLoginRequest = v.InferOutput<typeof CobrandLoginRequestSchema>

export const CobrandSessionSchema = v.pipe(
  v.partial(v.object({ cobSession: v.string() })),
  v.metadata({ ref: 'CobrandSession' }),
)

export type CobrandSession = v.InferOutput<typeof CobrandSessionSchema>

export const CobrandLoginResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.description(
          'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cobrandId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      session: CobrandSessionSchema,
    }),
  ),
  v.metadata({ ref: 'CobrandLoginResponse' }),
)

export type CobrandLoginResponse = v.InferOutput<typeof CobrandLoginResponseSchema>

export const CobrandNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
        ),
      ),
      name: v.pipe(
        v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        v.description(
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CobrandNotificationEvent' }),
)

export type CobrandNotificationEvent = v.InferOutput<typeof CobrandNotificationEventSchema>

export const CobrandNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      event: v.pipe(v.array(CobrandNotificationEventSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'CobrandNotificationResponse' }),
)

export type CobrandNotificationResponse = v.InferOutput<typeof CobrandNotificationResponseSchema>

export const CobrandPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      keyAlias: v.pipe(
        v.string(),
        v.description(
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      keyAsPemString: v.pipe(
        v.string(),
        v.description(
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CobrandPublicKeyResponse' }),
)

export type CobrandPublicKeyResponse = v.InferOutput<typeof CobrandPublicKeyResponseSchema>

export const ConfigsNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
        ),
      ),
      name: v.pipe(
        v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
        v.description(
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ConfigsNotificationEvent' }),
)

export type ConfigsNotificationEvent = v.InferOutput<typeof ConfigsNotificationEventSchema>

export const ConfigsNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      event: v.pipe(v.array(ConfigsNotificationEventSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'ConfigsNotificationResponse' }),
)

export type ConfigsNotificationResponse = v.InferOutput<typeof ConfigsNotificationResponseSchema>

export const ConfigsPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConfigsPublicKey' }),
)

export type ConfigsPublicKey = v.InferOutput<typeof ConfigsPublicKeySchema>

export const ConfigsPublicKeyResponseSchema = v.pipe(
  v.partial(v.object({ publicKey: ConfigsPublicKeySchema })),
  v.metadata({ ref: 'ConfigsPublicKeyResponse' }),
)

export type ConfigsPublicKeyResponse = v.InferOutput<typeof ConfigsPublicKeyResponseSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        ),
      ),
      phone: v.pipe(
        v.string(),
        v.description(
          'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const CoordinatesSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description(
          'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
        ),
      ),
      longitude: v.pipe(
        v.number(),
        v.description(
          'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Coordinates' }),
)

export type Coordinates = v.InferOutput<typeof CoordinatesSchema>

export const CreateAccountInfoSchema = v.pipe(
  v.object({
    accountName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    accountNumber: v.optional(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.minCodePoints(0), v.maxCodePoints(100)),
    ),
    accountType: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
    address: v.optional(AccountAddressSchema),
    amountDue: v.optional(MoneySchema),
    balance: v.optional(MoneySchema),
    dueDate: v.optional(v.string()),
    frequency: v.optional(
      v.picklist([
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
    homeValue: v.optional(MoneySchema),
    includeInNetWorth: v.optional(v.string()),
    memo: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
    nickname: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))),
    valuationType: v.optional(v.picklist(['SYSTEM', 'MANUAL'])),
  }),
  v.metadata({ ref: 'CreateAccountInfo' }),
)

export type CreateAccountInfo = v.InferOutput<typeof CreateAccountInfoSchema>

export const CreateAccountRequestSchema = v.pipe(
  v.object({ account: CreateAccountInfoSchema }),
  v.metadata({ ref: 'CreateAccountRequest' }),
)

export type CreateAccountRequest = v.InferOutput<typeof CreateAccountRequestSchema>

export const CreateCobrandNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCobrandNotificationEvent' }),
)

export type CreateCobrandNotificationEvent = v.InferOutput<
  typeof CreateCobrandNotificationEventSchema
>

export const CreateCobrandNotificationEventRequestSchema = v.pipe(
  v.object({ event: CreateCobrandNotificationEventSchema }),
  v.metadata({ ref: 'CreateCobrandNotificationEventRequest' }),
)

export type CreateCobrandNotificationEventRequest = v.InferOutput<
  typeof CreateCobrandNotificationEventRequestSchema
>

export const CreateConfigsNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateConfigsNotificationEvent' }),
)

export type CreateConfigsNotificationEvent = v.InferOutput<
  typeof CreateConfigsNotificationEventSchema
>

export const CreateConfigsNotificationEventRequestSchema = v.pipe(
  v.object({ event: CreateConfigsNotificationEventSchema }),
  v.metadata({ ref: 'CreateConfigsNotificationEventRequest' }),
)

export type CreateConfigsNotificationEventRequest = v.InferOutput<
  typeof CreateConfigsNotificationEventRequestSchema
>

export const CreatedAccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(v.string(), v.metadata({ readOnly: true })),
      accountNumber: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CreatedAccountInfo' }),
)

export type CreatedAccountInfo = v.InferOutput<typeof CreatedAccountInfoSchema>

export const CreatedAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.array(CreatedAccountInfoSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'CreatedAccountResponse' }),
)

export type CreatedAccountResponse = v.InferOutput<typeof CreatedAccountResponseSchema>

export const DataExtractsAccountSchema = v.pipe(
  v.partial(
    v.object({
      '401kLoan': MoneySchema,
      CONTAINER: v.pipe(
        v.picklist([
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
        v.description(
          'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountName: v.pipe(
        v.string(),
        v.description(
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountStatus: v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']),
        v.description(
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      address: AccountAddressSchema,
      aggregationSource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      amountDue: MoneySchema,
      annualPercentageYield: v.pipe(
        v.number(),
        v.description(
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      annuityBalance: MoneySchema,
      apr: v.pipe(
        v.number(),
        v.description(
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      associatedProviderAccountId: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      availableBalance: MoneySchema,
      availableCash: MoneySchema,
      availableCredit: MoneySchema,
      balance: MoneySchema,
      bankTransferCode: v.pipe(
        v.array(BankTransferCodeSchema),
        v.description(
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cash: MoneySchema,
      cashApr: v.pipe(
        v.number(),
        v.description(
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
      ),
      cashValue: MoneySchema,
      classification: v.pipe(
        v.picklist([
          'OTHER',
          'PERSONAL',
          'CORPORATE',
          'SMALL_BUSINESS',
          'TRUST',
          'ADD_ON_CARD',
          'VIRTUAL_CARD',
        ]),
        v.description(
          'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      collateral: v.pipe(
        v.string(),
        v.description(
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      coverage: v.pipe(
        v.array(CoverageSchema),
        v.description(
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentBalance: MoneySchema,
      currentLevel: v.pipe(
        v.string(),
        v.description(
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      deathBenefit: MoneySchema,
      derivedApr: v.pipe(
        v.number(),
        v.description(
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayedName: v.pipe(
        v.string(),
        v.description(
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dueDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrollmentDate: v.pipe(
        v.string(),
        v.description(
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      escrowBalance: MoneySchema,
      estimatedDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      faceAmount: MoneySchema,
      frequency: v.pipe(
        v.picklist([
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
        v.description(
          'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      guarantor: v.pipe(
        v.string(),
        v.description(
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      homeInsuranceType: v.pipe(
        v.picklist(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER']),
        v.description(
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      homeValue: MoneySchema,
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      includeInNetWorth: v.pipe(
        v.boolean(),
        v.description(
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestPaidLastYear: MoneySchema,
      interestPaidYTD: MoneySchema,
      interestRate: v.pipe(
        v.number(),
        v.description(
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRateType: v.pipe(
        v.picklist(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER']),
        v.description(
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAsset: v.pipe(
        v.boolean(),
        v.description(
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isDeleted: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastEmployeeContributionAmount: MoneySchema,
      lastEmployeeContributionDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastPayment: MoneySchema,
      lastPaymentAmount: MoneySchema,
      lastPaymentDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lender: v.pipe(
        v.string(),
        v.description(
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lifeInsuranceType: v.pipe(
        v.picklist([
          'OTHER',
          'TERM_LIFE_INSURANCE',
          'UNIVERSAL_LIFE_INSURANCE',
          'WHOLE_LIFE_INSURANCE',
          'VARIABLE_LIFE_INSURANCE',
          'ULIP',
          'ENDOWMENT',
        ]),
        v.description(
          'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loanPayByDate: v.pipe(
        v.string(),
        v.description(
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loanPayoffAmount: MoneySchema,
      loanPayoffDetails: LoanPayoffDetailsSchema,
      marginBalance: MoneySchema,
      maturityAmount: MoneySchema,
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      memo: v.pipe(
        v.string(),
        v.description(
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      minimumAmountDue: MoneySchema,
      moneyMarketBalance: MoneySchema,
      nextLevel: v.pipe(
        v.string(),
        v.description(
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      nickname: v.pipe(
        v.string(),
        v.description(
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      oauthMigrationStatus: v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      originalLoanAmount: MoneySchema,
      originationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      overDraftLimit: MoneySchema,
      policyEffectiveDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyFromDate: v.pipe(
        v.string(),
        v.description(
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyStatus: v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'OTHER']),
        v.description(
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyTerm: v.pipe(
        v.string(),
        v.description(
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyToDate: v.pipe(
        v.string(),
        v.description(
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      premium: MoneySchema,
      premiumPaymentTerm: v.pipe(
        v.string(),
        v.description(
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      primaryRewardUnit: v.pipe(
        v.string(),
        v.description(
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      principalBalance: MoneySchema,
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerId: v.pipe(
        v.string(),
        v.description(
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerName: v.pipe(
        v.string(),
        v.description(
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      recurringPayment: MoneySchema,
      remainingBalance: MoneySchema,
      repaymentPlanType: v.pipe(
        v.picklist([
          'STANDARD',
          'GRADUATED',
          'EXTENDED',
          'INCOME_BASED',
          'INCOME_CONTINGENT',
          'INCOME_SENSITIVE',
          'PAY_AS_YOU_EARN',
          'REVISED_PAY_AS_YOU_EARN',
        ]),
        v.description(
          'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      rewardBalance: v.pipe(
        v.array(RewardBalanceSchema),
        v.description(
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      runningBalance: MoneySchema,
      shortBalance: MoneySchema,
      sourceAccountStatus: v.pipe(
        v.picklist([
          'IN_REPAYMENT',
          'DEFAULTED',
          'IN_SCHOOL',
          'IN_GRACE_PERIOD',
          'DELINQUENCY',
          'DEFERMENT',
          'FORBEARANCE',
        ]),
        v.description(
          'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description(
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      term: v.pipe(
        v.string(),
        v.description(
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalCashLimit: MoneySchema,
      totalCreditLimit: MoneySchema,
      totalCreditLine: MoneySchema,
      totalUnvestedBalance: MoneySchema,
      totalVestedBalance: MoneySchema,
      userClassification: v.pipe(
        v.picklist(['BUSINESS', 'PERSONAL']),
        v.description(
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      valuationType: v.pipe(
        v.picklist(['SYSTEM', 'MANUAL']),
        v.description(
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DataExtractsAccount' }),
)

export type DataExtractsAccount = v.InferOutput<typeof DataExtractsAccountSchema>

export const DataExtractsEventLinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(v.string(), v.metadata({ readOnly: true })),
      methodType: v.pipe(v.string(), v.metadata({ readOnly: true })),
      rel: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'DataExtractsEventLinks' }),
)

export type DataExtractsEventLinks = v.InferOutput<typeof DataExtractsEventLinksSchema>

export const DataExtractsUserSchema = v.pipe(
  v.partial(v.object({ loginName: v.pipe(v.string(), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'DataExtractsUser' }),
)

export type DataExtractsUser = v.InferOutput<typeof DataExtractsUserSchema>

export const DataExtractsEventUserDataSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(v.array(DataExtractsEventLinksSchema), v.metadata({ readOnly: true })),
      user: DataExtractsUserSchema,
    }),
  ),
  v.metadata({ ref: 'DataExtractsEventUserData' }),
)

export type DataExtractsEventUserData = v.InferOutput<typeof DataExtractsEventUserDataSchema>

export const DataExtractsEventDataSchema = v.pipe(
  v.partial(
    v.object({
      fromDate: v.pipe(v.string(), v.metadata({ readOnly: true })),
      toDate: v.pipe(v.string(), v.metadata({ readOnly: true })),
      userCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      userData: v.pipe(v.array(DataExtractsEventUserDataSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'DataExtractsEventData' }),
)

export type DataExtractsEventData = v.InferOutput<typeof DataExtractsEventDataSchema>

export const DataExtractsEventSchema = v.pipe(
  v.partial(
    v.object({
      data: DataExtractsEventDataSchema,
      info: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'DataExtractsEvent' }),
)

export type DataExtractsEvent = v.InferOutput<typeof DataExtractsEventSchema>

export const DataExtractsEventResponseSchema = v.pipe(
  v.partial(v.object({ event: DataExtractsEventSchema })),
  v.metadata({ ref: 'DataExtractsEventResponse' }),
)

export type DataExtractsEventResponse = v.InferOutput<typeof DataExtractsEventResponseSchema>

export const DataExtractsHoldingSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accruedIncome: MoneySchema,
      accruedInterest: MoneySchema,
      contractQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      costBasis: MoneySchema,
      couponRate: v.pipe(
        v.number(),
        v.description(
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cusipNumber: v.pipe(
        v.string(),
        v.description(
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrichedDescription: v.pipe(
        v.string(),
        v.description(
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      exercisedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      grantDate: v.pipe(
        v.string(),
        v.description(
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holdingType: v.pipe(
        v.picklist([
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
        v.description(
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRate: v.pipe(
        v.number(),
        v.description(
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isShort: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      matchStatus: v.pipe(
        v.string(),
        v.description(
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      optionType: v.pipe(
        v.picklist(['put', 'call', 'unknown', 'other']),
        v.description(
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      price: MoneySchema,
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description(
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityStyle: v.pipe(
        v.string(),
        v.description(
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityType: v.pipe(
        v.string(),
        v.description(
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sedol: v.pipe(
        v.string(),
        v.description(
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      spread: MoneySchema,
      strikePrice: MoneySchema,
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      term: v.pipe(
        v.string(),
        v.description(
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedQuantity: v.pipe(
        v.number(),
        v.description(
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedValue: MoneySchema,
      value: MoneySchema,
      vestedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedSharesExercisable: v.pipe(
        v.number(),
        v.description(
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedValue: MoneySchema,
      vestingDate: v.pipe(
        v.string(),
        v.description(
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DataExtractsHolding' }),
)

export type DataExtractsHolding = v.InferOutput<typeof DataExtractsHoldingSchema>

export const DataExtractsProviderAccountSchema = v.pipe(
  v.partial(
    v.object({
      aggregationSource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isDeleted: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      oauthMigrationStatus: v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist([
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ]),
        v.description(
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DataExtractsProviderAccount' }),
)

export type DataExtractsProviderAccount = v.InferOutput<typeof DataExtractsProviderAccountSchema>

export const DescriptionSchema = v.pipe(
  v.partial(
    v.object({
      consumer: v.pipe(
        v.string(),
        v.description(
          'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        ),
      ),
      original: v.pipe(
        v.string(),
        v.description(
          'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      security: v.pipe(
        v.string(),
        v.description(
          'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      simple: v.pipe(
        v.string(),
        v.description(
          'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const MerchantSchema = v.pipe(
  v.partial(
    v.object({
      address: AccountAddressSchema,
      categoryLabel: v.pipe(
        v.array(v.string()),
        v.description(
          'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      contact: ContactSchema,
      coordinates: CoordinatesSchema,
      id: v.pipe(
        v.string(),
        v.description(
          'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        v.picklist(['YODLEE', 'FACTUAL']),
        v.description(
          'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      website: v.pipe(
        v.string(),
        v.description(
          'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Merchant' }),
)

export type Merchant = v.InferOutput<typeof MerchantSchema>

export const DataExtractsTransactionSchema = v.pipe(
  v.partial(
    v.object({
      CONTAINER: v.pipe(
        v.picklist([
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
        v.description(
          "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      amount: MoneySchema,
      baseType: v.pipe(
        v.picklist(['CREDIT', 'DEBIT']),
        v.description(
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categorySource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryType: v.pipe(
        v.picklist(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE']),
        v.description(
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      checkNumber: v.pipe(
        v.string(),
        v.description(
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      commission: MoneySchema,
      createdDate: v.pipe(v.string(), v.metadata({ readOnly: true })),
      cusipNumber: v.pipe(
        v.string(),
        v.description(
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      date: v.pipe(
        v.string(),
        v.description(
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: DescriptionSchema,
      detailCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      highLevelCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holdingDescription: v.pipe(
        v.string(),
        v.description(
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interest: MoneySchema,
      isDeleted: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(v.string(), v.metadata({ readOnly: true })),
      memo: v.pipe(
        v.string(),
        v.description(
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      merchant: MerchantSchema,
      parentCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      postDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      price: MoneySchema,
      principal: MoneySchema,
      quantity: v.pipe(
        v.number(),
        v.description(
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      runningBalance: MoneySchema,
      sedol: v.pipe(
        v.string(),
        v.description(
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      settleDate: v.pipe(
        v.string(),
        v.description(
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description(
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceType: v.pipe(
        v.picklist(['AGGREGATED', 'MANUAL']),
        v.description(
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED']),
        v.description(
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      subType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      transactionDate: v.pipe(
        v.string(),
        v.description(
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      valoren: v.pipe(
        v.string(),
        v.description(
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DataExtractsTransaction' }),
)

export type DataExtractsTransaction = v.InferOutput<typeof DataExtractsTransactionSchema>

export const DataExtractsUserDataSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.array(DataExtractsAccountSchema), v.metadata({ readOnly: true })),
      holding: v.pipe(v.array(DataExtractsHoldingSchema), v.metadata({ readOnly: true })),
      providerAccount: v.pipe(
        v.array(DataExtractsProviderAccountSchema),
        v.metadata({ readOnly: true }),
      ),
      totalTransactionsCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
      transaction: v.pipe(v.array(DataExtractsTransactionSchema), v.metadata({ readOnly: true })),
      user: DataExtractsUserSchema,
    }),
  ),
  v.metadata({ ref: 'DataExtractsUserData' }),
)

export type DataExtractsUserData = v.InferOutput<typeof DataExtractsUserDataSchema>

export const DataExtractsUserDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      userData: v.pipe(v.array(DataExtractsUserDataSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'DataExtractsUserDataResponse' }),
)

export type DataExtractsUserDataResponse = v.InferOutput<typeof DataExtractsUserDataResponseSchema>

export const DerivedCategorySummaryDetailsSchema = v.pipe(
  v.partial(
    v.object({
      creditTotal: MoneySchema,
      date: v.pipe(
        v.string(),
        v.description(
          'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      debitTotal: MoneySchema,
    }),
  ),
  v.metadata({ ref: 'DerivedCategorySummaryDetails' }),
)

export type DerivedCategorySummaryDetails = v.InferOutput<
  typeof DerivedCategorySummaryDetailsSchema
>

export const DerivedTransactionsLinksSchema = v.pipe(
  v.partial(
    v.object({
      transactions: v.pipe(
        v.string(),
        v.description(
          'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DerivedTransactionsLinks' }),
)

export type DerivedTransactionsLinks = v.InferOutput<typeof DerivedTransactionsLinksSchema>

export const DerivedCategorySummarySchema = v.pipe(
  v.partial(
    v.object({
      categoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryName: v.pipe(
        v.string(),
        v.description(
          'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      creditTotal: MoneySchema,
      debitTotal: MoneySchema,
      details: v.pipe(
        v.array(DerivedCategorySummaryDetailsSchema),
        v.description(
          'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      links: DerivedTransactionsLinksSchema,
    }),
  ),
  v.metadata({ ref: 'DerivedCategorySummary' }),
)

export type DerivedCategorySummary = v.InferOutput<typeof DerivedCategorySummarySchema>

export const DerivedHoldingSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accruedIncome: MoneySchema,
      accruedInterest: MoneySchema,
      assetClassification: AssetClassificationSchema,
      contractQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      costBasis: MoneySchema,
      couponRate: v.pipe(
        v.number(),
        v.description(
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cusipNumber: v.pipe(
        v.string(),
        v.description(
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrichedDescription: v.pipe(
        v.string(),
        v.description(
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      exercisedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      grantDate: v.pipe(
        v.string(),
        v.description(
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holdingType: v.pipe(
        v.picklist([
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
        v.description(
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRate: v.pipe(
        v.number(),
        v.description(
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isShort: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      matchStatus: v.pipe(
        v.string(),
        v.description(
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      optionType: v.pipe(
        v.picklist(['put', 'call', 'unknown', 'other']),
        v.description(
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      price: MoneySchema,
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description(
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityStyle: v.pipe(
        v.string(),
        v.description(
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityType: v.pipe(
        v.string(),
        v.description(
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sedol: v.pipe(
        v.string(),
        v.description(
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      spread: MoneySchema,
      strikePrice: MoneySchema,
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      term: v.pipe(
        v.string(),
        v.description(
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedQuantity: v.pipe(
        v.number(),
        v.description(
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedValue: MoneySchema,
      value: MoneySchema,
      vestedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedSharesExercisable: v.pipe(
        v.number(),
        v.description(
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedValue: MoneySchema,
      vestingDate: v.pipe(
        v.string(),
        v.description(
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DerivedHolding' }),
)

export type DerivedHolding = v.InferOutput<typeof DerivedHoldingSchema>

export const DerivedHoldingsAccountSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      value: MoneySchema,
    }),
  ),
  v.metadata({ ref: 'DerivedHoldingsAccount' }),
)

export type DerivedHoldingsAccount = v.InferOutput<typeof DerivedHoldingsAccountSchema>

export const DerivedHoldingsSummarySchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.array(DerivedHoldingsAccountSchema),
        v.description(
          'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classificationType: v.pipe(
        v.string(),
        v.description(
          'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classificationValue: v.pipe(
        v.string(),
        v.description(
          'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holding: v.pipe(
        v.array(DerivedHoldingSchema),
        v.description(
          'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      value: MoneySchema,
    }),
  ),
  v.metadata({ ref: 'DerivedHoldingsSummary' }),
)

export type DerivedHoldingsSummary = v.InferOutput<typeof DerivedHoldingsSummarySchema>

export const DerivedHoldingsLinksSchema = v.pipe(
  v.partial(v.object({ holdings: v.pipe(v.string(), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'DerivedHoldingsLinks' }),
)

export type DerivedHoldingsLinks = v.InferOutput<typeof DerivedHoldingsLinksSchema>

export const DerivedHoldingSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      holdingSummary: v.pipe(v.array(DerivedHoldingsSummarySchema), v.metadata({ readOnly: true })),
      link: DerivedHoldingsLinksSchema,
    }),
  ),
  v.metadata({ ref: 'DerivedHoldingSummaryResponse' }),
)

export type DerivedHoldingSummaryResponse = v.InferOutput<
  typeof DerivedHoldingSummaryResponseSchema
>

export const DerivedNetworthHistoricalBalanceSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
      asOfDate: v.pipe(
        v.string(),
        v.description(
          'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      balance: MoneySchema,
      dataSourceType: v.pipe(
        v.picklist(['S', 'C', 'CF']),
        v.description(
          'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      date: v.pipe(
        v.string(),
        v.description(
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAsset: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DerivedNetworthHistoricalBalance' }),
)

export type DerivedNetworthHistoricalBalance = v.InferOutput<
  typeof DerivedNetworthHistoricalBalanceSchema
>

export const DerivedNetworthSchema = v.pipe(
  v.partial(
    v.object({
      asset: MoneySchema,
      date: v.pipe(
        v.string(),
        v.description(
          'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      historicalBalances: v.pipe(
        v.array(DerivedNetworthHistoricalBalanceSchema),
        v.description(
          'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      liability: MoneySchema,
      networth: MoneySchema,
    }),
  ),
  v.metadata({ ref: 'DerivedNetworth' }),
)

export type DerivedNetworth = v.InferOutput<typeof DerivedNetworthSchema>

export const DerivedNetworthResponseSchema = v.pipe(
  v.partial(
    v.object({ networth: v.pipe(v.array(DerivedNetworthSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'DerivedNetworthResponse' }),
)

export type DerivedNetworthResponse = v.InferOutput<typeof DerivedNetworthResponseSchema>

export const DerivedTransactionsSummarySchema = v.pipe(
  v.partial(
    v.object({
      categorySummary: v.pipe(
        v.array(DerivedCategorySummarySchema),
        v.description(
          'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryType: v.pipe(
        v.picklist(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE']),
        v.description(
          'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      creditTotal: MoneySchema,
      debitTotal: MoneySchema,
      links: DerivedTransactionsLinksSchema,
    }),
  ),
  v.metadata({ ref: 'DerivedTransactionsSummary' }),
)

export type DerivedTransactionsSummary = v.InferOutput<typeof DerivedTransactionsSummarySchema>

export const DerivedTransactionSummaryResponseSchema = v.pipe(
  v.partial(
    v.object({
      links: DerivedTransactionsLinksSchema,
      transactionSummary: v.pipe(
        v.array(DerivedTransactionsSummarySchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DerivedTransactionSummaryResponse' }),
)

export type DerivedTransactionSummaryResponse = v.InferOutput<
  typeof DerivedTransactionSummaryResponseSchema
>

export const DetailCategorySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DetailCategory' }),
)

export type DetailCategory = v.InferOutput<typeof DetailCategorySchema>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      accountID: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      docType: v.pipe(
        v.picklist(['STMT', 'TAX', 'EBILL']),
        v.description(
          'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      formType: v.pipe(
        v.string(),
        v.description(
          'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        v.string(),
        v.description(
          'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentDownloadSchema = v.pipe(
  v.partial(
    v.object({
      docContent: v.pipe(
        v.string(),
        v.description(
          'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'DocumentDownload' }),
)

export type DocumentDownload = v.InferOutput<typeof DocumentDownloadSchema>

export const DocumentDownloadResponseSchema = v.pipe(
  v.partial(
    v.object({ document: v.pipe(v.array(DocumentDownloadSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'DocumentDownloadResponse' }),
)

export type DocumentDownloadResponse = v.InferOutput<typeof DocumentDownloadResponseSchema>

export const DocumentResponseSchema = v.pipe(
  v.partial(
    v.object({ document: v.pipe(v.array(DocumentSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'DocumentResponse' }),
)

export type DocumentResponse = v.InferOutput<typeof DocumentResponseSchema>

export const EvaluateAccountAddressSchema = v.pipe(
  v.object({
    address1: v.optional(v.string()),
    address2: v.optional(v.string()),
    address3: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(v.string()),
    sourceType: v.optional(v.string()),
    state: v.optional(v.string()),
    street: v.string(),
    type: v.optional(
      v.picklist([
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
    zip: v.optional(v.string()),
  }),
  v.metadata({ ref: 'EvaluateAccountAddress' }),
)

export type EvaluateAccountAddress = v.InferOutput<typeof EvaluateAccountAddressSchema>

export const EvaluateAddressRequestSchema = v.pipe(
  v.object({ address: EvaluateAccountAddressSchema }),
  v.metadata({ ref: 'EvaluateAddressRequest' }),
)

export type EvaluateAddressRequest = v.InferOutput<typeof EvaluateAddressRequestSchema>

export const EvaluateAddressResponseSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.array(AccountAddressSchema), v.metadata({ readOnly: true })),
      isValidAddress: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'EvaluateAddressResponse' }),
)

export type EvaluateAddressResponse = v.InferOutput<typeof EvaluateAddressResponseSchema>

export const OptionSchema = v.pipe(
  v.partial(
    v.object({
      displayText: v.pipe(
        v.string(),
        v.description(
          'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      isSelected: v.pipe(
        v.boolean(),
        v.description(
          'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      optionValue: v.pipe(
        v.string(),
        v.description(
          'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Option' }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const FieldSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      image: v.pipe(
        v.string(),
        v.description(
          'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
      ),
      isOptional: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isValueProvided: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      maxLength: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      minLength: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      option: v.pipe(
        v.array(OptionSchema),
        v.description(
          'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      prefix: v.pipe(
        v.string(),
        v.description(
          'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      suffix: v.pipe(
        v.string(),
        v.description(
          'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['text', 'password', 'option', 'checkbox', 'radio', 'image']),
        v.description(
          'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      valueEditable: v.pipe(
        v.string(),
        v.description(
          'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FieldOperationSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.picklist(['amount', 'description']),
        v.description(
          'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
        ),
      ),
      operation: v.pipe(
        v.picklist([
          'numberEquals',
          'numberLessThan',
          'numberLessThanEquals',
          'numberGreaterThan',
          'numberGreaterThanEquals',
          'stringEquals',
          'stringContains',
        ]),
        v.description(
          'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
        ),
      ),
      value: v.pipe(
        v.partial(v.object({})),
        v.description(
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FieldOperation' }),
)

export type FieldOperation = v.InferOutput<typeof FieldOperationSchema>

export const HoldingSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accruedIncome: MoneySchema,
      accruedInterest: MoneySchema,
      assetClassification: v.pipe(
        v.array(AssetClassificationSchema),
        v.description(
          'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      contractQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      costBasis: MoneySchema,
      couponRate: v.pipe(
        v.number(),
        v.description(
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cusipNumber: v.pipe(
        v.string(),
        v.description(
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      enrichedDescription: v.pipe(
        v.string(),
        v.description(
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      exercisedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      expirationDate: v.pipe(
        v.string(),
        v.description(
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      grantDate: v.pipe(
        v.string(),
        v.description(
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holdingType: v.pipe(
        v.picklist([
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
        v.description(
          'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRate: v.pipe(
        v.number(),
        v.description(
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isShort: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      matchStatus: v.pipe(
        v.string(),
        v.description(
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      optionType: v.pipe(
        v.picklist(['put', 'call', 'unknown', 'other']),
        v.description(
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      price: MoneySchema,
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      quantity: v.pipe(
        v.number(),
        v.description(
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityStyle: v.pipe(
        v.string(),
        v.description(
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      securityType: v.pipe(
        v.string(),
        v.description(
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sedol: v.pipe(
        v.string(),
        v.description(
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      spread: MoneySchema,
      strikePrice: MoneySchema,
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      term: v.pipe(
        v.string(),
        v.description(
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedQuantity: v.pipe(
        v.number(),
        v.description(
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      unvestedValue: MoneySchema,
      value: MoneySchema,
      vestedQuantity: v.pipe(
        v.number(),
        v.description(
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedSharesExercisable: v.pipe(
        v.number(),
        v.description(
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      vestedValue: MoneySchema,
      vestingDate: v.pipe(
        v.string(),
        v.description(
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Holding' }),
)

export type Holding = v.InferOutput<typeof HoldingSchema>

export const HoldingAssetClassificationListResponseSchema = v.pipe(
  v.partial(
    v.object({
      assetClassificationList: v.pipe(
        v.array(AssetClassificationListSchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'HoldingAssetClassificationListResponse' }),
)

export type HoldingAssetClassificationListResponse = v.InferOutput<
  typeof HoldingAssetClassificationListResponseSchema
>

export const HoldingResponseSchema = v.pipe(
  v.partial(v.object({ holding: v.pipe(v.array(HoldingSchema), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'HoldingResponse' }),
)

export type HoldingResponse = v.InferOutput<typeof HoldingResponseSchema>

export const StockExchangeDetailSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.string(),
        v.description(
          'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      exchangeCode: v.pipe(
        v.string(),
        v.description(
          'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description(
          'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'StockExchangeDetail' }),
)

export type StockExchangeDetail = v.InferOutput<typeof StockExchangeDetailSchema>

export const SecuritySchema = v.pipe(
  v.partial(
    v.object({
      accrualMethod: v.pipe(
        v.string(),
        v.description(
          'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      agencyFactor: v.pipe(
        v.number(),
        v.description(
          'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      callDate: v.pipe(
        v.string(),
        v.description(
          'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      callPrice: v.pipe(
        v.number(),
        v.description(
          'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cdscFundFlag: v.pipe(
        v.boolean(),
        v.description(
          'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      closedFlag: v.pipe(
        v.boolean(),
        v.description(
          '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cusip: v.pipe(
        v.string(),
        v.description(
          'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      federalTaxable: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      firmEligible: v.pipe(
        v.string(),
        v.description(
          '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      firstCouponDate: v.pipe(
        v.string(),
        v.description(
          'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      frequency: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fundFamily: v.pipe(
        v.string(),
        v.description(
          'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      gicsSector: v.pipe(
        v.string(),
        v.description(
          'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      incomeCurrency: v.pipe(
        v.string(),
        v.description(
          'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestRate: v.pipe(
        v.number(),
        v.description(
          "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      isDummySecurity: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isEnvestnetDummySecurity: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isSyntheticSecurity: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      issueDate: v.pipe(
        v.string(),
        v.description(
          'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      issueTypeMultiplier: v.pipe(
        v.number(),
        v.description(
          'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastCouponDate: v.pipe(
        v.string(),
        v.description(
          'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastModifiedDate: v.pipe(
        v.string(),
        v.description(
          'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      maturityDate: v.pipe(
        v.string(),
        v.description(
          'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      minimumPurchase: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      moodyRating: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sAndPRating: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sector: v.pipe(
        v.string(),
        v.description(
          'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sedol: v.pipe(
        v.string(),
        v.description(
          'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      shareClass: v.pipe(
        v.string(),
        v.description(
          'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      stateTaxable: v.pipe(
        v.boolean(),
        v.description(
          'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      stockExchangeDetails: v.pipe(
        v.array(StockExchangeDetailSchema),
        v.description(
          'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      style: v.pipe(
        v.string(),
        v.description(
          'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      subSector: v.pipe(
        v.string(),
        v.description(
          'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      tradeCurrencyCode: v.pipe(
        v.string(),
        v.description(
          'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Security' }),
)

export type Security = v.InferOutput<typeof SecuritySchema>

export const SecurityHoldingSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.metadata({ readOnly: true })), security: SecuritySchema }),
  ),
  v.metadata({ ref: 'SecurityHolding' }),
)

export type SecurityHolding = v.InferOutput<typeof SecurityHoldingSchema>

export const HoldingSecuritiesResponseSchema = v.pipe(
  v.partial(
    v.object({ holding: v.pipe(v.array(SecurityHoldingSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'HoldingSecuritiesResponse' }),
)

export type HoldingSecuritiesResponse = v.InferOutput<typeof HoldingSecuritiesResponseSchema>

export const HoldingTypeListResponseSchema = v.pipe(
  v.partial(
    v.object({
      holdingType: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'HoldingTypeListResponse' }),
)

export type HoldingTypeListResponse = v.InferOutput<typeof HoldingTypeListResponseSchema>

export const RowSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.array(FieldSchema),
        v.description(
          'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      fieldRowChoice: v.pipe(
        v.string(),
        v.description(
          'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      form: v.pipe(
        v.string(),
        v.description(
          'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Row' }),
)

export type Row = v.InferOutput<typeof RowSchema>

export const LoginFormSchema = v.pipe(
  v.partial(
    v.object({
      forgetPasswordURL: v.pipe(
        v.string(),
        v.description(
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      formType: v.pipe(
        v.picklist(['login', 'questionAndAnswer', 'token', 'image']),
        v.description(
          'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        ),
      ),
      help: v.pipe(
        v.string(),
        v.description(
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
      loginHelp: v.pipe(
        v.string(),
        v.description(
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      mfaInfoText: v.pipe(
        v.string(),
        v.description(
          "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      mfaInfoTitle: v.pipe(
        v.string(),
        v.description(
          'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      mfaTimeout: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      row: v.pipe(
        v.array(RowSchema),
        v.description(
          'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LoginForm' }),
)

export type LoginForm = v.InferOutput<typeof LoginFormSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        v.array(AccountAddressSchema),
        v.description(
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(
        v.array(EmailSchema),
        v.description(
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      gender: v.pipe(
        v.string(),
        v.description(
          'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      identifier: v.pipe(
        v.array(IdentifierSchema),
        v.description(
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: NameSchema,
      phoneNumber: v.pipe(
        v.array(PhoneNumberSchema),
        v.description(
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ProviderAccountPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      isAutoRefreshEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
        ),
      ),
      isDataExtractsEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
        ),
      ),
      linkedProviderAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderAccountPreferences' }),
)

export type ProviderAccountPreferences = v.InferOutput<typeof ProviderAccountPreferencesSchema>

export const ProviderAccountSchema = v.pipe(
  v.partial(
    v.object({
      aggregationSource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      consentId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      oauthMigrationStatus: v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      preferences: ProviderAccountPreferencesSchema,
      providerId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist([
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ]),
        v.description(
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderAccount' }),
)

export type ProviderAccount = v.InferOutput<typeof ProviderAccountSchema>

export const ProviderAccountDetailSchema = v.pipe(
  v.object({
    aggregationSource: v.optional(
      v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    consentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      ),
    ),
    createdDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    dataset: v.optional(
      v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    isManual: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    lastUpdated: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    loginForm: v.optional(
      v.pipe(
        v.array(LoginFormSchema),
        v.description(
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    oauthMigrationStatus: v.optional(
      v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    preferences: v.optional(ProviderAccountPreferencesSchema),
    providerId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    requestId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ]),
        v.description(
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'ProviderAccountDetail' }),
)

export type ProviderAccountDetail = v.InferOutput<typeof ProviderAccountDetailSchema>

export const ProviderAccountDetailResponseSchema = v.pipe(
  v.partial(
    v.object({
      providerAccount: v.pipe(v.array(ProviderAccountDetailSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'ProviderAccountDetailResponse' }),
)

export type ProviderAccountDetailResponse = v.InferOutput<
  typeof ProviderAccountDetailResponseSchema
>

export const ProviderAccountPreferencesRequestSchema = v.pipe(
  v.partial(v.object({ preferences: ProviderAccountPreferencesSchema })),
  v.metadata({ ref: 'ProviderAccountPreferencesRequest' }),
)

export type ProviderAccountPreferencesRequest = v.InferOutput<
  typeof ProviderAccountPreferencesRequestSchema
>

export const ProviderAccountProfileSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      profile: v.pipe(
        v.array(ProfileSchema),
        v.description(
          'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderAccountProfile' }),
)

export type ProviderAccountProfile = v.InferOutput<typeof ProviderAccountProfileSchema>

export const ProvidersDatasetSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.pipe(
        v.array(AttributeSchema),
        v.description(
          'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
      ),
      name: v.pipe(
        v.picklist(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']),
        v.description(
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProvidersDataset' }),
)

export type ProvidersDataset = v.InferOutput<typeof ProvidersDatasetSchema>

export const ProviderAccountRequestSchema = v.pipe(
  v.object({
    aggregationSource: v.optional(v.picklist(['SYSTEM', 'USER'])),
    consentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
        ),
      ),
    ),
    dataset: v.optional(v.array(ProvidersDatasetSchema)),
    datasetName: v.optional(
      v.array(v.picklist(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'])),
    ),
    field: v.array(FieldSchema),
    preferences: v.optional(ProviderAccountPreferencesSchema),
  }),
  v.metadata({ ref: 'ProviderAccountRequest' }),
)

export type ProviderAccountRequest = v.InferOutput<typeof ProviderAccountRequestSchema>

export const ProviderAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      providerAccount: v.pipe(v.array(ProviderAccountSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'ProviderAccountResponse' }),
)

export type ProviderAccountResponse = v.InferOutput<typeof ProviderAccountResponseSchema>

export const ProviderAccountUserProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      providerAccount: v.pipe(
        v.array(ProviderAccountProfileSchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderAccountUserProfileResponse' }),
)

export type ProviderAccountUserProfileResponse = v.InferOutput<
  typeof ProviderAccountUserProfileResponseSchema
>

export const ProviderDetailSchema = v.pipe(
  v.partial(
    v.object({
      PRIORITY: v.pipe(
        v.picklist(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL']),
        v.description(
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountType: v.pipe(
        v.array(v.picklist(['CURRENT', 'BROKERAGE_CASH'])),
        v.description(
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      associatedProviderIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      authParameter: v.pipe(
        v.array(v.picklist(['authorizationCode', 'idToken', 'authResponse'])),
        v.description(
          'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      authType: v.pipe(
        v.picklist(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS']),
        v.description(
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      baseUrl: v.pipe(
        v.string(),
        v.description(
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      capability: v.pipe(
        v.array(CapabilitySchema),
        v.description(
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        ),
        v.metadata({ readOnly: true }),
      ),
      countryISOCode: v.pipe(
        v.string(),
        v.description(
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(ProvidersDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      favicon: v.pipe(
        v.string(),
        v.description(
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      help: v.pipe(
        v.string(),
        v.description(
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAddedByUser: v.pipe(
        v.string(),
        v.description(
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAutoRefreshEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isConsentRequired: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      languageISOCode: v.pipe(
        v.string(),
        v.description(
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      lastModified: v.pipe(
        v.string(),
        v.description(
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginForm: v.pipe(
        v.array(LoginFormSchema),
        v.description(
          'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginUrl: v.pipe(
        v.string(),
        v.description(
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      logo: v.pipe(
        v.string(),
        v.description(
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      primaryLanguageISOCode: v.pipe(
        v.string(),
        v.description(
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['Supported', 'Beta', 'Unsupported']),
        v.description(
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ProviderDetail' }),
)

export type ProviderDetail = v.InferOutput<typeof ProviderDetailSchema>

export const ProviderDetailResponseSchema = v.pipe(
  v.partial(
    v.object({ provider: v.pipe(v.array(ProviderDetailSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'ProviderDetailResponse' }),
)

export type ProviderDetailResponse = v.InferOutput<typeof ProviderDetailResponseSchema>

export const ProvidersSchema = v.pipe(
  v.partial(
    v.object({
      PRIORITY: v.pipe(
        v.picklist(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL']),
        v.description(
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountType: v.pipe(
        v.array(v.picklist(['CURRENT', 'BROKERAGE_CASH'])),
        v.description(
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      associatedProviderIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      authParameter: v.pipe(
        v.array(v.picklist(['authorizationCode', 'idToken', 'authResponse'])),
        v.description(
          'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      authType: v.pipe(
        v.picklist(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS']),
        v.description(
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      baseUrl: v.pipe(
        v.string(),
        v.description(
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      capability: v.pipe(
        v.array(CapabilitySchema),
        v.description(
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        ),
        v.metadata({ readOnly: true }),
      ),
      countryISOCode: v.pipe(
        v.string(),
        v.description(
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(ProvidersDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      favicon: v.pipe(
        v.string(),
        v.description(
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      forgetPasswordUrl: v.pipe(
        v.string(),
        v.description(
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      help: v.pipe(
        v.string(),
        v.description(
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAddedByUser: v.pipe(
        v.string(),
        v.description(
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isAutoRefreshEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isConsentRequired: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      languageISOCode: v.pipe(
        v.string(),
        v.description(
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      lastModified: v.pipe(
        v.string(),
        v.description(
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginHelp: v.pipe(
        v.string(),
        v.description(
          'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginUrl: v.pipe(
        v.string(),
        v.description(
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        ),
        v.metadata({ readOnly: true }),
      ),
      logo: v.pipe(
        v.string(),
        v.description(
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      primaryLanguageISOCode: v.pipe(
        v.string(),
        v.description(
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['Supported', 'Beta', 'Unsupported']),
        v.description(
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Providers' }),
)

export type Providers = v.InferOutput<typeof ProvidersSchema>

export const ProviderResponseSchema = v.pipe(
  v.partial(
    v.object({ provider: v.pipe(v.array(ProvidersSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'ProviderResponse' }),
)

export type ProviderResponse = v.InferOutput<typeof ProviderResponseSchema>

export const TotalCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TotalCount' }),
)

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const ProvidersCountSchema = v.pipe(
  v.partial(v.object({ TOTAL: TotalCountSchema })),
  v.metadata({ ref: 'ProvidersCount' }),
)

export type ProvidersCount = v.InferOutput<typeof ProvidersCountSchema>

export const ProvidersCountResponseSchema = v.pipe(
  v.partial(v.object({ provider: ProvidersCountSchema })),
  v.metadata({ ref: 'ProvidersCountResponse' }),
)

export type ProvidersCountResponse = v.InferOutput<typeof ProvidersCountResponseSchema>

export const RuleClauseSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.picklist(['amount', 'description']),
        v.description(
          'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fieldValue: v.pipe(
        v.string(),
        v.description(
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      operation: v.pipe(
        v.picklist([
          'numberEquals',
          'numberLessThan',
          'numberLessThanEquals',
          'numberGreaterThan',
          'numberGreaterThanEquals',
          'stringEquals',
          'stringContains',
        ]),
        v.description(
          'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      ruleClauseId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      userDefinedRuleId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'RuleClause' }),
)

export type RuleClause = v.InferOutput<typeof RuleClauseSchema>

export const StatementSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      amountDue: MoneySchema,
      apr: v.pipe(
        v.number(),
        v.description(
          'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      billingPeriodEnd: v.pipe(
        v.string(),
        v.description(
          'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      billingPeriodStart: v.pipe(
        v.string(),
        v.description(
          'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      cashAdvance: MoneySchema,
      cashApr: v.pipe(
        v.number(),
        v.description(
          'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dueDate: v.pipe(
        v.string(),
        v.description(
          'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interestAmount: MoneySchema,
      isLatest: v.pipe(
        v.boolean(),
        v.description(
          'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastPaymentAmount: MoneySchema,
      lastPaymentDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loanBalance: MoneySchema,
      minimumPayment: MoneySchema,
      newCharges: MoneySchema,
      principalAmount: MoneySchema,
      statementDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Statement' }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const StatementResponseSchema = v.pipe(
  v.partial(
    v.object({ statement: v.pipe(v.array(StatementSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'StatementResponse' }),
)

export type StatementResponse = v.InferOutput<typeof StatementResponseSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      CONTAINER: v.pipe(
        v.picklist([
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
        v.description(
          "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
        ),
        v.metadata({ readOnly: true }),
      ),
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      amount: MoneySchema,
      baseType: v.pipe(
        v.picklist(['CREDIT', 'DEBIT']),
        v.description(
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      category: v.pipe(
        v.string(),
        v.description(
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categorySource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      categoryType: v.pipe(
        v.picklist(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE']),
        v.description(
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      checkNumber: v.pipe(
        v.string(),
        v.description(
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      commission: MoneySchema,
      createdDate: v.pipe(v.string(), v.metadata({ readOnly: true })),
      cusipNumber: v.pipe(
        v.string(),
        v.description(
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      date: v.pipe(
        v.string(),
        v.description(
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: DescriptionSchema,
      detailCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      highLevelCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      holdingDescription: v.pipe(
        v.string(),
        v.description(
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      interest: MoneySchema,
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(v.string(), v.metadata({ readOnly: true })),
      memo: v.pipe(
        v.string(),
        v.description(
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      merchant: MerchantSchema,
      parentCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      postDate: v.pipe(
        v.string(),
        v.description(
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      price: MoneySchema,
      principal: MoneySchema,
      quantity: v.pipe(
        v.number(),
        v.description(
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      runningBalance: MoneySchema,
      sedol: v.pipe(
        v.string(),
        v.description(
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      settleDate: v.pipe(
        v.string(),
        v.description(
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description(
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceType: v.pipe(
        v.picklist(['AGGREGATED', 'MANUAL']),
        v.description(
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED']),
        v.description(
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      subType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      transactionDate: v.pipe(
        v.string(),
        v.description(
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      valoren: v.pipe(
        v.string(),
        v.description(
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionCategorizationRuleSchema = v.pipe(
  v.partial(
    v.object({
      categoryLevelId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      memId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      ruleClauses: v.pipe(
        v.array(RuleClauseSchema),
        v.description(
          'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      rulePriority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      transactionCategorisationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      userDefinedRuleId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionCategorizationRule' }),
)

export type TransactionCategorizationRule = v.InferOutput<
  typeof TransactionCategorizationRuleSchema
>

export const TransactionCategorizationRuleInfoSchema = v.pipe(
  v.object({
    categoryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    ruleClause: v.array(FieldOperationSchema),
    source: v.optional(v.picklist(['SYSTEM', 'USER'])),
  }),
  v.metadata({ ref: 'TransactionCategorizationRuleInfo' }),
)

export type TransactionCategorizationRuleInfo = v.InferOutput<
  typeof TransactionCategorizationRuleInfoSchema
>

export const TransactionCategorizationRuleRequestSchema = v.pipe(
  v.object({ rule: TransactionCategorizationRuleInfoSchema }),
  v.metadata({ ref: 'TransactionCategorizationRuleRequest' }),
)

export type TransactionCategorizationRuleRequest = v.InferOutput<
  typeof TransactionCategorizationRuleRequestSchema
>

export const TransactionCategorizationRuleResponseSchema = v.pipe(
  v.partial(
    v.object({
      txnRules: v.pipe(
        v.array(TransactionCategorizationRuleSchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionCategorizationRuleResponse' }),
)

export type TransactionCategorizationRuleResponse = v.InferOutput<
  typeof TransactionCategorizationRuleResponseSchema
>

export const TransactionCategorySchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.string(),
        v.description(
          'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      classification: v.pipe(
        v.picklist(['PERSONAL', 'BUSINESS']),
        v.description(
          'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      defaultCategoryName: v.pipe(
        v.string(),
        v.description(
          'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      defaultHighLevelCategoryName: v.pipe(
        v.string(),
        v.description(
          'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      detailCategory: v.pipe(
        v.array(DetailCategorySchema),
        v.description(
          'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      highLevelCategoryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      highLevelCategoryName: v.pipe(
        v.string(),
        v.description(
          'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE']),
        v.description(
          'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionCategory' }),
)

export type TransactionCategory = v.InferOutput<typeof TransactionCategorySchema>

export const TransactionCategoryRequestSchema = v.pipe(
  v.object({
    categoryName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
    parentCategoryId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    source: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'TransactionCategoryRequest' }),
)

export type TransactionCategoryRequest = v.InferOutput<typeof TransactionCategoryRequestSchema>

export const TransactionCategoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      transactionCategory: v.pipe(
        v.array(TransactionCategorySchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionCategoryResponse' }),
)

export type TransactionCategoryResponse = v.InferOutput<typeof TransactionCategoryResponseSchema>

export const TransactionTotalSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'TransactionTotal' }),
)

export type TransactionTotal = v.InferOutput<typeof TransactionTotalSchema>

export const TransactionCountSchema = v.pipe(
  v.partial(v.object({ TOTAL: TransactionTotalSchema })),
  v.metadata({ ref: 'TransactionCount' }),
)

export type TransactionCount = v.InferOutput<typeof TransactionCountSchema>

export const TransactionCountResponseSchema = v.pipe(
  v.partial(v.object({ transaction: TransactionCountSchema })),
  v.metadata({ ref: 'TransactionCountResponse' }),
)

export type TransactionCountResponse = v.InferOutput<typeof TransactionCountResponseSchema>

export const UpdateTransactionSchema = v.pipe(
  v.object({
    categoryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    categorySource: v.picklist(['SYSTEM', 'USER']),
    container: v.picklist([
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
    description: v.optional(DescriptionSchema),
    memo: v.optional(v.string()),
  }),
  v.metadata({ ref: 'UpdateTransaction' }),
)

export type UpdateTransaction = v.InferOutput<typeof UpdateTransactionSchema>

export const TransactionRequestSchema = v.pipe(
  v.object({ transaction: UpdateTransactionSchema }),
  v.metadata({ ref: 'TransactionRequest' }),
)

export type TransactionRequest = v.InferOutput<typeof TransactionRequestSchema>

export const TransactionResponseSchema = v.pipe(
  v.partial(
    v.object({ transaction: v.pipe(v.array(TransactionSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'TransactionResponse' }),
)

export type TransactionResponse = v.InferOutput<typeof TransactionResponseSchema>

export const UpdateAccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      accountNumber: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]+$/),
        v.minCodePoints(0),
        v.maxCodePoints(100),
      ),
      accountStatus: v.picklist(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED']),
      address: AccountAddressSchema,
      amountDue: MoneySchema,
      balance: MoneySchema,
      container: v.picklist([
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
      dueDate: v.string(),
      frequency: v.picklist([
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
      homeValue: MoneySchema,
      includeInNetWorth: v.string(),
      isEbillEnrolled: v.string(),
      memo: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
      nickname: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountInfo' }),
)

export type UpdateAccountInfo = v.InferOutput<typeof UpdateAccountInfoSchema>

export const UpdateAccountRequestSchema = v.pipe(
  v.object({ account: UpdateAccountInfoSchema }),
  v.metadata({ ref: 'UpdateAccountRequest' }),
)

export type UpdateAccountRequest = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UpdateCategoryRequestSchema = v.pipe(
  v.object({
    categoryName: v.optional(v.string()),
    highLevelCategoryName: v.optional(v.string()),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
    source: v.picklist(['SYSTEM', 'USER']),
  }),
  v.metadata({ ref: 'UpdateCategoryRequest' }),
)

export type UpdateCategoryRequest = v.InferOutput<typeof UpdateCategoryRequestSchema>

export const UpdateCobrandNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateCobrandNotificationEvent' }),
)

export type UpdateCobrandNotificationEvent = v.InferOutput<
  typeof UpdateCobrandNotificationEventSchema
>

export const UpdateCobrandNotificationEventRequestSchema = v.pipe(
  v.object({ event: UpdateCobrandNotificationEventSchema }),
  v.metadata({ ref: 'UpdateCobrandNotificationEventRequest' }),
)

export type UpdateCobrandNotificationEventRequest = v.InferOutput<
  typeof UpdateCobrandNotificationEventRequestSchema
>

export const UpdateConfigsNotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateConfigsNotificationEvent' }),
)

export type UpdateConfigsNotificationEvent = v.InferOutput<
  typeof UpdateConfigsNotificationEventSchema
>

export const UpdateConfigsNotificationEventRequestSchema = v.pipe(
  v.object({ event: UpdateConfigsNotificationEventSchema }),
  v.metadata({ ref: 'UpdateConfigsNotificationEventRequest' }),
)

export type UpdateConfigsNotificationEventRequest = v.InferOutput<
  typeof UpdateConfigsNotificationEventRequestSchema
>

export const UserAddressSchema = v.pipe(
  v.partial(
    v.object({
      address1: v.string(),
      address2: v.string(),
      address3: v.string(),
      city: v.string(),
      country: v.string(),
      state: v.string(),
      zip: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserAddress' }),
)

export type UserAddress = v.InferOutput<typeof UserAddressSchema>

export const UserRequestPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.picklist([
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
        v.description(
          'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
        ),
      ),
      dateFormat: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
        ),
      ),
      locale: v.pipe(
        v.picklist(['en_US', 'en_ES', 'fr_CA', 'zh_CN']),
        v.description(
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        ),
      ),
      timeZone: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UserRequestPreferences' }),
)

export type UserRequestPreferences = v.InferOutput<typeof UserRequestPreferencesSchema>

export const UpdateUserRegistrationSchema = v.pipe(
  v.partial(
    v.object({
      address: UserAddressSchema,
      email: v.string(),
      name: NameSchema,
      preferences: UserRequestPreferencesSchema,
      segmentName: v.string(),
    }),
  ),
  v.metadata({ ref: 'UpdateUserRegistration' }),
)

export type UpdateUserRegistration = v.InferOutput<typeof UpdateUserRegistrationSchema>

export const UpdateUserRequestSchema = v.pipe(
  v.object({ user: UpdateUserRegistrationSchema }),
  v.metadata({ ref: 'UpdateUserRequest' }),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const VerificationBankTransferCodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
        ),
      ),
      type: v.pipe(
        v.picklist(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE']),
        v.description(
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VerificationBankTransferCode' }),
)

export type VerificationBankTransferCode = v.InferOutput<typeof VerificationBankTransferCodeSchema>

export const VerificationAccountSchema = v.pipe(
  v.object({
    accountName: v.optional(v.string()),
    accountNumber: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(17)),
    accountType: v.picklist(['SAVINGS', 'CHECKING']),
    bankTransferCode: VerificationBankTransferCodeSchema,
  }),
  v.metadata({ ref: 'VerificationAccount' }),
)

export type VerificationAccount = v.InferOutput<typeof VerificationAccountSchema>

export const VerificationTransactionSchema = v.pipe(
  v.object({ amount: MoneySchema, baseType: v.picklist(['CREDIT', 'DEBIT']) }),
  v.metadata({ ref: 'VerificationTransaction' }),
)

export type VerificationTransaction = v.InferOutput<typeof VerificationTransactionSchema>

export const UpdateVerificationSchema = v.pipe(
  v.object({
    account: v.optional(VerificationAccountSchema),
    accountId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
    ),
    providerAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.picklist([
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ]),
        v.description(
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    transaction: v.array(VerificationTransactionSchema),
    verificationDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    verificationId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    verificationStatus: v.optional(
      v.pipe(
        v.picklist(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']),
        v.description(
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    verificationType: v.optional(
      v.pipe(
        v.picklist(['MATCHING', 'CHALLENGE_DEPOSIT']),
        v.description(
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateVerification' }),
)

export type UpdateVerification = v.InferOutput<typeof UpdateVerificationSchema>

export const UpdateVerificationRequestSchema = v.pipe(
  v.partial(v.object({ verification: UpdateVerificationSchema })),
  v.metadata({ ref: 'UpdateVerificationRequest' }),
)

export type UpdateVerificationRequest = v.InferOutput<typeof UpdateVerificationRequestSchema>

export const UpdatedProviderAccountSchema = v.pipe(
  v.partial(
    v.object({
      aggregationSource: v.pipe(
        v.picklist(['SYSTEM', 'USER']),
        v.description(
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      createdDate: v.pipe(
        v.string(),
        v.description(
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.array(AccountDatasetSchema),
        v.description(
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      isManual: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastUpdated: v.pipe(
        v.string(),
        v.description(
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginForm: v.pipe(
        v.array(LoginFormSchema),
        v.description(
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      oauthMigrationStatus: v.pipe(
        v.picklist(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED']),
        v.description(
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.picklist([
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ]),
        v.description(
          'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdatedProviderAccount' }),
)

export type UpdatedProviderAccount = v.InferOutput<typeof UpdatedProviderAccountSchema>

export const UpdatedProviderAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      providerAccount: v.pipe(
        v.array(UpdatedProviderAccountSchema),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdatedProviderAccountResponse' }),
)

export type UpdatedProviderAccountResponse = v.InferOutput<
  typeof UpdatedProviderAccountResponseSchema
>

export const UserResponsePreferencesSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.picklist([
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
        v.description(
          'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
        ),
      ),
      dateFormat: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
        ),
      ),
      locale: v.pipe(
        v.picklist(['en_US', 'en_ES', 'fr_CA', 'zh_CN']),
        v.description(
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        ),
      ),
      timeZone: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2147483647)),
        v.description(
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UserResponsePreferences' }),
)

export type UserResponsePreferences = v.InferOutput<typeof UserResponsePreferencesSchema>

export const UserSessionSchema = v.pipe(
  v.partial(
    v.object({
      userSession: v.pipe(
        v.string(),
        v.description(
          'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserSession' }),
)

export type UserSession = v.InferOutput<typeof UserSessionSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginName: v.pipe(
        v.string(),
        v.description(
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: NameSchema,
      preferences: UserResponsePreferencesSchema,
      roleType: v.literal('INDIVIDUAL'),
      session: UserSessionSchema,
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserAccessTokenSchema = v.pipe(
  v.partial(v.object({ accessTokens: v.array(AccessTokensSchema) })),
  v.metadata({ ref: 'UserAccessToken' }),
)

export type UserAccessToken = v.InferOutput<typeof UserAccessTokenSchema>

export const UserAccessTokensResponseSchema = v.pipe(
  v.partial(v.object({ user: UserAccessTokenSchema })),
  v.metadata({ ref: 'UserAccessTokensResponse' }),
)

export type UserAccessTokensResponse = v.InferOutput<typeof UserAccessTokensResponseSchema>

export const UserDetailSchema = v.pipe(
  v.partial(
    v.object({
      address: UserAddressSchema,
      email: v.pipe(
        v.string(),
        v.description(
          'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      loginName: v.pipe(
        v.string(),
        v.description(
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: NameSchema,
      preferences: UserResponsePreferencesSchema,
      roleType: v.literal('INDIVIDUAL'),
      segmentName: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserDetail' }),
)

export type UserDetail = v.InferOutput<typeof UserDetailSchema>

export const UserDetailResponseSchema = v.pipe(
  v.partial(v.object({ user: UserDetailSchema })),
  v.metadata({ ref: 'UserDetailResponse' }),
)

export type UserDetailResponse = v.InferOutput<typeof UserDetailResponseSchema>

export const UserRegistrationSchema = v.pipe(
  v.object({
    address: v.optional(UserAddressSchema),
    email: v.optional(v.string()),
    loginName: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(150)),
    name: v.optional(NameSchema),
    preferences: v.optional(UserRequestPreferencesSchema),
    segmentName: v.optional(v.string()),
  }),
  v.metadata({ ref: 'UserRegistration' }),
)

export type UserRegistration = v.InferOutput<typeof UserRegistrationSchema>

export const UserRequestSchema = v.pipe(
  v.object({ user: UserRegistrationSchema }),
  v.metadata({ ref: 'UserRequest' }),
)

export type UserRequest = v.InferOutput<typeof UserRequestSchema>

export const UserResponseSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const VerificationSchema = v.pipe(
  v.partial(
    v.object({
      account: VerificationAccountSchema,
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
      reason: v.pipe(
        v.picklist([
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ]),
        v.description(
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationDate: v.pipe(
        v.string(),
        v.description(
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationStatus: v.pipe(
        v.picklist(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']),
        v.description(
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationType: v.pipe(
        v.picklist(['MATCHING', 'CHALLENGE_DEPOSIT']),
        v.description(
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Verification' }),
)

export type Verification = v.InferOutput<typeof VerificationSchema>

export const VerificationRequestSchema = v.pipe(
  v.object({ verification: VerificationSchema }),
  v.metadata({ ref: 'VerificationRequest' }),
)

export type VerificationRequest = v.InferOutput<typeof VerificationRequestSchema>

export const VerificationResponseSchema = v.pipe(
  v.partial(
    v.object({ verification: v.pipe(v.array(VerificationSchema), v.metadata({ readOnly: true })) }),
  ),
  v.metadata({ ref: 'VerificationResponse' }),
)

export type VerificationResponse = v.InferOutput<typeof VerificationResponseSchema>

export const VerificationStatusSchema = v.pipe(
  v.partial(
    v.object({
      account: VerificationAccountSchema,
      accountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
      ),
      reason: v.pipe(
        v.picklist([
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ]),
        v.description(
          'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      remainingAttempts: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationDate: v.pipe(
        v.string(),
        v.description(
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationStatus: v.pipe(
        v.picklist(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED']),
        v.description(
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
        v.metadata({ readOnly: true }),
      ),
      verificationType: v.pipe(
        v.picklist(['MATCHING', 'CHALLENGE_DEPOSIT']),
        v.description(
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VerificationStatus' }),
)

export type VerificationStatus = v.InferOutput<typeof VerificationStatusSchema>

export const VerificationStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      verification: v.pipe(v.array(VerificationStatusSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'VerificationStatusResponse' }),
)

export type VerificationStatusResponse = v.InferOutput<typeof VerificationStatusResponseSchema>

export const VerifiedAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      bankTransferCode: v.pipe(
        v.array(BankTransferCodeSchema),
        v.description(
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
        ),
        v.metadata({ readOnly: true }),
      ),
      fullAccountNumber: v.string(),
      holder: v.array(AccountHolderSchema),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      providerAccountId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
      providerName: v.pipe(
        v.string(),
        v.description(
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'VerifiedAccount' }),
)

export type VerifiedAccount = v.InferOutput<typeof VerifiedAccountSchema>

export const VerifyTransactionCriteriaSchema = v.pipe(
  v.object({
    amount: v.number(),
    baseType: v.optional(
      v.pipe(
        v.picklist(['CREDIT', 'DEBIT']),
        v.description(
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        ),
      ),
    ),
    date: v.string(),
    dateVariance: v.optional(v.string()),
    keyword: v.optional(v.string()),
    matched: v.optional(
      v.pipe(
        v.picklist(['COMPLETE', 'NONE']),
        v.description(
          'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    verifiedTransaction: v.optional(
      v.pipe(v.array(TransactionSchema), v.metadata({ readOnly: true })),
    ),
  }),
  v.metadata({ ref: 'VerifyTransactionCriteria' }),
)

export type VerifyTransactionCriteria = v.InferOutput<typeof VerifyTransactionCriteriaSchema>

export const VerifyAccountSchema = v.pipe(
  v.partial(
    v.object({
      account: v.array(VerifiedAccountSchema),
      transactionCriteria: v.array(VerifyTransactionCriteriaSchema),
    }),
  ),
  v.metadata({ ref: 'VerifyAccount' }),
)

export type VerifyAccount = v.InferOutput<typeof VerifyAccountSchema>

export const VerifyAccountRequestSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    container: v.optional(
      v.picklist([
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
    transactionCriteria: v.array(VerifyTransactionCriteriaSchema),
  }),
  v.metadata({ ref: 'VerifyAccountRequest' }),
)

export type VerifyAccountRequest = v.InferOutput<typeof VerifyAccountRequestSchema>

export const VerifyAccountResponseSchema = v.pipe(
  v.partial(v.object({ verifyAccount: VerifyAccountSchema })),
  v.metadata({ ref: 'VerifyAccountResponse' }),
)

export type VerifyAccountResponse = v.InferOutput<typeof VerifyAccountResponseSchema>

export const YodleeErrorSchema = v.pipe(
  v.partial(
    v.object({ errorCode: v.string(), errorMessage: v.string(), referenceCode: v.string() }),
  ),
  v.metadata({ ref: 'YodleeError' }),
)

export type YodleeError = v.InferOutput<typeof YodleeErrorSchema>
