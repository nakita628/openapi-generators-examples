import { Type, type Static } from 'typebox'

export const AccessTokensSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description:
          'The identifier of the application for which the access token is generated.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Base URL using which the application is accessed.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Access token value used to invoke the widgets/apps.<br><br><b>Endpoints</b>:<ul><li>GET user/accessTokens</li></ul>',
      }),
    ),
  },
  { ref: 'AccessTokens' },
)

export type AccessTokens = Static<typeof AccessTokensSchema>

export const MoneySchema = Type.Object(
  {
    amount: Type.Number(),
    currency: Type.Union([
      Type.Literal('AUD'),
      Type.Literal('BRL'),
      Type.Literal('CAD'),
      Type.Literal('EUR'),
      Type.Literal('GBP'),
      Type.Literal('HKD'),
      Type.Literal('IDR'),
      Type.Literal('INR'),
      Type.Literal('JPY'),
      Type.Literal('NZD'),
      Type.Literal('SGD'),
      Type.Literal('USD'),
      Type.Literal('ZAR'),
      Type.Literal('CNY'),
      Type.Literal('VND'),
      Type.Literal('MYR'),
      Type.Literal('CHF'),
    ]),
  },
  { ref: 'Money' },
)

export type Money = Static<typeof MoneySchema>

export const AccountAddressSchema = Type.Object(
  {
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    address3: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    sourceType: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    street: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('HOME'),
        Type.Literal('BUSINESS'),
        Type.Literal('POBOX'),
        Type.Literal('RETAIL'),
        Type.Literal('OFFICE'),
        Type.Literal('SMALL_BUSINESS'),
        Type.Literal('COMMUNICATION'),
        Type.Literal('PERMANENT'),
        Type.Literal('STATEMENT_ADDRESS'),
        Type.Literal('PAYMENT'),
        Type.Literal('PAYOFF'),
        Type.Literal('UNKNOWN'),
      ]),
    ),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'AccountAddress' },
)

export type AccountAddress = Static<typeof AccountAddressSchema>

export const AutoRefreshSchema = Type.Object(
  {
    additionalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEDULED'),
          Type.Literal('TEMP_ERROR'),
          Type.Literal('SITE_BLOCKING'),
          Type.Literal('SITE_NOT_SUPPORTED'),
          Type.Literal('REAL_TIME_MFA_REQUIRED'),
          Type.Literal('USER_ACTION_REQUIRED'),
          Type.Literal('UNSUBSCRIBED'),
          Type.Literal('MANUAL_ACCOUNT'),
        ],
        {
          description:
            'Indicates the reason for the status.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    asOfDate: Type.Optional(
      Type.String({
        description:
          'Date on which the auto refresh status is determined.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
        description:
          'Indicates whether auto refresh is enabled or disabled.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AutoRefresh' },
)

export type AutoRefresh = Static<typeof AutoRefreshSchema>

export const BankTransferCodeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BSB'),
          Type.Literal('IFSC'),
          Type.Literal('ROUTING_NUMBER'),
          Type.Literal('SORT_CODE'),
        ],
        {
          description:
            'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
  },
  { ref: 'BankTransferCode' },
)

export type BankTransferCode = Static<typeof BankTransferCodeSchema>

export const CoverageAmountSchema = Type.Object(
  {
    cover: Type.Optional(MoneySchema),
    limitType: Type.Optional(
      Type.Union([Type.Literal('IN_NETWORK'), Type.Literal('OUT_NETWORK')], {
        description:
          'The type of coverage limit indicates if the coverage is in-network or out-of-network.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      }),
    ),
    met: Type.Optional(MoneySchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEDUCTIBLE'),
          Type.Literal('OUT_OF_POCKET'),
          Type.Literal('ANNUAL_BENEFIT'),
          Type.Literal('MAX_BENEFIT'),
          Type.Literal('COVERAGE_AMOUNT'),
          Type.Literal('MONTHLY_BENEFIT'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
    unitType: Type.Optional(
      Type.Union([Type.Literal('PER_FAMILY'), Type.Literal('PER_MEMBER')], {
        description:
          'The type of coverage unit indicates if the coverage is for an individual or a family.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CoverageAmount' },
)

export type CoverageAmount = Static<typeof CoverageAmountSchema>

export const CoverageSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Array(CoverageAmountSchema, {
        description:
          'The coverage amount-related details.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          'The date on which the coverage for the account ends or expires.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    planType: Type.Optional(
      Type.Union([Type.Literal('PPO'), Type.Literal('HMO'), Type.Literal('UNKNOWN')], {
        description:
          'The plan type for an insurance provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
        readOnly: true,
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          'The date on which the coverage for the account starts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISION'),
          Type.Literal('DENTAL'),
          Type.Literal('MEDICAL'),
          Type.Literal('HEALTH'),
          Type.Literal('DEATH_COVER'),
          Type.Literal('TOTAL_PERMANENT_DISABILITY'),
          Type.Literal('ACCIDENTAL_DEATH_COVER'),
          Type.Literal('INCOME_PROTECTION'),
          Type.Literal('DEATH_TOTAL_PERMANENT_DISABILITY'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The type of coverage provided to an individual or an entity.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'Coverage' },
)

export type Coverage = Static<typeof CoverageSchema>

export const AccountDatasetSchema = Type.Object(
  {
    additionalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN_IN_PROGRESS'),
          Type.Literal('DATA_RETRIEVAL_IN_PROGRESS'),
          Type.Literal('ACCT_SUMMARY_RECEIVED'),
          Type.Literal('AVAILABLE_DATA_RETRIEVED'),
          Type.Literal('PARTIAL_DATA_RETRIEVED'),
          Type.Literal('DATA_RETRIEVAL_FAILED'),
          Type.Literal('DATA_NOT_AVAILABLE'),
          Type.Literal('ACCOUNT_LOCKED'),
          Type.Literal('ADDL_AUTHENTICATION_REQUIRED'),
          Type.Literal('BETA_SITE_DEV_IN_PROGRESS'),
          Type.Literal('CREDENTIALS_UPDATE_NEEDED'),
          Type.Literal('INCORRECT_CREDENTIALS'),
          Type.Literal('PROPERTY_VALUE_NOT_AVAILABLE'),
          Type.Literal('INVALID_ADDL_INFO_PROVIDED'),
          Type.Literal('REQUEST_TIME_OUT'),
          Type.Literal('SITE_BLOCKING_ERROR'),
          Type.Literal('UNEXPECTED_SITE_ERROR'),
          Type.Literal('SITE_NOT_SUPPORTED'),
          Type.Literal('SITE_UNAVAILABLE'),
          Type.Literal('TECH_ERROR'),
          Type.Literal('USER_ACTION_NEEDED_AT_SITE'),
          Type.Literal('SITE_SESSION_INVALIDATED'),
          Type.Literal('NEW_AUTHENTICATION_REQUIRED'),
          Type.Literal('DATASET_NOT_SUPPORTED'),
          Type.Literal('ENROLLMENT_REQUIRED_FOR_DATASET'),
          Type.Literal('CONSENT_REQUIRED'),
          Type.Literal('CONSENT_EXPIRED'),
          Type.Literal('CONSENT_REVOKED'),
          Type.Literal('INCORRECT_OAUTH_TOKEN'),
          Type.Literal('MIGRATION_IN_PROGRESS'),
        ],
        {
          description:
            'The status of last update attempted for the dataset. <br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    lastUpdateAttempt: Type.Optional(
      Type.String({
        description:
          'Indicate when the last attempt was performed to update the dataset for the given provider account<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicate when the dataset is last updated successfully for the given provider account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_AGG_DATA'),
          Type.Literal('ADVANCE_AGG_DATA'),
          Type.Literal('ACCT_PROFILE'),
          Type.Literal('DOCUMENT'),
        ],
        {
          description:
            'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
    nextUpdateScheduled: Type.Optional(
      Type.String({
        description:
          'Indicates when the next attempt to update the dataset is scheduled.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    updateEligibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALLOW_UPDATE'),
          Type.Literal('ALLOW_UPDATE_WITH_CREDENTIALS'),
          Type.Literal('DISALLOW_UPDATE'),
        ],
        {
          description:
            'Indicate whether the dataset is eligible for update or not.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'AccountDataset' },
)

export type AccountDataset = Static<typeof AccountDatasetSchema>

export const FullAccountNumberListSchema = Type.Object(
  {
    paymentAccountNumber: Type.Optional(
      Type.String({
        description:
          'Payment Account Number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    unmaskedAccountNumber: Type.Optional(
      Type.String({
        description:
          'Unmasked account number of given account.<br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'FullAccountNumberList' },
)

export type FullAccountNumberList = Static<typeof FullAccountNumberListSchema>

export const IdentifierSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NIE'),
          Type.Literal('DNI'),
          Type.Literal('EIN'),
          Type.Literal('BN'),
          Type.Literal('AADHAR'),
          Type.Literal('NIN'),
          Type.Literal('NRIC'),
        ],
        { description: 'Type of Identifier', readOnly: true },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'Value of the identifier', readOnly: true })),
  },
  { ref: 'Identifier' },
)

export type Identifier = Static<typeof IdentifierSchema>

export const NameSchema = Type.Object(
  {
    first: Type.Optional(Type.String()),
    fullName: Type.Optional(Type.String()),
    last: Type.Optional(Type.String()),
    middle: Type.Optional(Type.String()),
  },
  { ref: 'Name' },
)

export type Name = Static<typeof NameSchema>

export const AccountHolderSchema = Type.Object(
  {
    gender: Type.Optional(
      Type.String({
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: Type.Optional(
      Type.Array(IdentifierSchema, {
        description:
          'Identifiers of the account holder.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(NameSchema),
    ownership: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMARY'),
          Type.Literal('SECONDARY'),
          Type.Literal('CUSTODIAN'),
          Type.Literal('OTHERS'),
          Type.Literal('POWER_OF_ATTORNEY'),
          Type.Literal('TRUSTEE'),
          Type.Literal('JOINT_OWNER'),
          Type.Literal('BENEFICIARY'),
          Type.Literal('AAS'),
          Type.Literal('BUSINESS'),
          Type.Literal('DBA'),
          Type.Literal('TRUST'),
        ],
        {
          description:
            'Indicates the ownership of the account.<br><br><b>Aggregated / Manual</b>: Aggregated <br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'AccountHolder' },
)

export type AccountHolder = Static<typeof AccountHolderSchema>

export const LoanPayoffDetailsSchema = Type.Object(
  {
    outstandingBalance: Type.Optional(MoneySchema),
    payByDate: Type.Optional(
      Type.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    payoffAmount: Type.Optional(MoneySchema),
  },
  { ref: 'LoanPayoffDetails' },
)

export type LoanPayoffDetails = Static<typeof LoanPayoffDetailsSchema>

export const PaymentIdentifierSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('REFERENCE_NUMBER'), Type.Literal('PLATFORM_CODE')], {
        description: 'Type of Identifier',
        readOnly: true,
      }),
    ),
    value: Type.Optional(Type.String({ description: 'Value of the identifier', readOnly: true })),
  },
  { ref: 'PaymentIdentifier' },
)

export type PaymentIdentifier = Static<typeof PaymentIdentifierSchema>

export const PaymentBankTransferCodeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Value of the identifier', readOnly: true })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTING_NUMBER'),
          Type.Literal('BSB'),
          Type.Literal('IFSC'),
          Type.Literal('SORT_CODE'),
        ],
        { description: 'Type of BankTransferCode', readOnly: true },
      ),
    ),
  },
  { ref: 'PaymentBankTransferCode' },
)

export type PaymentBankTransferCode = Static<typeof PaymentBankTransferCodeSchema>

export const PaymentProfileSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(AccountAddressSchema, {
        description:
          'The address of the lender to which the monthly payments or the loan payoff amount should be paid. <br><b>Additional Details:</b>The address field applies only to the student loan account type.<br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
      }),
    ),
    identifier: Type.Optional(PaymentIdentifierSchema),
    paymentBankTransferCode: Type.Optional(PaymentBankTransferCodeSchema),
  },
  { ref: 'PaymentProfile' },
)

export type PaymentProfile = Static<typeof PaymentProfileSchema>

export const EmailSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMARY'),
          Type.Literal('SECONDARY'),
          Type.Literal('PERSONAL'),
          Type.Literal('WORK'),
          Type.Literal('OTHERS'),
        ],
        { readOnly: true },
      ),
    ),
    value: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Email' },
)

export type Email = Static<typeof EmailSchema>

export const PhoneNumberSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOME'),
          Type.Literal('WORK'),
          Type.Literal('LANDLINE'),
          Type.Literal('MOBILE'),
        ],
        { description: 'type of phone number', readOnly: true },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'Phone Number', readOnly: true })),
  },
  { ref: 'PhoneNumber' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const AccountProfileSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(AccountAddressSchema, {
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    email: Type.Optional(
      Type.Array(EmailSchema, {
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: Type.Optional(
      Type.Array(IdentifierSchema, {
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    phoneNumber: Type.Optional(
      Type.Array(PhoneNumberSchema, {
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AccountProfile' },
)

export type AccountProfile = Static<typeof AccountProfileSchema>

export const RewardBalanceSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Number({
        description:
          'The actual reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceToLevel: Type.Optional(
      Type.String({
        description:
          'The balance required to reach a reward level.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceToReward: Type.Optional(
      Type.String({
        description:
          'The balance required to qualify for a reward such as retaining membership, business reward, etc.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    balanceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPIRING_BALANCE'),
          Type.Literal('BALANCE_TO_LEVEL'),
          Type.Literal('BALANCE_TO_REWARD'),
          Type.Literal('BALANCE'),
          Type.Literal('TOTAL_BALANCE'),
        ],
        {
          description:
            'The type of reward balance.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the reward balance as available at provider source.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expiryDate: Type.Optional(
      Type.String({
        description:
          'The date on which the balance expires.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'Unit of reward balance - miles, points, segments, dollars, credits.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RewardBalance' },
)

export type RewardBalance = Static<typeof RewardBalanceSchema>

export const AccountSchema = Type.Object(
  {
    '401kLoan': Type.Optional(MoneySchema),
    CONTAINER: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ],
        {
          description:
            'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
          Type.Literal('TO_BE_CLOSED'),
          Type.Literal('CLOSED'),
          Type.Literal('DELETED'),
        ],
        {
          description:
            'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    address: Type.Optional(AccountAddressSchema),
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    amountDue: Type.Optional(MoneySchema),
    annualPercentageYield: Type.Optional(
      Type.Number({
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    annuityBalance: Type.Optional(MoneySchema),
    apr: Type.Optional(
      Type.Number({
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderAccountId: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    autoRefresh: Type.Optional(AutoRefreshSchema),
    availableBalance: Type.Optional(MoneySchema),
    availableCash: Type.Optional(MoneySchema),
    availableCredit: Type.Optional(MoneySchema),
    balance: Type.Optional(MoneySchema),
    bankTransferCode: Type.Optional(
      Type.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    cash: Type.Optional(MoneySchema),
    cashApr: Type.Optional(
      Type.Number({
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      }),
    ),
    cashValue: Type.Optional(MoneySchema),
    classification: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('PERSONAL'),
          Type.Literal('CORPORATE'),
          Type.Literal('SMALL_BUSINESS'),
          Type.Literal('TRUST'),
          Type.Literal('ADD_ON_CARD'),
          Type.Literal('VIRTUAL_CARD'),
        ],
        {
          description:
            'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    collateral: Type.Optional(
      Type.String({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    coverage: Type.Optional(
      Type.Array(CoverageSchema, {
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    currentBalance: Type.Optional(MoneySchema),
    currentLevel: Type.Optional(
      Type.String({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    deathBenefit: Type.Optional(MoneySchema),
    derivedApr: Type.Optional(
      Type.Number({
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    displayedName: Type.Optional(
      Type.String({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dueDate: Type.Optional(
      Type.String({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    enrollmentDate: Type.Optional(
      Type.String({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    escrowBalance: Type.Optional(MoneySchema),
    estimatedDate: Type.Optional(
      Type.String({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    faceAmount: Type.Optional(MoneySchema),
    frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAILY'),
          Type.Literal('ONE_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('EVERY_2_WEEKS'),
          Type.Literal('SEMI_MONTHLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('SEMI_ANNUALLY'),
          Type.Literal('ANNUALLY'),
          Type.Literal('EVERY_2_MONTHS'),
          Type.Literal('EBILL'),
          Type.Literal('FIRST_DAY_MONTHLY'),
          Type.Literal('LAST_DAY_MONTHLY'),
          Type.Literal('EVERY_4_WEEKS'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    fullAccountNumber: Type.Optional(
      Type.String({
        description:
          'Full account number of the account that is included only when include = fullAccountNumber is provided in the request. For student loan account the account number that will be used for ACH or fund transfer<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan, reward,  otherAssets, otherLiabilities <br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><b> Note : </b> fullAccountNumber is deprecated and is replaced with fullAccountNumberList in include parameter and response.</ul>',
        readOnly: true,
      }),
    ),
    fullAccountNumberList: Type.Optional(FullAccountNumberListSchema),
    guarantor: Type.Optional(
      Type.String({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    holder: Type.Optional(
      Type.Array(AccountHolderSchema, {
        description:
          'Holder details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    homeInsuranceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOME_OWNER'),
          Type.Literal('RENTAL'),
          Type.Literal('RENTER'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    homeValue: Type.Optional(MoneySchema),
    id: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    includeInNetWorth: Type.Optional(
      Type.Boolean({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestPaidLastYear: Type.Optional(MoneySchema),
    interestPaidYTD: Type.Optional(MoneySchema),
    interestRate: Type.Optional(
      Type.Number({
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestRateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIXED'),
          Type.Literal('VARIABLE'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    isAsset: Type.Optional(
      Type.Boolean({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastEmployeeContributionAmount: Type.Optional(MoneySchema),
    lastEmployeeContributionDate: Type.Optional(
      Type.String({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastPayment: Type.Optional(MoneySchema),
    lastPaymentAmount: Type.Optional(MoneySchema),
    lastPaymentDate: Type.Optional(
      Type.String({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lender: Type.Optional(
      Type.String({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lifeInsuranceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('TERM_LIFE_INSURANCE'),
          Type.Literal('UNIVERSAL_LIFE_INSURANCE'),
          Type.Literal('WHOLE_LIFE_INSURANCE'),
          Type.Literal('VARIABLE_LIFE_INSURANCE'),
          Type.Literal('ULIP'),
          Type.Literal('ENDOWMENT'),
        ],
        {
          description:
            'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    loanPayByDate: Type.Optional(
      Type.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loanPayoffAmount: Type.Optional(MoneySchema),
    loanPayoffDetails: Type.Optional(LoanPayoffDetailsSchema),
    marginBalance: Type.Optional(MoneySchema),
    maturityAmount: Type.Optional(MoneySchema),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    memo: Type.Optional(
      Type.String({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    minimumAmountDue: Type.Optional(MoneySchema),
    moneyMarketBalance: Type.Optional(MoneySchema),
    nextLevel: Type.Optional(
      Type.String({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    nickname: Type.Optional(
      Type.String({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    originalLoanAmount: Type.Optional(MoneySchema),
    originationDate: Type.Optional(
      Type.String({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    overDraftLimit: Type.Optional(MoneySchema),
    paymentProfile: Type.Optional(PaymentProfileSchema),
    policyEffectiveDate: Type.Optional(
      Type.String({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyFromDate: Type.Optional(
      Type.String({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyStatus: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('OTHER')], {
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    policyTerm: Type.Optional(
      Type.String({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyToDate: Type.Optional(
      Type.String({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    premium: Type.Optional(MoneySchema),
    premiumPaymentTerm: Type.Optional(
      Type.String({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    primaryRewardUnit: Type.Optional(
      Type.String({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    principalBalance: Type.Optional(MoneySchema),
    profile: Type.Optional(AccountProfileSchema),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerId: Type.Optional(
      Type.String({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerName: Type.Optional(
      Type.String({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    recurringPayment: Type.Optional(MoneySchema),
    remainingBalance: Type.Optional(MoneySchema),
    repaymentPlanType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STANDARD'),
          Type.Literal('GRADUATED'),
          Type.Literal('EXTENDED'),
          Type.Literal('INCOME_BASED'),
          Type.Literal('INCOME_CONTINGENT'),
          Type.Literal('INCOME_SENSITIVE'),
          Type.Literal('PAY_AS_YOU_EARN'),
          Type.Literal('REVISED_PAY_AS_YOU_EARN'),
        ],
        {
          description:
            'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
    rewardBalance: Type.Optional(
      Type.Array(RewardBalanceSchema, {
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    runningBalance: Type.Optional(MoneySchema),
    shortBalance: Type.Optional(MoneySchema),
    sourceAccountStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN_REPAYMENT'),
          Type.Literal('DEFAULTED'),
          Type.Literal('IN_SCHOOL'),
          Type.Literal('IN_GRACE_PERIOD'),
          Type.Literal('DELINQUENCY'),
          Type.Literal('DEFERMENT'),
          Type.Literal('FORBEARANCE'),
        ],
        {
          description:
            'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
    sourceId: Type.Optional(
      Type.String({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    term: Type.Optional(
      Type.String({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    totalCashLimit: Type.Optional(MoneySchema),
    totalCreditLimit: Type.Optional(MoneySchema),
    totalCreditLine: Type.Optional(MoneySchema),
    totalUnvestedBalance: Type.Optional(MoneySchema),
    totalVestedBalance: Type.Optional(MoneySchema),
    userClassification: Type.Optional(
      Type.Union([Type.Literal('BUSINESS'), Type.Literal('PERSONAL')], {
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    valuationType: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('MANUAL')], {
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const HistoricalBalanceSchema = Type.Object(
  {
    asOfDate: Type.Optional(
      Type.String({
        description:
          'Date as of when the balance is last updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
    balance: Type.Optional(MoneySchema),
    dataSourceType: Type.Optional(
      Type.Union([Type.Literal('S'), Type.Literal('C'), Type.Literal('CF')], {
        description:
          'The source of balance information.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance.<br><b>Additional Details</b>:<br><b>Scraped</b>: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates.<br><b>CarryForward</b>: Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc.<br><b>calculated</b>: Balances that gets calculated for the days that are prior to the account added date.  <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      }),
    ),
    isAsset: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'HistoricalBalance' },
)

export type HistoricalBalance = Static<typeof HistoricalBalanceSchema>

export const AccountHistorySchema = Type.Object(
  {
    historicalBalances: Type.Optional(Type.Array(HistoricalBalanceSchema, { readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'AccountHistory' },
)

export type AccountHistory = Static<typeof AccountHistorySchema>

export const AccountHistoricalBalancesResponseSchema = Type.Object(
  { account: Type.Optional(Type.Array(AccountHistorySchema, { readOnly: true })) },
  { ref: 'AccountHistoricalBalancesResponse' },
)

export type AccountHistoricalBalancesResponse = Static<
  typeof AccountHistoricalBalancesResponseSchema
>

export const AccountResponseSchema = Type.Object(
  { account: Type.Optional(Type.Array(AccountSchema, { readOnly: true })) },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const ApiKeyOutputSchema = Type.Object(
  {
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the apiKey was created for the customer.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    expiresIn: Type.Optional(
      Type.Integer({
        description:
          'Time in seconds after which the JWT token created for users expires.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'ApiKey or the issuer key used to generate the JWT token for authentication.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
    publicKey: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { ref: 'ApiKeyOutput' },
)

export type ApiKeyOutput = Static<typeof ApiKeyOutputSchema>

export const ApiKeyRequestSchema = Type.Object(
  {
    publicKey: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Public key uploaded by the customer while generating ApiKey.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { ref: 'ApiKeyRequest' },
)

export type ApiKeyRequest = Static<typeof ApiKeyRequestSchema>

export const ApiKeyResponseSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.Array(ApiKeyOutputSchema, {
        description:
          'ApiKey customer details.<br><br><b>Endpoints</b>:<ul><li>GET /auth/apiKey</li><li>POST /auth/apiKey</li></ul>',
      }),
    ),
  },
  { ref: 'ApiKeyResponse' },
)

export type ApiKeyResponse = Static<typeof ApiKeyResponseSchema>

export const AssetClassificationSchema = Type.Object(
  {
    allocation: Type.Optional(
      Type.Number({
        description:
          'The allocation percentage of the holding.<br><br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationType: Type.Optional(
      Type.String({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationValue: Type.Optional(
      Type.String({
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AssetClassification' },
)

export type AssetClassification = Static<typeof AssetClassificationSchema>

export const AssetClassificationListSchema = Type.Object(
  {
    classificationType: Type.Optional(
      Type.String({
        description:
          'The type of classification to which the investment belongs (assetClass, country, sector, and style).<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    classificationValue: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The value for each classificationType.<br><b>Required Feature Enablement</b>: Asset classification feature<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AssetClassificationList' },
)

export type AssetClassificationList = Static<typeof AssetClassificationListSchema>

export const TransactionDaysSchema = Type.Object(
  {
    fullAccountNumberFields: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('paymentAccountNumber'), Type.Literal('unmaskedAccountNumber')]),
      ),
    ),
    numberOfTransactionDays: Type.Optional(Type.Integer()),
  },
  { ref: 'TransactionDays' },
)

export type TransactionDays = Static<typeof TransactionDaysSchema>

export const ContainerAttributesSchema = Type.Object(
  {
    BANK: Type.Optional(TransactionDaysSchema),
    CREDITCARD: Type.Optional(TransactionDaysSchema),
    INSURANCE: Type.Optional(TransactionDaysSchema),
    INVESTMENT: Type.Optional(TransactionDaysSchema),
    LOAN: Type.Optional(TransactionDaysSchema),
  },
  { ref: 'ContainerAttributes' },
)

export type ContainerAttributes = Static<typeof ContainerAttributesSchema>

export const AttributeSchema = Type.Object(
  {
    container: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ]),
        {
          description:
            'Containers for which the attributes are supported.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        },
      ),
    ),
    containerAttributes: Type.Optional(ContainerAttributesSchema),
    fromDate: Type.Optional(
      Type.String({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    fromFinYear: Type.Optional(
      Type.String({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_ACCOUNT_INFO'),
          Type.Literal('TRANSACTIONS'),
          Type.Literal('STATEMENTS'),
          Type.Literal('HOLDINGS'),
          Type.Literal('ACCOUNT_DETAILS'),
          Type.Literal('TAX'),
          Type.Literal('EBILLS'),
          Type.Literal('FULL_ACCT_NUMBER'),
          Type.Literal('BANK_TRANSFER_CODE'),
          Type.Literal('HOLDER_NAME'),
          Type.Literal('HOLDER_DETAILS'),
          Type.Literal('PAYMENT_PROFILE'),
          Type.Literal('PAYMENT_DETAILS'),
          Type.Literal('INTEREST_DETAILS'),
          Type.Literal('COVERAGE'),
        ],
        {
          description:
            'Attributes that are supported for a dataset.<br><br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        },
      ),
    ),
    toDate: Type.Optional(
      Type.String({
        description:
          'Applicable only to EBILLS and STATEMENTS attributes of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
    toFinYear: Type.Optional(
      Type.String({
        description:
          'Applicable only to TAX attribute of DOCUMENT dataset.<br><br><b>Endpoints</b>:<ul><li>POST providerAccounts</li><li>PUT providerAccounts</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const CapabilitySchema = Type.Object(
  {
    container: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ]),
        { readOnly: true },
      ),
    ),
    name: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Capability' },
)

export type Capability = Static<typeof CapabilitySchema>

export const ClientCredentialTokenSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description:
          'Access Token to access YSL 1.1 services.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
    expiresIn: Type.Optional(
      Type.Integer({
        description:
          'Time in seconds after which the issued accessToken expires.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
    issuedAt: Type.Optional(
      Type.String({
        description:
          'The date and time on which accessToken was created for the customer.<br><br><b>Endpoints</b>:<ul><li>POST /auth/token</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ClientCredentialToken' },
)

export type ClientCredentialToken = Static<typeof ClientCredentialTokenSchema>

export const ClientCredentialTokenResponseSchema = Type.Object(
  { token: Type.Optional(ClientCredentialTokenSchema) },
  { ref: 'ClientCredentialTokenResponse' },
)

export type ClientCredentialTokenResponse = Static<typeof ClientCredentialTokenResponseSchema>

export const CobrandSchema = Type.Object(
  {
    cobrandLogin: Type.String({ minLength: 1, maxLength: 2147483647 }),
    cobrandPassword: Type.String({ minLength: 1, maxLength: 2147483647 }),
    locale: Type.Optional(
      Type.String({
        pattern: '[a-z]{2}_[A-Z]{2}',
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
      }),
    ),
  },
  { ref: 'Cobrand' },
)

export type Cobrand = Static<typeof CobrandSchema>

export const CobrandLoginRequestSchema = Type.Object(
  { cobrand: CobrandSchema },
  { ref: 'CobrandLoginRequest' },
)

export type CobrandLoginRequest = Static<typeof CobrandLoginRequestSchema>

export const CobrandSessionSchema = Type.Object(
  { cobSession: Type.Optional(Type.String()) },
  { ref: 'CobrandSession' },
)

export type CobrandSession = Static<typeof CobrandSessionSchema>

export const CobrandLoginResponseSchema = Type.Object(
  {
    applicationId: Type.Optional(
      Type.String({
        description:
          'The application identifier.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      }),
    ),
    cobrandId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the cobrand (customer) in the system.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>',
        readOnly: true,
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          "The customer's locale that will be considered for the localization functionality.<br><br><b>Endpoints</b>:<ul><li>POST cobrand/login</li></ul>",
        readOnly: true,
      }),
    ),
    session: Type.Optional(CobrandSessionSchema),
  },
  { ref: 'CobrandLoginResponse' },
)

export type CobrandLoginResponse = Static<typeof CobrandLoginResponseSchema>

export const CobrandNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('REFRESH'),
          Type.Literal('DATA_UPDATES'),
          Type.Literal('AUTO_REFRESH_UPDATES'),
        ],
        {
          description:
            'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
  },
  { ref: 'CobrandNotificationEvent' },
)

export type CobrandNotificationEvent = Static<typeof CobrandNotificationEventSchema>

export const CobrandNotificationResponseSchema = Type.Object(
  { event: Type.Optional(Type.Array(CobrandNotificationEventSchema, { readOnly: true })) },
  { ref: 'CobrandNotificationResponse' },
)

export type CobrandNotificationResponse = Static<typeof CobrandNotificationResponseSchema>

export const CobrandPublicKeyResponseSchema = Type.Object(
  {
    keyAlias: Type.Optional(
      Type.String({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
    keyAsPemString: Type.Optional(
      Type.String({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add & update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CobrandPublicKeyResponse' },
)

export type CobrandPublicKeyResponse = Static<typeof CobrandPublicKeyResponseSchema>

export const ConfigsNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('REFRESH'),
          Type.Literal('DATA_UPDATES'),
          Type.Literal('AUTO_REFRESH_UPDATES'),
        ],
        {
          description:
            'Name of the event for which the customers must subscribe to receive notifications.<br><b>Valid Value:</b> Notification Events Name<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
  },
  { ref: 'ConfigsNotificationEvent' },
)

export type ConfigsNotificationEvent = Static<typeof ConfigsNotificationEventSchema>

export const ConfigsNotificationResponseSchema = Type.Object(
  { event: Type.Optional(Type.Array(ConfigsNotificationEventSchema, { readOnly: true })) },
  { ref: 'ConfigsNotificationResponse' },
)

export type ConfigsNotificationResponse = Static<typeof ConfigsNotificationResponseSchema>

export const ConfigsPublicKeySchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'The key name used for encryption.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Public key that the customer should be using to encrypt the credentials and answers before sending to the add and update providerAccounts APIs.<br><br><b>Endpoints</b>:<ul><li>GET configs/publicKey</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ConfigsPublicKey' },
)

export type ConfigsPublicKey = Static<typeof ConfigsPublicKeySchema>

export const ConfigsPublicKeyResponseSchema = Type.Object(
  { publicKey: Type.Optional(ConfigsPublicKeySchema) },
  { ref: 'ConfigsPublicKeyResponse' },
)

export type ConfigsPublicKeyResponse = Static<typeof ConfigsPublicKeyResponseSchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Email Id of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description:
          'Phone number of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
      }),
    ),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const CoordinatesSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description:
          'Latitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description:
          'Longitude of the merchant<br><br><b>Applicable containers</b>: bank,creditCard,loan<br>',
      }),
    ),
  },
  { ref: 'Coordinates' },
)

export type Coordinates = Static<typeof CoordinatesSchema>

export const CreateAccountInfoSchema = Type.Object(
  {
    accountName: Type.String({ minLength: 1, maxLength: 100 }),
    accountNumber: Type.Optional(
      Type.String({ pattern: '^[a-zA-Z0-9]+$', minLength: 0, maxLength: 100 }),
    ),
    accountType: Type.String({ minLength: 1, maxLength: 2147483647 }),
    address: Type.Optional(AccountAddressSchema),
    amountDue: Type.Optional(MoneySchema),
    balance: Type.Optional(MoneySchema),
    dueDate: Type.Optional(Type.String()),
    frequency: Type.Optional(
      Type.Union([
        Type.Literal('DAILY'),
        Type.Literal('ONE_TIME'),
        Type.Literal('WEEKLY'),
        Type.Literal('EVERY_2_WEEKS'),
        Type.Literal('SEMI_MONTHLY'),
        Type.Literal('MONTHLY'),
        Type.Literal('QUARTERLY'),
        Type.Literal('SEMI_ANNUALLY'),
        Type.Literal('ANNUALLY'),
        Type.Literal('EVERY_2_MONTHS'),
        Type.Literal('EBILL'),
        Type.Literal('FIRST_DAY_MONTHLY'),
        Type.Literal('LAST_DAY_MONTHLY'),
        Type.Literal('EVERY_4_WEEKS'),
        Type.Literal('UNKNOWN'),
        Type.Literal('OTHER'),
      ]),
    ),
    homeValue: Type.Optional(MoneySchema),
    includeInNetWorth: Type.Optional(Type.String()),
    memo: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    nickname: Type.Optional(Type.String({ minLength: 0, maxLength: 50 })),
    valuationType: Type.Optional(Type.Union([Type.Literal('SYSTEM'), Type.Literal('MANUAL')])),
  },
  { ref: 'CreateAccountInfo' },
)

export type CreateAccountInfo = Static<typeof CreateAccountInfoSchema>

export const CreateAccountRequestSchema = Type.Object(
  { account: CreateAccountInfoSchema },
  { ref: 'CreateAccountRequest' },
)

export type CreateAccountRequest = Static<typeof CreateAccountRequestSchema>

export const CreateCobrandNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
  },
  { ref: 'CreateCobrandNotificationEvent' },
)

export type CreateCobrandNotificationEvent = Static<typeof CreateCobrandNotificationEventSchema>

export const CreateCobrandNotificationEventRequestSchema = Type.Object(
  { event: CreateCobrandNotificationEventSchema },
  { ref: 'CreateCobrandNotificationEventRequest' },
)

export type CreateCobrandNotificationEventRequest = Static<
  typeof CreateCobrandNotificationEventRequestSchema
>

export const CreateConfigsNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
  },
  { ref: 'CreateConfigsNotificationEvent' },
)

export type CreateConfigsNotificationEvent = Static<typeof CreateConfigsNotificationEventSchema>

export const CreateConfigsNotificationEventRequestSchema = Type.Object(
  { event: CreateConfigsNotificationEventSchema },
  { ref: 'CreateConfigsNotificationEventRequest' },
)

export type CreateConfigsNotificationEventRequest = Static<
  typeof CreateConfigsNotificationEventRequestSchema
>

export const CreatedAccountInfoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ readOnly: true })),
    accountNumber: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'CreatedAccountInfo' },
)

export type CreatedAccountInfo = Static<typeof CreatedAccountInfoSchema>

export const CreatedAccountResponseSchema = Type.Object(
  { account: Type.Optional(Type.Array(CreatedAccountInfoSchema, { readOnly: true })) },
  { ref: 'CreatedAccountResponse' },
)

export type CreatedAccountResponse = Static<typeof CreatedAccountResponseSchema>

export const DataExtractsAccountSchema = Type.Object(
  {
    '401kLoan': Type.Optional(MoneySchema),
    CONTAINER: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ],
        {
          description:
            'The type of service. E.g., Bank, Credit Card, Investment, Insurance, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'The account name as it appears at the site.<br>(The POST accounts service response return this field as name)<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    accountStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
          Type.Literal('TO_BE_CLOSED'),
          Type.Literal('CLOSED'),
          Type.Literal('DELETED'),
        ],
        {
          description:
            'The status of the account that is updated by the consumer through an application or an API. Valid Values: AccountStatus<br><b>Additional Details:</b><br><b>ACTIVE:</b> All the added manual and aggregated accounts status will be made "ACTIVE" by default. <br><b>TO_BE_CLOSED:</b> If the aggregated accounts are not found or closed in the data provider site, Yodlee system marks the status as TO_BE_CLOSED<br><b>INACTIVE:</b> Users can update the status as INACTIVE to stop updating and to stop considering the account in other services<br><b>CLOSED:</b> Users can update the status as CLOSED, if the account is closed with the provider. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    address: Type.Optional(AccountAddressSchema),
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the account(s) are added in the system.<br><b>Valid Values</b>: SYSTEM, USER<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    amountDue: Type.Optional(MoneySchema),
    annualPercentageYield: Type.Optional(
      Type.Number({
        description:
          'Annual percentage yield (APY) is a normalized representation of an interest rate, based on a compounding period of one year. APY generally refers to the rate paid to a depositor by a financial institution on an account.<br><b>Applicable containers</b>: bank<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    annuityBalance: Type.Optional(MoneySchema),
    apr: Type.Optional(
      Type.Number({
        description:
          'The annual percentage rate (APR) is the yearly rate of interest on the credit card account.<br><b>Additional Details:</b> The yearly percentage rate charged when a balance is held on a credit card. This rate of interest is applied every month on the outstanding credit card balance.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderAccountId: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The providerAccountIds that share the account with the primary providerAccountId that was created when the user had added the account for the first time.<br><b>Additional Details</b>: This attribute is returned in the response only if the account deduplication feature is enabled and the same account is mapped to more than one provider account IDs indicating the account is owned by more than one user, for example, joint accounts.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    availableBalance: Type.Optional(MoneySchema),
    availableCash: Type.Optional(MoneySchema),
    availableCredit: Type.Optional(MoneySchema),
    balance: Type.Optional(MoneySchema),
    bankTransferCode: Type.Optional(
      Type.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    cash: Type.Optional(MoneySchema),
    cashApr: Type.Optional(
      Type.Number({
        description:
          'Annual percentage rate applied to cash withdrawals on the card.<br><br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
      }),
    ),
    cashValue: Type.Optional(MoneySchema),
    classification: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('PERSONAL'),
          Type.Literal('CORPORATE'),
          Type.Literal('SMALL_BUSINESS'),
          Type.Literal('TRUST'),
          Type.Literal('ADD_ON_CARD'),
          Type.Literal('VIRTUAL_CARD'),
        ],
        {
          description:
            'The classification of the account such as personal, corporate, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, reward, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    collateral: Type.Optional(
      Type.String({
        description:
          'Property or possession offered to support a loan that can be seized on a default.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    coverage: Type.Optional(
      Type.Array(CoverageSchema, {
        description:
          'The coverage-related details of the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance,investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the account is created in the Yodlee system.<br><b>Additional Details:</b> It is the date when the user links or aggregates the account(s) that are held with the provider to the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    currentBalance: Type.Optional(MoneySchema),
    currentLevel: Type.Optional(
      Type.String({
        description:
          'Current level of the reward program the user is associated with. E.g. Silver, Jade etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    deathBenefit: Type.Optional(MoneySchema),
    derivedApr: Type.Optional(
      Type.Number({
        description:
          'Derived APR will be an estimated purchase APR based on consumers credit card transactions and credit card purchase.<br><b>Aggregated / Manual / Derived</b>: Derived<br><b>Applicable containers</b>: creditCard<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    displayedName: Type.Optional(
      Type.String({
        description:
          'The name or identification of the account owner, as it appears at the FI site. <br><b>Note:</b> The account holder name can be full or partial based on how it is displayed in the account summary page of the FI site. In most cases, the FI site does not display the full account holder name in the account summary page.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dueDate: Type.Optional(
      Type.String({
        description:
          'The date on which the due amount has to be paid. <br><b>Additional Details:</b><br><b>Credit Card:</b> The monthly date by when the minimum payment is due to be paid on the credit card account. <br><b>Loan:</b> The date on or before which the due amount should be paid.<br><b>Note:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    enrollmentDate: Type.Optional(
      Type.String({
        description:
          'Date on which the user is enrolled on the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    escrowBalance: Type.Optional(MoneySchema),
    estimatedDate: Type.Optional(
      Type.String({
        description:
          'The date on which the home value was estimated.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The date on which the insurance policy expires or matures.<br><b>Additional Details:</b> The due date at the account-level can differ from the due date field at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    faceAmount: Type.Optional(MoneySchema),
    frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAILY'),
          Type.Literal('ONE_TIME'),
          Type.Literal('WEEKLY'),
          Type.Literal('EVERY_2_WEEKS'),
          Type.Literal('SEMI_MONTHLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('SEMI_ANNUALLY'),
          Type.Literal('ANNUALLY'),
          Type.Literal('EVERY_2_MONTHS'),
          Type.Literal('EBILL'),
          Type.Literal('FIRST_DAY_MONTHLY'),
          Type.Literal('LAST_DAY_MONTHLY'),
          Type.Literal('EVERY_4_WEEKS'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The frequency of the billing cycle of the account in case of card. The frequency in which premiums are paid in an insurance policy such as monthly, quarterly, and annually. The frequency in which due amounts are paid in a loan  account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>:  creditCard, insurance, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    guarantor: Type.Optional(
      Type.String({
        description:
          'A nonprofit or state organization that works with lender, servicer, school, and the Department of Education to help successfully repay Federal Family Education Loan Program (FFELP) loans. If FFELP student loans default, the guarantor takes ownership of them.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    homeInsuranceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('HOME_OWNER'),
          Type.Literal('RENTAL'),
          Type.Literal('RENTER'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'Type of home insurance, like -<ul><li>HOME_OWNER</li><li>RENTAL</li><li>RENTER</li><li>etc..</li></ul><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    homeValue: Type.Optional(MoneySchema),
    id: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>GET investmentOptions</li><li>GET accounts/historicalBalances</li><li>POST accounts</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    includeInNetWorth: Type.Optional(
      Type.Boolean({
        description:
          'Used to determine  whether an account to be considered in the networth calculation.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank,creditCard,loan,investment,insurance,realEstate,otherAssets,otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestPaidLastYear: Type.Optional(MoneySchema),
    interestPaidYTD: Type.Optional(MoneySchema),
    interestRate: Type.Optional(
      Type.Number({
        description:
          '<br><b>Bank:</b> The interest rate offered by a FI to its depositors on a bank account.<br><b>Loan:</b> Interest rate applied on the loan.<br><b>Additional Details:</b><br><b>Note:</b> The Interest Rate field is only applicable for the following account types: savings, checking, money market, and certificate of deposit.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    interestRateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIXED'),
          Type.Literal('VARIABLE'),
          Type.Literal('UNKNOWN'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'The type of the interest rate, for example, fixed or variable.<br><b>Applicable containers</b>: loan<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    isAsset: Type.Optional(
      Type.Boolean({
        description:
          'The account to be considered as an asset or liability.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isDeleted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the account is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if an account is aggregated from a site or it is a manual account i.e. account information manually provided by the user.<br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastEmployeeContributionAmount: Type.Optional(MoneySchema),
    lastEmployeeContributionDate: Type.Optional(
      Type.String({
        description:
          'The date on which the last employee contribution was made to the 401k account.<br><b>Note:</b> The last employee contribution date field is derived from the transaction data and not aggregated from the FI site. The field is only applicable to the 401k account type.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: investment<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastPayment: Type.Optional(MoneySchema),
    lastPaymentAmount: Type.Optional(MoneySchema),
    lastPaymentDate: Type.Optional(
      Type.String({
        description:
          'The date on which the payment for the previous or current billing cycle is done.<br><b>Additional Details:</b> If the payment is already done for the current billing cycle, then the field indicates the payment date of the current billing cycle. If payment is yet to be done for the current billing cycle, then the field indicates the date on which the payment was made for any of the previous billing cycles. The last payment date at the account-level can differ from the last payment date at the statement-level, as the information in the aggregated card account data provides an up-to-date information to the consumer.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: creditCard, loan, insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date time the account information was last retrieved from the provider site and updated in the Yodlee system.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lender: Type.Optional(
      Type.String({
        description:
          'The financial institution that provides the loan.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lifeInsuranceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OTHER'),
          Type.Literal('TERM_LIFE_INSURANCE'),
          Type.Literal('UNIVERSAL_LIFE_INSURANCE'),
          Type.Literal('WHOLE_LIFE_INSURANCE'),
          Type.Literal('VARIABLE_LIFE_INSURANCE'),
          Type.Literal('ULIP'),
          Type.Literal('ENDOWMENT'),
        ],
        {
          description:
            'Type of life insurance.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    loanPayByDate: Type.Optional(
      Type.String({
        description:
          'The date by which the payoff amount should be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loanPayoffAmount: Type.Optional(MoneySchema),
    loanPayoffDetails: Type.Optional(LoanPayoffDetailsSchema),
    marginBalance: Type.Optional(MoneySchema),
    maturityAmount: Type.Optional(MoneySchema),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'The date when a certificate of deposit (CD/FD) matures or the final payment date of a loan at which point the principal amount (including pending interest) is due to be paid.<br><b>Additional Details:</b> The date when a certificate of deposit (CD) matures, i.e., the money in the CD can be withdrawn without paying an early withdrawal penalty.The final payment date of a loan, i.e., the principal amount (including pending interest) is due to be paid.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    memo: Type.Optional(
      Type.String({
        description:
          'The additional description or notes given by the user.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    minimumAmountDue: Type.Optional(MoneySchema),
    moneyMarketBalance: Type.Optional(MoneySchema),
    nextLevel: Type.Optional(
      Type.String({
        description:
          'The eligible next level of the rewards program.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    nickname: Type.Optional(
      Type.String({
        description:
          'The nickname of the account as provided by the consumer to identify an account. The account nickname can be used instead of the account name.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    originalLoanAmount: Type.Optional(MoneySchema),
    originationDate: Type.Optional(
      Type.String({
        description:
          'The date on which the loan is disbursed.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    overDraftLimit: Type.Optional(MoneySchema),
    policyEffectiveDate: Type.Optional(
      Type.String({
        description:
          'The date on which the insurance policy coverage commences.<br><b>Applicable containers</b>: insurance<br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyFromDate: Type.Optional(
      Type.String({
        description:
          'The date the insurance policy began.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyStatus: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('OTHER')], {
        description:
          'The status of the policy.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    policyTerm: Type.Optional(
      Type.String({
        description:
          'The duration for which the policy is valid or in effect. For example, one year, five years, etc.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    policyToDate: Type.Optional(
      Type.String({
        description:
          'The date to which the policy exists.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    premium: Type.Optional(MoneySchema),
    premiumPaymentTerm: Type.Optional(
      Type.String({
        description:
          'The number of years for which premium payments have to be made in a policy.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: insurance<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    primaryRewardUnit: Type.Optional(
      Type.String({
        description:
          'Primary reward unit for this reward program. E.g. miles, points, etc.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    principalBalance: Type.Optional(MoneySchema),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerId: Type.Optional(
      Type.String({
        description:
          'Identifier of the provider site. The primary key of provider resource. <br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    providerName: Type.Optional(
      Type.String({
        description:
          'Service provider or institution name where the account originates. This belongs to the provider resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    recurringPayment: Type.Optional(MoneySchema),
    remainingBalance: Type.Optional(MoneySchema),
    repaymentPlanType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STANDARD'),
          Type.Literal('GRADUATED'),
          Type.Literal('EXTENDED'),
          Type.Literal('INCOME_BASED'),
          Type.Literal('INCOME_CONTINGENT'),
          Type.Literal('INCOME_SENSITIVE'),
          Type.Literal('PAY_AS_YOU_EARN'),
          Type.Literal('REVISED_PAY_AS_YOU_EARN'),
        ],
        {
          description:
            'The type of repayment plan that the borrower prefers to repay the loan. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
    rewardBalance: Type.Optional(
      Type.Array(RewardBalanceSchema, {
        description:
          'Information of different reward balances associated with the account.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    runningBalance: Type.Optional(MoneySchema),
    shortBalance: Type.Optional(MoneySchema),
    sourceAccountStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('IN_REPAYMENT'),
          Type.Literal('DEFAULTED'),
          Type.Literal('IN_SCHOOL'),
          Type.Literal('IN_GRACE_PERIOD'),
          Type.Literal('DELINQUENCY'),
          Type.Literal('DEFERMENT'),
          Type.Literal('FORBEARANCE'),
        ],
        {
          description:
            'Indicates the status of the loan account. <br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values:</b><br>',
          readOnly: true,
        },
      ),
    ),
    sourceId: Type.Optional(
      Type.String({
        description:
          'A unique ID that the provider site has assigned to the account. The source ID is only available for the HELD accounts.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan,  reward<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    term: Type.Optional(
      Type.String({
        description:
          'The tenure for which the CD account is valid  or in case of loan, the number of years/months over which the loan amount  has to be repaid. <br><b>Additional Details:</b><br>  Bank: The Term field is only applicable for the account type CD.Loan: The period for which the loan agreement is in force. The period, before or at the end of which, the loan should either be repaid or renegotiated for another term.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, loan<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    totalCashLimit: Type.Optional(MoneySchema),
    totalCreditLimit: Type.Optional(MoneySchema),
    totalCreditLine: Type.Optional(MoneySchema),
    totalUnvestedBalance: Type.Optional(MoneySchema),
    totalVestedBalance: Type.Optional(MoneySchema),
    userClassification: Type.Optional(
      Type.Union([Type.Literal('BUSINESS'), Type.Literal('PERSONAL')], {
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br><b>Endpoints</b>:<ul><li>GET accounts </li><li>GET accounts/{accountId}</li><li>POST accounts</ul><li>GET dataExtracts/userData</li><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    valuationType: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('MANUAL')], {
        description:
          'The valuation type indicates whether the home value is calculated either manually or by Yodlee Partners.<br><br><b>Aggregated / Manual</b>: Manual<br><b>Applicable containers</b>: realEstate<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DataExtractsAccount' },
)

export type DataExtractsAccount = Static<typeof DataExtractsAccountSchema>

export const DataExtractsEventLinksSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ readOnly: true })),
    methodType: Type.Optional(Type.String({ readOnly: true })),
    rel: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DataExtractsEventLinks' },
)

export type DataExtractsEventLinks = Static<typeof DataExtractsEventLinksSchema>

export const DataExtractsUserSchema = Type.Object(
  { loginName: Type.Optional(Type.String({ readOnly: true })) },
  { ref: 'DataExtractsUser' },
)

export type DataExtractsUser = Static<typeof DataExtractsUserSchema>

export const DataExtractsEventUserDataSchema = Type.Object(
  {
    links: Type.Optional(Type.Array(DataExtractsEventLinksSchema, { readOnly: true })),
    user: Type.Optional(DataExtractsUserSchema),
  },
  { ref: 'DataExtractsEventUserData' },
)

export type DataExtractsEventUserData = Static<typeof DataExtractsEventUserDataSchema>

export const DataExtractsEventDataSchema = Type.Object(
  {
    fromDate: Type.Optional(Type.String({ readOnly: true })),
    toDate: Type.Optional(Type.String({ readOnly: true })),
    userCount: Type.Optional(Type.Integer({ readOnly: true })),
    userData: Type.Optional(Type.Array(DataExtractsEventUserDataSchema, { readOnly: true })),
  },
  { ref: 'DataExtractsEventData' },
)

export type DataExtractsEventData = Static<typeof DataExtractsEventDataSchema>

export const DataExtractsEventSchema = Type.Object(
  {
    data: Type.Optional(DataExtractsEventDataSchema),
    info: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'DataExtractsEvent' },
)

export type DataExtractsEvent = Static<typeof DataExtractsEventSchema>

export const DataExtractsEventResponseSchema = Type.Object(
  { event: Type.Optional(DataExtractsEventSchema) },
  { ref: 'DataExtractsEventResponse' },
)

export type DataExtractsEventResponse = Static<typeof DataExtractsEventResponseSchema>

export const DataExtractsHoldingSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: Type.Optional(MoneySchema),
    accruedInterest: Type.Optional(MoneySchema),
    contractQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: Type.Optional(MoneySchema),
    couponRate: Type.Optional(
      Type.Number({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: Type.Optional(
      Type.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: Type.Optional(
      Type.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: Type.Optional(
      Type.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('stock'),
          Type.Literal('mutualFund'),
          Type.Literal('bond'),
          Type.Literal('CD'),
          Type.Literal('option'),
          Type.Literal('moneyMarketFund'),
          Type.Literal('other'),
          Type.Literal('remic'),
          Type.Literal('future'),
          Type.Literal('commodity'),
          Type.Literal('currency'),
          Type.Literal('unitInvestmentTrust'),
          Type.Literal('employeeStockOption'),
          Type.Literal('insuranceAnnuity'),
          Type.Literal('unknown'),
          Type.Literal('preferredStock'),
          Type.Literal('ETF'),
          Type.Literal('warrants'),
          Type.Literal('ETN'),
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
        },
      ),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: Type.Optional(
      Type.Number({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: Type.Optional(
      Type.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: Type.Optional(
      Type.Union(
        [Type.Literal('put'), Type.Literal('call'), Type.Literal('unknown'), Type.Literal('other')],
        {
          description:
            'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    price: Type.Optional(MoneySchema),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: Type.Optional(
      Type.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: Type.Optional(
      Type.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: Type.Optional(
      Type.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: Type.Optional(MoneySchema),
    strikePrice: Type.Optional(MoneySchema),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: Type.Optional(
      Type.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: Type.Optional(
      Type.Number({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: Type.Optional(MoneySchema),
    value: Type.Optional(MoneySchema),
    vestedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: Type.Optional(
      Type.Number({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: Type.Optional(MoneySchema),
    vestingDate: Type.Optional(
      Type.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DataExtractsHolding' },
)

export type DataExtractsHolding = Static<typeof DataExtractsHoldingSchema>

export const DataExtractsProviderAccountSchema = Type.Object(
  {
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isDeleted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the provider account is deleted from the system.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    providerId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN_IN_PROGRESS'),
          Type.Literal('USER_INPUT_REQUIRED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PARTIAL_SUCCESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('MIGRATION_IN_PROGRESS'),
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'DataExtractsProviderAccount' },
)

export type DataExtractsProviderAccount = Static<typeof DataExtractsProviderAccountSchema>

export const DescriptionSchema = Type.Object(
  {
    consumer: Type.Optional(
      Type.String({
        description:
          'The description of the transaction as defined by the consumer. The consumer can define or provide more details of the transaction in this field.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
      }),
    ),
    original: Type.Optional(
      Type.String({
        description:
          'Original transaction description as it appears at the FI site.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    security: Type.Optional(
      Type.String({
        description:
          'The description will provide the actual name of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    simple: Type.Optional(
      Type.String({
        description:
          'The transaction description that appears at the FI site may not be self-explanatory, i.e., the source, purpose of the transaction may not be evident. Yodlee attempts to simplify and make the transaction meaningful to the consumer, and this simplified transaction description is provided in the simple description field.Note: The simple description field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Description' },
)

export type Description = Static<typeof DescriptionSchema>

export const MerchantSchema = Type.Object(
  {
    address: Type.Optional(AccountAddressSchema),
    categoryLabel: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The business categories of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    contact: Type.Optional(ContactSchema),
    coordinates: Type.Optional(CoordinatesSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Identifier of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('YODLEE'), Type.Literal('FACTUAL')], {
        description:
          'The source through which merchant information is retrieved.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    website: Type.Optional(
      Type.String({
        description:
          'The website of the merchant.<br><br><b>Applicable containers</b>: bank,creditCard,investment,loan<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Merchant' },
)

export type Merchant = Static<typeof MerchantSchema>

export const DataExtractsTransactionSchema = Type.Object(
  {
    CONTAINER: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ],
        {
          description:
            "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
          readOnly: true,
        },
      ),
    ),
    accountId: Type.Optional(
      Type.Integer({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    amount: Type.Optional(MoneySchema),
    baseType: Type.Optional(
      Type.Union([Type.Literal('CREDIT'), Type.Literal('DEBIT')], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categorySource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    categoryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER'),
          Type.Literal('DEFERRED_COMPENSATION'),
          Type.Literal('UNCATEGORIZE'),
          Type.Literal('INCOME'),
          Type.Literal('EXPENSE'),
        ],
        {
          description:
            'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
        },
      ),
    ),
    checkNumber: Type.Optional(
      Type.String({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      }),
    ),
    commission: Type.Optional(MoneySchema),
    createdDate: Type.Optional(Type.String({ readOnly: true })),
    cusipNumber: Type.Optional(
      Type.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(DescriptionSchema),
    detailCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    holdingDescription: Type.Optional(
      Type.String({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    interest: Type.Optional(MoneySchema),
    isDeleted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction is marked as deleted.<b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(Type.String({ readOnly: true })),
    memo: Type.Optional(
      Type.String({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    merchant: Type.Optional(MerchantSchema),
    parentCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    postDate: Type.Optional(
      Type.String({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    price: Type.Optional(MoneySchema),
    principal: Type.Optional(MoneySchema),
    quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    runningBalance: Type.Optional(MoneySchema),
    sedol: Type.Optional(
      Type.String({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    settleDate: Type.Optional(
      Type.String({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    sourceId: Type.Optional(
      Type.String({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      }),
    ),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('AGGREGATED'), Type.Literal('MANUAL')], {
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('POSTED'),
          Type.Literal('PENDING'),
          Type.Literal('SCHEDULED'),
          Type.Literal('FAILED'),
          Type.Literal('CLEARED'),
        ],
        {
          description:
            'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    subType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_HOLD'),
          Type.Literal('AUTH_REQUEST'),
          Type.Literal('OVERDRAFT_CHARGE'),
          Type.Literal('CREDIT_ADJUSTMENT'),
          Type.Literal('PIN_DEBIT'),
          Type.Literal('BANK_DIRECT_DEPOSIT'),
          Type.Literal('DIVIDEND_DEPOSIT'),
          Type.Literal('INTEREST_SAVINGS'),
          Type.Literal('INTEREST_ADJUSTMENT'),
          Type.Literal('ONLINE_PURCHASE'),
          Type.Literal('PURCHASED_WITH_CHECK'),
          Type.Literal('RECURRING_BILLING'),
          Type.Literal('TAX_PAYMENT'),
          Type.Literal('PAYMENT_BY_CHECK'),
          Type.Literal('PAYMENT_PLAN'),
          Type.Literal('FEE_REFUND'),
          Type.Literal('WIRE_TRANSFER_CHARGE'),
          Type.Literal('ACCOUNT_TO_ACCOUNT_TRANSFER'),
          Type.Literal('BANK_TO_BANK_TRANSACTION'),
          Type.Literal('BANK_TO_NON_BANK_ACCOUNT_TRANSFER'),
          Type.Literal('CASH_WITHDRAWAL_AT_FI'),
          Type.Literal('ATM_CASH_WITHDRAWAL'),
          Type.Literal('AUTH_PROCESSING'),
          Type.Literal('AUTH_RELEASE'),
          Type.Literal('PRE_AUTH'),
          Type.Literal('AUTH_COMPLETE'),
          Type.Literal('AUTH_VOID'),
          Type.Literal('BALANCE_ENQUIRY'),
          Type.Literal('ACCOUNT_VERIFICATION'),
          Type.Literal('PRE_AUTH_COMPLETION'),
          Type.Literal('SERVICE_CHARGE'),
          Type.Literal('SERVICE_CHARGE_FEE_REFUND'),
          Type.Literal('RETURNED_CHECK_CHARGE'),
          Type.Literal('RETURNED_CHECK_REIMBURSEMENT'),
          Type.Literal('CASH_ADVANCE'),
          Type.Literal('BILL_PAY_CHARGE'),
          Type.Literal('CHECK_IMAGE_SERVICE_CHARGE'),
          Type.Literal('OVERDRAFT_PROTECTION_CHARGE'),
          Type.Literal('STOP_PAYMENT_CHARGE'),
          Type.Literal('CHECKS_ORDERING_CHARGE'),
          Type.Literal('MONTHLY_MAINTENANCE_CHARGE'),
          Type.Literal('DEBIT_CARD_FEE'),
          Type.Literal('CONVENIENCE_FEE'),
          Type.Literal('PERSONAL_LOAN_CREDIT'),
          Type.Literal('CREDIT_CARD_CREDIT'),
          Type.Literal('AUTO_LOAN'),
          Type.Literal('HOME_LOAN_MORTGAGE'),
          Type.Literal('SHORT_TERM_CREDIT'),
          Type.Literal('SIGNATURE_DEBIT'),
          Type.Literal('CONTACT_LESS_DEBIT'),
          Type.Literal('DEFERRED_DEPOSIT'),
          Type.Literal('DEFERRED_BILL_PAY'),
          Type.Literal('INSTALLMENT_PAYMENT'),
          Type.Literal('RECURRING_SUBSCRIPTION_PAYMENT'),
          Type.Literal('HOLD_CHECK_PAYMENT'),
          Type.Literal('CAPITAL_GAINS_DISTIBUTION'),
          Type.Literal('CG_LONG_TERM_DEPOSIT'),
          Type.Literal('OPEN_SALE_DEPOSIT'),
          Type.Literal('INTEREST__CHECK'),
          Type.Literal('PURCHASE_VOID'),
          Type.Literal('PURCHASE_WITH_CREDIT_CARD'),
          Type.Literal('PURCHASE_WITH_DEBIT_CARD'),
          Type.Literal('CHARGE_A_REPEAT_CUSTOMER'),
          Type.Literal('DOWN_PAYMENT_OR_ANNUITY_PAYMENT_OR_DIRECT_PAYMENT'),
          Type.Literal('FEE_PAYMENT'),
          Type.Literal('FINANCE_CHARGE_REFUND'),
          Type.Literal('TRANSACTION_VOID'),
          Type.Literal('FEE_VOID'),
          Type.Literal('DEBIT_CARD_WITHDRAWAL_AT_STORE'),
          Type.Literal('ELECTRONIC_PAYMENT'),
          Type.Literal('ACH_DEBIT'),
          Type.Literal('ATM_TELLER_DEPOSIT'),
          Type.Literal('POS_DEBIT'),
          Type.Literal('BANK_ADJUSTMENT'),
          Type.Literal('CHARGES_FEES'),
          Type.Literal('INTEREST'),
          Type.Literal('DEPOSITS_CREDITS'),
          Type.Literal('PAYMENT'),
          Type.Literal('PURCHASE'),
          Type.Literal('REFUND'),
          Type.Literal('TRANSFER'),
          Type.Literal('WITHDRAWAL'),
          Type.Literal('OTHER_DEPOSITS'),
          Type.Literal('OTHER_WITHDRAWALS'),
          Type.Literal('ADJUSTMENT'),
          Type.Literal('FINANCE_CHARGE'),
          Type.Literal('OTHER_CHARGES_FEES'),
          Type.Literal('ANNUAL_FEE'),
          Type.Literal('DEPOSIT'),
          Type.Literal('DIRECT_DEPOSIT_SALARY'),
          Type.Literal('INVESTMENT_INCOME_CASH'),
          Type.Literal('SSA'),
          Type.Literal('REWARDS'),
          Type.Literal('CHECK_DEPOSIT'),
          Type.Literal('MOBILE_REMOTE_DEPOSIT'),
          Type.Literal('TELLER_DEPOSIT'),
          Type.Literal('TAX_REFUND'),
          Type.Literal('CREDIT_CARD_PAYMENT'),
          Type.Literal('INSURANCE_PAYMENT'),
          Type.Literal('UTILITIES_PAYMENT'),
          Type.Literal('CHILD_SUPPORT'),
          Type.Literal('LOAN'),
          Type.Literal('PERSONAL_LOAN'),
          Type.Literal('STUDENT_LOAN'),
          Type.Literal('SALES_TAX'),
          Type.Literal('REIMBURSEMENT'),
          Type.Literal('BALANCE_TRANSFER'),
          Type.Literal('WIRE_TRANSFER'),
          Type.Literal('OVERDRAFT_PROTECTION'),
          Type.Literal('DEBIT'),
          Type.Literal('CREDIT'),
          Type.Literal('NSF_FEES'),
        ],
        {
          description:
            'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
        },
      ),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    transactionDate: Type.Optional(
      Type.String({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      }),
    ),
    valoren: Type.Optional(
      Type.String({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DataExtractsTransaction' },
)

export type DataExtractsTransaction = Static<typeof DataExtractsTransactionSchema>

export const DataExtractsUserDataSchema = Type.Object(
  {
    account: Type.Optional(Type.Array(DataExtractsAccountSchema, { readOnly: true })),
    holding: Type.Optional(Type.Array(DataExtractsHoldingSchema, { readOnly: true })),
    providerAccount: Type.Optional(
      Type.Array(DataExtractsProviderAccountSchema, { readOnly: true }),
    ),
    totalTransactionsCount: Type.Optional(Type.Integer({ readOnly: true })),
    transaction: Type.Optional(Type.Array(DataExtractsTransactionSchema, { readOnly: true })),
    user: Type.Optional(DataExtractsUserSchema),
  },
  { ref: 'DataExtractsUserData' },
)

export type DataExtractsUserData = Static<typeof DataExtractsUserDataSchema>

export const DataExtractsUserDataResponseSchema = Type.Object(
  { userData: Type.Optional(Type.Array(DataExtractsUserDataSchema, { readOnly: true })) },
  { ref: 'DataExtractsUserDataResponse' },
)

export type DataExtractsUserDataResponse = Static<typeof DataExtractsUserDataResponseSchema>

export const DerivedCategorySummaryDetailsSchema = Type.Object(
  {
    creditTotal: Type.Optional(MoneySchema),
    date: Type.Optional(
      Type.String({
        description:
          'Date on which the credit and debit transactions had occured.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    debitTotal: Type.Optional(MoneySchema),
  },
  { ref: 'DerivedCategorySummaryDetails' },
)

export type DerivedCategorySummaryDetails = Static<typeof DerivedCategorySummaryDetailsSchema>

export const DerivedTransactionsLinksSchema = Type.Object(
  {
    transactions: Type.Optional(
      Type.String({
        description:
          'Link of the transaction API service that corresponds to the value derivation.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DerivedTransactionsLinks' },
)

export type DerivedTransactionsLinks = Static<typeof DerivedTransactionsLinksSchema>

export const DerivedCategorySummarySchema = Type.Object(
  {
    categoryId: Type.Optional(
      Type.Integer({
        description:
          'Id of the category. This information is provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    categoryName: Type.Optional(
      Type.String({
        description:
          'The name of the category.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    creditTotal: Type.Optional(MoneySchema),
    debitTotal: Type.Optional(MoneySchema),
    details: Type.Optional(
      Type.Array(DerivedCategorySummaryDetailsSchema, {
        description:
          'Credit and debit summary per date.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    links: Type.Optional(DerivedTransactionsLinksSchema),
  },
  { ref: 'DerivedCategorySummary' },
)

export type DerivedCategorySummary = Static<typeof DerivedCategorySummarySchema>

export const DerivedHoldingSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: Type.Optional(MoneySchema),
    accruedInterest: Type.Optional(MoneySchema),
    assetClassification: Type.Optional(AssetClassificationSchema),
    contractQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: Type.Optional(MoneySchema),
    couponRate: Type.Optional(
      Type.Number({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: Type.Optional(
      Type.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: Type.Optional(
      Type.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: Type.Optional(
      Type.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('stock'),
          Type.Literal('mutualFund'),
          Type.Literal('bond'),
          Type.Literal('CD'),
          Type.Literal('option'),
          Type.Literal('moneyMarketFund'),
          Type.Literal('other'),
          Type.Literal('remic'),
          Type.Literal('future'),
          Type.Literal('commodity'),
          Type.Literal('currency'),
          Type.Literal('unitInvestmentTrust'),
          Type.Literal('employeeStockOption'),
          Type.Literal('insuranceAnnuity'),
          Type.Literal('unknown'),
          Type.Literal('preferredStock'),
          Type.Literal('ETF'),
          Type.Literal('warrants'),
          Type.Literal('ETN'),
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
        },
      ),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: Type.Optional(
      Type.Number({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: Type.Optional(
      Type.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: Type.Optional(
      Type.Union(
        [Type.Literal('put'), Type.Literal('call'), Type.Literal('unknown'), Type.Literal('other')],
        {
          description:
            'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    price: Type.Optional(MoneySchema),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: Type.Optional(
      Type.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: Type.Optional(
      Type.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: Type.Optional(
      Type.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: Type.Optional(MoneySchema),
    strikePrice: Type.Optional(MoneySchema),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: Type.Optional(
      Type.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: Type.Optional(
      Type.Number({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: Type.Optional(MoneySchema),
    value: Type.Optional(MoneySchema),
    vestedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: Type.Optional(
      Type.Number({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: Type.Optional(MoneySchema),
    vestingDate: Type.Optional(
      Type.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DerivedHolding' },
)

export type DerivedHolding = Static<typeof DerivedHoldingSchema>

export const DerivedHoldingsAccountSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the account resource and the unique identifier for the account.<br>Required Feature Enablement: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    value: Type.Optional(MoneySchema),
  },
  { ref: 'DerivedHoldingsAccount' },
)

export type DerivedHoldingsAccount = Static<typeof DerivedHoldingsAccountSchema>

export const DerivedHoldingsSummarySchema = Type.Object(
  {
    account: Type.Optional(
      Type.Array(DerivedHoldingsAccountSchema, {
        description:
          'Accounts that contribute to the classification. <br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    classificationType: Type.Optional(
      Type.String({
        description:
          'The classification type of the security. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    classificationValue: Type.Optional(
      Type.String({
        description:
          'The classification value that corresponds to the classification type of the holding. The supported asset classification type and the values are provided in the /holdings/assetClassificationList.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    holding: Type.Optional(
      Type.Array(DerivedHoldingSchema, {
        description:
          'Securities that belong to the asset classification type and contributed to the summary value.<br><b>Required Feature Enablement</b>: Asset classification feature.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    value: Type.Optional(MoneySchema),
  },
  { ref: 'DerivedHoldingsSummary' },
)

export type DerivedHoldingsSummary = Static<typeof DerivedHoldingsSummarySchema>

export const DerivedHoldingsLinksSchema = Type.Object(
  { holdings: Type.Optional(Type.String({ readOnly: true })) },
  { ref: 'DerivedHoldingsLinks' },
)

export type DerivedHoldingsLinks = Static<typeof DerivedHoldingsLinksSchema>

export const DerivedHoldingSummaryResponseSchema = Type.Object(
  {
    holdingSummary: Type.Optional(Type.Array(DerivedHoldingsSummarySchema, { readOnly: true })),
    link: Type.Optional(DerivedHoldingsLinksSchema),
  },
  { ref: 'DerivedHoldingSummaryResponse' },
)

export type DerivedHoldingSummaryResponse = Static<typeof DerivedHoldingSummaryResponseSchema>

export const DerivedNetworthHistoricalBalanceSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Integer({ readOnly: true })),
    asOfDate: Type.Optional(
      Type.String({
        description:
          'Date as of when the balance is last  updated due to the auto account updates or user triggered updates. This balance will be carry forward for the days where there is no balance available in the system. <br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
    balance: Type.Optional(MoneySchema),
    dataSourceType: Type.Optional(
      Type.Union([Type.Literal('S'), Type.Literal('C'), Type.Literal('CF')], {
        description:
          'The source of balance information.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'Date for which the account balance was provided.  This balance could be a carryforward, calculated or a scraped balance. AdditIonal Details: scraped: Balance shown in the provider site. This balance gets stored in Yodlee system during system/user account updates. carryForward : Balance carried forward from the scraped balance to the days for which the balance was not available in the system. Balance may not be available for all the days in the system due to MFA information required, error in the site, credential changes, etc. calculated: Balances that gets calculated for the days that are prior to the account added date.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li><li>GET derived/networth</li></ul>',
        readOnly: true,
      }),
    ),
    isAsset: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the balance is an asset or liability.<br><br><b>Account Type</b>: Aggregated and Manual<br><b>Applicable containers</b>: bank, creditCard, investment, insurance, realEstate, loan<br><b>Endpoints</b>:<ul><li>GET accounts/historicalBalances</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DerivedNetworthHistoricalBalance' },
)

export type DerivedNetworthHistoricalBalance = Static<typeof DerivedNetworthHistoricalBalanceSchema>

export const DerivedNetworthSchema = Type.Object(
  {
    asset: Type.Optional(MoneySchema),
    date: Type.Optional(
      Type.String({
        description:
          'The date as of when the networth information is provided.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      }),
    ),
    historicalBalances: Type.Optional(
      Type.Array(DerivedNetworthHistoricalBalanceSchema, {
        description:
          'Balances of the accounts over the period of time.<br><br><b>Applicable containers</b>: bank, creditcard, investment, insurance, realEstate, loan<br>',
        readOnly: true,
      }),
    ),
    liability: Type.Optional(MoneySchema),
    networth: Type.Optional(MoneySchema),
  },
  { ref: 'DerivedNetworth' },
)

export type DerivedNetworth = Static<typeof DerivedNetworthSchema>

export const DerivedNetworthResponseSchema = Type.Object(
  { networth: Type.Optional(Type.Array(DerivedNetworthSchema, { readOnly: true })) },
  { ref: 'DerivedNetworthResponse' },
)

export type DerivedNetworthResponse = Static<typeof DerivedNetworthResponseSchema>

export const DerivedTransactionsSummarySchema = Type.Object(
  {
    categorySummary: Type.Optional(
      Type.Array(DerivedCategorySummarySchema, {
        description:
          'Summary of transaction amouts at category level.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br>',
        readOnly: true,
      }),
    ),
    categoryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER'),
          Type.Literal('DEFERRED_COMPENSATION'),
          Type.Literal('UNCATEGORIZE'),
          Type.Literal('INCOME'),
          Type.Literal('EXPENSE'),
        ],
        {
          description:
            'Type of categories provided by transactions/categories service.<br><br><b>Applicable containers</b>: creditCard, bank, investment<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    creditTotal: Type.Optional(MoneySchema),
    debitTotal: Type.Optional(MoneySchema),
    links: Type.Optional(DerivedTransactionsLinksSchema),
  },
  { ref: 'DerivedTransactionsSummary' },
)

export type DerivedTransactionsSummary = Static<typeof DerivedTransactionsSummarySchema>

export const DerivedTransactionSummaryResponseSchema = Type.Object(
  {
    links: Type.Optional(DerivedTransactionsLinksSchema),
    transactionSummary: Type.Optional(
      Type.Array(DerivedTransactionsSummarySchema, { readOnly: true }),
    ),
  },
  { ref: 'DerivedTransactionSummaryResponse' },
)

export type DerivedTransactionSummaryResponse = Static<
  typeof DerivedTransactionSummaryResponseSchema
>

export const DetailCategorySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of the detail category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the detail category<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DetailCategory' },
)

export type DetailCategory = Static<typeof DetailCategorySchema>

export const DocumentSchema = Type.Object(
  {
    accountID: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the account. The account ID to which the document is linked.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    docType: Type.Optional(
      Type.Union([Type.Literal('STMT'), Type.Literal('TAX'), Type.Literal('EBILL')], {
        description:
          'Indicates the type of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    formType: Type.Optional(
      Type.String({
        description:
          'Indicates the type of the tax form.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicates the date and time the document was last updated.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Indicates the name of the document.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Indicates the source of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Indicates the status of the document download.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentDownloadSchema = Type.Object(
  {
    docContent: Type.Optional(
      Type.String({
        description:
          'Contents of the document in Base64 format.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "The document's primary key and unique identifier.<br><br><b>Applicable containers</b>: bank, investment, creditCard, loan, insurance<br>",
        readOnly: true,
      }),
    ),
  },
  { ref: 'DocumentDownload' },
)

export type DocumentDownload = Static<typeof DocumentDownloadSchema>

export const DocumentDownloadResponseSchema = Type.Object(
  { document: Type.Optional(Type.Array(DocumentDownloadSchema, { readOnly: true })) },
  { ref: 'DocumentDownloadResponse' },
)

export type DocumentDownloadResponse = Static<typeof DocumentDownloadResponseSchema>

export const DocumentResponseSchema = Type.Object(
  { document: Type.Optional(Type.Array(DocumentSchema, { readOnly: true })) },
  { ref: 'DocumentResponse' },
)

export type DocumentResponse = Static<typeof DocumentResponseSchema>

export const EvaluateAccountAddressSchema = Type.Object(
  {
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    address3: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    sourceType: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    street: Type.String(),
    type: Type.Optional(
      Type.Union([
        Type.Literal('HOME'),
        Type.Literal('BUSINESS'),
        Type.Literal('POBOX'),
        Type.Literal('RETAIL'),
        Type.Literal('OFFICE'),
        Type.Literal('SMALL_BUSINESS'),
        Type.Literal('COMMUNICATION'),
        Type.Literal('PERMANENT'),
        Type.Literal('STATEMENT_ADDRESS'),
        Type.Literal('PAYMENT'),
        Type.Literal('PAYOFF'),
        Type.Literal('UNKNOWN'),
      ]),
    ),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'EvaluateAccountAddress' },
)

export type EvaluateAccountAddress = Static<typeof EvaluateAccountAddressSchema>

export const EvaluateAddressRequestSchema = Type.Object(
  { address: EvaluateAccountAddressSchema },
  { ref: 'EvaluateAddressRequest' },
)

export type EvaluateAddressRequest = Static<typeof EvaluateAddressRequestSchema>

export const EvaluateAddressResponseSchema = Type.Object(
  {
    address: Type.Optional(Type.Array(AccountAddressSchema, { readOnly: true })),
    isValidAddress: Type.Optional(Type.Boolean()),
  },
  { ref: 'EvaluateAddressResponse' },
)

export type EvaluateAddressResponse = Static<typeof EvaluateAddressResponseSchema>

export const OptionSchema = Type.Object(
  {
    displayText: Type.Optional(
      Type.String({
        description:
          'The text that is displayed to the user for that option in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    isSelected: Type.Optional(
      Type.Boolean({
        description:
          'The option that is selected by default in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    optionValue: Type.Optional(
      Type.String({
        description:
          'The value that is associated with the option.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { ref: 'Option' },
)

export type Option = Static<typeof OptionSchema>

export const FieldSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'Identifier for the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Image displayed at the endsite.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a field is an optional field or a mandatory field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    isValueProvided: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the answer to the security question already exists in the Yodlee system.Persuading the user to provide the answer to the security question again during the edit-credential flow can be avoided.<br><br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=questions</li><li>GET providerAccounts/{providerAccountId}? include=questions</li></ul>',
        readOnly: true,
      }),
    ),
    maxLength: Type.Optional(
      Type.Integer({
        description:
          'The maximum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    minLength: Type.Optional(
      Type.Integer({
        description:
          'The minimum length of the login form field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the field.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    option: Type.Optional(
      Type.Array(OptionSchema, {
        description:
          'Provides the different values that are available for the user to choose. This field is applicable for drop-down or radio field types.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'The prefix string that has to be displayed before the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    suffix: Type.Optional(
      Type.String({
        description:
          'The suffix string that has to be displayed next to the field value.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('password'),
          Type.Literal('option'),
          Type.Literal('checkbox'),
          Type.Literal('radio'),
          Type.Literal('image'),
        ],
        {
          description:
            'This indicates the display type of the field. For example, text box, image, etc. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value expected from the user for the field. This will be blank and is expected to be filled and sent back when submitting the login or MFA information.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    valueEditable: Type.Optional(
      Type.String({
        description:
          'Indicates whether the field is editable or not.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const FieldOperationSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Union([Type.Literal('amount'), Type.Literal('description')], {
        description:
          'Field for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>amount</li><li>description</li></ul><b>Applicable Values</b><br>',
      }),
    ),
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('numberEquals'),
          Type.Literal('numberLessThan'),
          Type.Literal('numberLessThanEquals'),
          Type.Literal('numberGreaterThan'),
          Type.Literal('numberGreaterThanEquals'),
          Type.Literal('stringEquals'),
          Type.Literal('stringContains'),
        ],
        {
          description:
            'Operation for which the clause is created.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable values (depends on the value of field)</b>:<ul><li>field is <b>description</b> -> operation can be<ol><li>stringEquals</li><li>stringContains</li></ol></li><li>field is <b>amount</b> -> operation can be<ol><li>numberEquals</li><li>numberLessThan</li><li>numberLessThanEquals</li><li>numberGreaterThan</li><li>numberGreaterThanEquals</li></ol></li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
    value: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>: bank, creditCard, investment, insurance, loan<br><b>Applicable Values</b>:<ul><li>field is <b>description</b> -> value should be <b>min of 3 and max of 50 characters</b></li><li>field is <b>amount</b> -> value should be <b> min value of 0 and a max value of 99999999999.99</b></li></ul>',
        },
      ),
    ),
  },
  { ref: 'FieldOperation' },
)

export type FieldOperation = Static<typeof FieldOperationSchema>

export const HoldingSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the account to which the security is linked.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    accruedIncome: Type.Optional(MoneySchema),
    accruedInterest: Type.Optional(MoneySchema),
    assetClassification: Type.Optional(
      Type.Array(AssetClassificationSchema, {
        description:
          'Asset classification applied to the holding. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    contractQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of tradeable units in a contract.<br><b>Note</b>: The contract quantity field is only applicable to commodity and currency.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    costBasis: Type.Optional(MoneySchema),
    couponRate: Type.Optional(
      Type.Number({
        description:
          'The stated interest rate for a bond.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on which the holding is created in the Yodlee system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusipNumber: Type.Optional(
      Type.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies most the financial instruments in the United States and Canada.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description (name) for the holding (E.g., Cisco Systems)<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    enrichedDescription: Type.Optional(
      Type.String({
        description:
          'The enrichedDescription is the security description of the normalized holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exercisedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of the employee stock options that are already exercised or bought by the employee.<br><b>Note</b>: Once the employee stock options is exercised, they are either converted to cash value or equity positions depending on the FI. The exercised quantity field is only applicable to employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        description:
          'The date on which an option, right or warrant expires.<br><b>Note</b>: The expiration date field is only applicable to options and employee stock options.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    grantDate: Type.Optional(
      Type.String({
        description:
          'The date on which equity awards like ESOP, RSU, etc., are issued or granted.<br><b>Note</b>: The grant date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    holdingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('stock'),
          Type.Literal('mutualFund'),
          Type.Literal('bond'),
          Type.Literal('CD'),
          Type.Literal('option'),
          Type.Literal('moneyMarketFund'),
          Type.Literal('other'),
          Type.Literal('remic'),
          Type.Literal('future'),
          Type.Literal('commodity'),
          Type.Literal('currency'),
          Type.Literal('unitInvestmentTrust'),
          Type.Literal('employeeStockOption'),
          Type.Literal('insuranceAnnuity'),
          Type.Literal('unknown'),
          Type.Literal('preferredStock'),
          Type.Literal('ETF'),
          Type.Literal('warrants'),
          Type.Literal('ETN'),
        ],
        {
          description:
            'Type of holding<br><br><b>Applicable containers</b>: investment, insurance<br>',
          readOnly: true,
        },
      ),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the security added in the system. This is the primary key of the holding resource.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: Type.Optional(
      Type.Number({
        description:
          'The interest rate on a CD.<br><b>Note</b>: The interest rate field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isShort: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the holding is a short trading.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'The ISIN (International Securities Identification Number) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Note</b>: The ISIN field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date when the information was last updated in the system.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    matchStatus: Type.Optional(
      Type.String({
        description:
          'Indicates the security match status id of the investment option identified during security normalization.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'The stated maturity date of a bond or CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    optionType: Type.Optional(
      Type.Union(
        [Type.Literal('put'), Type.Literal('call'), Type.Literal('unknown'), Type.Literal('other')],
        {
          description:
            'The type of the option position (i.e., put or call).<br><b>Note</b>: The option type field is only applicable to options.<br><br><b>Applicable containers</b>: investment<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    price: Type.Optional(MoneySchema),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          "Unique identifier for the user's association with the provider.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity held for the holding.<br><b>Note</b>: Only for bonds the quantity field indicates the normalized quantity and not the quantity aggregated from the site. The quantity field is only applicable to restricted stock units/awards, performance units, currency, and commodity.<br>For insurance container, the field is only applicable for insurance annuity and variable life insurance types.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityStyle: Type.Optional(
      Type.String({
        description:
          'Indicates the security style of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    securityType: Type.Optional(
      Type.String({
        description:
          'Indicates the security type of holding identified through the security service.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: Type.Optional(
      Type.String({
        description:
          'The SEDOL (Stock Exchange Daily Official List) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    spread: Type.Optional(MoneySchema),
    strikePrice: Type.Optional(MoneySchema),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    term: Type.Optional(
      Type.String({
        description:
          'The fixed duration for which the bond or CD is issued.<br><b>Note</b>: The term field is only applicable to CD.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedQuantity: Type.Optional(
      Type.Number({
        description:
          'Indicates the number of unvested quantity or units.<br><b>Note</b>: The unvested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    unvestedValue: Type.Optional(MoneySchema),
    value: Type.Optional(MoneySchema),
    vestedQuantity: Type.Optional(
      Type.Number({
        description:
          'The quantity of units or shares that are already vested on a vest date.<br><b>Note</b>: The vested quantity field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedSharesExercisable: Type.Optional(
      Type.Number({
        description:
          'The number of vested shares that can be exercised by the employee. It is usually equal to the vested quantity.<br><b>Note</b>: The vested shares exercisable field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    vestedValue: Type.Optional(MoneySchema),
    vestingDate: Type.Optional(
      Type.String({
        description:
          'The date on which a RSU, RSA, or an employee stock options become vested.<br><b>Note</b>: The vesting date field is only applicable to employee stock options, restricted stock units/awards, performance units, etc.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Holding' },
)

export type Holding = Static<typeof HoldingSchema>

export const HoldingAssetClassificationListResponseSchema = Type.Object(
  {
    assetClassificationList: Type.Optional(
      Type.Array(AssetClassificationListSchema, { readOnly: true }),
    ),
  },
  { ref: 'HoldingAssetClassificationListResponse' },
)

export type HoldingAssetClassificationListResponse = Static<
  typeof HoldingAssetClassificationListResponseSchema
>

export const HoldingResponseSchema = Type.Object(
  { holding: Type.Optional(Type.Array(HoldingSchema, { readOnly: true })) },
  { ref: 'HoldingResponse' },
)

export type HoldingResponse = Static<typeof HoldingResponseSchema>

export const StockExchangeDetailSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({
        description:
          'Country codes are geocodes developed to represent countries and dependent areas.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'ISO codes of currency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    exchangeCode: Type.Optional(
      Type.String({
        description:
          'An Exchange code is a four-character code used to identify stock markets and other trading exchanges within global trading.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'Ticker symbol representing particular securities listed on an exchange.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'StockExchangeDetail' },
)

export type StockExchangeDetail = Static<typeof StockExchangeDetailSchema>

export const SecuritySchema = Type.Object(
  {
    accrualMethod: Type.Optional(
      Type.String({
        description:
          'The method in which interest is accrued or earned.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    agencyFactor: Type.Optional(
      Type.Number({
        description:
          'Agency factor of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    callDate: Type.Optional(
      Type.String({
        description:
          'Next call date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    callPrice: Type.Optional(
      Type.Number({
        description:
          'Next call price of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cdscFundFlag: Type.Optional(
      Type.Boolean({
        description:
          'cdsc fund flag of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    closedFlag: Type.Optional(
      Type.Boolean({
        description:
          '<b>true</b>:Closed for all investors , <b>false</b>: Open to all investors.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    cusip: Type.Optional(
      Type.String({
        description:
          'A CUSIP is a nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description (name) of the security. For example, Cisco Systems.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    federalTaxable: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating federal taxable.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    firmEligible: Type.Optional(
      Type.String({
        description:
          '<b>1</b>- indicates Eligible,<b>0</b>- indicates firm is not eligible.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    firstCouponDate: Type.Optional(
      Type.String({
        description:
          'First coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    frequency: Type.Optional(
      Type.Integer({
        description:
          'Coupon Frequency.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    fundFamily: Type.Optional(
      Type.String({
        description:
          'Mutual Fund Family Name.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    gicsSector: Type.Optional(
      Type.String({
        description:
          'GICS Sector is a categorization the S&P assigns to all publically traded companies. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    incomeCurrency: Type.Optional(
      Type.String({
        description:
          'ISO 4217 currency code indicating income currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    interestRate: Type.Optional(
      Type.Number({
        description:
          "The rate of interest paid annually, expressed as a percentage of the bond's par or face value.<br><br><b>Applicable containers</b>: investment, insurance<br>",
        readOnly: true,
      }),
    ),
    isDummySecurity: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the security is a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isEnvestnetDummySecurity: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating a dummy security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isSyntheticSecurity: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the security is a simulated security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'The International Securities Identification Number (ISIN) is used worldwide to identify specific securities. It is equivalent to CUSIP for international markets.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    issueDate: Type.Optional(
      Type.String({
        description:
          'Issue date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    issueTypeMultiplier: Type.Optional(
      Type.Number({
        description:
          'Price units corresponding to the security style. This is used to derive actual price of the security from market value.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    lastCouponDate: Type.Optional(
      Type.String({
        description:
          'Last coupon date of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    lastModifiedDate: Type.Optional(
      Type.String({
        description:
          'The last updated date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    maturityDate: Type.Optional(
      Type.String({
        description:
          'Maturity date of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    minimumPurchase: Type.Optional(
      Type.Integer({
        description:
          'Minimum purchase of security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    moodyRating: Type.Optional(
      Type.String({
        description:
          'Unique identifier for Moody rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sAndPRating: Type.Optional(
      Type.String({
        description:
          'Unique identifier for S&P rating on Envestnet platform.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sector: Type.Optional(
      Type.String({
        description:
          'Identifier of the sector to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    sedol: Type.Optional(
      Type.String({
        description:
          'The Stock Exchange Daily Official List (SEDOL) is a set of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><b>Note</b>: The SEDOL field is only applicable to the trade related transactions.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    shareClass: Type.Optional(
      Type.String({
        description:
          'Share class of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    stateTaxable: Type.Optional(
      Type.Boolean({
        description:
          'The state in which the security is taxed.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    stockExchangeDetails: Type.Optional(
      Type.Array(StockExchangeDetailSchema, {
        description:
          'Securities exchange provide the securities information at the corresponding exchanges. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    style: Type.Optional(
      Type.String({
        description:
          'Classification of the style for the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    subSector: Type.Optional(
      Type.String({
        description:
          'GICS sector ID to which the security belongs to.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    tradeCurrencyCode: Type.Optional(
      Type.String({
        description:
          'ISO 4217 currency code indicating trading currency of the security.<br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Indicates the type of security like stocks, mutual fund, etc. <br><br><b>Applicable containers</b>: investment, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Security' },
)

export type Security = Static<typeof SecuritySchema>

export const SecurityHoldingSchema = Type.Object(
  { id: Type.Optional(Type.String({ readOnly: true })), security: Type.Optional(SecuritySchema) },
  { ref: 'SecurityHolding' },
)

export type SecurityHolding = Static<typeof SecurityHoldingSchema>

export const HoldingSecuritiesResponseSchema = Type.Object(
  { holding: Type.Optional(Type.Array(SecurityHoldingSchema, { readOnly: true })) },
  { ref: 'HoldingSecuritiesResponse' },
)

export type HoldingSecuritiesResponse = Static<typeof HoldingSecuritiesResponseSchema>

export const HoldingTypeListResponseSchema = Type.Object(
  {
    holdingType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('stock'),
          Type.Literal('mutualFund'),
          Type.Literal('bond'),
          Type.Literal('CD'),
          Type.Literal('option'),
          Type.Literal('moneyMarketFund'),
          Type.Literal('other'),
          Type.Literal('remic'),
          Type.Literal('future'),
          Type.Literal('commodity'),
          Type.Literal('currency'),
          Type.Literal('unitInvestmentTrust'),
          Type.Literal('employeeStockOption'),
          Type.Literal('insuranceAnnuity'),
          Type.Literal('unknown'),
          Type.Literal('preferredStock'),
          Type.Literal('ETF'),
          Type.Literal('warrants'),
          Type.Literal('ETN'),
        ]),
        { readOnly: true },
      ),
    ),
  },
  { ref: 'HoldingTypeListResponse' },
)

export type HoldingTypeListResponse = Static<typeof HoldingTypeListResponseSchema>

export const RowSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Array(FieldSchema, {
        description:
          'Details of fields that belong to the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    fieldRowChoice: Type.Optional(
      Type.String({
        description:
          'Fields that belong to a particular choice are collected together using this field.<br><b>Recommendations</b>: All the field row choices label to be grouped and displayed as options to the customer. On choosing a particular choice field, we recommend displaying the fields relevant to them. First field choice could be selected by default.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    form: Type.Optional(
      Type.String({
        description:
          'Form denotes the set of the fields that are related. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the row.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label text displayed for a row in the form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { ref: 'Row' },
)

export type Row = Static<typeof RowSchema>

export const LoginFormSchema = Type.Object(
  {
    forgetPasswordURL: Type.Optional(
      Type.String({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    formType: Type.Optional(
      Type.Union(
        [
          Type.Literal('login'),
          Type.Literal('questionAndAnswer'),
          Type.Literal('token'),
          Type.Literal('image'),
        ],
        {
          description:
            'The type of the forms for which the user information is required.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The identifier of the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
    loginHelp: Type.Optional(
      Type.String({
        description:
          'The help that can be displayed to the customer in the login form.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    mfaInfoText: Type.Optional(
      Type.String({
        description:
          "The text displayed in the provider site while requesting the user's MFA information. This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>",
        readOnly: true,
      }),
    ),
    mfaInfoTitle: Type.Optional(
      Type.String({
        description:
          'The title for the MFA information demanded from the user.This is the title displayed in the provider site.This field is applicable for MFA form types only. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    mfaTimeout: Type.Optional(
      Type.Integer({
        description:
          'The amount of time before which the user is expected to provide MFA information. This field is applicable for MFA form types only. This would be an useful information that could be displayed to the users. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    row: Type.Optional(
      Type.Array(RowSchema, {
        description:
          'This indicates one row in the form. The row will have one label. But it may have single or multiple fields.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li></ul>',
      }),
    ),
  },
  { ref: 'LoginForm' },
)

export type LoginForm = Static<typeof LoginFormSchema>

export const ProfileSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(AccountAddressSchema, {
        description:
          'Address available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    email: Type.Optional(
      Type.Array(EmailSchema, {
        description:
          'Email Id available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          'Gender of the provider account holder.<br><br><b>Aggregated / Manual</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
    identifier: Type.Optional(
      Type.Array(IdentifierSchema, {
        description:
          'Identifiers available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(NameSchema),
    phoneNumber: Type.Optional(
      Type.Array(PhoneNumberSchema, {
        description:
          'Phone number available in the profile page of the account.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const ProviderAccountPreferencesSchema = Type.Object(
  {
    isAutoRefreshEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if auto-refreshes have to be triggered for the provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      }),
    ),
    isDataExtractsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the updates to the provider account should be part of the data extracts event notification or the data extract data retrieval service.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts?include=preferences</li><li>GET providerAccounts/{providerAccountId}?include=preferences</li></ul>',
      }),
    ),
    linkedProviderAccountId: Type.Optional(
      Type.Integer({
        description:
          'LinkedproviderAccountd is a providerAccountId linked by the user to the primary provider account. <br>LinkedProviderAccountId and the providerAccountId belongs to the same institution.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li><li>GET Provider Accounts</li></ul>',
      }),
    ),
  },
  { ref: 'ProviderAccountPreferences' },
)

export type ProviderAccountPreferences = Static<typeof ProviderAccountPreferencesSchema>

export const ProviderAccountSchema = Type.Object(
  {
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    consentId: Type.Optional(
      Type.Integer({
        description:
          'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    preferences: Type.Optional(ProviderAccountPreferencesSchema),
    providerId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN_IN_PROGRESS'),
          Type.Literal('USER_INPUT_REQUIRED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PARTIAL_SUCCESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('MIGRATION_IN_PROGRESS'),
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'ProviderAccount' },
)

export type ProviderAccount = Static<typeof ProviderAccountSchema>

export const ProviderAccountDetailSchema = Type.Object(
  {
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    consentId: Type.Integer({
      description:
        'Consent Id generated through POST Consent.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
    }),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: Type.Optional(
      Type.Array(LoginFormSchema, {
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    preferences: Type.Optional(ProviderAccountPreferencesSchema),
    providerId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN_IN_PROGRESS'),
          Type.Literal('USER_INPUT_REQUIRED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PARTIAL_SUCCESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('MIGRATION_IN_PROGRESS'),
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'ProviderAccountDetail' },
)

export type ProviderAccountDetail = Static<typeof ProviderAccountDetailSchema>

export const ProviderAccountDetailResponseSchema = Type.Object(
  { providerAccount: Type.Optional(Type.Array(ProviderAccountDetailSchema, { readOnly: true })) },
  { ref: 'ProviderAccountDetailResponse' },
)

export type ProviderAccountDetailResponse = Static<typeof ProviderAccountDetailResponseSchema>

export const ProviderAccountPreferencesRequestSchema = Type.Object(
  { preferences: Type.Optional(ProviderAccountPreferencesSchema) },
  { ref: 'ProviderAccountPreferencesRequest' },
)

export type ProviderAccountPreferencesRequest = Static<
  typeof ProviderAccountPreferencesRequestSchema
>

export const ProviderAccountProfileSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for profile<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
    profile: Type.Optional(
      Type.Array(ProfileSchema, {
        description:
          'PII related data like address, name, phoneNumber, identifier and email.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts/profile</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProviderAccountProfile' },
)

export type ProviderAccountProfile = Static<typeof ProviderAccountProfileSchema>

export const ProvidersDatasetSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Array(AttributeSchema, {
        description:
          'The name of the dataset attribute suported by the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
      }),
    ),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIC_AGG_DATA'),
          Type.Literal('ADVANCE_AGG_DATA'),
          Type.Literal('ACCT_PROFILE'),
          Type.Literal('DOCUMENT'),
        ],
        {
          description:
            'The name of the dataset requested from the provider site<br><br><b>Account Type</b>: Manual<br><b>Endpoints</b>:<ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
  },
  { ref: 'ProvidersDataset' },
)

export type ProvidersDataset = Static<typeof ProvidersDatasetSchema>

export const ProviderAccountRequestSchema = Type.Object(
  {
    aggregationSource: Type.Optional(Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')])),
    consentId: Type.Optional(
      Type.Integer({
        description:
          'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
      }),
    ),
    dataset: Type.Optional(Type.Array(ProvidersDatasetSchema)),
    datasetName: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BASIC_AGG_DATA'),
          Type.Literal('ADVANCE_AGG_DATA'),
          Type.Literal('ACCT_PROFILE'),
          Type.Literal('DOCUMENT'),
        ]),
      ),
    ),
    field: Type.Array(FieldSchema),
    preferences: Type.Optional(ProviderAccountPreferencesSchema),
  },
  { ref: 'ProviderAccountRequest' },
)

export type ProviderAccountRequest = Static<typeof ProviderAccountRequestSchema>

export const ProviderAccountResponseSchema = Type.Object(
  { providerAccount: Type.Optional(Type.Array(ProviderAccountSchema, { readOnly: true })) },
  { ref: 'ProviderAccountResponse' },
)

export type ProviderAccountResponse = Static<typeof ProviderAccountResponseSchema>

export const ProviderAccountUserProfileResponseSchema = Type.Object(
  { providerAccount: Type.Optional(Type.Array(ProviderAccountProfileSchema, { readOnly: true })) },
  { ref: 'ProviderAccountUserProfileResponse' },
)

export type ProviderAccountUserProfileResponse = Static<
  typeof ProviderAccountUserProfileResponseSchema
>

export const ProviderDetailSchema = Type.Object(
  {
    PRIORITY: Type.Optional(
      Type.Union(
        [
          Type.Literal('POPULAR'),
          Type.Literal('SUGGESTED'),
          Type.Literal('COBRAND'),
          Type.Literal('SEARCH'),
          Type.Literal('ALL'),
        ],
        {
          description:
            'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountType: Type.Optional(
      Type.Array(Type.Union([Type.Literal('CURRENT'), Type.Literal('BROKERAGE_CASH')]), {
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    authParameter: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('authorizationCode'),
          Type.Literal('idToken'),
          Type.Literal('authResponse'),
        ]),
        {
          description:
            'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
          readOnly: true,
        },
      ),
    ),
    authType: Type.Optional(
      Type.Union(
        [Type.Literal('OAUTH'), Type.Literal('CREDENTIALS'), Type.Literal('MFA_CREDENTIALS')],
        {
          description:
            'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    baseUrl: Type.Optional(
      Type.String({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    capability: Type.Optional(
      Type.Array(CapabilitySchema, {
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      }),
    ),
    countryISOCode: Type.Optional(
      Type.String({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(ProvidersDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    favicon: Type.Optional(
      Type.String({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAddedByUser: Type.Optional(
      Type.String({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAutoRefreshEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isConsentRequired: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    languageISOCode: Type.Optional(
      Type.String({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    lastModified: Type.Optional(
      Type.String({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: Type.Optional(
      Type.Array(LoginFormSchema, {
        description:
          'This entity represents the structure of the login or MFA form that is displayed to the user at the provider site. For performance reasons, this field is returned only when a single provider is requested in the request.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    loginUrl: Type.Optional(
      Type.String({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    logo: Type.Optional(
      Type.String({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    primaryLanguageISOCode: Type.Optional(
      Type.String({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('Supported'), Type.Literal('Beta'), Type.Literal('Unsupported')], {
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ProviderDetail' },
)

export type ProviderDetail = Static<typeof ProviderDetailSchema>

export const ProviderDetailResponseSchema = Type.Object(
  { provider: Type.Optional(Type.Array(ProviderDetailSchema, { readOnly: true })) },
  { ref: 'ProviderDetailResponse' },
)

export type ProviderDetailResponse = Static<typeof ProviderDetailResponseSchema>

export const ProvidersSchema = Type.Object(
  {
    PRIORITY: Type.Optional(
      Type.Union(
        [
          Type.Literal('POPULAR'),
          Type.Literal('SUGGESTED'),
          Type.Literal('COBRAND'),
          Type.Literal('SEARCH'),
          Type.Literal('ALL'),
        ],
        {
          description:
            'Indicates the priority for which the service is invoked.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    accountType: Type.Optional(
      Type.Array(Type.Union([Type.Literal('CURRENT'), Type.Literal('BROKERAGE_CASH')]), {
        description:
          'AccountType supported by the provider, eg: Brokerage Cash, Current<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    associatedProviderIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The screen-scraping providers that are associated to the Open Banking provider ID.<br><br><b>Applicable containers</b>: All Containers<br><b>Endpoints</b>:<ul><li>GET providers</li><li>GET providers/{providerId}</li></ul>',
        readOnly: true,
      }),
    ),
    authParameter: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('authorizationCode'),
          Type.Literal('idToken'),
          Type.Literal('authResponse'),
        ]),
        {
          description:
            'AuthParameter appears in the response only in case of token-based aggregation sites.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
          readOnly: true,
        },
      ),
    ),
    authType: Type.Optional(
      Type.Union(
        [Type.Literal('OAUTH'), Type.Literal('CREDENTIALS'), Type.Literal('MFA_CREDENTIALS')],
        {
          description:
            'The authentication type enabled at the provider site. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    baseUrl: Type.Optional(
      Type.String({
        description:
          "The base URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    capability: Type.Optional(
      Type.Array(CapabilitySchema, {
        description:
          'Capability of the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul><br><b>Note : </b> capability has been deprecated',
        readOnly: true,
      }),
    ),
    countryISOCode: Type.Optional(
      Type.String({
        description:
          'Country to which the provider belongs.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(ProvidersDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    favicon: Type.Optional(
      Type.String({
        description:
          'Favicon link of the provider.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    forgetPasswordUrl: Type.Optional(
      Type.String({
        description:
          'The forget password URL of the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'Text to guide user through linking an account that belongs to the site<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider site(e.g., financial institution sites, biller sites, lender sites, etc.).<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAddedByUser: Type.Optional(
      Type.String({
        description:
          'Indicates that the site has been added by the user at least once.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isAutoRefreshEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a provider site is auto-refreshed.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    isConsentRequired: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if a provider site requires consent.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    languageISOCode: Type.Optional(
      Type.String({
        description:
          "The language in which the provider details are provided. For example, a site supports two languages English and French. English being the primary language, the provider response will be provided in French depending on the user's locale. The language follows the two letter ISO code.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    lastModified: Type.Optional(
      Type.String({
        description:
          'Determines when the provider information was updated by Yodlee. If the customer caches the data, the cache is recommended to be refreshed based on this field.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginHelp: Type.Optional(
      Type.String({
        description:
          'Help text to guide the user to choose the correct provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    loginUrl: Type.Optional(
      Type.String({
        description:
          "The login URL of the provider's site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>",
        readOnly: true,
      }),
    ),
    logo: Type.Optional(
      Type.String({
        description:
          'The logo link of the provider institution. The link will return the logo in the PNG format.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of a provider site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    primaryLanguageISOCode: Type.Optional(
      Type.String({
        description:
          'The primary language of the site.<br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('Supported'), Type.Literal('Beta'), Type.Literal('Unsupported')], {
        description:
          'Determines if the provider is supported for the cobrand (customer), is in the beta stage, etc. <br><br><b>Endpoints</b>:<ul><li>GET providers/{providerId}</li><li>GET providers</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Providers' },
)

export type Providers = Static<typeof ProvidersSchema>

export const ProviderResponseSchema = Type.Object(
  { provider: Type.Optional(Type.Array(ProvidersSchema, { readOnly: true })) },
  { ref: 'ProviderResponse' },
)

export type ProviderResponse = Static<typeof ProviderResponseSchema>

export const TotalCountSchema = Type.Object(
  { count: Type.Optional(Type.Integer({ readOnly: true })) },
  { ref: 'TotalCount' },
)

export type TotalCount = Static<typeof TotalCountSchema>

export const ProvidersCountSchema = Type.Object(
  { TOTAL: Type.Optional(TotalCountSchema) },
  { ref: 'ProvidersCount' },
)

export type ProvidersCount = Static<typeof ProvidersCountSchema>

export const ProvidersCountResponseSchema = Type.Object(
  { provider: Type.Optional(ProvidersCountSchema) },
  { ref: 'ProvidersCountResponse' },
)

export type ProvidersCountResponse = Static<typeof ProvidersCountResponseSchema>

export const RuleClauseSchema = Type.Object(
  {
    field: Type.Optional(
      Type.Union([Type.Literal('amount'), Type.Literal('description')], {
        description:
          'Field for which the clause is created.<br><br><br><b>Valid Values</b>:amount,description<b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    fieldValue: Type.Optional(
      Type.String({
        description:
          'The value would be the amount value in case of amount based rule clause or the string value in case of description based rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('numberEquals'),
          Type.Literal('numberLessThan'),
          Type.Literal('numberLessThanEquals'),
          Type.Literal('numberGreaterThan'),
          Type.Literal('numberGreaterThanEquals'),
          Type.Literal('stringEquals'),
          Type.Literal('stringContains'),
        ],
        {
          description:
            'Operation for which the clause is created.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
          readOnly: true,
        },
      ),
    ),
    ruleClauseId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier generated for the rule clause.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    userDefinedRuleId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'RuleClause' },
)

export type RuleClause = Static<typeof RuleClauseSchema>

export const StatementSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Account to which the statement belongs to.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    amountDue: Type.Optional(MoneySchema),
    apr: Type.Optional(
      Type.Number({
        description:
          'The APR applied to the balance on the credit card account, as available in the statement.<br><b>Note:</b> In case of variable APR, the APR available on the statement might differ from the APR available at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    billingPeriodEnd: Type.Optional(
      Type.String({
        description:
          'The end date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    billingPeriodStart: Type.Optional(
      Type.String({
        description:
          'The start date of the statement period.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    cashAdvance: Type.Optional(MoneySchema),
    cashApr: Type.Optional(
      Type.Number({
        description:
          'The APR applicable to cash withdrawals on the credit card account.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    dueDate: Type.Optional(
      Type.String({
        description:
          'The date by when the minimum payment is due to be paid.<br><b>Note:</b> The due date that appears in the statement may differ from the due date at the account-level.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    interestAmount: Type.Optional(MoneySchema),
    isLatest: Type.Optional(
      Type.Boolean({
        description:
          'The field is set to true if the statement is the latest generated statement.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    lastPaymentAmount: Type.Optional(MoneySchema),
    lastPaymentDate: Type.Optional(
      Type.String({
        description:
          'The date on which the last payment was done during the billing cycle.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'The date when the account was last updated by Yodlee.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
    loanBalance: Type.Optional(MoneySchema),
    minimumPayment: Type.Optional(MoneySchema),
    newCharges: Type.Optional(MoneySchema),
    principalAmount: Type.Optional(MoneySchema),
    statementDate: Type.Optional(
      Type.String({
        description:
          'The date on which the statement is generated.<br><br><b>Applicable containers</b>: creditCard,  loan, insurance<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Statement' },
)

export type Statement = Static<typeof StatementSchema>

export const StatementResponseSchema = Type.Object(
  { statement: Type.Optional(Type.Array(StatementSchema, { readOnly: true })) },
  { ref: 'StatementResponse' },
)

export type StatementResponse = Static<typeof StatementResponseSchema>

export const TransactionSchema = Type.Object(
  {
    CONTAINER: Type.Optional(
      Type.Union(
        [
          Type.Literal('bank'),
          Type.Literal('creditCard'),
          Type.Literal('investment'),
          Type.Literal('insurance'),
          Type.Literal('loan'),
          Type.Literal('reward'),
          Type.Literal('realEstate'),
          Type.Literal('otherAssets'),
          Type.Literal('otherLiabilities'),
        ],
        {
          description:
            "The account's container.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>",
          readOnly: true,
        },
      ),
    ),
    accountId: Type.Optional(
      Type.Integer({
        description:
          'The account from which the transaction was made. This is basically the primary key of the account resource. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    amount: Type.Optional(MoneySchema),
    baseType: Type.Optional(
      Type.Union([Type.Literal('CREDIT'), Type.Literal('DEBIT')], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The name of the category assigned to the transaction. This is the category field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categoryId: Type.Optional(
      Type.Integer({
        description:
          'The id of the category assigned to the transaction. This is the id field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    categorySource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'Indicates the source of the category, i.e., categories derived by the system or assigned/provided by the consumer. This is the source field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    categoryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER'),
          Type.Literal('DEFERRED_COMPENSATION'),
          Type.Literal('UNCATEGORIZE'),
          Type.Literal('INCOME'),
          Type.Literal('EXPENSE'),
        ],
        {
          description:
            'The categoryType of the category assigned to the transaction. This is the type field of the transaction category resource. The supported values are provided by the GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
        },
      ),
    ),
    checkNumber: Type.Optional(
      Type.String({
        description:
          'The checkNumber of the transaction.<br><br><b>Applicable containers</b>: bank<br>',
        readOnly: true,
      }),
    ),
    commission: Type.Optional(MoneySchema),
    createdDate: Type.Optional(Type.String({ readOnly: true })),
    cusipNumber: Type.Optional(
      Type.String({
        description:
          'The CUSIP (Committee on Uniform Securities Identification Procedures) identifies the financial instruments in the United States and Canada.<br><b><br><b>Note</b></b>: The CUSIP number field applies only to trade related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          'The value provided will be either postDate or transactionDate. postDate takes higher priority than transactionDate, except for the investment container as only transactionDate is available. The availability of postDate or transactionDate depends on the provider site.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    description: Type.Optional(DescriptionSchema),
    detailCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The id of the detail category that is assigned to the transaction. The supported values are provided by GET transactions/categories.<br><br><b>Applicable containers</b>: bank,creditCard<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The high level category assigned to the transaction. The supported values are provided by the GET transactions/categories. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    holdingDescription: Type.Optional(
      Type.String({
        description:
          'For transactions involving securities, this captures the securities description.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'An unique identifier for the transaction. The combination of the id and account container are unique in the system. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    interest: Type.Optional(MoneySchema),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the transaction is aggregated from the FI site or the consumer has manually created the transaction using the application or an API. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'International Securities Identification Number (ISIN) standard is used worldwide to identify specific securities.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(Type.String({ readOnly: true })),
    memo: Type.Optional(
      Type.String({
        description:
          'Additional notes provided by the user for a particular  transaction through application or API services. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    merchant: Type.Optional(MerchantSchema),
    parentCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The parentCategoryId of the category assigned to the transaction.<br><b>Note</b>: This field will be provided in the response if the transaction is assigned to a user-created category. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    postDate: Type.Optional(
      Type.String({
        description:
          'The date on which the transaction is posted to the account.<br><br><b>Applicable containers</b>: bank,creditCard,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    price: Type.Optional(MoneySchema),
    principal: Type.Optional(MoneySchema),
    quantity: Type.Optional(
      Type.Number({
        description:
          'The quantity associated with the transaction.<br><b>Note</b>: The quantity field applies only to trade-related transactions.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    runningBalance: Type.Optional(MoneySchema),
    sedol: Type.Optional(
      Type.String({
        description:
          'SEDOL stands for Stock Exchange Daily Official List, a list of security identifiers used in the United Kingdom and Ireland for clearing purposes.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    settleDate: Type.Optional(
      Type.String({
        description:
          'It is the date on which the transaction is finalized, that is, the date the ownership of the security is transferred to the buyer. The settlement date is usually few days after the transaction date.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    sourceId: Type.Optional(
      Type.String({
        description:
          'A unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts.<br>Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.',
        readOnly: true,
      }),
    ),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('AGGREGATED'), Type.Literal('MANUAL')], {
        description:
          'The source through which the transaction is added to the Yodlee system.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loann<br><b>Applicable Values:</b><br>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('POSTED'),
          Type.Literal('PENDING'),
          Type.Literal('SCHEDULED'),
          Type.Literal('FAILED'),
          Type.Literal('CLEARED'),
        ],
        {
          description:
            'The status of the transaction: pending or posted.<br><b>Note</b>: Most FI sites only display posted transactions. If the FI site displays transaction status, same will be aggregated.  <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
    subType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_HOLD'),
          Type.Literal('AUTH_REQUEST'),
          Type.Literal('OVERDRAFT_CHARGE'),
          Type.Literal('CREDIT_ADJUSTMENT'),
          Type.Literal('PIN_DEBIT'),
          Type.Literal('BANK_DIRECT_DEPOSIT'),
          Type.Literal('DIVIDEND_DEPOSIT'),
          Type.Literal('INTEREST_SAVINGS'),
          Type.Literal('INTEREST_ADJUSTMENT'),
          Type.Literal('ONLINE_PURCHASE'),
          Type.Literal('PURCHASED_WITH_CHECK'),
          Type.Literal('RECURRING_BILLING'),
          Type.Literal('TAX_PAYMENT'),
          Type.Literal('PAYMENT_BY_CHECK'),
          Type.Literal('PAYMENT_PLAN'),
          Type.Literal('FEE_REFUND'),
          Type.Literal('WIRE_TRANSFER_CHARGE'),
          Type.Literal('ACCOUNT_TO_ACCOUNT_TRANSFER'),
          Type.Literal('BANK_TO_BANK_TRANSACTION'),
          Type.Literal('BANK_TO_NON_BANK_ACCOUNT_TRANSFER'),
          Type.Literal('CASH_WITHDRAWAL_AT_FI'),
          Type.Literal('ATM_CASH_WITHDRAWAL'),
          Type.Literal('AUTH_PROCESSING'),
          Type.Literal('AUTH_RELEASE'),
          Type.Literal('PRE_AUTH'),
          Type.Literal('AUTH_COMPLETE'),
          Type.Literal('AUTH_VOID'),
          Type.Literal('BALANCE_ENQUIRY'),
          Type.Literal('ACCOUNT_VERIFICATION'),
          Type.Literal('PRE_AUTH_COMPLETION'),
          Type.Literal('SERVICE_CHARGE'),
          Type.Literal('SERVICE_CHARGE_FEE_REFUND'),
          Type.Literal('RETURNED_CHECK_CHARGE'),
          Type.Literal('RETURNED_CHECK_REIMBURSEMENT'),
          Type.Literal('CASH_ADVANCE'),
          Type.Literal('BILL_PAY_CHARGE'),
          Type.Literal('CHECK_IMAGE_SERVICE_CHARGE'),
          Type.Literal('OVERDRAFT_PROTECTION_CHARGE'),
          Type.Literal('STOP_PAYMENT_CHARGE'),
          Type.Literal('CHECKS_ORDERING_CHARGE'),
          Type.Literal('MONTHLY_MAINTENANCE_CHARGE'),
          Type.Literal('DEBIT_CARD_FEE'),
          Type.Literal('CONVENIENCE_FEE'),
          Type.Literal('PERSONAL_LOAN_CREDIT'),
          Type.Literal('CREDIT_CARD_CREDIT'),
          Type.Literal('AUTO_LOAN'),
          Type.Literal('HOME_LOAN_MORTGAGE'),
          Type.Literal('SHORT_TERM_CREDIT'),
          Type.Literal('SIGNATURE_DEBIT'),
          Type.Literal('CONTACT_LESS_DEBIT'),
          Type.Literal('DEFERRED_DEPOSIT'),
          Type.Literal('DEFERRED_BILL_PAY'),
          Type.Literal('INSTALLMENT_PAYMENT'),
          Type.Literal('RECURRING_SUBSCRIPTION_PAYMENT'),
          Type.Literal('HOLD_CHECK_PAYMENT'),
          Type.Literal('CAPITAL_GAINS_DISTIBUTION'),
          Type.Literal('CG_LONG_TERM_DEPOSIT'),
          Type.Literal('OPEN_SALE_DEPOSIT'),
          Type.Literal('INTEREST__CHECK'),
          Type.Literal('PURCHASE_VOID'),
          Type.Literal('PURCHASE_WITH_CREDIT_CARD'),
          Type.Literal('PURCHASE_WITH_DEBIT_CARD'),
          Type.Literal('CHARGE_A_REPEAT_CUSTOMER'),
          Type.Literal('DOWN_PAYMENT_OR_ANNUITY_PAYMENT_OR_DIRECT_PAYMENT'),
          Type.Literal('FEE_PAYMENT'),
          Type.Literal('FINANCE_CHARGE_REFUND'),
          Type.Literal('TRANSACTION_VOID'),
          Type.Literal('FEE_VOID'),
          Type.Literal('DEBIT_CARD_WITHDRAWAL_AT_STORE'),
          Type.Literal('ELECTRONIC_PAYMENT'),
          Type.Literal('ACH_DEBIT'),
          Type.Literal('ATM_TELLER_DEPOSIT'),
          Type.Literal('POS_DEBIT'),
          Type.Literal('BANK_ADJUSTMENT'),
          Type.Literal('CHARGES_FEES'),
          Type.Literal('INTEREST'),
          Type.Literal('DEPOSITS_CREDITS'),
          Type.Literal('PAYMENT'),
          Type.Literal('PURCHASE'),
          Type.Literal('REFUND'),
          Type.Literal('TRANSFER'),
          Type.Literal('WITHDRAWAL'),
          Type.Literal('OTHER_DEPOSITS'),
          Type.Literal('OTHER_WITHDRAWALS'),
          Type.Literal('ADJUSTMENT'),
          Type.Literal('FINANCE_CHARGE'),
          Type.Literal('OTHER_CHARGES_FEES'),
          Type.Literal('ANNUAL_FEE'),
          Type.Literal('DEPOSIT'),
          Type.Literal('DIRECT_DEPOSIT_SALARY'),
          Type.Literal('INVESTMENT_INCOME_CASH'),
          Type.Literal('SSA'),
          Type.Literal('REWARDS'),
          Type.Literal('CHECK_DEPOSIT'),
          Type.Literal('MOBILE_REMOTE_DEPOSIT'),
          Type.Literal('TELLER_DEPOSIT'),
          Type.Literal('TAX_REFUND'),
          Type.Literal('CREDIT_CARD_PAYMENT'),
          Type.Literal('INSURANCE_PAYMENT'),
          Type.Literal('UTILITIES_PAYMENT'),
          Type.Literal('CHILD_SUPPORT'),
          Type.Literal('LOAN'),
          Type.Literal('PERSONAL_LOAN'),
          Type.Literal('STUDENT_LOAN'),
          Type.Literal('SALES_TAX'),
          Type.Literal('REIMBURSEMENT'),
          Type.Literal('BALANCE_TRANSFER'),
          Type.Literal('WIRE_TRANSFER'),
          Type.Literal('OVERDRAFT_PROTECTION'),
          Type.Literal('DEBIT'),
          Type.Literal('CREDIT'),
          Type.Literal('NSF_FEES'),
        ],
        {
          description:
            'The transaction subtype field provides a detailed transaction type. For example, purchase is a transaction type and the transaction subtype field indicates if the purchase was made using a debit or credit card.<br><b>Note</b>: The transaction subtype field is available only in the United States, Canada, United Kingdom, and India.<br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
          readOnly: true,
        },
      ),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'The symbol of the security being traded.<br><b>Note</b>: The settle date field applies only to trade-related transactions. <br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
    transactionDate: Type.Optional(
      Type.String({
        description:
          'The date the transaction happens in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The nature of the transaction, i.e., deposit, refund, payment, etc.<br><b>Note</b>: The transaction type field is available only for the United States, Canada, United Kingdom, and India based provider sites. <br><br><b>Applicable containers</b>: bank,creditCard,investment<br>',
        readOnly: true,
      }),
    ),
    valoren: Type.Optional(
      Type.String({
        description:
          'It is an identification number that is assigned to financial instruments such as stocks and bonds trading in Switzerland.<br><br><b>Applicable containers</b>: investment<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionCategorizationRuleSchema = Type.Object(
  {
    categoryLevelId: Type.Optional(
      Type.Integer({
        description:
          'The level of the category for which the rule is created.<br><br><b>Applicable containers</b>:  creditCard, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    memId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the user.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    ruleClauses: Type.Optional(
      Type.Array(RuleClauseSchema, {
        description:
          'Details of rules. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    rulePriority: Type.Optional(
      Type.Integer({
        description:
          'The order in which the rules get executed on transactions.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    transactionCategorisationId: Type.Optional(
      Type.Integer({
        description:
          'Category id that is assigned to the transaction when the transaction matches the rule clause. This is the id field of the transaction category resource.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    userDefinedRuleId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier generated for every rule the user creates.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TransactionCategorizationRule' },
)

export type TransactionCategorizationRule = Static<typeof TransactionCategorizationRuleSchema>

export const TransactionCategorizationRuleInfoSchema = Type.Object(
  {
    categoryId: Type.Integer(),
    priority: Type.Optional(Type.Integer()),
    ruleClause: Type.Array(FieldOperationSchema),
    source: Type.Optional(Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')])),
  },
  { ref: 'TransactionCategorizationRuleInfo' },
)

export type TransactionCategorizationRuleInfo = Static<
  typeof TransactionCategorizationRuleInfoSchema
>

export const TransactionCategorizationRuleRequestSchema = Type.Object(
  { rule: TransactionCategorizationRuleInfoSchema },
  { ref: 'TransactionCategorizationRuleRequest' },
)

export type TransactionCategorizationRuleRequest = Static<
  typeof TransactionCategorizationRuleRequestSchema
>

export const TransactionCategorizationRuleResponseSchema = Type.Object(
  { txnRules: Type.Optional(Type.Array(TransactionCategorizationRuleSchema, { readOnly: true })) },
  { ref: 'TransactionCategorizationRuleResponse' },
)

export type TransactionCategorizationRuleResponse = Static<
  typeof TransactionCategorizationRuleResponseSchema
>

export const TransactionCategorySchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description:
          'The name of the category.<br><b>Note</b>: Transaction categorization is one of the core features offered by Yodlee and the categories are assigned to the transactions by the system. Transactions can be clubbed together by the category that is assigned to them.  <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    classification: Type.Optional(
      Type.Union([Type.Literal('PERSONAL'), Type.Literal('BUSINESS')], {
        description:
          'Category Classification.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    defaultCategoryName: Type.Optional(
      Type.String({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined category attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    defaultHighLevelCategoryName: Type.Optional(
      Type.String({
        description:
          'A attribute which will always hold the first value(initial name) of Yodlee defined highLevelCategoryName attribute.<br><br><b>Applicable containers</b>: creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    detailCategory: Type.Optional(
      Type.Array(DetailCategorySchema, {
        description:
          'Entity that provides detail category attributes<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of the high level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    highLevelCategoryName: Type.Optional(
      Type.String({
        description:
          'The name of the high level category. A group of similar transaction categories are clubbed together to form a high-level category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier of the category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br>',
        readOnly: true,
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'Source used to identify whether the transaction category is user defined category or system created category.<br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER'),
          Type.Literal('DEFERRED_COMPENSATION'),
          Type.Literal('UNCATEGORIZE'),
          Type.Literal('INCOME'),
          Type.Literal('EXPENSE'),
        ],
        {
          description:
            'Transaction categories and high-level categories are further mapped to five transaction category types. Customers, based on their needs can either use the transaction categories, the high-level categories, or the transaction category types. <br><br><b>Applicable containers</b>:  creditCard, investment, insurance, loan<br><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'TransactionCategory' },
)

export type TransactionCategory = Static<typeof TransactionCategorySchema>

export const TransactionCategoryRequestSchema = Type.Object(
  {
    categoryName: Type.Optional(Type.String({ minLength: 1, maxLength: 50 })),
    parentCategoryId: Type.Integer({ minimum: 1 }),
    source: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'TransactionCategoryRequest' },
)

export type TransactionCategoryRequest = Static<typeof TransactionCategoryRequestSchema>

export const TransactionCategoryResponseSchema = Type.Object(
  { transactionCategory: Type.Optional(Type.Array(TransactionCategorySchema, { readOnly: true })) },
  { ref: 'TransactionCategoryResponse' },
)

export type TransactionCategoryResponse = Static<typeof TransactionCategoryResponseSchema>

export const TransactionTotalSchema = Type.Object(
  { count: Type.Optional(Type.Integer()) },
  { ref: 'TransactionTotal' },
)

export type TransactionTotal = Static<typeof TransactionTotalSchema>

export const TransactionCountSchema = Type.Object(
  { TOTAL: Type.Optional(TransactionTotalSchema) },
  { ref: 'TransactionCount' },
)

export type TransactionCount = Static<typeof TransactionCountSchema>

export const TransactionCountResponseSchema = Type.Object(
  { transaction: Type.Optional(TransactionCountSchema) },
  { ref: 'TransactionCountResponse' },
)

export type TransactionCountResponse = Static<typeof TransactionCountResponseSchema>

export const UpdateTransactionSchema = Type.Object(
  {
    categoryId: Type.Integer(),
    categorySource: Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')]),
    container: Type.Union([
      Type.Literal('bank'),
      Type.Literal('creditCard'),
      Type.Literal('investment'),
      Type.Literal('insurance'),
      Type.Literal('loan'),
      Type.Literal('reward'),
      Type.Literal('realEstate'),
      Type.Literal('otherAssets'),
      Type.Literal('otherLiabilities'),
    ]),
    description: Type.Optional(DescriptionSchema),
    memo: Type.Optional(Type.String()),
  },
  { ref: 'UpdateTransaction' },
)

export type UpdateTransaction = Static<typeof UpdateTransactionSchema>

export const TransactionRequestSchema = Type.Object(
  { transaction: UpdateTransactionSchema },
  { ref: 'TransactionRequest' },
)

export type TransactionRequest = Static<typeof TransactionRequestSchema>

export const TransactionResponseSchema = Type.Object(
  { transaction: Type.Optional(Type.Array(TransactionSchema, { readOnly: true })) },
  { ref: 'TransactionResponse' },
)

export type TransactionResponse = Static<typeof TransactionResponseSchema>

export const UpdateAccountInfoSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
    accountNumber: Type.Optional(
      Type.String({ pattern: '^[a-zA-Z0-9]+$', minLength: 0, maxLength: 100 }),
    ),
    accountStatus: Type.Optional(
      Type.Union([
        Type.Literal('ACTIVE'),
        Type.Literal('INACTIVE'),
        Type.Literal('TO_BE_CLOSED'),
        Type.Literal('CLOSED'),
        Type.Literal('DELETED'),
      ]),
    ),
    address: Type.Optional(AccountAddressSchema),
    amountDue: Type.Optional(MoneySchema),
    balance: Type.Optional(MoneySchema),
    container: Type.Optional(
      Type.Union([
        Type.Literal('bank'),
        Type.Literal('creditCard'),
        Type.Literal('investment'),
        Type.Literal('insurance'),
        Type.Literal('loan'),
        Type.Literal('reward'),
        Type.Literal('realEstate'),
        Type.Literal('otherAssets'),
        Type.Literal('otherLiabilities'),
      ]),
    ),
    dueDate: Type.Optional(Type.String()),
    frequency: Type.Optional(
      Type.Union([
        Type.Literal('DAILY'),
        Type.Literal('ONE_TIME'),
        Type.Literal('WEEKLY'),
        Type.Literal('EVERY_2_WEEKS'),
        Type.Literal('SEMI_MONTHLY'),
        Type.Literal('MONTHLY'),
        Type.Literal('QUARTERLY'),
        Type.Literal('SEMI_ANNUALLY'),
        Type.Literal('ANNUALLY'),
        Type.Literal('EVERY_2_MONTHS'),
        Type.Literal('EBILL'),
        Type.Literal('FIRST_DAY_MONTHLY'),
        Type.Literal('LAST_DAY_MONTHLY'),
        Type.Literal('EVERY_4_WEEKS'),
        Type.Literal('UNKNOWN'),
        Type.Literal('OTHER'),
      ]),
    ),
    homeValue: Type.Optional(MoneySchema),
    includeInNetWorth: Type.Optional(Type.String()),
    isEbillEnrolled: Type.Optional(Type.String()),
    memo: Type.Optional(Type.String({ minLength: 0, maxLength: 250 })),
    nickname: Type.Optional(Type.String({ minLength: 0, maxLength: 50 })),
  },
  { ref: 'UpdateAccountInfo' },
)

export type UpdateAccountInfo = Static<typeof UpdateAccountInfoSchema>

export const UpdateAccountRequestSchema = Type.Object(
  { account: UpdateAccountInfoSchema },
  { ref: 'UpdateAccountRequest' },
)

export type UpdateAccountRequest = Static<typeof UpdateAccountRequestSchema>

export const UpdateCategoryRequestSchema = Type.Object(
  {
    categoryName: Type.Optional(Type.String()),
    highLevelCategoryName: Type.Optional(Type.String()),
    id: Type.Integer({ minimum: 1 }),
    source: Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')]),
  },
  { ref: 'UpdateCategoryRequest' },
)

export type UpdateCategoryRequest = Static<typeof UpdateCategoryRequestSchema>

export const UpdateCobrandNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET cobrand/config/notifications/events</li></ul>',
      }),
    ),
  },
  { ref: 'UpdateCobrandNotificationEvent' },
)

export type UpdateCobrandNotificationEvent = Static<typeof UpdateCobrandNotificationEventSchema>

export const UpdateCobrandNotificationEventRequestSchema = Type.Object(
  { event: UpdateCobrandNotificationEventSchema },
  { ref: 'UpdateCobrandNotificationEventRequest' },
)

export type UpdateCobrandNotificationEventRequest = Static<
  typeof UpdateCobrandNotificationEventRequestSchema
>

export const UpdateConfigsNotificationEventSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'URL to which the notification should be posted.<br><br><b>Endpoints</b>:<ul><li>GET configs/notifications/events</li></ul>',
      }),
    ),
  },
  { ref: 'UpdateConfigsNotificationEvent' },
)

export type UpdateConfigsNotificationEvent = Static<typeof UpdateConfigsNotificationEventSchema>

export const UpdateConfigsNotificationEventRequestSchema = Type.Object(
  { event: UpdateConfigsNotificationEventSchema },
  { ref: 'UpdateConfigsNotificationEventRequest' },
)

export type UpdateConfigsNotificationEventRequest = Static<
  typeof UpdateConfigsNotificationEventRequestSchema
>

export const UserAddressSchema = Type.Object(
  {
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    address3: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'UserAddress' },
)

export type UserAddress = Static<typeof UserAddressSchema>

export const UserRequestPreferencesSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUD'),
          Type.Literal('BRL'),
          Type.Literal('CAD'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('HKD'),
          Type.Literal('IDR'),
          Type.Literal('INR'),
          Type.Literal('JPY'),
          Type.Literal('NZD'),
          Type.Literal('SGD'),
          Type.Literal('USD'),
          Type.Literal('ZAR'),
          Type.Literal('CNY'),
          Type.Literal('VND'),
          Type.Literal('MYR'),
          Type.Literal('CHF'),
        ],
        {
          description:
            'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
        },
      ),
    ),
    dateFormat: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
    locale: Type.Optional(
      Type.Union(
        [
          Type.Literal('en_US'),
          Type.Literal('en_ES'),
          Type.Literal('fr_CA'),
          Type.Literal('zh_CN'),
        ],
        {
          description:
            'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
  },
  { ref: 'UserRequestPreferences' },
)

export type UserRequestPreferences = Static<typeof UserRequestPreferencesSchema>

export const UpdateUserRegistrationSchema = Type.Object(
  {
    address: Type.Optional(UserAddressSchema),
    email: Type.Optional(Type.String()),
    name: Type.Optional(NameSchema),
    preferences: Type.Optional(UserRequestPreferencesSchema),
    segmentName: Type.Optional(Type.String()),
  },
  { ref: 'UpdateUserRegistration' },
)

export type UpdateUserRegistration = Static<typeof UpdateUserRegistrationSchema>

export const UpdateUserRequestSchema = Type.Object(
  { user: UpdateUserRegistrationSchema },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const VerificationBankTransferCodeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The FI's branch identification number.Additional Details: The routing number of the bank account in the United States. For non-United States accounts, it is the IFSC code (India), BSB number (Australia), and sort code (United Kingdom). <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul>",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BSB'),
          Type.Literal('IFSC'),
          Type.Literal('ROUTING_NUMBER'),
          Type.Literal('SORT_CODE'),
        ],
        {
          description:
            'The bank transfer code type varies depending on the region of the account origination. <br><b>Account Type</b>: Aggregated<br><b>Applicable containers</b>: bank, investment<br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST verification</li></ul><b>Applicable Values</b><br>',
        },
      ),
    ),
  },
  { ref: 'VerificationBankTransferCode' },
)

export type VerificationBankTransferCode = Static<typeof VerificationBankTransferCodeSchema>

export const VerificationAccountSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.String({ minLength: 3, maxLength: 17 }),
    accountType: Type.Union([Type.Literal('SAVINGS'), Type.Literal('CHECKING')]),
    bankTransferCode: VerificationBankTransferCodeSchema,
  },
  { ref: 'VerificationAccount' },
)

export type VerificationAccount = Static<typeof VerificationAccountSchema>

export const VerificationTransactionSchema = Type.Object(
  { amount: MoneySchema, baseType: Type.Union([Type.Literal('CREDIT'), Type.Literal('DEBIT')]) },
  { ref: 'VerificationTransaction' },
)

export type VerificationTransaction = Static<typeof VerificationTransactionSchema>

export const UpdateVerificationSchema = Type.Object(
  {
    account: Type.Optional(VerificationAccountSchema),
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_NOT_AVAILABLE'),
          Type.Literal('ACCOUNT_HOLDER_MISMATCH'),
          Type.Literal('FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('FULL_ACCOUNT_NUMBER_NOT_AVAILABLE'),
          Type.Literal('BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('EXPIRED'),
          Type.Literal('DATA_MISMATCH'),
          Type.Literal('INSTRUCTION_GENERATION_ERROR'),
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
        },
      ),
    ),
    transaction: Type.Array(VerificationTransactionSchema),
    verificationDate: Type.Optional(
      Type.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIATED'),
          Type.Literal('DEPOSITED'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
          readOnly: true,
        },
      ),
    ),
    verificationType: Type.Optional(
      Type.Union([Type.Literal('MATCHING'), Type.Literal('CHALLENGE_DEPOSIT')], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      }),
    ),
  },
  { ref: 'UpdateVerification' },
)

export type UpdateVerification = Static<typeof UpdateVerificationSchema>

export const UpdateVerificationRequestSchema = Type.Object(
  { verification: Type.Optional(UpdateVerificationSchema) },
  { ref: 'UpdateVerificationRequest' },
)

export type UpdateVerificationRequest = Static<typeof UpdateVerificationRequestSchema>

export const UpdatedProviderAccountSchema = Type.Object(
  {
    aggregationSource: Type.Optional(
      Type.Union([Type.Literal('SYSTEM'), Type.Literal('USER')], {
        description:
          'The source through which the providerAccount is added in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    createdDate: Type.Optional(
      Type.String({
        description:
          'The date on when the provider account is created in the system.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.Array(AccountDatasetSchema, {
        description:
          'Logical grouping of dataset attributes into datasets such as Basic Aggregation Data, Account Profile and Documents.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account resource. This is created during account addition.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    isManual: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account is a manual or aggregated provider account.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    lastUpdated: Type.Optional(
      Type.String({
        description:
          'Indicate when the providerAccount is last updated successfully.<br><br><b>Account Type</b>: Aggregated<br><b>Endpoints</b>:<ul><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    loginForm: Type.Optional(
      Type.Array(LoginFormSchema, {
        description:
          'This entity gets returned in the response for only MFA based provider accounts during the add/update account polling process. This indicates that the MFA information is expected from the user to complete the process. This represents the structure of MFA form that is displayed to the user in the provider site.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    oauthMigrationStatus: Type.Optional(
      Type.Union(
        [Type.Literal('IN_PROGRESS'), Type.Literal('TO_BE_MIGRATED'), Type.Literal('COMPLETED')],
        {
          description:
            'Indicates the migration status of the provider account from screen-scraping provider to the Open Banking provider. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>GET providerAccounts/{providerAccountId}</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
          readOnly: true,
        },
      ),
    ),
    providerId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider resource. This denotes the provider for which the provider account id is generated by the user.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul>',
        readOnly: true,
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'Unique id generated to indicate the request.<br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li></ul>',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN_IN_PROGRESS'),
          Type.Literal('USER_INPUT_REQUIRED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('PARTIAL_SUCCESS'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
          Type.Literal('MIGRATION_IN_PROGRESS'),
        ],
        {
          description:
            'The status of last update attempted for the account. <br><br><b>Endpoints</b>:<ul><li>GET providerAccounts</li><li>POST providerAccounts</li><li>PUT providerAccounts/{providerAccountId}</li><li>GET providerAccounts/{providerAccountId}</li><li>GET dataExtracts/userData</li></ul><b>Applicable Values</b><br>',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'UpdatedProviderAccount' },
)

export type UpdatedProviderAccount = Static<typeof UpdatedProviderAccountSchema>

export const UpdatedProviderAccountResponseSchema = Type.Object(
  { providerAccount: Type.Optional(Type.Array(UpdatedProviderAccountSchema, { readOnly: true })) },
  { ref: 'UpdatedProviderAccountResponse' },
)

export type UpdatedProviderAccountResponse = Static<typeof UpdatedProviderAccountResponseSchema>

export const UserResponsePreferencesSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUD'),
          Type.Literal('BRL'),
          Type.Literal('CAD'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('HKD'),
          Type.Literal('IDR'),
          Type.Literal('INR'),
          Type.Literal('JPY'),
          Type.Literal('NZD'),
          Type.Literal('SGD'),
          Type.Literal('USD'),
          Type.Literal('ZAR'),
          Type.Literal('CNY'),
          Type.Literal('VND'),
          Type.Literal('MYR'),
          Type.Literal('CHF'),
        ],
        {
          description:
            'The currency of the user. This currency will be respected while providing the response for derived API services.<br><b>Applicable Values</b><br>',
        },
      ),
    ),
    dateFormat: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The dateformat of the user.This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
    locale: Type.Optional(
      Type.Union(
        [
          Type.Literal('en_US'),
          Type.Literal('en_ES'),
          Type.Literal('fr_CA'),
          Type.Literal('zh_CN'),
        ],
        {
          description:
            'The locale of the user. This locale will be considered for localization features like providing the provider information in the supported locale or providing category names in the transaction related services.<br><b>Applicable Values</b><br>',
        },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2147483647,
        description:
          'The timezone of the user. This attribute is just a place holder and has no impact on any other API services.',
      }),
    ),
  },
  { ref: 'UserResponsePreferences' },
)

export type UserResponsePreferences = Static<typeof UserResponsePreferencesSchema>

export const UserSessionSchema = Type.Object(
  {
    userSession: Type.Optional(
      Type.String({
        description:
          'Session provided for a valid user to access API services upon successful authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li></ul>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'UserSession' },
)

export type UserSession = Static<typeof UserSessionSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    loginName: Type.Optional(
      Type.String({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(NameSchema),
    preferences: Type.Optional(UserResponsePreferencesSchema),
    roleType: Type.Optional(Type.Literal('INDIVIDUAL')),
    session: Type.Optional(UserSessionSchema),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserAccessTokenSchema = Type.Object(
  { accessTokens: Type.Optional(Type.Array(AccessTokensSchema)) },
  { ref: 'UserAccessToken' },
)

export type UserAccessToken = Static<typeof UserAccessTokenSchema>

export const UserAccessTokensResponseSchema = Type.Object(
  { user: Type.Optional(UserAccessTokenSchema) },
  { ref: 'UserAccessTokensResponse' },
)

export type UserAccessTokensResponse = Static<typeof UserAccessTokensResponseSchema>

export const UserDetailSchema = Type.Object(
  {
    address: Type.Optional(UserAddressSchema),
    email: Type.Optional(
      Type.String({
        description:
          'The email address of the user.<br><br><b>Endpoints</b>:<ul><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of a consumer/user in Yodlee system for whom the API services would be accessed for.<br><br><b>Endpoints</b>:<ul><li>POST user/samlLogin</li><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    loginName: Type.Optional(
      Type.String({
        description:
          'The login name of the user used for authentication.<br><br><b>Endpoints</b>:<ul><li>POST user/register</li><li>GET user</li></ul>',
        readOnly: true,
      }),
    ),
    name: Type.Optional(NameSchema),
    preferences: Type.Optional(UserResponsePreferencesSchema),
    roleType: Type.Optional(Type.Literal('INDIVIDUAL')),
    segmentName: Type.Optional(Type.String()),
  },
  { ref: 'UserDetail' },
)

export type UserDetail = Static<typeof UserDetailSchema>

export const UserDetailResponseSchema = Type.Object(
  { user: Type.Optional(UserDetailSchema) },
  { ref: 'UserDetailResponse' },
)

export type UserDetailResponse = Static<typeof UserDetailResponseSchema>

export const UserRegistrationSchema = Type.Object(
  {
    address: Type.Optional(UserAddressSchema),
    email: Type.Optional(Type.String()),
    loginName: Type.String({ minLength: 3, maxLength: 150 }),
    name: Type.Optional(NameSchema),
    preferences: Type.Optional(UserRequestPreferencesSchema),
    segmentName: Type.Optional(Type.String()),
  },
  { ref: 'UserRegistration' },
)

export type UserRegistration = Static<typeof UserRegistrationSchema>

export const UserRequestSchema = Type.Object(
  { user: UserRegistrationSchema },
  { ref: 'UserRequest' },
)

export type UserRequest = Static<typeof UserRequestSchema>

export const UserResponseSchema = Type.Object(
  { user: Type.Optional(UserSchema) },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const VerificationSchema = Type.Object(
  {
    account: Type.Optional(VerificationAccountSchema),
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_NOT_AVAILABLE'),
          Type.Literal('ACCOUNT_HOLDER_MISMATCH'),
          Type.Literal('FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('FULL_ACCOUNT_NUMBER_NOT_AVAILABLE'),
          Type.Literal('BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('EXPIRED'),
          Type.Literal('DATA_MISMATCH'),
          Type.Literal('INSTRUCTION_GENERATION_ERROR'),
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
        },
      ),
    ),
    verificationDate: Type.Optional(
      Type.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIATED'),
          Type.Literal('DEPOSITED'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
          readOnly: true,
        },
      ),
    ),
    verificationType: Type.Optional(
      Type.Union([Type.Literal('MATCHING'), Type.Literal('CHALLENGE_DEPOSIT')], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      }),
    ),
  },
  { ref: 'Verification' },
)

export type Verification = Static<typeof VerificationSchema>

export const VerificationRequestSchema = Type.Object(
  { verification: VerificationSchema },
  { ref: 'VerificationRequest' },
)

export type VerificationRequest = Static<typeof VerificationRequestSchema>

export const VerificationResponseSchema = Type.Object(
  { verification: Type.Optional(Type.Array(VerificationSchema, { readOnly: true })) },
  { ref: 'VerificationResponse' },
)

export type VerificationResponse = Static<typeof VerificationResponseSchema>

export const VerificationStatusSchema = Type.Object(
  {
    account: Type.Optional(VerificationAccountSchema),
    accountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the provider account.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_NOT_AVAILABLE'),
          Type.Literal('ACCOUNT_HOLDER_MISMATCH'),
          Type.Literal('FULL_ACCOUNT_NUMBER_AND_BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('FULL_ACCOUNT_NUMBER_NOT_AVAILABLE'),
          Type.Literal('BANK_TRANSFER_CODE_NOT_AVAILABLE'),
          Type.Literal('EXPIRED'),
          Type.Literal('DATA_MISMATCH'),
          Type.Literal('INSTRUCTION_GENERATION_ERROR'),
        ],
        {
          description:
            'The reason the account verification failed.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
          readOnly: true,
        },
      ),
    ),
    remainingAttempts: Type.Optional(Type.Integer({ readOnly: true })),
    verificationDate: Type.Optional(
      Type.String({
        description:
          'The date of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationId: Type.Optional(
      Type.Integer({
        description:
          'Unique identifier for the verification request.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul>',
        readOnly: true,
      }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIATED'),
          Type.Literal('DEPOSITED'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The status of the account verification.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
          readOnly: true,
        },
      ),
    ),
    verificationType: Type.Optional(
      Type.Union([Type.Literal('MATCHING'), Type.Literal('CHALLENGE_DEPOSIT')], {
        description:
          'The account verification type.<br><br><b>Endpoints</b>:<ul><li>POST verification</li><li>GET verification</li><li>PUT verification</li></ul><br><b>Applicable Values</b>',
      }),
    ),
  },
  { ref: 'VerificationStatus' },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const VerificationStatusResponseSchema = Type.Object(
  { verification: Type.Optional(Type.Array(VerificationStatusSchema, { readOnly: true })) },
  { ref: 'VerificationStatusResponse' },
)

export type VerificationStatusResponse = Static<typeof VerificationStatusResponseSchema>

export const VerifiedAccountSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.String({
        description:
          'The account number as it appears on the site. (The POST accounts service response return this field as number)<br><b>Additional Details</b>:<b> Bank/ Loan/ Insurance/ Investment</b>:<br> The account number for the bank account as it appears at the site.<br><b>Credit Card</b>: The account number of the card account as it appears at the site,<br>i.e., the card number.The account number can be full or partial based on how it is displayed in the account summary page of the site.In most cases, the site does not display the full account number in the account summary page and additional navigation is required to aggregate it.<br><b>Applicable containers</b>: All Containers<br><b>Aggregated / Manual</b>: Both <br><b>Endpoints</b>:<br><ul><li>GET accounts</li><li>GET accounts/{accountId}</li><li>POST accounts</li></ul>',
        readOnly: true,
      }),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          'The type of account that is aggregated, i.e., savings, checking, credit card, charge, HELOC, etc. The account type is derived based on the attributes of the account. <br><b>Valid Values:</b><br><b>Aggregated Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PPF</li><li>RECURRING_DEPOSIT</li><li>FSA</li><li>MONEY_MARKET</li><li>IRA</li><li>PREPAID</li></ul><b>creditCard</b><ul><li>OTHER</li><li>CREDIT</li><li>STORE</li><li>CHARGE</li><li>OTHER</li></ul><b>investment (SN 1.0)</b><ul><li>BROKERAGE_MARGIN</li><li>HSA</li><li>IRA</li><li>BROKERAGE_CASH</li><li>401K</li><li>403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE</li><li>CUSTODIAL</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE</li><li>JTTIC</li><li>JTWROS</li><li>COMMUNITY_PROPERTY</li><li>JOINT_BY_ENTIRETY</li><li>CONSERVATORSHIP</li><li>ROTH</li><li>ROTH_CONVERSION</li><li>ROLLOVER</li><li>EDUCATIONAL</li><li>529_PLAN</li><li>457_DEFERRED_COMPENSATION</li><li>401A</li><li>PSP</li><li>MPP</li><li>STOCK_BASKET</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER</li><li>CHARITABLE_LEAD</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP</li><li>UTMA</li><li>UGMA</li><li>ESOPP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>SOLE_PROPRIETORSHIP</li><li>CHURCH</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CMA</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET</li><li>SUPER_ANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN</li><li>DEFERRED_PROFIT_SHARING_PLAN</li><li>NON_REGISTERED_SAVINGS_PLAN</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN</li><li>GROUP_RETIREMENT_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN</li><li>LOCKED_IN_RETIREMENT_ACCOUNT</li><li>REGISTERED_PENSION_PLAN</li><li>TAX_FREE_SAVINGS_ACCOUNT</li><li>LIFE_INCOME_FUND</li><li>REGISTERED_RETIREMENT_INCOME_FUND</li><li>SPOUSAL_RETIREMENT_INCOME_FUND</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND</li><li>GUARANTEED_INVESTMENT_CERTIFICATES</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN</li><li>OTHER</li></ul><b>investment (SN 2.0)</b><ul><li>BROKERAGE_CASH</li><li>BROKERAGE_MARGIN</li><li>INDIVIDUAL_RETIREMENT_ACCOUNT_IRA</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_401K</li><li>EMPLOYEE_RETIREMENT_SAVINGS_PLAN_403B</li><li>TRUST</li><li>ANNUITY</li><li>SIMPLE_IRA</li><li>CUSTODIAL_ACCOUNT</li><li>BROKERAGE_CASH_OPTION</li><li>BROKERAGE_MARGIN_OPTION</li><li>INDIVIDUAL</li><li>CORPORATE_INVESTMENT_ACCOUNT</li><li>JOINT_TENANTS_TENANCY_IN_COMMON_JTIC</li><li>JOINT_TENANTS_WITH_RIGHTS_OF_SURVIVORSHIP_JTWROS</li><li>JOINT_TENANTS_COMMUNITY_PROPERTY</li><li>JOINT_TENANTS_TENANTS_BY_ENTIRETY</li><li>CONSERVATOR</li><li>ROTH_IRA</li><li>ROTH_CONVERSION</li><li>ROLLOVER_IRA</li><li>EDUCATIONAL</li><li>EDUCATIONAL_SAVINGS_PLAN_529</li><li>DEFERRED_COMPENSATION_PLAN_457</li><li>MONEY_PURCHASE_RETIREMENT_PLAN_401A</li><li>PROFIT_SHARING_PLAN</li><li>MONEY_PURCHASE_PLAN</li><li>STOCK_BASKET_ACCOUNT</li><li>LIVING_TRUST</li><li>REVOCABLE_TRUST</li><li>IRREVOCABLE_TRUST</li><li>CHARITABLE_REMAINDER_TRUST</li><li>CHARITABLE_LEAD_TRUST</li><li>CHARITABLE_GIFT_ACCOUNT</li><li>SEP_IRA</li><li>UNIFORM_TRANSFER_TO_MINORS_ACT_UTMA</li><li>UNIFORM_GIFT_TO_MINORS_ACT_UGMA</li><li>EMPLOYEE_STOCK_OWNERSHIP_PLAN_ESOP</li><li>ADMINISTRATOR</li><li>EXECUTOR</li><li>PARTNERSHIP</li><li>PROPRIETORSHIP</li><li>CHURCH_ACCOUNT</li><li>INVESTMENT_CLUB</li><li>RESTRICTED_STOCK_AWARD</li><li>CASH_MANAGEMENT_ACCOUNT</li><li>EMPLOYEE_STOCK_PURCHASE_PLAN_ESPP</li><li>PERFORMANCE_PLAN</li><li>BROKERAGE_LINK_ACCOUNT</li><li>MONEY_MARKET_ACCOUNT</li><li>SUPERANNUATION</li><li>REGISTERED_RETIREMENT_SAVINGS_PLAN_RRSP</li><li>SPOUSAL_RETIREMENT_SAVINGS_PLAN_SRSP</li><li>DEFERRED_PROFIT_SHARING_PLAN_DPSP</li><li>NON_REGISTERED_SAVINGS_PLAN_NRSP</li><li>REGISTERED_EDUCATION_SAVINGS_PLAN_RESP</li><li>GROUP_RETIREMENT_SAVINGS_PLAN_GRSP</li><li>LOCKED_IN_RETIREMENT_SAVINGS_PLAN_LRSP</li><li>RESTRICTED_LOCKED_IN_SAVINGS_PLAN_RLSP</li><li>LOCKED_IN_RETIREMENT_ACCOUNT_LIRA</li><li>REGISTERED_PENSION_PLAN_RPP</li><li>TAX_FREE_SAVINGS_ACCOUNT_TFSA</li><li>LIFE_INCOME_FUND_LIF</li><li>REGISTERED_RETIREMENT_INCOME_FUND_RIF</li><li>SPOUSAL_RETIREMENT_INCOME_FUND_SRIF</li><li>LOCKED_IN_REGISTERED_INVESTMENT_FUND_LRIF</li><li>PRESCRIBED_REGISTERED_RETIREMENT_INCOME_FUND_PRIF</li><li>GUARANTEED_INVESTMENT_CERTIFICATES_GIC</li><li>REGISTERED_DISABILITY_SAVINGS_PLAN_RDSP</li><li>DEFINED_CONTRIBUTION_PLAN</li><li>DEFINED_BENEFIT_PLAN</li><li>EMPLOYEE_STOCK_OPTION_PLAN</li><li>NONQUALIFIED_DEFERRED_COMPENSATION_PLAN_409A</li><li>KEOGH_PLAN</li><li>EMPLOYEE_RETIREMENT_ACCOUNT_ROTH_401K</li><li>DEFERRED_CONTINGENT_CAPITAL_PLAN_DCCP</li><li>EMPLOYEE_BENEFIT_PLAN</li><li>EMPLOYEE_SAVINGS_PLAN</li><li>HEALTH_SAVINGS_ACCOUNT_HSA</li><li>COVERDELL_EDUCATION_SAVINGS_ACCOUNT_ESA</li><li>TESTAMENTARY_TRUST</li><li>ESTATE</li><li>GRANTOR_RETAINED_ANNUITY_TRUST_GRAT</li><li>ADVISORY_ACCOUNT</li><li>NON_PROFIT_ORGANIZATION_501C</li><li>HEALTH_REIMBURSEMENT_ARRANGEMENT_HRA</li><li>INDIVIDUAL_SAVINGS_ACCOUNT_ISA</li><li>CASH_ISA</li><li>STOCKS_AND_SHARES_ISA</li><li>INNOVATIVE_FINANCE_ISA</li><li>JUNIOR_ISA</li><li>EMPLOYEES_PROVIDENT_FUND_ORGANIZATION_EPFO</li><li>PUBLIC_PROVIDENT_FUND_PPF</li><li>EMPLOYEES_PENSION_SCHEME_EPS</li><li>NATIONAL_PENSION_SYSTEM_NPS</li><li>INDEXED_ANNUITY</li><li>ANNUITIZED_ANNUITY</li><li>VARIABLE_ANNUITY</li><li>ROTH_403B</li><li>SPOUSAL_IRA</li><li>SPOUSAL_ROTH_IRA</li><li>SARSEP_IRA</li><li>SUBSTANTIALLY_EQUAL_PERIODIC_PAYMENTS_SEPP</li><li>OFFSHORE_TRUST</li><li>IRREVOCABLE_LIFE_INSURANCE_TRUST</li><li>INTERNATIONAL_TRUST</li><li>LIFE_INTEREST_TRUST</li><li>EMPLOYEE_BENEFIT_TRUST</li><li>PRECIOUS_METAL_ACCOUNT</li><li>INVESTMENT_LOAN_ACCOUNT</li><li>GRANTOR_RETAINED_INCOME_TRUST</li><li>PENSION_PLAN</li><li>OTHER</li></ul><b>loan</b><ul><li>MORTGAGE</li><li>INSTALLMENT_LOAN</li><li>PERSONAL_LOAN</li><li>HOME_EQUITY_LINE_OF_CREDIT</li><li>LINE_OF_CREDIT</li><li>AUTO_LOAN</li><li>STUDENT_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>AUTO_INSURANCE</li><li>HEALTH_INSURANCE</li><li>HOME_INSURANCE</li><li>LIFE_INSURANCE</li><li>ANNUITY</li><li>TRAVEL_INSURANCE</li><li>INSURANCE</li></ul><b>realEstate</b><ul> <li>REAL_ESTATE</li></ul><b>reward</b><ul><li>REWARD_POINTS</li></ul><b>Manual Account Type</b><br><b>bank</b><ul><li>CHECKING</li><li>SAVINGS</li><li>CD</li><li>PREPAID</li></ul><b>credit</b><ul>  <li>CREDIT</li></ul><b>loan</b><ul>  <li>PERSONAL_LOAN</li><li>HOME_LOAN</li></ul><b>insurance</b><ul><li>INSURANCE</li><li>ANNUITY</li></ul><b>investment</b><ul><li>BROKERAGE_CASH</li></ul><br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br></ul>',
        readOnly: true,
      }),
    ),
    bankTransferCode: Type.Optional(
      Type.Array(BankTransferCodeSchema, {
        description:
          'Bank and branch identification information.<br><b>Aggregated / Manual</b>: Aggregated<br><b>Applicable containers</b>: bank, investment, loan<br><b>Endpoints</b>:<br><ul></ul>',
        readOnly: true,
      }),
    ),
    fullAccountNumber: Type.Optional(Type.String()),
    holder: Type.Optional(Type.Array(AccountHolderSchema)),
    id: Type.Optional(Type.Integer()),
    providerAccountId: Type.Optional(
      Type.Integer({
        description:
          'The primary key of the provider account resource.<br><br><b>Aggregated / Manual</b>: Both <br><b>Applicable containers</b>: All containers<br>',
        readOnly: true,
      }),
    ),
    providerName: Type.Optional(
      Type.String({
        description:
          '<b>Applicable containers</b>: reward, bank, creditCard, investment, loan, insurance, realEstate,  otherLiabilities<br>',
        readOnly: true,
      }),
    ),
  },
  { ref: 'VerifiedAccount' },
)

export type VerifiedAccount = Static<typeof VerifiedAccountSchema>

export const VerifyTransactionCriteriaSchema = Type.Object(
  {
    amount: Type.Number(),
    baseType: Type.Optional(
      Type.Union([Type.Literal('CREDIT'), Type.Literal('DEBIT')], {
        description:
          'Indicates if the transaction appears as a debit or a credit transaction in the account. <br><br><b>Applicable containers</b>: bank,creditCard,investment,insurance,loan<br><b>Applicable Values</b><br>',
      }),
    ),
    date: Type.String(),
    dateVariance: Type.Optional(Type.String()),
    keyword: Type.Optional(Type.String()),
    matched: Type.Optional(
      Type.Union([Type.Literal('COMPLETE'), Type.Literal('NONE')], {
        description:
          'Indicates if the criteria is matched or not. <br><b>Applicable Values</b><br>',
        readOnly: true,
      }),
    ),
    verifiedTransaction: Type.Optional(Type.Array(TransactionSchema, { readOnly: true })),
  },
  { ref: 'VerifyTransactionCriteria' },
)

export type VerifyTransactionCriteria = Static<typeof VerifyTransactionCriteriaSchema>

export const VerifyAccountSchema = Type.Object(
  {
    account: Type.Optional(Type.Array(VerifiedAccountSchema)),
    transactionCriteria: Type.Optional(Type.Array(VerifyTransactionCriteriaSchema)),
  },
  { ref: 'VerifyAccount' },
)

export type VerifyAccount = Static<typeof VerifyAccountSchema>

export const VerifyAccountRequestSchema = Type.Object(
  {
    accountId: Type.Optional(Type.Integer()),
    container: Type.Optional(
      Type.Union([
        Type.Literal('bank'),
        Type.Literal('creditCard'),
        Type.Literal('investment'),
        Type.Literal('insurance'),
        Type.Literal('loan'),
        Type.Literal('reward'),
        Type.Literal('realEstate'),
        Type.Literal('otherAssets'),
        Type.Literal('otherLiabilities'),
      ]),
    ),
    transactionCriteria: Type.Array(VerifyTransactionCriteriaSchema),
  },
  { ref: 'VerifyAccountRequest' },
)

export type VerifyAccountRequest = Static<typeof VerifyAccountRequestSchema>

export const VerifyAccountResponseSchema = Type.Object(
  { verifyAccount: Type.Optional(VerifyAccountSchema) },
  { ref: 'VerifyAccountResponse' },
)

export type VerifyAccountResponse = Static<typeof VerifyAccountResponseSchema>

export const YodleeErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.String()),
    errorMessage: Type.Optional(Type.String()),
    referenceCode: Type.Optional(Type.String()),
  },
  { ref: 'YodleeError' },
)

export type YodleeError = Static<typeof YodleeErrorSchema>
