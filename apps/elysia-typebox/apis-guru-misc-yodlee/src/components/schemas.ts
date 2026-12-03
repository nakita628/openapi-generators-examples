import { t } from 'elysia'

export const AccessTokensSchema = t.Object(
  {
    appId: t.Optional(
      t.String({
        description:
          'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
  },
  { title: 'AccessTokens' },
)

export const MoneySchema = t.Object(
  {
    amount: t.Number({ format: 'double' }),
    currency: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { title: 'Money' },
)

export const AccountAddressSchema = t.Object(
  {
    address1: t.Optional(t.String()),
    address2: t.Optional(t.String()),
    address3: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    sourceType: t.Optional(t.String()),
    state: t.Optional(t.String()),
    street: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    zip: t.Optional(t.String()),
  },
  { title: 'AccountAddress' },
)

export const AutoRefreshSchema = t.Object(
  {
    additionalStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'SCHEDULED',
          'TEMP_ERROR',
          'SITE_BLOCKING',
          'SITE_NOT_SUPPORTED',
          'REAL_TIME_MFA_REQUIRED',
          'USER_ACTION_REQUIRED',
          'UNSUBSCRIBED',
          'MANUAL_ACCOUNT',
        ],
        {
          description:
            'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    asOfDate: t.ReadonlyOptional(
      t.String({
        description:
          'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'AutoRefresh' },
)

export const BankTransferCodeSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE'], {
        description:
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
  },
  { title: 'BankTransferCode' },
)

export const CoverageAmountSchema = t.Object(
  {
    cover: t.Optional(MoneySchema),
    limitType: t.ReadonlyOptional(
      t.UnionEnum(['IN_NETWORK', 'OUT_NETWORK'], {
        description:
          'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    met: t.Optional(MoneySchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DEDUCTIBLE',
          'OUT_OF_POCKET',
          'ANNUAL_BENEFIT',
          'MAX_BENEFIT',
          'COVERAGE_AMOUNT',
          'MONTHLY_BENEFIT',
          'OTHER',
        ],
        {
          description:
            'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    unitType: t.ReadonlyOptional(
      t.UnionEnum(['PER_FAMILY', 'PER_MEMBER'], {
        description:
          'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'CoverageAmount' },
)

export const CoverageSchema = t.Object(
  {
    amount: t.ReadonlyOptional(
      t.Array(CoverageAmountSchema, {
        description:
          'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    endDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    planType: t.ReadonlyOptional(
      t.UnionEnum(['PPO', 'HMO', 'UNKNOWN'], {
        description:
          'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    startDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'Coverage' },
)

export const AccountDatasetSchema = t.Object(
  {
    additionalStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    lastUpdateAttempt: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.UnionEnum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'], {
        description:
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    nextUpdateScheduled: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    updateEligibility: t.ReadonlyOptional(
      t.UnionEnum(['ALLOW_UPDATE', 'ALLOW_UPDATE_WITH_CREDENTIALS', 'DISALLOW_UPDATE'], {
        description:
          'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'AccountDataset' },
)

export const FullAccountNumberListSchema = t.Object(
  {
    paymentAccountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    unmaskedAccountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'FullAccountNumberList' },
)

export const IdentifierSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.UnionEnum(['NIE', 'DNI', 'EIN', 'BN', 'AADHAR', 'NIN', 'NRIC'], {
        description: 'Type of Identifier',
        readOnly: true,
        default: undefined,
      }),
    ),
    value: t.ReadonlyOptional(t.String({ description: 'Value of the identifier', readOnly: true })),
  },
  { title: 'Identifier' },
)

export const NameSchema = t.Object(
  {
    first: t.Optional(t.String()),
    fullName: t.Optional(t.String()),
    last: t.Optional(t.String()),
    middle: t.Optional(t.String()),
  },
  { title: 'Name' },
)

export const AccountHolderSchema = t.Object(
  {
    gender: t.ReadonlyOptional(
      t.String({
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: t.ReadonlyOptional(
      t.Array(IdentifierSchema, {
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(NameSchema),
    ownership: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'AccountHolder' },
)

export const LoanPayoffDetailsSchema = t.Object(
  {
    outstandingBalance: t.Optional(MoneySchema),
    payByDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    payoffAmount: t.Optional(MoneySchema),
  },
  { title: 'LoanPayoffDetails' },
)

export const PaymentIdentifierSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.UnionEnum(['REFERENCE_NUMBER', 'PLATFORM_CODE'], {
        description: 'Type of Identifier',
        readOnly: true,
        default: undefined,
      }),
    ),
    value: t.ReadonlyOptional(t.String({ description: 'Value of the identifier', readOnly: true })),
  },
  { title: 'PaymentIdentifier' },
)

export const PaymentBankTransferCodeSchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ description: 'Value of the identifier', readOnly: true })),
    type: t.ReadonlyOptional(
      t.UnionEnum(['ROUTING_NUMBER', 'BSB', 'IFSC', 'SORT_CODE'], {
        description: 'Type of BankTransferCode',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'PaymentBankTransferCode' },
)

export const PaymentProfileSchema = t.Object(
  {
    address: t.Optional(
      t.Array(AccountAddressSchema, {
        description:
          'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      }),
    ),
    identifier: t.Optional(PaymentIdentifierSchema),
    paymentBankTransferCode: t.Optional(PaymentBankTransferCodeSchema),
  },
  { title: 'PaymentProfile' },
)

export const EmailSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.UnionEnum(['PRIMARY', 'SECONDARY', 'PERSONAL', 'WORK', 'OTHERS'], {
        readOnly: true,
        default: undefined,
      }),
    ),
    value: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'Email' },
)

export const PhoneNumberSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.UnionEnum(['HOME', 'WORK', 'LANDLINE', 'MOBILE'], {
        description: 'type of phone number',
        readOnly: true,
        default: undefined,
      }),
    ),
    value: t.ReadonlyOptional(t.String({ description: 'Phone Number', readOnly: true })),
  },
  { title: 'PhoneNumber' },
)

export const AccountProfileSchema = t.Object(
  {
    address: t.ReadonlyOptional(
      t.Array(AccountAddressSchema, {
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    email: t.ReadonlyOptional(
      t.Array(EmailSchema, {
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: t.ReadonlyOptional(
      t.Array(IdentifierSchema, {
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    phoneNumber: t.ReadonlyOptional(
      t.Array(PhoneNumberSchema, {
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'AccountProfile' },
)

export const RewardBalanceSchema = t.Object(
  {
    balance: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceToLevel: t.ReadonlyOptional(
      t.String({
        description:
          'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceToReward: t.ReadonlyOptional(
      t.String({
        description:
          'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceType: t.ReadonlyOptional(
      t.UnionEnum(
        ['EXPIRING_BALANCE', 'BALANCE_TO_LEVEL', 'BALANCE_TO_REWARD', 'BALANCE', 'TOTAL_BALANCE'],
        {
          description:
            'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expiryDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    units: t.ReadonlyOptional(
      t.String({
        description:
          'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'RewardBalance' },
)

export const AccountSchema = t.Object(
  {
    '401kLoan': t.Optional(MoneySchema),
    CONTAINER: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        {
          description:
            'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    accountName: t.ReadonlyOptional(
      t.String({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountStatus: t.ReadonlyOptional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'], {
        description:
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    address: t.Optional(AccountAddressSchema),
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    amountDue: t.Optional(MoneySchema),
    annualPercentageYield: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    annuityBalance: t.Optional(MoneySchema),
    apr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderAccountId: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    autoRefresh: t.Optional(AutoRefreshSchema),
    availableBalance: t.Optional(MoneySchema),
    availableCash: t.Optional(MoneySchema),
    availableCredit: t.Optional(MoneySchema),
    balance: t.Optional(MoneySchema),
    bankTransferCode: t.ReadonlyOptional(
      t.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    cash: t.Optional(MoneySchema),
    cashApr: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      }),
    ),
    cashValue: t.Optional(MoneySchema),
    classification: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'OTHER',
          'PERSONAL',
          'CORPORATE',
          'SMALL_BUSINESS',
          'TRUST',
          'ADD_ON_CARD',
          'VIRTUAL_CARD',
        ],
        {
          description:
            'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    collateral: t.ReadonlyOptional(
      t.String({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    coverage: t.ReadonlyOptional(
      t.Array(CoverageSchema, {
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    currentBalance: t.Optional(MoneySchema),
    currentLevel: t.ReadonlyOptional(
      t.String({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    deathBenefit: t.Optional(MoneySchema),
    derivedApr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    displayedName: t.ReadonlyOptional(
      t.String({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dueDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    enrollmentDate: t.ReadonlyOptional(
      t.String({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    escrowBalance: t.Optional(MoneySchema),
    estimatedDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expirationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    faceAmount: t.Optional(MoneySchema),
    frequency: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    fullAccountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
        readOnly: true,
      }),
    ),
    fullAccountNumberList: t.Optional(FullAccountNumberListSchema),
    guarantor: t.ReadonlyOptional(
      t.String({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    holder: t.ReadonlyOptional(
      t.Array(AccountHolderSchema, {
        description:
          'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    homeInsuranceType: t.ReadonlyOptional(
      t.UnionEnum(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER'], {
        description:
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    homeValue: t.Optional(MoneySchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    includeInNetWorth: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestPaidLastYear: t.Optional(MoneySchema),
    interestPaidYTD: t.Optional(MoneySchema),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestRateType: t.ReadonlyOptional(
      t.UnionEnum(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER'], {
        description:
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    isAsset: t.ReadonlyOptional(
      t.Boolean({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastEmployeeContributionAmount: t.Optional(MoneySchema),
    lastEmployeeContributionDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastPayment: t.Optional(MoneySchema),
    lastPaymentAmount: t.Optional(MoneySchema),
    lastPaymentDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lender: t.ReadonlyOptional(
      t.String({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lifeInsuranceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'OTHER',
          'TERM_LIFE_INSURANCE',
          'UNIVERSAL_LIFE_INSURANCE',
          'WHOLE_LIFE_INSURANCE',
          'VARIABLE_LIFE_INSURANCE',
          'ULIP',
          'ENDOWMENT',
        ],
        {
          description:
            'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    loanPayByDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loanPayoffAmount: t.Optional(MoneySchema),
    loanPayoffDetails: t.Optional(LoanPayoffDetailsSchema),
    marginBalance: t.Optional(MoneySchema),
    maturityAmount: t.Optional(MoneySchema),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    memo: t.ReadonlyOptional(
      t.String({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    minimumAmountDue: t.Optional(MoneySchema),
    moneyMarketBalance: t.Optional(MoneySchema),
    nextLevel: t.ReadonlyOptional(
      t.String({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    nickname: t.ReadonlyOptional(
      t.String({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    originalLoanAmount: t.Optional(MoneySchema),
    originationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    overDraftLimit: t.Optional(MoneySchema),
    paymentProfile: t.Optional(PaymentProfileSchema),
    policyEffectiveDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyFromDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyStatus: t.ReadonlyOptional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'OTHER'], {
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    policyTerm: t.ReadonlyOptional(
      t.String({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyToDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    premium: t.Optional(MoneySchema),
    premiumPaymentTerm: t.ReadonlyOptional(
      t.String({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    primaryRewardUnit: t.ReadonlyOptional(
      t.String({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    principalBalance: t.Optional(MoneySchema),
    profile: t.Optional(AccountProfileSchema),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerId: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerName: t.ReadonlyOptional(
      t.String({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    recurringPayment: t.Optional(MoneySchema),
    remainingBalance: t.Optional(MoneySchema),
    repaymentPlanType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STANDARD',
          'GRADUATED',
          'EXTENDED',
          'INCOME_BASED',
          'INCOME_CONTINGENT',
          'INCOME_SENSITIVE',
          'PAY_AS_YOU_EARN',
          'REVISED_PAY_AS_YOU_EARN',
        ],
        {
          description:
            'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    rewardBalance: t.ReadonlyOptional(
      t.Array(RewardBalanceSchema, {
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    runningBalance: t.Optional(MoneySchema),
    shortBalance: t.Optional(MoneySchema),
    sourceAccountStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'IN_REPAYMENT',
          'DEFAULTED',
          'IN_SCHOOL',
          'IN_GRACE_PERIOD',
          'DELINQUENCY',
          'DEFERMENT',
          'FORBEARANCE',
        ],
        {
          description:
            'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    sourceId: t.ReadonlyOptional(
      t.String({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    term: t.ReadonlyOptional(
      t.String({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    totalCashLimit: t.Optional(MoneySchema),
    totalCreditLimit: t.Optional(MoneySchema),
    totalCreditLine: t.Optional(MoneySchema),
    totalUnvestedBalance: t.Optional(MoneySchema),
    totalVestedBalance: t.Optional(MoneySchema),
    userClassification: t.ReadonlyOptional(
      t.UnionEnum(['BUSINESS', 'PERSONAL'], {
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    valuationType: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'MANUAL'], {
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'Account' },
)

export const HistoricalBalanceSchema = t.Object(
  {
    asOfDate: t.ReadonlyOptional(
      t.String({
        description:
          'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
    balance: t.Optional(MoneySchema),
    dataSourceType: t.ReadonlyOptional(
      t.UnionEnum(['S', 'C', 'CF'], {
        description:
          'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      }),
    ),
    isAsset: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'HistoricalBalance' },
)

export const AccountHistorySchema = t.Object(
  {
    historicalBalances: t.ReadonlyOptional(t.Array(HistoricalBalanceSchema, { readOnly: true })),
    id: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
  },
  { title: 'AccountHistory' },
)

export const AccountHistoricalBalancesResponseSchema = t.Object(
  { account: t.ReadonlyOptional(t.Array(AccountHistorySchema, { readOnly: true })) },
  { title: 'AccountHistoricalBalancesResponse' },
)

export const AccountResponseSchema = t.Object(
  { account: t.ReadonlyOptional(t.Array(AccountSchema, { readOnly: true })) },
  { title: 'AccountResponse' },
)

export const ApiKeyOutputSchema = t.Object(
  {
    createdDate: t.Optional(
      t.String({
        description:
          'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    expiresIn: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    publicKey: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { title: 'ApiKeyOutput' },
)

export const ApiKeyRequestSchema = t.Object(
  {
    publicKey: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { title: 'ApiKeyRequest' },
)

export const ApiKeyResponseSchema = t.Object(
  {
    apiKey: t.Optional(
      t.Array(ApiKeyOutputSchema, {
        description:
          'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { title: 'ApiKeyResponse' },
)

export const AssetClassificationSchema = t.Object(
  {
    allocation: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationValue: t.ReadonlyOptional(
      t.String({
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'AssetClassification' },
)

export const AssetClassificationListSchema = t.Object(
  {
    classificationType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationValue: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'AssetClassificationList' },
)

export const TransactionDaysSchema = t.Object(
  {
    fullAccountNumberFields: t.Optional(
      t.Array(
        t.UnionEnum(['paymentAccountNumber', 'unmaskedAccountNumber'], { default: undefined }),
      ),
    ),
    numberOfTransactionDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { title: 'TransactionDays' },
)

export const ContainerAttributesSchema = t.Object(
  {
    BANK: t.Optional(TransactionDaysSchema),
    CREDITCARD: t.Optional(TransactionDaysSchema),
    INSURANCE: t.Optional(TransactionDaysSchema),
    INVESTMENT: t.Optional(TransactionDaysSchema),
    LOAN: t.Optional(TransactionDaysSchema),
  },
  { title: 'ContainerAttributes' },
)

export const AttributeSchema = t.Object(
  {
    container: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'bank',
            'creditCard',
            'investment',
            'insurance',
            'loan',
            'reward',
            'realEstate',
            'otherAssets',
            'otherLiabilities',
          ],
          { default: undefined },
        ),
        {
          description:
            'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        },
      ),
    ),
    containerAttributes: t.Optional(ContainerAttributesSchema),
    fromDate: t.ReadonlyOptional(
      t.String({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    fromFinYear: t.ReadonlyOptional(
      t.String({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
          default: undefined,
        },
      ),
    ),
    toDate: t.ReadonlyOptional(
      t.String({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    toFinYear: t.ReadonlyOptional(
      t.String({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Attribute' },
)

export const CapabilitySchema = t.Object(
  {
    container: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'bank',
            'creditCard',
            'investment',
            'insurance',
            'loan',
            'reward',
            'realEstate',
            'otherAssets',
            'otherLiabilities',
          ],
          { default: undefined },
        ),
        { readOnly: true },
      ),
    ),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'Capability' },
)

export const ClientCredentialTokenSchema = t.Object(
  {
    accessToken: t.ReadonlyOptional(
      t.String({
        description:
          'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
    expiresIn: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
    issuedAt: t.ReadonlyOptional(
      t.String({
        description:
          'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'ClientCredentialToken' },
)

export const ClientCredentialTokenResponseSchema = t.Object(
  { token: t.Optional(ClientCredentialTokenSchema) },
  { title: 'ClientCredentialTokenResponse' },
)

export const CobrandSchema = t.Object(
  {
    cobrandLogin: t.String({ minLength: 1, maxLength: 2147483647 }),
    cobrandPassword: t.String({ minLength: 1, maxLength: 2147483647 }),
    locale: t.Optional(
      t.String({
        pattern: '[a-z]{2}_[A-Z]{2}',
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
      }),
    ),
  },
  { title: 'Cobrand' },
)

export const CobrandLoginRequestSchema = t.Object(
  { cobrand: CobrandSchema },
  { title: 'CobrandLoginRequest' },
)

export const CobrandSessionSchema = t.Object(
  { cobSession: t.Optional(t.String()) },
  { title: 'CobrandSession' },
)

export const CobrandLoginResponseSchema = t.Object(
  {
    applicationId: t.ReadonlyOptional(
      t.String({
        description:
          'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      }),
    ),
    cobrandId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      }),
    ),
    locale: t.ReadonlyOptional(
      t.String({
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
        readOnly: true,
      }),
    ),
    session: t.Optional(CobrandSessionSchema),
  },
  { title: 'CobrandLoginResponse' },
)

export const CobrandNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
    name: t.Optional(
      t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
        description:
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
  },
  { title: 'CobrandNotificationEvent' },
)

export const CobrandNotificationResponseSchema = t.Object(
  { event: t.ReadonlyOptional(t.Array(CobrandNotificationEventSchema, { readOnly: true })) },
  { title: 'CobrandNotificationResponse' },
)

export const CobrandPublicKeyResponseSchema = t.Object(
  {
    keyAlias: t.ReadonlyOptional(
      t.String({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
    keyAsPemString: t.ReadonlyOptional(
      t.String({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'CobrandPublicKeyResponse' },
)

export const ConfigsNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
    name: t.Optional(
      t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
        description:
          'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
  },
  { title: 'ConfigsNotificationEvent' },
)

export const ConfigsNotificationResponseSchema = t.Object(
  { event: t.ReadonlyOptional(t.Array(ConfigsNotificationEventSchema, { readOnly: true })) },
  { title: 'ConfigsNotificationResponse' },
)

export const ConfigsPublicKeySchema = t.Object(
  {
    alias: t.ReadonlyOptional(
      t.String({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(
      t.String({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'ConfigsPublicKey' },
)

export const ConfigsPublicKeyResponseSchema = t.Object(
  { publicKey: t.Optional(ConfigsPublicKeySchema) },
  { title: 'ConfigsPublicKeyResponse' },
)

export const ContactSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      }),
    ),
    phone: t.Optional(
      t.String({
        description:
          'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      }),
    ),
  },
  { title: 'Contact' },
)

export const CoordinatesSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      }),
    ),
  },
  { title: 'Coordinates' },
)

export const CreateAccountInfoSchema = t.Object(
  {
    accountName: t.String({ minLength: 1, maxLength: 100 }),
    accountNumber: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9]+$', minLength: 0, maxLength: 100 }),
    ),
    accountType: t.String({ minLength: 1, maxLength: 2147483647 }),
    address: t.Optional(AccountAddressSchema),
    amountDue: t.Optional(MoneySchema),
    balance: t.Optional(MoneySchema),
    dueDate: t.Optional(t.String()),
    frequency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    homeValue: t.Optional(MoneySchema),
    includeInNetWorth: t.Optional(t.String()),
    memo: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
    nickname: t.Optional(t.String({ minLength: 0, maxLength: 50 })),
    valuationType: t.Optional(t.UnionEnum(['SYSTEM', 'MANUAL'], { default: undefined })),
  },
  { title: 'CreateAccountInfo' },
)

export const CreateAccountRequestSchema = t.Object(
  { account: CreateAccountInfoSchema },
  { title: 'CreateAccountRequest' },
)

export const CreateCobrandNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
  },
  { title: 'CreateCobrandNotificationEvent' },
)

export const CreateCobrandNotificationEventRequestSchema = t.Object(
  { event: CreateCobrandNotificationEventSchema },
  { title: 'CreateCobrandNotificationEventRequest' },
)

export const CreateConfigsNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
  },
  { title: 'CreateConfigsNotificationEvent' },
)

export const CreateConfigsNotificationEventRequestSchema = t.Object(
  { event: CreateConfigsNotificationEventSchema },
  { title: 'CreateConfigsNotificationEventRequest' },
)

export const CreatedAccountInfoSchema = t.Object(
  {
    accountName: t.ReadonlyOptional(t.String({ readOnly: true })),
    accountNumber: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
  },
  { title: 'CreatedAccountInfo' },
)

export const CreatedAccountResponseSchema = t.Object(
  { account: t.ReadonlyOptional(t.Array(CreatedAccountInfoSchema, { readOnly: true })) },
  { title: 'CreatedAccountResponse' },
)

export const DataExtractsAccountSchema = t.Object(
  {
    '401kLoan': t.Optional(MoneySchema),
    CONTAINER: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        {
          description:
            'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    accountName: t.ReadonlyOptional(
      t.String({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountStatus: t.ReadonlyOptional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'], {
        description:
          'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    address: t.Optional(AccountAddressSchema),
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    amountDue: t.Optional(MoneySchema),
    annualPercentageYield: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    annuityBalance: t.Optional(MoneySchema),
    apr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderAccountId: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    availableBalance: t.Optional(MoneySchema),
    availableCash: t.Optional(MoneySchema),
    availableCredit: t.Optional(MoneySchema),
    balance: t.Optional(MoneySchema),
    bankTransferCode: t.ReadonlyOptional(
      t.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    cash: t.Optional(MoneySchema),
    cashApr: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      }),
    ),
    cashValue: t.Optional(MoneySchema),
    classification: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'OTHER',
          'PERSONAL',
          'CORPORATE',
          'SMALL_BUSINESS',
          'TRUST',
          'ADD_ON_CARD',
          'VIRTUAL_CARD',
        ],
        {
          description:
            'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    collateral: t.ReadonlyOptional(
      t.String({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    coverage: t.ReadonlyOptional(
      t.Array(CoverageSchema, {
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    currentBalance: t.Optional(MoneySchema),
    currentLevel: t.ReadonlyOptional(
      t.String({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    deathBenefit: t.Optional(MoneySchema),
    derivedApr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    displayedName: t.ReadonlyOptional(
      t.String({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dueDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    enrollmentDate: t.ReadonlyOptional(
      t.String({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    escrowBalance: t.Optional(MoneySchema),
    estimatedDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expirationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    faceAmount: t.Optional(MoneySchema),
    frequency: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    guarantor: t.ReadonlyOptional(
      t.String({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    homeInsuranceType: t.ReadonlyOptional(
      t.UnionEnum(['HOME_OWNER', 'RENTAL', 'RENTER', 'UNKNOWN', 'OTHER'], {
        description:
          'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    homeValue: t.Optional(MoneySchema),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    includeInNetWorth: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestPaidLastYear: t.Optional(MoneySchema),
    interestPaidYTD: t.Optional(MoneySchema),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestRateType: t.ReadonlyOptional(
      t.UnionEnum(['FIXED', 'VARIABLE', 'UNKNOWN', 'OTHER'], {
        description:
          'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    isAsset: t.ReadonlyOptional(
      t.Boolean({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isDeleted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastEmployeeContributionAmount: t.Optional(MoneySchema),
    lastEmployeeContributionDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastPayment: t.Optional(MoneySchema),
    lastPaymentAmount: t.Optional(MoneySchema),
    lastPaymentDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lender: t.ReadonlyOptional(
      t.String({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lifeInsuranceType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'OTHER',
          'TERM_LIFE_INSURANCE',
          'UNIVERSAL_LIFE_INSURANCE',
          'WHOLE_LIFE_INSURANCE',
          'VARIABLE_LIFE_INSURANCE',
          'ULIP',
          'ENDOWMENT',
        ],
        {
          description:
            'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    loanPayByDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loanPayoffAmount: t.Optional(MoneySchema),
    loanPayoffDetails: t.Optional(LoanPayoffDetailsSchema),
    marginBalance: t.Optional(MoneySchema),
    maturityAmount: t.Optional(MoneySchema),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    memo: t.ReadonlyOptional(
      t.String({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    minimumAmountDue: t.Optional(MoneySchema),
    moneyMarketBalance: t.Optional(MoneySchema),
    nextLevel: t.ReadonlyOptional(
      t.String({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    nickname: t.ReadonlyOptional(
      t.String({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    originalLoanAmount: t.Optional(MoneySchema),
    originationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    overDraftLimit: t.Optional(MoneySchema),
    policyEffectiveDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyFromDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyStatus: t.ReadonlyOptional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'OTHER'], {
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    policyTerm: t.ReadonlyOptional(
      t.String({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyToDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    premium: t.Optional(MoneySchema),
    premiumPaymentTerm: t.ReadonlyOptional(
      t.String({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    primaryRewardUnit: t.ReadonlyOptional(
      t.String({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    principalBalance: t.Optional(MoneySchema),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerId: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerName: t.ReadonlyOptional(
      t.String({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    recurringPayment: t.Optional(MoneySchema),
    remainingBalance: t.Optional(MoneySchema),
    repaymentPlanType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STANDARD',
          'GRADUATED',
          'EXTENDED',
          'INCOME_BASED',
          'INCOME_CONTINGENT',
          'INCOME_SENSITIVE',
          'PAY_AS_YOU_EARN',
          'REVISED_PAY_AS_YOU_EARN',
        ],
        {
          description:
            'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    rewardBalance: t.ReadonlyOptional(
      t.Array(RewardBalanceSchema, {
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    runningBalance: t.Optional(MoneySchema),
    shortBalance: t.Optional(MoneySchema),
    sourceAccountStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'IN_REPAYMENT',
          'DEFAULTED',
          'IN_SCHOOL',
          'IN_GRACE_PERIOD',
          'DELINQUENCY',
          'DEFERMENT',
          'FORBEARANCE',
        ],
        {
          description:
            'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    sourceId: t.ReadonlyOptional(
      t.String({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    term: t.ReadonlyOptional(
      t.String({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    totalCashLimit: t.Optional(MoneySchema),
    totalCreditLimit: t.Optional(MoneySchema),
    totalCreditLine: t.Optional(MoneySchema),
    totalUnvestedBalance: t.Optional(MoneySchema),
    totalVestedBalance: t.Optional(MoneySchema),
    userClassification: t.ReadonlyOptional(
      t.UnionEnum(['BUSINESS', 'PERSONAL'], {
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    valuationType: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'MANUAL'], {
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'DataExtractsAccount' },
)

export const DataExtractsEventLinksSchema = t.Object(
  {
    href: t.ReadonlyOptional(t.String({ readOnly: true })),
    methodType: t.ReadonlyOptional(t.String({ readOnly: true })),
    rel: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'DataExtractsEventLinks' },
)

export const DataExtractsUserSchema = t.Object(
  { loginName: t.ReadonlyOptional(t.String({ readOnly: true })) },
  { title: 'DataExtractsUser' },
)

export const DataExtractsEventUserDataSchema = t.Object(
  {
    links: t.ReadonlyOptional(t.Array(DataExtractsEventLinksSchema, { readOnly: true })),
    user: t.Optional(DataExtractsUserSchema),
  },
  { title: 'DataExtractsEventUserData' },
)

export const DataExtractsEventDataSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(t.String({ readOnly: true })),
    toDate: t.ReadonlyOptional(t.String({ readOnly: true })),
    userCount: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    userData: t.ReadonlyOptional(t.Array(DataExtractsEventUserDataSchema, { readOnly: true })),
  },
  { title: 'DataExtractsEventData' },
)

export const DataExtractsEventSchema = t.Object(
  {
    data: t.Optional(DataExtractsEventDataSchema),
    info: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'DataExtractsEvent' },
)

export const DataExtractsEventResponseSchema = t.Object(
  { event: t.Optional(DataExtractsEventSchema) },
  { title: 'DataExtractsEventResponse' },
)

export const DataExtractsHoldingSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: t.Optional(MoneySchema),
    accruedInterest: t.Optional(MoneySchema),
    contractQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: t.Optional(MoneySchema),
    couponRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: t.ReadonlyOptional(
      t.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: t.ReadonlyOptional(
      t.UnionEnum(['put', 'call', 'unknown', 'other'], {
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    price: t.Optional(MoneySchema),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: t.Optional(MoneySchema),
    strikePrice: t.Optional(MoneySchema),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: t.ReadonlyOptional(
      t.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: t.Optional(MoneySchema),
    value: t.Optional(MoneySchema),
    vestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: t.Optional(MoneySchema),
    vestingDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DataExtractsHolding' },
)

export const DataExtractsProviderAccountSchema = t.Object(
  {
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isDeleted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    providerId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'DataExtractsProviderAccount' },
)

export const DescriptionSchema = t.Object(
  {
    consumer: t.Optional(
      t.String({
        description:
          'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      }),
    ),
    original: t.ReadonlyOptional(
      t.String({
        description:
          'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    security: t.ReadonlyOptional(
      t.String({
        description:
          'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    simple: t.ReadonlyOptional(
      t.String({
        description:
          'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Description' },
)

export const MerchantSchema = t.Object(
  {
    address: t.Optional(AccountAddressSchema),
    categoryLabel: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    contact: t.Optional(ContactSchema),
    coordinates: t.Optional(CoordinatesSchema),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    source: t.ReadonlyOptional(
      t.UnionEnum(['YODLEE', 'FACTUAL'], {
        description:
          'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    website: t.ReadonlyOptional(
      t.String({
        description:
          'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Merchant' },
)

export const DataExtractsTransactionSchema = t.Object(
  {
    CONTAINER: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        {
          description:
            "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    amount: t.Optional(MoneySchema),
    baseType: t.ReadonlyOptional(
      t.UnionEnum(['CREDIT', 'DEBIT'], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    category: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categorySource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    categoryType: t.ReadonlyOptional(
      t.UnionEnum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'], {
        description:
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    checkNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      }),
    ),
    commission: t.Optional(MoneySchema),
    createdDate: t.ReadonlyOptional(t.String({ readOnly: true })),
    cusipNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    description: t.Optional(DescriptionSchema),
    detailCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    holdingDescription: t.ReadonlyOptional(
      t.String({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    interest: t.Optional(MoneySchema),
    isDeleted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(t.String({ readOnly: true })),
    memo: t.ReadonlyOptional(
      t.String({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    merchant: t.Optional(MerchantSchema),
    parentCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    postDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    price: t.Optional(MoneySchema),
    principal: t.Optional(MoneySchema),
    quantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    runningBalance: t.Optional(MoneySchema),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    settleDate: t.ReadonlyOptional(
      t.String({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    sourceId: t.ReadonlyOptional(
      t.String({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      }),
    ),
    sourceType: t.ReadonlyOptional(
      t.UnionEnum(['AGGREGATED', 'MANUAL'], {
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED'], {
        description:
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    subType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    transactionDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      }),
    ),
    valoren: t.ReadonlyOptional(
      t.String({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DataExtractsTransaction' },
)

export const DataExtractsUserDataSchema = t.Object(
  {
    account: t.ReadonlyOptional(t.Array(DataExtractsAccountSchema, { readOnly: true })),
    holding: t.ReadonlyOptional(t.Array(DataExtractsHoldingSchema, { readOnly: true })),
    providerAccount: t.ReadonlyOptional(
      t.Array(DataExtractsProviderAccountSchema, { readOnly: true }),
    ),
    totalTransactionsCount: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    transaction: t.ReadonlyOptional(t.Array(DataExtractsTransactionSchema, { readOnly: true })),
    user: t.Optional(DataExtractsUserSchema),
  },
  { title: 'DataExtractsUserData' },
)

export const DataExtractsUserDataResponseSchema = t.Object(
  { userData: t.ReadonlyOptional(t.Array(DataExtractsUserDataSchema, { readOnly: true })) },
  { title: 'DataExtractsUserDataResponse' },
)

export const DerivedCategorySummaryDetailsSchema = t.Object(
  {
    creditTotal: t.Optional(MoneySchema),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    debitTotal: t.Optional(MoneySchema),
  },
  { title: 'DerivedCategorySummaryDetails' },
)

export const DerivedTransactionsLinksSchema = t.Object(
  {
    transactions: t.ReadonlyOptional(
      t.String({
        description:
          'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DerivedTransactionsLinks' },
)

export const DerivedCategorySummarySchema = t.Object(
  {
    categoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    categoryName: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    creditTotal: t.Optional(MoneySchema),
    debitTotal: t.Optional(MoneySchema),
    details: t.ReadonlyOptional(
      t.Array(DerivedCategorySummaryDetailsSchema, {
        description:
          'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    links: t.Optional(DerivedTransactionsLinksSchema),
  },
  { title: 'DerivedCategorySummary' },
)

export const DerivedHoldingSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: t.Optional(MoneySchema),
    accruedInterest: t.Optional(MoneySchema),
    assetClassification: t.Optional(AssetClassificationSchema),
    contractQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: t.Optional(MoneySchema),
    couponRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: t.ReadonlyOptional(
      t.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: t.ReadonlyOptional(
      t.UnionEnum(['put', 'call', 'unknown', 'other'], {
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    price: t.Optional(MoneySchema),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: t.Optional(MoneySchema),
    strikePrice: t.Optional(MoneySchema),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: t.ReadonlyOptional(
      t.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: t.Optional(MoneySchema),
    value: t.Optional(MoneySchema),
    vestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: t.Optional(MoneySchema),
    vestingDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DerivedHolding' },
)

export const DerivedHoldingsAccountSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    value: t.Optional(MoneySchema),
  },
  { title: 'DerivedHoldingsAccount' },
)

export const DerivedHoldingsSummarySchema = t.Object(
  {
    account: t.ReadonlyOptional(
      t.Array(DerivedHoldingsAccountSchema, {
        description:
          'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    classificationType: t.ReadonlyOptional(
      t.String({
        description:
          'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    classificationValue: t.ReadonlyOptional(
      t.String({
        description:
          'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    holding: t.ReadonlyOptional(
      t.Array(DerivedHoldingSchema, {
        description:
          'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    value: t.Optional(MoneySchema),
  },
  { title: 'DerivedHoldingsSummary' },
)

export const DerivedHoldingsLinksSchema = t.Object(
  { holdings: t.ReadonlyOptional(t.String({ readOnly: true })) },
  { title: 'DerivedHoldingsLinks' },
)

export const DerivedHoldingSummaryResponseSchema = t.Object(
  {
    holdingSummary: t.ReadonlyOptional(t.Array(DerivedHoldingsSummarySchema, { readOnly: true })),
    link: t.Optional(DerivedHoldingsLinksSchema),
  },
  { title: 'DerivedHoldingSummaryResponse' },
)

export const DerivedNetworthHistoricalBalanceSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    asOfDate: t.ReadonlyOptional(
      t.String({
        description:
          'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
    balance: t.Optional(MoneySchema),
    dataSourceType: t.ReadonlyOptional(
      t.UnionEnum(['S', 'C', 'CF'], {
        description:
          'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      }),
    ),
    isAsset: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DerivedNetworthHistoricalBalance' },
)

export const DerivedNetworthSchema = t.Object(
  {
    asset: t.Optional(MoneySchema),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      }),
    ),
    historicalBalances: t.ReadonlyOptional(
      t.Array(DerivedNetworthHistoricalBalanceSchema, {
        description:
          'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      }),
    ),
    liability: t.Optional(MoneySchema),
    networth: t.Optional(MoneySchema),
  },
  { title: 'DerivedNetworth' },
)

export const DerivedNetworthResponseSchema = t.Object(
  { networth: t.ReadonlyOptional(t.Array(DerivedNetworthSchema, { readOnly: true })) },
  { title: 'DerivedNetworthResponse' },
)

export const DerivedTransactionsSummarySchema = t.Object(
  {
    categorySummary: t.ReadonlyOptional(
      t.Array(DerivedCategorySummarySchema, {
        description:
          'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    categoryType: t.ReadonlyOptional(
      t.UnionEnum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'], {
        description:
          'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    creditTotal: t.Optional(MoneySchema),
    debitTotal: t.Optional(MoneySchema),
    links: t.Optional(DerivedTransactionsLinksSchema),
  },
  { title: 'DerivedTransactionsSummary' },
)

export const DerivedTransactionSummaryResponseSchema = t.Object(
  {
    links: t.Optional(DerivedTransactionsLinksSchema),
    transactionSummary: t.ReadonlyOptional(
      t.Array(DerivedTransactionsSummarySchema, { readOnly: true }),
    ),
  },
  { title: 'DerivedTransactionSummaryResponse' },
)

export const DetailCategorySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'DetailCategory' },
)

export const DocumentSchema = t.Object(
  {
    accountID: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    docType: t.ReadonlyOptional(
      t.UnionEnum(['STMT', 'TAX', 'EBILL'], {
        description:
          'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    formType: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    source: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Document' },
)

export const DocumentDownloadSchema = t.Object(
  {
    docContent: t.ReadonlyOptional(
      t.String({
        description:
          'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      }),
    ),
  },
  { title: 'DocumentDownload' },
)

export const DocumentDownloadResponseSchema = t.Object(
  { document: t.ReadonlyOptional(t.Array(DocumentDownloadSchema, { readOnly: true })) },
  { title: 'DocumentDownloadResponse' },
)

export const DocumentResponseSchema = t.Object(
  { document: t.ReadonlyOptional(t.Array(DocumentSchema, { readOnly: true })) },
  { title: 'DocumentResponse' },
)

export const EvaluateAccountAddressSchema = t.Object(
  {
    address1: t.Optional(t.String()),
    address2: t.Optional(t.String()),
    address3: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    sourceType: t.Optional(t.String()),
    state: t.Optional(t.String()),
    street: t.String(),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    zip: t.Optional(t.String()),
  },
  { title: 'EvaluateAccountAddress' },
)

export const EvaluateAddressRequestSchema = t.Object(
  { address: EvaluateAccountAddressSchema },
  { title: 'EvaluateAddressRequest' },
)

export const EvaluateAddressResponseSchema = t.Object(
  {
    address: t.ReadonlyOptional(t.Array(AccountAddressSchema, { readOnly: true })),
    isValidAddress: t.Optional(t.Boolean()),
  },
  { title: 'EvaluateAddressResponse' },
)

export const OptionSchema = t.Object(
  {
    displayText: t.Optional(
      t.String({
        description:
          'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    isSelected: t.Optional(
      t.Boolean({
        description:
          'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    optionValue: t.Optional(
      t.String({
        description:
          'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { title: 'Option' },
)

export const FieldSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
    ),
    isOptional: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    isValueProvided: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
        readOnly: true,
      }),
    ),
    maxLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    minLength: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    option: t.ReadonlyOptional(
      t.Array(OptionSchema, {
        description:
          'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    prefix: t.ReadonlyOptional(
      t.String({
        description:
          'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    suffix: t.ReadonlyOptional(
      t.String({
        description:
          'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['text', 'password', 'option', 'checkbox', 'radio', 'image'], {
        description:
          'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    valueEditable: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Field' },
)

export const FieldOperationSchema = t.Object(
  {
    field: t.Optional(
      t.UnionEnum(['amount', 'description'], {
        description:
          'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    operation: t.Optional(
      t.UnionEnum(
        [
          'numberEquals',
          'numberLessThan',
          'numberLessThanEquals',
          'numberGreaterThan',
          'numberGreaterThanEquals',
          'stringEquals',
          'stringContains',
        ],
        {
          description:
            'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
          default: undefined,
        },
      ),
    ),
    value: t.Optional(
      t.Object(
        {},
        {
          description:
            'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
        },
      ),
    ),
  },
  { title: 'FieldOperation' },
)

export const HoldingSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: t.Optional(MoneySchema),
    accruedInterest: t.Optional(MoneySchema),
    assetClassification: t.ReadonlyOptional(
      t.Array(AssetClassificationSchema, {
        description:
          'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    contractQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: t.Optional(MoneySchema),
    couponRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: t.ReadonlyOptional(
      t.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: t.ReadonlyOptional(
      t.UnionEnum(['put', 'call', 'unknown', 'other'], {
        description:
          'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    price: t.Optional(MoneySchema),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: t.Optional(MoneySchema),
    strikePrice: t.Optional(MoneySchema),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: t.ReadonlyOptional(
      t.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: t.Optional(MoneySchema),
    value: t.Optional(MoneySchema),
    vestedQuantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: t.Optional(MoneySchema),
    vestingDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Holding' },
)

export const HoldingAssetClassificationListResponseSchema = t.Object(
  {
    assetClassificationList: t.ReadonlyOptional(
      t.Array(AssetClassificationListSchema, { readOnly: true }),
    ),
  },
  { title: 'HoldingAssetClassificationListResponse' },
)

export const HoldingResponseSchema = t.Object(
  { holding: t.ReadonlyOptional(t.Array(HoldingSchema, { readOnly: true })) },
  { title: 'HoldingResponse' },
)

export const StockExchangeDetailSchema = t.Object(
  {
    countryCode: t.ReadonlyOptional(
      t.String({
        description:
          'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    currencyCode: t.ReadonlyOptional(
      t.String({
        description:
          'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exchangeCode: t.ReadonlyOptional(
      t.String({
        description:
          'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'StockExchangeDetail' },
)

export const SecuritySchema = t.Object(
  {
    accrualMethod: t.ReadonlyOptional(
      t.String({
        description:
          'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    agencyFactor: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    callDate: t.ReadonlyOptional(
      t.String({
        description:
          'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    callPrice: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cdscFundFlag: t.ReadonlyOptional(
      t.Boolean({
        description:
          'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    closedFlag: t.ReadonlyOptional(
      t.Boolean({
        description:
          '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusip: t.ReadonlyOptional(
      t.String({
        description:
          'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        description:
          'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    federalTaxable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    firmEligible: t.ReadonlyOptional(
      t.String({
        description:
          '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    firstCouponDate: t.ReadonlyOptional(
      t.String({
        description:
          'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    frequency: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    fundFamily: t.ReadonlyOptional(
      t.String({
        description:
          'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    gicsSector: t.ReadonlyOptional(
      t.String({
        description:
          'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    incomeCurrency: t.ReadonlyOptional(
      t.String({
        description:
          'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    isDummySecurity: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isEnvestnetDummySecurity: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isSyntheticSecurity: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    issueDate: t.ReadonlyOptional(
      t.String({
        description:
          'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    issueTypeMultiplier: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    lastCouponDate: t.ReadonlyOptional(
      t.String({
        description:
          'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    lastModifiedDate: t.ReadonlyOptional(
      t.String({
        description:
          'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    maturityDate: t.ReadonlyOptional(
      t.String({
        description:
          'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    minimumPurchase: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    moodyRating: t.ReadonlyOptional(
      t.String({
        description:
          'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sAndPRating: t.ReadonlyOptional(
      t.String({
        description:
          'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sector: t.ReadonlyOptional(
      t.String({
        description:
          'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    shareClass: t.ReadonlyOptional(
      t.String({
        description:
          'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    stateTaxable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    stockExchangeDetails: t.ReadonlyOptional(
      t.Array(StockExchangeDetailSchema, {
        description:
          'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    style: t.ReadonlyOptional(
      t.String({
        description:
          'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    subSector: t.ReadonlyOptional(
      t.String({
        description:
          'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    tradeCurrencyCode: t.ReadonlyOptional(
      t.String({
        description:
          'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Security' },
)

export const SecurityHoldingSchema = t.Object(
  { id: t.ReadonlyOptional(t.String({ readOnly: true })), security: t.Optional(SecuritySchema) },
  { title: 'SecurityHolding' },
)

export const HoldingSecuritiesResponseSchema = t.Object(
  { holding: t.ReadonlyOptional(t.Array(SecurityHoldingSchema, { readOnly: true })) },
  { title: 'HoldingSecuritiesResponse' },
)

export const HoldingTypeListResponseSchema = t.Object(
  {
    holdingType: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { readOnly: true },
      ),
    ),
  },
  { title: 'HoldingTypeListResponse' },
)

export const RowSchema = t.Object(
  {
    field: t.Optional(
      t.Array(FieldSchema, {
        description:
          'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    fieldRowChoice: t.Optional(
      t.String({
        description:
          'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    form: t.Optional(
      t.String({
        description:
          'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    label: t.Optional(
      t.String({
        description:
          'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { title: 'Row' },
)

export const LoginFormSchema = t.Object(
  {
    forgetPasswordURL: t.Optional(
      t.String({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    formType: t.Optional(
      t.UnionEnum(['login', 'questionAndAnswer', 'token', 'image'], {
        description:
          'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    help: t.ReadonlyOptional(
      t.String({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    loginHelp: t.ReadonlyOptional(
      t.String({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    mfaInfoText: t.ReadonlyOptional(
      t.String({
        description:
          "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
        readOnly: true,
      }),
    ),
    mfaInfoTitle: t.ReadonlyOptional(
      t.String({
        description:
          'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    mfaTimeout: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    row: t.Optional(
      t.Array(RowSchema, {
        description:
          'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { title: 'LoginForm' },
)

export const ProfileSchema = t.Object(
  {
    address: t.ReadonlyOptional(
      t.Array(AccountAddressSchema, {
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    email: t.ReadonlyOptional(
      t.Array(EmailSchema, {
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    gender: t.ReadonlyOptional(
      t.String({
        description:
          'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: t.ReadonlyOptional(
      t.Array(IdentifierSchema, {
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(NameSchema),
    phoneNumber: t.ReadonlyOptional(
      t.Array(PhoneNumberSchema, {
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Profile' },
)

export const ProviderAccountPreferencesSchema = t.Object(
  {
    isAutoRefreshEnabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      }),
    ),
    isDataExtractsEnabled: t.Optional(
      t.Boolean({
        description:
          'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      }),
    ),
    linkedProviderAccountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
      }),
    ),
  },
  { title: 'ProviderAccountPreferences' },
)

export const ProviderAccountSchema = t.Object(
  {
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    consentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    preferences: t.Optional(ProviderAccountPreferencesSchema),
    providerId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'ProviderAccount' },
)

export const ProviderAccountDetailSchema = t.Object(
  {
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    consentId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    }),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: t.ReadonlyOptional(
      t.Array(LoginFormSchema, {
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    preferences: t.Optional(ProviderAccountPreferencesSchema),
    providerId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'ProviderAccountDetail' },
)

export const ProviderAccountDetailResponseSchema = t.Object(
  { providerAccount: t.ReadonlyOptional(t.Array(ProviderAccountDetailSchema, { readOnly: true })) },
  { title: 'ProviderAccountDetailResponse' },
)

export const ProviderAccountPreferencesRequestSchema = t.Object(
  { preferences: t.Optional(ProviderAccountPreferencesSchema) },
  { title: 'ProviderAccountPreferencesRequest' },
)

export const ProviderAccountProfileSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
    profile: t.ReadonlyOptional(
      t.Array(ProfileSchema, {
        description:
          'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'ProviderAccountProfile' },
)

export const ProvidersDatasetSchema = t.Object(
  {
    attribute: t.Optional(
      t.Array(AttributeSchema, {
        description:
          'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      }),
    ),
    name: t.Optional(
      t.UnionEnum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'], {
        description:
          'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
  },
  { title: 'ProvidersDataset' },
)

export const ProviderAccountRequestSchema = t.Object(
  {
    aggregationSource: t.Optional(t.UnionEnum(['SYSTEM', 'USER'], { default: undefined })),
    consentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
      }),
    ),
    dataset: t.Optional(t.Array(ProvidersDatasetSchema)),
    datasetName: t.Optional(
      t.Array(
        t.UnionEnum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'], {
          default: undefined,
        }),
      ),
    ),
    field: t.Array(FieldSchema),
    preferences: t.Optional(ProviderAccountPreferencesSchema),
  },
  { title: 'ProviderAccountRequest' },
)

export const ProviderAccountResponseSchema = t.Object(
  { providerAccount: t.ReadonlyOptional(t.Array(ProviderAccountSchema, { readOnly: true })) },
  { title: 'ProviderAccountResponse' },
)

export const ProviderAccountUserProfileResponseSchema = t.Object(
  {
    providerAccount: t.ReadonlyOptional(t.Array(ProviderAccountProfileSchema, { readOnly: true })),
  },
  { title: 'ProviderAccountUserProfileResponse' },
)

export const ProviderDetailSchema = t.Object(
  {
    PRIORITY: t.ReadonlyOptional(
      t.UnionEnum(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL'], {
        description:
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.Array(t.UnionEnum(['CURRENT', 'BROKERAGE_CASH'], { default: undefined }), {
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderIds: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    authParameter: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['authorizationCode', 'idToken', 'authResponse'], { default: undefined }),
        {
          description:
            'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
          readOnly: true,
        },
      ),
    ),
    authType: t.ReadonlyOptional(
      t.UnionEnum(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS'], {
        description:
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    baseUrl: t.ReadonlyOptional(
      t.String({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    capability: t.ReadonlyOptional(
      t.Array(CapabilitySchema, {
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      }),
    ),
    countryISOCode: t.ReadonlyOptional(
      t.String({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(ProvidersDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    favicon: t.ReadonlyOptional(
      t.String({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    help: t.ReadonlyOptional(
      t.String({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAddedByUser: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAutoRefreshEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isConsentRequired: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    languageISOCode: t.ReadonlyOptional(
      t.String({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    lastModified: t.ReadonlyOptional(
      t.String({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: t.ReadonlyOptional(
      t.Array(LoginFormSchema, {
        description:
          'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    loginUrl: t.ReadonlyOptional(
      t.String({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    logo: t.ReadonlyOptional(
      t.String({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    primaryLanguageISOCode: t.ReadonlyOptional(
      t.String({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['Supported', 'Beta', 'Unsupported'], {
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'ProviderDetail' },
)

export const ProviderDetailResponseSchema = t.Object(
  { provider: t.ReadonlyOptional(t.Array(ProviderDetailSchema, { readOnly: true })) },
  { title: 'ProviderDetailResponse' },
)

export const ProvidersSchema = t.Object(
  {
    PRIORITY: t.ReadonlyOptional(
      t.UnionEnum(['POPULAR', 'SUGGESTED', 'COBRAND', 'SEARCH', 'ALL'], {
        description:
          'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.Array(t.UnionEnum(['CURRENT', 'BROKERAGE_CASH'], { default: undefined }), {
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderIds: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    authParameter: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['authorizationCode', 'idToken', 'authResponse'], { default: undefined }),
        {
          description:
            'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
          readOnly: true,
        },
      ),
    ),
    authType: t.ReadonlyOptional(
      t.UnionEnum(['OAUTH', 'CREDENTIALS', 'MFA_CREDENTIALS'], {
        description:
          'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    baseUrl: t.ReadonlyOptional(
      t.String({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    capability: t.ReadonlyOptional(
      t.Array(CapabilitySchema, {
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      }),
    ),
    countryISOCode: t.ReadonlyOptional(
      t.String({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(ProvidersDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    favicon: t.ReadonlyOptional(
      t.String({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    forgetPasswordUrl: t.ReadonlyOptional(
      t.String({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    help: t.ReadonlyOptional(
      t.String({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAddedByUser: t.ReadonlyOptional(
      t.String({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAutoRefreshEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isConsentRequired: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    languageISOCode: t.ReadonlyOptional(
      t.String({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    lastModified: t.ReadonlyOptional(
      t.String({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginHelp: t.ReadonlyOptional(
      t.String({
        description:
          'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginUrl: t.ReadonlyOptional(
      t.String({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    logo: t.ReadonlyOptional(
      t.String({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    primaryLanguageISOCode: t.ReadonlyOptional(
      t.String({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['Supported', 'Beta', 'Unsupported'], {
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'Providers' },
)

export const ProviderResponseSchema = t.Object(
  { provider: t.ReadonlyOptional(t.Array(ProvidersSchema, { readOnly: true })) },
  { title: 'ProviderResponse' },
)

export const TotalCountSchema = t.Object(
  {
    count: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
  },
  { title: 'TotalCount' },
)

export const ProvidersCountSchema = t.Object(
  { TOTAL: t.Optional(TotalCountSchema) },
  { title: 'ProvidersCount' },
)

export const ProvidersCountResponseSchema = t.Object(
  { provider: t.Optional(ProvidersCountSchema) },
  { title: 'ProvidersCountResponse' },
)

export const RuleClauseSchema = t.Object(
  {
    field: t.ReadonlyOptional(
      t.UnionEnum(['amount', 'description'], {
        description:
          'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    fieldValue: t.ReadonlyOptional(
      t.String({
        description:
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    operation: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'numberEquals',
          'numberLessThan',
          'numberLessThanEquals',
          'numberGreaterThan',
          'numberGreaterThanEquals',
          'stringEquals',
          'stringContains',
        ],
        {
          description:
            'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    ruleClauseId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    userDefinedRuleId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'RuleClause' },
)

export const StatementSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    amountDue: t.Optional(MoneySchema),
    apr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    billingPeriodEnd: t.ReadonlyOptional(
      t.String({
        description:
          'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    billingPeriodStart: t.ReadonlyOptional(
      t.String({
        description:
          'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    cashAdvance: t.Optional(MoneySchema),
    cashApr: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    dueDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    interestAmount: t.Optional(MoneySchema),
    isLatest: t.ReadonlyOptional(
      t.Boolean({
        description:
          'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    lastPaymentAmount: t.Optional(MoneySchema),
    lastPaymentDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    loanBalance: t.Optional(MoneySchema),
    minimumPayment: t.Optional(MoneySchema),
    newCharges: t.Optional(MoneySchema),
    principalAmount: t.Optional(MoneySchema),
    statementDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Statement' },
)

export const StatementResponseSchema = t.Object(
  { statement: t.ReadonlyOptional(t.Array(StatementSchema, { readOnly: true })) },
  { title: 'StatementResponse' },
)

export const TransactionSchema = t.Object(
  {
    CONTAINER: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        {
          description:
            "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    accountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    amount: t.Optional(MoneySchema),
    baseType: t.ReadonlyOptional(
      t.UnionEnum(['CREDIT', 'DEBIT'], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    category: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categorySource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    categoryType: t.ReadonlyOptional(
      t.UnionEnum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'], {
        description:
          'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    checkNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      }),
    ),
    commission: t.Optional(MoneySchema),
    createdDate: t.ReadonlyOptional(t.String({ readOnly: true })),
    cusipNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    date: t.ReadonlyOptional(
      t.String({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    description: t.Optional(DescriptionSchema),
    detailCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    holdingDescription: t.ReadonlyOptional(
      t.String({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    interest: t.Optional(MoneySchema),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    isin: t.ReadonlyOptional(
      t.String({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(t.String({ readOnly: true })),
    memo: t.ReadonlyOptional(
      t.String({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    merchant: t.Optional(MerchantSchema),
    parentCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    postDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    price: t.Optional(MoneySchema),
    principal: t.Optional(MoneySchema),
    quantity: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    runningBalance: t.Optional(MoneySchema),
    sedol: t.ReadonlyOptional(
      t.String({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    settleDate: t.ReadonlyOptional(
      t.String({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    sourceId: t.ReadonlyOptional(
      t.String({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      }),
    ),
    sourceType: t.ReadonlyOptional(
      t.UnionEnum(['AGGREGATED', 'MANUAL'], {
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['POSTED', 'PENDING', 'SCHEDULED', 'FAILED', 'CLEARED'], {
        description:
          'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    subType: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    symbol: t.ReadonlyOptional(
      t.String({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    transactionDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      }),
    ),
    valoren: t.ReadonlyOptional(
      t.String({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'Transaction' },
)

export const TransactionCategorizationRuleSchema = t.Object(
  {
    categoryLevelId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    memId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    ruleClauses: t.ReadonlyOptional(
      t.Array(RuleClauseSchema, {
        description:
          'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    rulePriority: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    transactionCategorisationId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    userDefinedRuleId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'TransactionCategorizationRule' },
)

export const TransactionCategorizationRuleInfoSchema = t.Object(
  {
    categoryId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ruleClause: t.Array(FieldOperationSchema),
    source: t.Optional(t.UnionEnum(['SYSTEM', 'USER'], { default: undefined })),
  },
  { title: 'TransactionCategorizationRuleInfo' },
)

export const TransactionCategorizationRuleRequestSchema = t.Object(
  { rule: TransactionCategorizationRuleInfoSchema },
  { title: 'TransactionCategorizationRuleRequest' },
)

export const TransactionCategorizationRuleResponseSchema = t.Object(
  {
    txnRules: t.ReadonlyOptional(t.Array(TransactionCategorizationRuleSchema, { readOnly: true })),
  },
  { title: 'TransactionCategorizationRuleResponse' },
)

export const TransactionCategorySchema = t.Object(
  {
    category: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    classification: t.ReadonlyOptional(
      t.UnionEnum(['PERSONAL', 'BUSINESS'], {
        description:
          'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    defaultCategoryName: t.ReadonlyOptional(
      t.String({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    defaultHighLevelCategoryName: t.ReadonlyOptional(
      t.String({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    detailCategory: t.ReadonlyOptional(
      t.Array(DetailCategorySchema, {
        description:
          'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryName: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    source: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['TRANSFER', 'DEFERRED_COMPENSATION', 'UNCATEGORIZE', 'INCOME', 'EXPENSE'], {
        description:
          'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'TransactionCategory' },
)

export const TransactionCategoryRequestSchema = t.Object(
  {
    categoryName: t.Optional(t.String({ minLength: 1, maxLength: 50 })),
    parentCategoryId: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
    source: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'TransactionCategoryRequest' },
)

export const TransactionCategoryResponseSchema = t.Object(
  {
    transactionCategory: t.ReadonlyOptional(t.Array(TransactionCategorySchema, { readOnly: true })),
  },
  { title: 'TransactionCategoryResponse' },
)

export const TransactionTotalSchema = t.Object(
  { count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) },
  { title: 'TransactionTotal' },
)

export const TransactionCountSchema = t.Object(
  { TOTAL: t.Optional(TransactionTotalSchema) },
  { title: 'TransactionCount' },
)

export const TransactionCountResponseSchema = t.Object(
  { transaction: t.Optional(TransactionCountSchema) },
  { title: 'TransactionCountResponse' },
)

export const UpdateTransactionSchema = t.Object(
  {
    categoryId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    categorySource: t.UnionEnum(['SYSTEM', 'USER'], { default: undefined }),
    container: t.UnionEnum(
      [
        'bank',
        'creditCard',
        'investment',
        'insurance',
        'loan',
        'reward',
        'realEstate',
        'otherAssets',
        'otherLiabilities',
      ],
      { default: undefined },
    ),
    description: t.Optional(DescriptionSchema),
    memo: t.Optional(t.String()),
  },
  { title: 'UpdateTransaction' },
)

export const TransactionRequestSchema = t.Object(
  { transaction: UpdateTransactionSchema },
  { title: 'TransactionRequest' },
)

export const TransactionResponseSchema = t.Object(
  { transaction: t.ReadonlyOptional(t.Array(TransactionSchema, { readOnly: true })) },
  { title: 'TransactionResponse' },
)

export const UpdateAccountInfoSchema = t.Object(
  {
    accountName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    accountNumber: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9]+$', minLength: 0, maxLength: 100 }),
    ),
    accountStatus: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'TO_BE_CLOSED', 'CLOSED', 'DELETED'], {
        default: undefined,
      }),
    ),
    address: t.Optional(AccountAddressSchema),
    amountDue: t.Optional(MoneySchema),
    balance: t.Optional(MoneySchema),
    container: t.Optional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        { default: undefined },
      ),
    ),
    dueDate: t.Optional(t.String()),
    frequency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    homeValue: t.Optional(MoneySchema),
    includeInNetWorth: t.Optional(t.String()),
    isEbillEnrolled: t.Optional(t.String()),
    memo: t.Optional(t.String({ minLength: 0, maxLength: 250 })),
    nickname: t.Optional(t.String({ minLength: 0, maxLength: 50 })),
  },
  { title: 'UpdateAccountInfo' },
)

export const UpdateAccountRequestSchema = t.Object(
  { account: UpdateAccountInfoSchema },
  { title: 'UpdateAccountRequest' },
)

export const UpdateCategoryRequestSchema = t.Object(
  {
    categoryName: t.Optional(t.String()),
    highLevelCategoryName: t.Optional(t.String()),
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    source: t.UnionEnum(['SYSTEM', 'USER'], { default: undefined }),
  },
  { title: 'UpdateCategoryRequest' },
)

export const UpdateCobrandNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
  },
  { title: 'UpdateCobrandNotificationEvent' },
)

export const UpdateCobrandNotificationEventRequestSchema = t.Object(
  { event: UpdateCobrandNotificationEventSchema },
  { title: 'UpdateCobrandNotificationEventRequest' },
)

export const UpdateConfigsNotificationEventSchema = t.Object(
  {
    callbackUrl: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
  },
  { title: 'UpdateConfigsNotificationEvent' },
)

export const UpdateConfigsNotificationEventRequestSchema = t.Object(
  { event: UpdateConfigsNotificationEventSchema },
  { title: 'UpdateConfigsNotificationEventRequest' },
)

export const UserAddressSchema = t.Object(
  {
    address1: t.Optional(t.String()),
    address2: t.Optional(t.String()),
    address3: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String()),
    state: t.Optional(t.String()),
    zip: t.Optional(t.String()),
  },
  { title: 'UserAddress' },
)

export const UserRequestPreferencesSchema = t.Object(
  {
    currency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
          default: undefined,
        },
      ),
    ),
    dateFormat: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
    locale: t.Optional(
      t.UnionEnum(['en_US', 'en_ES', 'fr_CA', 'zh_CN'], {
        description:
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    timeZone: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
  },
  { title: 'UserRequestPreferences' },
)

export const UpdateUserRegistrationSchema = t.Object(
  {
    address: t.Optional(UserAddressSchema),
    email: t.Optional(t.String()),
    name: t.Optional(NameSchema),
    preferences: t.Optional(UserRequestPreferencesSchema),
    segmentName: t.Optional(t.String()),
  },
  { title: 'UpdateUserRegistration' },
)

export const UpdateUserRequestSchema = t.Object(
  { user: UpdateUserRegistrationSchema },
  { title: 'UpdateUserRequest' },
)

export const VerificationBankTransferCodeSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['BSB', 'IFSC', 'ROUTING_NUMBER', 'SORT_CODE'], {
        description:
          'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
  },
  { title: 'VerificationBankTransferCode' },
)

export const VerificationAccountSchema = t.Object(
  {
    accountName: t.Optional(t.String()),
    accountNumber: t.String({ minLength: 3, maxLength: 17 }),
    accountType: t.UnionEnum(['SAVINGS', 'CHECKING'], { default: undefined }),
    bankTransferCode: VerificationBankTransferCodeSchema,
  },
  { title: 'VerificationAccount' },
)

export const VerificationTransactionSchema = t.Object(
  { amount: MoneySchema, baseType: t.UnionEnum(['CREDIT', 'DEBIT'], { default: undefined }) },
  { title: 'VerificationTransaction' },
)

export const UpdateVerificationSchema = t.Object(
  {
    account: t.Optional(VerificationAccountSchema),
    accountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    transaction: t.Array(VerificationTransactionSchema),
    verificationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: t.ReadonlyOptional(
      t.UnionEnum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'], {
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
        default: undefined,
      }),
    ),
    verificationType: t.Optional(
      t.UnionEnum(['MATCHING', 'CHALLENGE_DEPOSIT'], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        default: undefined,
      }),
    ),
  },
  { title: 'UpdateVerification' },
)

export const UpdateVerificationRequestSchema = t.Object(
  { verification: t.Optional(UpdateVerificationSchema) },
  { title: 'UpdateVerificationRequest' },
)

export const UpdatedProviderAccountSchema = t.Object(
  {
    aggregationSource: t.ReadonlyOptional(
      t.UnionEnum(['SYSTEM', 'USER'], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    createdDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: t.ReadonlyOptional(
      t.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: t.ReadonlyOptional(
      t.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: t.ReadonlyOptional(
      t.Array(LoginFormSchema, {
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: t.ReadonlyOptional(
      t.UnionEnum(['IN_PROGRESS', 'TO_BE_MIGRATED', 'COMPLETED'], {
        description:
          'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
        default: undefined,
      }),
    ),
    providerId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: t.ReadonlyOptional(
      t.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'LOGIN_IN_PROGRESS',
          'USER_INPUT_REQUIRED',
          'IN_PROGRESS',
          'PARTIAL_SUCCESS',
          'SUCCESS',
          'FAILED',
          'MIGRATION_IN_PROGRESS',
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  { title: 'UpdatedProviderAccount' },
)

export const UpdatedProviderAccountResponseSchema = t.Object(
  {
    providerAccount: t.ReadonlyOptional(t.Array(UpdatedProviderAccountSchema, { readOnly: true })),
  },
  { title: 'UpdatedProviderAccountResponse' },
)

export const UserResponsePreferencesSchema = t.Object(
  {
    currency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
          default: undefined,
        },
      ),
    ),
    dateFormat: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
    locale: t.Optional(
      t.UnionEnum(['en_US', 'en_ES', 'fr_CA', 'zh_CN'], {
        description:
          'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    timeZone: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
  },
  { title: 'UserResponsePreferences' },
)

export const UserSessionSchema = t.Object(
  {
    userSession: t.ReadonlyOptional(
      t.String({
        description:
          'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { title: 'UserSession' },
)

export const UserSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    loginName: t.ReadonlyOptional(
      t.String({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(NameSchema),
    preferences: t.Optional(UserResponsePreferencesSchema),
    roleType: t.Optional(t.Literal('INDIVIDUAL')),
    session: t.Optional(UserSessionSchema),
  },
  { title: 'User' },
)

export const UserAccessTokenSchema = t.Object(
  { accessTokens: t.Optional(t.Array(AccessTokensSchema)) },
  { title: 'UserAccessToken' },
)

export const UserAccessTokensResponseSchema = t.Object(
  { user: t.Optional(UserAccessTokenSchema) },
  { title: 'UserAccessTokensResponse' },
)

export const UserDetailSchema = t.Object(
  {
    address: t.Optional(UserAddressSchema),
    email: t.ReadonlyOptional(
      t.String({
        description:
          'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    loginName: t.ReadonlyOptional(
      t.String({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    name: t.Optional(NameSchema),
    preferences: t.Optional(UserResponsePreferencesSchema),
    roleType: t.Optional(t.Literal('INDIVIDUAL')),
    segmentName: t.Optional(t.String()),
  },
  { title: 'UserDetail' },
)

export const UserDetailResponseSchema = t.Object(
  { user: t.Optional(UserDetailSchema) },
  { title: 'UserDetailResponse' },
)

export const UserRegistrationSchema = t.Object(
  {
    address: t.Optional(UserAddressSchema),
    email: t.Optional(t.String()),
    loginName: t.String({ minLength: 3, maxLength: 150 }),
    name: t.Optional(NameSchema),
    preferences: t.Optional(UserRequestPreferencesSchema),
    segmentName: t.Optional(t.String()),
  },
  { title: 'UserRegistration' },
)

export const UserRequestSchema = t.Object(
  { user: UserRegistrationSchema },
  { title: 'UserRequest' },
)

export const UserResponseSchema = t.Object(
  { user: t.Optional(UserSchema) },
  { title: 'UserResponse' },
)

export const VerificationSchema = t.Object(
  {
    account: t.Optional(VerificationAccountSchema),
    accountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    verificationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: t.ReadonlyOptional(
      t.UnionEnum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'], {
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
        default: undefined,
      }),
    ),
    verificationType: t.Optional(
      t.UnionEnum(['MATCHING', 'CHALLENGE_DEPOSIT'], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        default: undefined,
      }),
    ),
  },
  { title: 'Verification' },
)

export const VerificationRequestSchema = t.Object(
  { verification: VerificationSchema },
  { title: 'VerificationRequest' },
)

export const VerificationResponseSchema = t.Object(
  { verification: t.ReadonlyOptional(t.Array(VerificationSchema, { readOnly: true })) },
  { title: 'VerificationResponse' },
)

export const VerificationStatusSchema = t.Object(
  {
    account: t.Optional(VerificationAccountSchema),
    accountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DATA_NOT_AVAILABLE',
          'ACCOUNT_HOLDER_MISMATCH',
          'FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'FULL_ACCOUNT_NUMBER_NOT_AVAILABLE',
          'BANK_TRANSFER_CODE_NOT_AVAILABLE',
          'EXPIRED',
          'DATA_MISMATCH',
          'INSTRUCTION_GENERATION_ERROR',
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    remainingAttempts: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    verificationDate: t.ReadonlyOptional(
      t.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: t.ReadonlyOptional(
      t.UnionEnum(['INITIATED', 'DEPOSITED', 'SUCCESS', 'FAILED'], {
        description:
          'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        readOnly: true,
        default: undefined,
      }),
    ),
    verificationType: t.Optional(
      t.UnionEnum(['MATCHING', 'CHALLENGE_DEPOSIT'], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
        default: undefined,
      }),
    ),
  },
  { title: 'VerificationStatus' },
)

export const VerificationStatusResponseSchema = t.Object(
  { verification: t.ReadonlyOptional(t.Array(VerificationStatusSchema, { readOnly: true })) },
  { title: 'VerificationStatusResponse' },
)

export const VerifiedAccountSchema = t.Object(
  {
    accountNumber: t.ReadonlyOptional(
      t.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
        readOnly: true,
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
        readOnly: true,
      }),
    ),
    bankTransferCode: t.ReadonlyOptional(
      t.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
        readOnly: true,
      }),
    ),
    fullAccountNumber: t.Optional(t.String()),
    holder: t.Optional(t.Array(AccountHolderSchema)),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    providerAccountId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
        readOnly: true,
      }),
    ),
    providerName: t.ReadonlyOptional(
      t.String({
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
        readOnly: true,
      }),
    ),
  },
  { title: 'VerifiedAccount' },
)

export const VerifyTransactionCriteriaSchema = t.Object(
  {
    amount: t.Number({ format: 'double' }),
    baseType: t.Optional(
      t.UnionEnum(['CREDIT', 'DEBIT'], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        default: undefined,
      }),
    ),
    date: t.String(),
    dateVariance: t.Optional(t.String()),
    keyword: t.Optional(t.String()),
    matched: t.ReadonlyOptional(
      t.UnionEnum(['COMPLETE', 'NONE'], {
        description:
          'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
        readOnly: true,
        default: undefined,
      }),
    ),
    verifiedTransaction: t.ReadonlyOptional(t.Array(TransactionSchema, { readOnly: true })),
  },
  { title: 'VerifyTransactionCriteria' },
)

export const VerifyAccountSchema = t.Object(
  {
    account: t.Optional(t.Array(VerifiedAccountSchema)),
    transactionCriteria: t.Optional(t.Array(VerifyTransactionCriteriaSchema)),
  },
  { title: 'VerifyAccount' },
)

export const VerifyAccountRequestSchema = t.Object(
  {
    accountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    container: t.Optional(
      t.UnionEnum(
        [
          'bank',
          'creditCard',
          'investment',
          'insurance',
          'loan',
          'reward',
          'realEstate',
          'otherAssets',
          'otherLiabilities',
        ],
        { default: undefined },
      ),
    ),
    transactionCriteria: t.Array(VerifyTransactionCriteriaSchema),
  },
  { title: 'VerifyAccountRequest' },
)

export const VerifyAccountResponseSchema = t.Object(
  { verifyAccount: t.Optional(VerifyAccountSchema) },
  { title: 'VerifyAccountResponse' },
)

export const YodleeErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String()),
    errorMessage: t.Optional(t.String()),
    referenceCode: t.Optional(t.String()),
  },
  { title: 'YodleeError' },
)
