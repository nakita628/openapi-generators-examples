import { Effect, Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: Schema.Union([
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
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const DetailBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(
      Schema.Array(AmountSchema).annotate({
        description: 'The list of balances held by the account.',
      }),
    ),
    onHoldBalance: Schema.optionalKey(
      Schema.Array(AmountSchema).annotate({
        description: 'The list of on hold balances held by the account.',
      }),
    ),
    pendingBalance: Schema.optionalKey(
      Schema.Array(AmountSchema).annotate({
        description: 'The list of pending balances held by the account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['balance', 'onHoldBalance', 'pendingBalance'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DetailBalance' })

export type DetailBalance = Schema.Schema.Type<typeof DetailBalanceSchema>

export const AccountDetailBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account that holds the balance.' }),
    ),
    detailBalance: Schema.optionalKey(
      DetailBalanceSchema.annotate({ description: 'Details of the balance held by the account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountCode', 'detailBalance'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AccountDetailBalance' })

export type AccountDetailBalance = Schema.Schema.Type<typeof AccountDetailBalanceSchema>

export const AccountHolderBalanceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The code of the Account Holder of which to retrieve the balance.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AccountHolderBalanceRequest' })

export type AccountHolderBalanceRequest = Schema.Schema.Type<
  typeof AccountHolderBalanceRequestSchema
>

export const FieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full name of the property.' }),
    ),
    fieldName: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of the field.' }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'fieldName', 'shareholderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FieldType' })

export type FieldType = Schema.Schema.Type<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The validation error code.' }),
    ),
    errorDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the validation error.' }),
    ),
    fieldType: Schema.optionalKey(
      FieldTypeSchema.annotate({ description: 'The type of error field.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorDescription', 'fieldType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ErrorFieldType' })

export type ErrorFieldType = Schema.Schema.Type<typeof ErrorFieldTypeSchema>

export const AccountHolderBalanceResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePerAccount: Schema.optionalKey(
      Schema.Array(AccountDetailBalanceSchema).annotate({
        description: 'A list of each account and their balances.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
    totalBalance: Schema.optionalKey(
      DetailBalanceSchema.annotate({ description: 'The total balance of the account holder.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'balancePerAccount',
          'invalidFields',
          'pspReference',
          'resultCode',
          'totalBalance',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountHolderBalanceResponse' })

export type AccountHolderBalanceResponse = Schema.Schema.Type<
  typeof AccountHolderBalanceResponseSchema
>

export const TransactionListForAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({
      description: 'The account for which to retrieve the transactions.',
    }),
    page: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountCode', 'page'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TransactionListForAccount' })

export type TransactionListForAccount = Schema.Schema.Type<typeof TransactionListForAccountSchema>

export const AccountHolderTransactionListRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description:
        'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
    }),
    transactionListsPerAccount: Schema.optionalKey(
      Schema.Array(TransactionListForAccountSchema).annotate({
        description:
          'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
      }),
    ),
    transactionStatuses: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
        ]),
      ).annotate({
        description:
          'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountHolderCode', 'transactionListsPerAccount', 'transactionStatuses'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountHolderTransactionListRequest' })

export type AccountHolderTransactionListRequest = Schema.Schema.Type<
  typeof AccountHolderTransactionListRequestSchema
>

export const BankAccountDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the bank account.' }),
    ),
    bankAccountReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        jsonSchemaDeprecated: true,
      }),
    ),
    ownerHouseNumberOrName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set to true, the bank account is a primary account.',
      }),
    ),
    taxId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountNumber',
          'accountType',
          'bankAccountName',
          'bankAccountReference',
          'bankAccountUUID',
          'bankBicSwift',
          'bankCity',
          'bankCode',
          'bankName',
          'branchCode',
          'checkCode',
          'countryCode',
          'currencyCode',
          'iban',
          'ownerCity',
          'ownerCountryCode',
          'ownerDateOfBirth',
          'ownerHouseNumberOrName',
          'ownerName',
          'ownerNationality',
          'ownerPostalCode',
          'ownerState',
          'ownerStreet',
          'primaryAccount',
          'taxId',
          'urlForVerification',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BankAccountDetail' })

export type BankAccountDetail = Schema.Schema.Type<typeof BankAccountDetailSchema>

export const TransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount of the transaction.' }),
    ),
    bankAccountDetail: Schema.optionalKey(
      BankAccountDetailSchema.annotate({
        description: 'The details of the bank account to where a payout was made.',
      }),
    ),
    captureMerchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant reference of a related capture.' }),
    ),
    capturePspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The psp reference of a related capture.' }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date on which the transaction was performed.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the transaction.' }),
    ),
    destinationAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the account to which funds were credited during an outgoing fund transfer.',
      }),
    ),
    disputePspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The psp reference of the related dispute.' }),
    ),
    disputeReasonCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The reason code of a dispute.' }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant reference of a transaction.' }),
    ),
    paymentPspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The psp reference of the related authorisation or transfer.',
      }),
    ),
    payoutPspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The psp reference of the related payout.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The psp reference of a transaction.' }),
    ),
    sourceAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the account from which funds were debited during an incoming fund transfer.',
      }),
    ),
    transactionStatus: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
      }),
    ),
    transferCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The transfer code of the transaction.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'bankAccountDetail',
          'captureMerchantReference',
          'capturePspReference',
          'creationDate',
          'description',
          'destinationAccountCode',
          'disputePspReference',
          'disputeReasonCode',
          'merchantReference',
          'paymentPspReference',
          'payoutPspReference',
          'pspReference',
          'sourceAccountCode',
          'transactionStatus',
          'transferCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const AccountTransactionListSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account.' }),
    ),
    hasNextPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether there is a next page of transactions available.',
      }),
    ),
    transactions: Schema.optionalKey(
      Schema.Array(TransactionSchema).annotate({ description: 'The list of transactions.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountCode', 'hasNextPage', 'transactions'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountTransactionList' })

export type AccountTransactionList = Schema.Schema.Type<typeof AccountTransactionListSchema>

export const AccountHolderTransactionListResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountTransactionLists: Schema.optionalKey(
      Schema.Array(AccountTransactionListSchema).annotate({
        description: 'A list of the transactions.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accountTransactionLists', 'invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountHolderTransactionListResponse' })

export type AccountHolderTransactionListResponse = Schema.Schema.Type<
  typeof AccountHolderTransactionListResponseSchema
>

export const SplitAmountSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 3, {
          expected: 'a string of 3 characters',
        }),
      ).annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: Schema.Union([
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
          'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['currency', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SplitAmount' })

export type SplitAmount = Schema.Schema.Type<typeof SplitAmountSchema>

export const SplitSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: Schema.optionalKey(
      SplitAmountSchema.annotate({
        description:
          'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Your description for the split item.' }),
    ),
    reference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['account', 'amount', 'description', 'reference', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Split' })

export type Split = Schema.Schema.Type<typeof SplitSchema>

export const DebitAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({ description: 'The code of the account holder.' }),
    amount: AmountSchema.annotate({
      description: "The amount to be debited from the account holder's bank account.",
    }),
    bankAccountUUID: Schema.String.annotate({
      description:
        "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ).annotate({
        description:
          'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
      }),
    ),
    merchantAccount: Schema.String.annotate({ description: 'Your merchant account.' }),
    splits: Schema.Array(SplitSchema).annotate({
      description:
        'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'amount',
          'bankAccountUUID',
          'description',
          'merchantAccount',
          'splits',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DebitAccountHolderRequest' })

export type DebitAccountHolderRequest = Schema.Schema.Type<typeof DebitAccountHolderRequestSchema>

export const DebitAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the account holder.' }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReferences: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of the `reference` values from the `split` array in the request.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'bankAccountUUID',
          'invalidFields',
          'merchantReferences',
          'pspReference',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DebitAccountHolderResponse' })

export type DebitAccountHolderResponse = Schema.Schema.Type<typeof DebitAccountHolderResponseSchema>

export const PayoutAccountHolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({
      description: 'The code of the account from which the payout is to be made.',
    }),
    accountHolderCode: Schema.String.annotate({
      description:
        'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
    }),
    amount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'An object containing the currency and value of the payout.\nIf the account has multiple currencies, specify the currency to be used.\nIf the `bankAccountUUID` is provided in the request, the currency supported by the bank is used.\nIf the `payoutMethodCode` is provided in the request, the specified payout method is selected.',
      }),
    ),
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({
        description:
          'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    payoutMethodCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
      }),
    ),
    payoutSpeed: Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('STANDARD')))
      .annotate({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCode',
          'accountHolderCode',
          'amount',
          'bankAccountUUID',
          'description',
          'merchantReference',
          'payoutMethodCode',
          'payoutSpeed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PayoutAccountHolderRequest' })

export type PayoutAccountHolderRequest = Schema.Schema.Type<typeof PayoutAccountHolderRequestSchema>

export const PayoutAccountHolderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountUUID: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID of the Bank Account to which the payout was made.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    payoutSpeed: Schema.Literals(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('STANDARD')))
      .annotate({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      }),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bankAccountUUID',
          'invalidFields',
          'merchantReference',
          'payoutSpeed',
          'pspReference',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PayoutAccountHolderResponse' })

export type PayoutAccountHolderResponse = Schema.Schema.Type<
  typeof PayoutAccountHolderResponseSchema
>

export const RefundFundsTransferRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount to be transferred.' }),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    originalReference: Schema.String.annotate({
      description: 'A PSP reference of the original fund transfer.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'merchantReference', 'originalReference'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RefundFundsTransferRequest' })

export type RefundFundsTransferRequest = Schema.Schema.Type<typeof RefundFundsTransferRequestSchema>

export const RefundFundsTransferResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'The message of the response.' }),
    ),
    originalReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'A PSP reference of the original fund transfer.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'invalidFields',
          'merchantReference',
          'message',
          'originalReference',
          'pspReference',
          'resultCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RefundFundsTransferResponse' })

export type RefundFundsTransferResponse = Schema.Schema.Type<
  typeof RefundFundsTransferResponseSchema
>

export const RefundNotPaidOutTransfersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCode: Schema.String.annotate({
      description: 'The code of the account from which to perform the refund(s).',
    }),
    accountHolderCode: Schema.String.annotate({
      description:
        'The code of the Account Holder which owns the account from which to perform the refund(s).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountCode', 'accountHolderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RefundNotPaidOutTransfersRequest' })

export type RefundNotPaidOutTransfersRequest = Schema.Schema.Type<
  typeof RefundNotPaidOutTransfersRequestSchema
>

export const RefundNotPaidOutTransfersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RefundNotPaidOutTransfersResponse' })

export type RefundNotPaidOutTransfersResponse = Schema.Schema.Type<
  typeof RefundNotPaidOutTransfersResponseSchema
>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SetupBeneficiaryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    destinationAccountCode: Schema.String.annotate({
      description: 'The destination account code.',
    }),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A value that can be supplied at the discretion of the executing user.',
      }),
    ),
    sourceAccountCode: Schema.String.annotate({ description: 'The benefactor account.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['destinationAccountCode', 'merchantReference', 'sourceAccountCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SetupBeneficiaryRequest' })

export type SetupBeneficiaryRequest = Schema.Schema.Type<typeof SetupBeneficiaryRequestSchema>

export const SetupBeneficiaryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SetupBeneficiaryResponse' })

export type SetupBeneficiaryResponse = Schema.Schema.Type<typeof SetupBeneficiaryResponseSchema>

export const TransferFundsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount to be transferred.' }),
    destinationAccountCode: Schema.String.annotate({
      description:
        'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
    }),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    sourceAccountCode: Schema.String.annotate({
      description:
        'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
    }),
    transferCode: Schema.String.annotate({
      description:
        'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'destinationAccountCode',
          'merchantReference',
          'sourceAccountCode',
          'transferCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransferFundsRequest' })

export type TransferFundsRequest = Schema.Schema.Type<typeof TransferFundsRequestSchema>

export const TransferFundsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'merchantReference', 'pspReference', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransferFundsResponse' })

export type TransferFundsResponse = Schema.Schema.Type<typeof TransferFundsResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const PostAccountHolderBalanceBasicExample = {
  summary: 'Review the account holder balance',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER' },
}
export const PostAccountHolderTransactionListBasicExample = {
  summary: 'Retrieve transactions page by page',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    transactionListsPerAccount: [{ accountCode: '195752115', page: 1 }],
  },
}
export const PostAccountHolderTransactionListSpecificExample = {
  summary: 'Retrieve transactions with specific statuses.',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    transactionStatuses: ['PendingCredit', 'Credited', 'Debited'],
    transactionListsPerAccount: [{ accountCode: '2e64b396-1200-4474-b848-0cb06b52b3c7', page: 2 }],
  },
}
export const PostDebitAccountHolderDebitAccountHolderExample = {
  summary: 'Send a bank account direct debit',
  description: 'Example request to send a direct debit from a bank account',
  value: {
    accountHolderCode: 'ACCOUNT_HOLDER_CODE',
    description: 'YOUR_DESCRIPTION',
    bankAccountUUID: '000b81aa-ae7e-4492-aa7e-72b2129dce0c',
    amount: { value: 6200, currency: 'USD' },
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    splits: [
      {
        amount: { value: 6000 },
        type: 'MarketPlace',
        account: '8535516988037431',
        reference: 'YOUR_SPLIT_REFERENCE_1',
      },
      { amount: { value: 200 }, type: 'Commission', reference: 'YOUR_SPLIT_REFERENCE_2' },
    ],
  },
}
export const PostDebitAccountHolderDebitAccountHolder200Example = {
  summary: 'Direct debit request sent',
  description: 'Example response for requesting a direct debit from a bank account',
  value: { pspReference: '8816480354727275', submittedAsync: 'false' },
}
export const PostPayoutAccountHolderOneOffExample = {
  summary: 'One-off payout',
  value: {
    accountCode: '118731451',
    amount: { currency: 'EUR', value: 99792 },
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    description: '12345 – Test',
    bankAccountUUID: '000b81aa-ae7e-4492-aa7e-72b2129dce0c',
  },
}
export const PostRefundFundsTransferBasicExample = {
  summary: 'Refund the fund transfer',
  value: {
    originalReference: 'PSP_REFERENCE_OF_TRANSFER_TO_REFUND',
    amount: { currency: 'EUR', value: 1000 },
    merchantReference: 'YOUR_REFERENCE_ID',
  },
}
export const PostRefundNotPaidOutTransfersBasicExample = {
  summary: 'Refund last transactions',
  value: { accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER', accountCode: '189184578' },
}
export const PostSetupBeneficiaryBasicExample = {
  summary: 'Set up a beneficiary',
  value: {
    destinationAccountCode: '128952522',
    merchantReference: 'YOUR_REFERENCE_ID',
    sourceAccountCode: '134498192',
  },
}
export const PostTransferFundsBasicExample = {
  summary: 'Transfer funds from one account to another',
  value: {
    sourceAccountCode: '100000000',
    destinationAccountCode: '190324759',
    amount: { currency: 'EUR', value: 2000 },
    transferCode: 'TransferCode_1',
  },
}
