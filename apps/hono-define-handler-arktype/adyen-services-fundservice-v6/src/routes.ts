import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const DetailBalanceSchema = type({
  'balance?': type(AmountSchema).array().describe('The list of balances held by the account.'),
  'onHoldBalance?': type(AmountSchema)
    .array()
    .describe('The list of on hold balances held by the account.'),
  'pendingBalance?': type(AmountSchema)
    .array()
    .describe('The list of pending balances held by the account.'),
  '+': 'reject',
})

export type DetailBalance = typeof DetailBalanceSchema.infer

export const AccountDetailBalanceSchema = type({
  'accountCode?': type('string').describe('The code of the account that holds the balance.'),
  'detailBalance?': DetailBalanceSchema.describe('Details of the balance held by the account.'),
  '+': 'reject',
})

export type AccountDetailBalance = typeof AccountDetailBalanceSchema.infer

export const AccountHolderBalanceRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the Account Holder of which to retrieve the balance.',
  ),
  '+': 'reject',
})

export type AccountHolderBalanceRequest = typeof AccountHolderBalanceRequestSchema.infer

export const FieldTypeSchema = type({
  'field?': type('string').describe('The full name of the property.'),
  'fieldName?': type
    .enumerated(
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
    )
    .describe('The type of the field.'),
  'shareholderCode?': type('string').describe(
    'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
  ),
  '+': 'reject',
})

export type FieldType = typeof FieldTypeSchema.infer

export const ErrorFieldTypeSchema = type({
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The validation error code.',
  ),
  'errorDescription?': type('string').describe('A description of the validation error.'),
  'fieldType?': FieldTypeSchema.describe('The type of error field.'),
  '+': 'reject',
})

export type ErrorFieldType = typeof ErrorFieldTypeSchema.infer

export const AccountHolderBalanceResponseSchema = type({
  'balancePerAccount?': type(AccountDetailBalanceSchema)
    .array()
    .describe('A list of each account and their balances.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  'totalBalance?': DetailBalanceSchema.describe('The total balance of the account holder.'),
  '+': 'reject',
})

export type AccountHolderBalanceResponse = typeof AccountHolderBalanceResponseSchema.infer

export const TransactionListForAccountSchema = type({
  accountCode: type('string').describe('The account for which to retrieve the transactions.'),
  page: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
  ),
  '+': 'reject',
})

export type TransactionListForAccount = typeof TransactionListForAccountSchema.infer

export const AccountHolderTransactionListRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
  ),
  'transactionListsPerAccount?': type(TransactionListForAccountSchema)
    .array()
    .describe(
      'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
    ),
  'transactionStatuses?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
    ),
  '+': 'reject',
})

export type AccountHolderTransactionListRequest =
  typeof AccountHolderTransactionListRequestSchema.infer

export const BankAccountDetailSchema = type({
  'accountNumber?': type('string').describe(
    'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'accountType?': type('string').describe(
    'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankAccountName?': type('string').describe('The name of the bank account.'),
  'bankAccountReference?': type('string').describe('Merchant reference to the bank account.'),
  'bankAccountUUID?': type('string').describe(
    'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
  ),
  'bankBicSwift?': type('string').describe(
    'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankCity?': type('string').describe(
    'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankCode?': type('string').describe(
    'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'bankName?': type('string').describe(
    'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'branchCode?': type('string').describe(
    'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'checkCode?': type('string').describe(
    'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'countryCode?': type('string').describe(
    "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'currencyCode?': type('string').describe(
    "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
  ),
  'iban?': type('string').describe(
    'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerCity?': type('string').describe(
    'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerCountryCode?': type('string').describe(
    "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'ownerDateOfBirth?': type('string').describe(
    'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
  ),
  'ownerHouseNumberOrName?': type('string').describe(
    'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerName?': type('string').describe(
    'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerNationality?': type('string').describe(
    "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
  ),
  'ownerPostalCode?': type('string').describe(
    'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerState?': type('string').describe(
    'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'ownerStreet?': type('string').describe(
    'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'primaryAccount?': type('boolean').describe(
    'If set to true, the bank account is a primary account.',
  ),
  'taxId?': type('string').describe(
    'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  'urlForVerification?': type('string').describe(
    'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
  ),
  '+': 'reject',
})

export type BankAccountDetail = typeof BankAccountDetailSchema.infer

export const TransactionSchema = type({
  'amount?': AmountSchema.describe('The amount of the transaction.'),
  'bankAccountDetail?': BankAccountDetailSchema.describe(
    'The details of the bank account to where a payout was made.',
  ),
  'captureMerchantReference?': type('string').describe(
    'The merchant reference of a related capture.',
  ),
  'capturePspReference?': type('string').describe('The psp reference of a related capture.'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the transaction was performed.'),
  'description?': type('string').describe('A description of the transaction.'),
  'destinationAccountCode?': type('string').describe(
    'The code of the account to which funds were credited during an outgoing fund transfer.',
  ),
  'disputePspReference?': type('string').describe('The psp reference of the related dispute.'),
  'disputeReasonCode?': type('string').describe('The reason code of a dispute.'),
  'merchantReference?': type('string').describe('The merchant reference of a transaction.'),
  'paymentPspReference?': type('string').describe(
    'The psp reference of the related authorisation or transfer.',
  ),
  'payoutPspReference?': type('string').describe('The psp reference of the related payout.'),
  'pspReference?': type('string').describe('The psp reference of a transaction.'),
  'sourceAccountCode?': type('string').describe(
    'The code of the account from which funds were debited during an incoming fund transfer.',
  ),
  'transactionStatus?': type
    .enumerated(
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
    )
    .describe(
      'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
    ),
  'transferCode?': type('string').describe('The transfer code of the transaction.'),
  '+': 'reject',
})

export type Transaction = typeof TransactionSchema.infer

export const AccountTransactionListSchema = type({
  'accountCode?': type('string').describe('The code of the account.'),
  'hasNextPage?': type('boolean').describe(
    'Indicates whether there is a next page of transactions available.',
  ),
  'transactions?': type(TransactionSchema).array().describe('The list of transactions.'),
  '+': 'reject',
})

export type AccountTransactionList = typeof AccountTransactionListSchema.infer

export const AccountHolderTransactionListResponseSchema = type({
  'accountTransactionLists?': type(AccountTransactionListSchema)
    .array()
    .describe('A list of the transactions.'),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type AccountHolderTransactionListResponse =
  typeof AccountHolderTransactionListResponseSchema.infer

export const SplitAmountSchema = type({
  'currency?': type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  '+': 'reject',
})

export type SplitAmount = typeof SplitAmountSchema.infer

export const SplitSchema = type({
  'account?': type('string').describe(
    'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
  ),
  'amount?': SplitAmountSchema.describe(
    'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
  ),
  'description?': type('string').describe('Your description for the split item.'),
  'reference?': type('string').describe(
    'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
  ),
  type: type(
    "'AcquiringFees' | 'AdyenCommission' | 'AdyenFees' | 'AdyenMarkup' | 'BalanceAccount' | 'Commission' | 'Default' | 'Interchange' | 'MarketPlace' | 'PaymentFee' | 'Remainder' | 'SchemeFee' | 'Surcharge' | 'Tip' | 'VAT'",
  ).describe(
    "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
  ),
  '+': 'reject',
})

export type Split = typeof SplitSchema.infer

export const DebitAccountHolderRequestSchema = type({
  accountHolderCode: type('string').describe('The code of the account holder.'),
  amount: AmountSchema.describe("The amount to be debited from the account holder's bank account."),
  bankAccountUUID: type('string').describe(
    "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
    ),
  merchantAccount: type('string').describe('Your merchant account.'),
  splits: type(SplitSchema)
    .array()
    .describe(
      'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
    ),
  '+': 'reject',
})

export type DebitAccountHolderRequest = typeof DebitAccountHolderRequestSchema.infer

export const DebitAccountHolderResponseSchema = type({
  'accountHolderCode?': type('string').describe('The code of the account holder.'),
  'bankAccountUUID?': type('string').describe(
    "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'merchantReferences?': type('string[]').describe(
    'List of the `reference` values from the `split` array in the request.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type DebitAccountHolderResponse = typeof DebitAccountHolderResponseSchema.infer

export const PayoutAccountHolderRequestSchema = type({
  accountCode: type('string').describe(
    'The code of the account from which the payout is to be made.',
  ),
  accountHolderCode: type('string').describe(
    'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
  ),
  'amount?': AmountSchema.describe(
    'An object containing the currency and value of the payout.\nIf the account has multiple currencies, specify the currency to be used.\nIf the `bankAccountUUID` is provided in the request, the currency supported by the bank is used.\nIf the `payoutMethodCode` is provided in the request, the specified payout method is selected.',
  ),
  'bankAccountUUID?': type('string').describe(
    'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
    ),
  'merchantReference?': type('string').describe(
    'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
  ),
  'payoutMethodCode?': type('string').describe(
    'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
  ),
  '+': 'reject',
})

export type PayoutAccountHolderRequest = typeof PayoutAccountHolderRequestSchema.infer

export const PayoutAccountHolderResponseSchema = type({
  'bankAccountUUID?': type('string').describe(
    'The unique ID of the Bank Account to which the payout was made.',
  ),
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'merchantReference?': type('string').describe(
    'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
  ),
  'payoutSpeed?': type("'INSTANT' | 'SAME_DAY' | 'STANDARD'").describe(
    'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type PayoutAccountHolderResponse = typeof PayoutAccountHolderResponseSchema.infer

export const RefundFundsTransferRequestSchema = type({
  amount: AmountSchema.describe('The amount to be transferred.'),
  'merchantReference?': type('string').describe(
    'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
  ),
  originalReference: type('string').describe('A PSP reference of the original fund transfer.'),
  '+': 'reject',
})

export type RefundFundsTransferRequest = typeof RefundFundsTransferRequestSchema.infer

export const RefundFundsTransferResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'merchantReference?': type('string').describe(
    'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
  ),
  'message?': type('string').describe('The message of the response.'),
  'originalReference?': type('string').describe('A PSP reference of the original fund transfer.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type RefundFundsTransferResponse = typeof RefundFundsTransferResponseSchema.infer

export const RefundNotPaidOutTransfersRequestSchema = type({
  accountCode: type('string').describe(
    'The code of the account from which to perform the refund(s).',
  ),
  accountHolderCode: type('string').describe(
    'The code of the Account Holder which owns the account from which to perform the refund(s).',
  ),
  '+': 'reject',
})

export type RefundNotPaidOutTransfersRequest = typeof RefundNotPaidOutTransfersRequestSchema.infer

export const RefundNotPaidOutTransfersResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type RefundNotPaidOutTransfersResponse = typeof RefundNotPaidOutTransfersResponseSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SetupBeneficiaryRequestSchema = type({
  destinationAccountCode: type('string').describe('The destination account code.'),
  'merchantReference?': type('string').describe(
    'A value that can be supplied at the discretion of the executing user.',
  ),
  sourceAccountCode: type('string').describe('The benefactor account.'),
  '+': 'reject',
})

export type SetupBeneficiaryRequest = typeof SetupBeneficiaryRequestSchema.infer

export const SetupBeneficiaryResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type SetupBeneficiaryResponse = typeof SetupBeneficiaryResponseSchema.infer

export const TransferFundsRequestSchema = type({
  amount: AmountSchema.describe('The amount to be transferred.'),
  destinationAccountCode: type('string').describe(
    'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
  ),
  'merchantReference?': type('string').describe(
    'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
  ),
  sourceAccountCode: type('string').describe(
    'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
  ),
  transferCode: type('string').describe(
    'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
  ),
  '+': 'reject',
})

export type TransferFundsRequest = typeof TransferFundsRequestSchema.infer

export const TransferFundsResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Contains field validation errors that would prevent requests from being processed.'),
  'merchantReference?': type('string').describe(
    'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
  ),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type TransferFundsResponse = typeof TransferFundsResponseSchema.infer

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

export const postAccountHolderBalanceHandler = defineHandler({
  json: { '~standard': AccountHolderBalanceRequestSchema['~standard'] },
  response: { '~standard': AccountHolderBalanceResponseSchema['~standard'] },
})

export const postAccountHolderTransactionListHandler = defineHandler({
  json: { '~standard': AccountHolderTransactionListRequestSchema['~standard'] },
  response: { '~standard': AccountHolderTransactionListResponseSchema['~standard'] },
})

export const postDebitAccountHolderHandler = defineHandler({
  json: { '~standard': DebitAccountHolderRequestSchema['~standard'] },
  response: { '~standard': DebitAccountHolderResponseSchema['~standard'] },
})

export const postPayoutAccountHolderHandler = defineHandler({
  json: { '~standard': PayoutAccountHolderRequestSchema['~standard'] },
  response: { '~standard': PayoutAccountHolderResponseSchema['~standard'] },
})

export const postRefundFundsTransferHandler = defineHandler({
  json: { '~standard': RefundFundsTransferRequestSchema['~standard'] },
  response: { '~standard': RefundFundsTransferResponseSchema['~standard'] },
})

export const postRefundNotPaidOutTransfersHandler = defineHandler({
  json: { '~standard': RefundNotPaidOutTransfersRequestSchema['~standard'] },
  response: { '~standard': RefundNotPaidOutTransfersResponseSchema['~standard'] },
})

export const postSetupBeneficiaryHandler = defineHandler({
  json: { '~standard': SetupBeneficiaryRequestSchema['~standard'] },
  response: { '~standard': SetupBeneficiaryResponseSchema['~standard'] },
})

export const postTransferFundsHandler = defineHandler({
  json: { '~standard': TransferFundsRequestSchema['~standard'] },
  response: { '~standard': TransferFundsResponseSchema['~standard'] },
})
