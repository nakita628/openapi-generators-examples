import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { additionalProperties: false },
)

export const DetailBalanceSchema = t.Object(
  {
    balance: t.Optional(
      t.Array(AmountSchema, { description: 'The list of balances held by the account.' }),
    ),
    onHoldBalance: t.Optional(
      t.Array(AmountSchema, { description: 'The list of on hold balances held by the account.' }),
    ),
    pendingBalance: t.Optional(
      t.Array(AmountSchema, { description: 'The list of pending balances held by the account.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountDetailBalanceSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of the account that holds the balance.' }),
    ),
    detailBalance: t.Optional(DetailBalanceSchema),
  },
  { additionalProperties: false },
)

export const AccountHolderBalanceRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The code of the Account Holder of which to retrieve the balance.',
    }),
  },
  { additionalProperties: false },
)

export const FieldTypeSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'The full name of the property.' })),
    fieldName: t.Optional(
      t.UnionEnum(
        [
          'accountCode',
          'accountHolderCode',
          'accountHolderDetails',
          'accountNumber',
          'accountStateType',
          'accountStatus',
          'accountType',
          'address',
          'balanceAccount',
          'balanceAccountActive',
          'balanceAccountCode',
          'balanceAccountId',
          'bankAccount',
          'bankAccountCode',
          'bankAccountName',
          'bankAccountUUID',
          'bankBicSwift',
          'bankCity',
          'bankCode',
          'bankName',
          'bankStatement',
          'branchCode',
          'businessContact',
          'cardToken',
          'checkCode',
          'city',
          'companyRegistration',
          'constitutionalDocument',
          'controller',
          'country',
          'countryCode',
          'currency',
          'currencyCode',
          'dateOfBirth',
          'description',
          'destinationAccountCode',
          'document',
          'documentContent',
          'documentExpirationDate',
          'documentIssuerCountry',
          'documentIssuerState',
          'documentName',
          'documentNumber',
          'documentType',
          'doingBusinessAs',
          'drivingLicence',
          'drivingLicenceBack',
          'drivingLicenceFront',
          'drivingLicense',
          'email',
          'firstName',
          'formType',
          'fullPhoneNumber',
          'gender',
          'hopWebserviceUser',
          'houseNumberOrName',
          'iban',
          'idCard',
          'idCardBack',
          'idCardFront',
          'idNumber',
          'identityDocument',
          'individualDetails',
          'infix',
          'jobTitle',
          'lastName',
          'lastReviewDate',
          'legalArrangement',
          'legalArrangementCode',
          'legalArrangementEntity',
          'legalArrangementEntityCode',
          'legalArrangementLegalForm',
          'legalArrangementMember',
          'legalArrangementMembers',
          'legalArrangementName',
          'legalArrangementReference',
          'legalArrangementRegistrationNumber',
          'legalArrangementTaxNumber',
          'legalArrangementType',
          'legalBusinessName',
          'legalEntity',
          'legalEntityType',
          'linkedViasVirtualAccount',
          'logo',
          'merchantAccount',
          'merchantCategoryCode',
          'merchantHouseNumber',
          'merchantReference',
          'microDeposit',
          'name',
          'nationality',
          'originalReference',
          'ownerCity',
          'ownerCountryCode',
          'ownerDateOfBirth',
          'ownerHouseNumberOrName',
          'ownerName',
          'ownerPostalCode',
          'ownerState',
          'ownerStreet',
          'passport',
          'passportNumber',
          'payoutMethod',
          'payoutMethodCode',
          'payoutSchedule',
          'pciSelfAssessment',
          'personalData',
          'phoneCountryCode',
          'phoneNumber',
          'postalCode',
          'primaryCurrency',
          'reason',
          'registrationNumber',
          'returnUrl',
          'schedule',
          'shareholder',
          'shareholderCode',
          'shareholderCodeAndSignatoryCode',
          'shareholderCodeOrSignatoryCode',
          'shareholderType',
          'shareholderTypes',
          'shopperInteraction',
          'signatory',
          'signatoryCode',
          'socialSecurityNumber',
          'sourceAccountCode',
          'splitAccount',
          'splitConfigurationUUID',
          'splitCurrency',
          'splitValue',
          'splits',
          'stateOrProvince',
          'status',
          'stockExchange',
          'stockNumber',
          'stockTicker',
          'store',
          'storeDetail',
          'storeName',
          'storeReference',
          'street',
          'taxId',
          'tier',
          'tierNumber',
          'transferCode',
          'ultimateParentCompany',
          'ultimateParentCompanyAddressDetails',
          'ultimateParentCompanyAddressDetailsCountry',
          'ultimateParentCompanyBusinessDetails',
          'ultimateParentCompanyBusinessDetailsLegalBusinessName',
          'ultimateParentCompanyBusinessDetailsRegistrationNumber',
          'ultimateParentCompanyCode',
          'ultimateParentCompanyStockExchange',
          'ultimateParentCompanyStockNumber',
          'ultimateParentCompanyStockNumberOrStockTicker',
          'ultimateParentCompanyStockTicker',
          'unknown',
          'value',
          'verificationType',
          'virtualAccount',
          'visaNumber',
          'webAddress',
          'year',
        ],
        { description: 'The type of the field.', default: undefined },
      ),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorFieldTypeSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The validation error code.',
      }),
    ),
    errorDescription: t.Optional(
      t.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: t.Optional(FieldTypeSchema),
  },
  { additionalProperties: false },
)

export const AccountHolderBalanceResponseSchema = t.Object(
  {
    balancePerAccount: t.Optional(
      t.Array(AccountDetailBalanceSchema, {
        description: 'A list of each account and their balances.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    totalBalance: t.Optional(DetailBalanceSchema),
  },
  { additionalProperties: false },
)

export const TransactionListForAccountSchema = t.Object(
  {
    accountCode: t.String({ description: 'The account for which to retrieve the transactions.' }),
    page: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderTransactionListRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description:
        'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
    }),
    transactionListsPerAccount: t.Optional(
      t.Array(TransactionListForAccountSchema, {
        description:
          'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
      }),
    ),
    transactionStatuses: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'BalanceNotPaidOutTransfer',
            'BalancePlatformFundTransfer',
            'BalancePlatformSweep',
            'BalancePlatformSweepReturned',
            'Chargeback',
            'ChargebackCorrection',
            'ChargebackCorrectionReceived',
            'ChargebackReceived',
            'ChargebackReversed',
            'ChargebackReversedCorrection',
            'ChargebackReversedCorrectionReceived',
            'ChargebackReversedReceived',
            'Converted',
            'CreditClosed',
            'CreditFailed',
            'CreditReversed',
            'CreditReversedReceived',
            'CreditSuspended',
            'Credited',
            'DebitFailed',
            'DebitReversedReceived',
            'Debited',
            'DebitedReversed',
            'DepositCorrectionCredited',
            'DepositCorrectionDebited',
            'DepositCorrectionReceived',
            'Fee',
            'FeeReceived',
            'FundTransfer',
            'FundTransferReversed',
            'InvoiceDeductionCredited',
            'InvoiceDeductionDebited',
            'InvoiceDeductionReceived',
            'ManualCorrected',
            'ManualCorrectionCredited',
            'ManualCorrectionDebited',
            'MerchantPayin',
            'MerchantPayinReceived',
            'MerchantPayinReversed',
            'Payout',
            'PayoutReversed',
            'PendingCredit',
            'PendingDebit',
            'PendingFundTransfer',
            'ReCredited',
            'ReCreditedReceived',
            'SecondChargeback',
            'SecondChargebackCorrection',
            'SecondChargebackCorrectionReceived',
            'SecondChargebackReceived',
          ],
          { default: undefined },
        ),
        {
          description:
            'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const BankAccountDetailSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: t.Optional(
      t.String({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: t.Optional(t.String({ description: 'The name of the bank account.' })),
    bankAccountReference: t.Optional(
      t.String({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: t.Optional(
      t.String({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: t.Optional(
      t.String({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: t.Optional(
      t.String({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: t.Optional(
      t.String({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: t.Optional(
      t.String({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: t.Optional(
      t.String({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: t.Optional(
      t.String({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: t.Optional(
      t.String({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: t.Optional(
      t.String({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      }),
    ),
    ownerHouseNumberOrName: t.Optional(
      t.String({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: t.Optional(
      t.String({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: t.Optional(
      t.String({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: t.Optional(
      t.String({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: t.Optional(
      t.String({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: t.Optional(
      t.String({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: t.Optional(
      t.Boolean({ description: 'If set to true, the bank account is a primary account.' }),
    ),
    taxId: t.Optional(
      t.String({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: t.Optional(
      t.String({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransactionSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    bankAccountDetail: t.Optional(BankAccountDetailSchema),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of a related capture.' }),
    ),
    capturePspReference: t.Optional(
      t.String({ description: 'The psp reference of a related capture.' }),
    ),
    creationDate: t.Optional(
      t.Date({ description: 'The date on which the transaction was performed.' }),
    ),
    description: t.Optional(t.String({ description: 'A description of the transaction.' })),
    destinationAccountCode: t.Optional(
      t.String({
        description:
          'The code of the account to which funds were credited during an outgoing fund transfer.',
      }),
    ),
    disputePspReference: t.Optional(
      t.String({ description: 'The psp reference of the related dispute.' }),
    ),
    disputeReasonCode: t.Optional(t.String({ description: 'The reason code of a dispute.' })),
    merchantReference: t.Optional(
      t.String({ description: 'The merchant reference of a transaction.' }),
    ),
    paymentPspReference: t.Optional(
      t.String({ description: 'The psp reference of the related authorisation or transfer.' }),
    ),
    payoutPspReference: t.Optional(
      t.String({ description: 'The psp reference of the related payout.' }),
    ),
    pspReference: t.Optional(t.String({ description: 'The psp reference of a transaction.' })),
    sourceAccountCode: t.Optional(
      t.String({
        description:
          'The code of the account from which funds were debited during an incoming fund transfer.',
      }),
    ),
    transactionStatus: t.Optional(
      t.UnionEnum(
        [
          'BalanceNotPaidOutTransfer',
          'BalancePlatformFundTransfer',
          'BalancePlatformSweep',
          'BalancePlatformSweepReturned',
          'Chargeback',
          'ChargebackCorrection',
          'ChargebackCorrectionReceived',
          'ChargebackReceived',
          'ChargebackReversed',
          'ChargebackReversedCorrection',
          'ChargebackReversedCorrectionReceived',
          'ChargebackReversedReceived',
          'Converted',
          'CreditClosed',
          'CreditFailed',
          'CreditReversed',
          'CreditReversedReceived',
          'CreditSuspended',
          'Credited',
          'DebitFailed',
          'DebitReversedReceived',
          'Debited',
          'DebitedReversed',
          'DepositCorrectionCredited',
          'DepositCorrectionDebited',
          'DepositCorrectionReceived',
          'Fee',
          'FeeReceived',
          'FundTransfer',
          'FundTransferReversed',
          'InvoiceDeductionCredited',
          'InvoiceDeductionDebited',
          'InvoiceDeductionReceived',
          'ManualCorrected',
          'ManualCorrectionCredited',
          'ManualCorrectionDebited',
          'MerchantPayin',
          'MerchantPayinReceived',
          'MerchantPayinReversed',
          'Payout',
          'PayoutReversed',
          'PendingCredit',
          'PendingDebit',
          'PendingFundTransfer',
          'ReCredited',
          'ReCreditedReceived',
          'SecondChargeback',
          'SecondChargebackCorrection',
          'SecondChargebackCorrectionReceived',
          'SecondChargebackReceived',
        ],
        {
          description:
            'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
          default: undefined,
        },
      ),
    ),
    transferCode: t.Optional(t.String({ description: 'The transfer code of the transaction.' })),
  },
  { additionalProperties: false },
)

export const AccountTransactionListSchema = t.Object(
  {
    accountCode: t.Optional(t.String({ description: 'The code of the account.' })),
    hasNextPage: t.Optional(
      t.Boolean({
        description: 'Indicates whether there is a next page of transactions available.',
      }),
    ),
    transactions: t.Optional(
      t.Array(TransactionSchema, { description: 'The list of transactions.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderTransactionListResponseSchema = t.Object(
  {
    accountTransactionLists: t.Optional(
      t.Array(AccountTransactionListSchema, { description: 'A list of the transactions.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const SplitAmountSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { additionalProperties: false },
)

export const SplitSchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: t.Optional(SplitAmountSchema),
    description: t.Optional(t.String({ description: 'Your description for the split item.' })),
    reference: t.Optional(
      t.String({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: t.UnionEnum(
      [
        'AcquiringFees',
        'AdyenCommission',
        'AdyenFees',
        'AdyenMarkup',
        'BalanceAccount',
        'Commission',
        'Default',
        'Interchange',
        'MarketPlace',
        'PaymentFee',
        'Remainder',
        'SchemeFee',
        'Surcharge',
        'Tip',
        'VAT',
      ],
      {
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const DebitAccountHolderRequestSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder.' }),
    amount: AmountSchema,
    bankAccountUUID: t.String({
      description:
        "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
    }),
    description: t.Optional(
      t.String({
        maxLength: 35,
        description:
          'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
      }),
    ),
    merchantAccount: t.String({ description: 'Your merchant account.' }),
    splits: t.Array(SplitSchema, {
      description:
        'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
    }),
  },
  { additionalProperties: false },
)

export const DebitAccountHolderResponseSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReferences: t.Optional(
      t.Array(t.String(), {
        description: 'List of the `reference` values from the `split` array in the request.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const PayoutAccountHolderRequestSchema = t.Object(
  {
    accountCode: t.String({
      description: 'The code of the account from which the payout is to be made.',
    }),
    accountHolderCode: t.String({
      description:
        'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
    }),
    amount: t.Optional(AmountSchema),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 200,
        description:
          'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
      }),
    ),
    merchantReference: t.Optional(
      t.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
      }),
    ),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutAccountHolderResponseSchema = t.Object(
  {
    bankAccountUUID: t.Optional(
      t.String({ description: 'The unique ID of the Bank Account to which the payout was made.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: t.Optional(
      t.String({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const RefundFundsTransferRequestSchema = t.Object(
  {
    amount: AmountSchema,
    merchantReference: t.Optional(
      t.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    originalReference: t.String({ description: 'A PSP reference of the original fund transfer.' }),
  },
  { additionalProperties: false },
)

export const RefundFundsTransferResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: t.Optional(
      t.String({
        description:
          'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
      }),
    ),
    message: t.Optional(t.String({ description: 'The message of the response.' })),
    originalReference: t.Optional(
      t.String({ description: 'A PSP reference of the original fund transfer.' }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const RefundNotPaidOutTransfersRequestSchema = t.Object(
  {
    accountCode: t.String({
      description: 'The code of the account from which to perform the refund(s).',
    }),
    accountHolderCode: t.String({
      description:
        'The code of the Account Holder which owns the account from which to perform the refund(s).',
    }),
  },
  { additionalProperties: false },
)

export const RefundNotPaidOutTransfersResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SetupBeneficiaryRequestSchema = t.Object(
  {
    destinationAccountCode: t.String({ description: 'The destination account code.' }),
    merchantReference: t.Optional(
      t.String({
        description: 'A value that can be supplied at the discretion of the executing user.',
      }),
    ),
    sourceAccountCode: t.String({ description: 'The benefactor account.' }),
  },
  { additionalProperties: false },
)

export const SetupBeneficiaryResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const TransferFundsRequestSchema = t.Object(
  {
    amount: AmountSchema,
    destinationAccountCode: t.String({
      description:
        'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
    }),
    merchantReference: t.Optional(
      t.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    sourceAccountCode: t.String({
      description:
        'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
    }),
    transferCode: t.String({
      description:
        'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
    }),
  },
  { additionalProperties: false },
)

export const TransferFundsResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: t.Optional(
      t.String({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)
