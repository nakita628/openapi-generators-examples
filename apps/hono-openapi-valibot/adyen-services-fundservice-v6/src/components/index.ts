import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.strictObject({
    currency: v.pipe(
      v.pipe(v.string(), v.codePoints(3)),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    value: v.pipe(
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
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const DetailBalanceSchema = v.pipe(
  v.partial(
    v.strictObject({
      balance: v.pipe(
        v.array(AmountSchema),
        v.description('The list of balances held by the account.'),
      ),
      onHoldBalance: v.pipe(
        v.array(AmountSchema),
        v.description('The list of on hold balances held by the account.'),
      ),
      pendingBalance: v.pipe(
        v.array(AmountSchema),
        v.description('The list of pending balances held by the account.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DetailBalance' }),
)

export type DetailBalance = v.InferOutput<typeof DetailBalanceSchema>

export const AccountDetailBalanceSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(
        v.string(),
        v.description('The code of the account that holds the balance.'),
      ),
      detailBalance: v.pipe(
        DetailBalanceSchema,
        v.description('Details of the balance held by the account.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountDetailBalance' }),
)

export type AccountDetailBalance = v.InferOutput<typeof AccountDetailBalanceSchema>

export const AccountHolderBalanceRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description('The code of the Account Holder of which to retrieve the balance.'),
    ),
  }),
  v.metadata({ ref: 'AccountHolderBalanceRequest' }),
)

export type AccountHolderBalanceRequest = v.InferOutput<typeof AccountHolderBalanceRequestSchema>

export const FieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.pipe(v.string(), v.description('The full name of the property.')),
      fieldName: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of the field.'),
      ),
      shareholderCode: v.pipe(
        v.string(),
        v.description(
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FieldType' }),
)

export type FieldType = v.InferOutput<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The validation error code.'),
      ),
      errorDescription: v.pipe(v.string(), v.description('A description of the validation error.')),
      fieldType: v.pipe(FieldTypeSchema, v.description('The type of error field.')),
    }),
  ),
  v.metadata({ ref: 'ErrorFieldType' }),
)

export type ErrorFieldType = v.InferOutput<typeof ErrorFieldTypeSchema>

export const AccountHolderBalanceResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      balancePerAccount: v.pipe(
        v.array(AccountDetailBalanceSchema),
        v.description('A list of each account and their balances.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
      totalBalance: v.pipe(
        DetailBalanceSchema,
        v.description('The total balance of the account holder.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountHolderBalanceResponse' }),
)

export type AccountHolderBalanceResponse = v.InferOutput<typeof AccountHolderBalanceResponseSchema>

export const TransactionListForAccountSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(
      v.string(),
      v.description('The account for which to retrieve the transactions.'),
    ),
    page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
      ),
    ),
  }),
  v.metadata({ ref: 'TransactionListForAccount' }),
)

export type TransactionListForAccount = v.InferOutput<typeof TransactionListForAccountSchema>

export const AccountHolderTransactionListRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(
      v.string(),
      v.description(
        'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
      ),
    ),
    transactionListsPerAccount: v.optional(
      v.pipe(
        v.array(TransactionListForAccountSchema),
        v.description(
          'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
        ),
      ),
    ),
    transactionStatuses: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AccountHolderTransactionListRequest' }),
)

export type AccountHolderTransactionListRequest = v.InferOutput<
  typeof AccountHolderTransactionListRequestSchema
>

export const BankAccountDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      accountType: v.pipe(
        v.string(),
        v.description(
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankAccountName: v.pipe(v.string(), v.description('The name of the bank account.')),
      bankAccountReference: v.pipe(
        v.string(),
        v.description('Merchant reference to the bank account.'),
      ),
      bankAccountUUID: v.pipe(
        v.string(),
        v.description(
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
        ),
      ),
      bankBicSwift: v.pipe(
        v.string(),
        v.description(
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankCity: v.pipe(
        v.string(),
        v.description(
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankCode: v.pipe(
        v.string(),
        v.description(
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      bankName: v.pipe(
        v.string(),
        v.description(
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      branchCode: v.pipe(
        v.string(),
        v.description(
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      checkCode: v.pipe(
        v.string(),
        v.description(
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
        ),
      ),
      iban: v.pipe(
        v.string(),
        v.description(
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerCity: v.pipe(
        v.string(),
        v.description(
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerCountryCode: v.pipe(
        v.string(),
        v.description(
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      ownerDateOfBirth: v.pipe(
        v.string(),
        v.description(
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        ),
        v.metadata({ deprecated: true }),
      ),
      ownerHouseNumberOrName: v.pipe(
        v.string(),
        v.description(
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerName: v.pipe(
        v.string(),
        v.description(
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerNationality: v.pipe(
        v.string(),
        v.description(
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
        ),
      ),
      ownerPostalCode: v.pipe(
        v.string(),
        v.description(
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerState: v.pipe(
        v.string(),
        v.description(
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      ownerStreet: v.pipe(
        v.string(),
        v.description(
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      primaryAccount: v.pipe(
        v.boolean(),
        v.description('If set to true, the bank account is a primary account.'),
      ),
      taxId: v.pipe(
        v.string(),
        v.description(
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
      urlForVerification: v.pipe(
        v.string(),
        v.description(
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'BankAccountDetail' }),
)

export type BankAccountDetail = v.InferOutput<typeof BankAccountDetailSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(AmountSchema, v.description('The amount of the transaction.')),
      bankAccountDetail: v.pipe(
        BankAccountDetailSchema,
        v.description('The details of the bank account to where a payout was made.'),
      ),
      captureMerchantReference: v.pipe(
        v.string(),
        v.description('The merchant reference of a related capture.'),
      ),
      capturePspReference: v.pipe(
        v.string(),
        v.description('The psp reference of a related capture.'),
      ),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date on which the transaction was performed.'),
      ),
      description: v.pipe(v.string(), v.description('A description of the transaction.')),
      destinationAccountCode: v.pipe(
        v.string(),
        v.description(
          'The code of the account to which funds were credited during an outgoing fund transfer.',
        ),
      ),
      disputePspReference: v.pipe(
        v.string(),
        v.description('The psp reference of the related dispute.'),
      ),
      disputeReasonCode: v.pipe(v.string(), v.description('The reason code of a dispute.')),
      merchantReference: v.pipe(
        v.string(),
        v.description('The merchant reference of a transaction.'),
      ),
      paymentPspReference: v.pipe(
        v.string(),
        v.description('The psp reference of the related authorisation or transfer.'),
      ),
      payoutPspReference: v.pipe(
        v.string(),
        v.description('The psp reference of the related payout.'),
      ),
      pspReference: v.pipe(v.string(), v.description('The psp reference of a transaction.')),
      sourceAccountCode: v.pipe(
        v.string(),
        v.description(
          'The code of the account from which funds were debited during an incoming fund transfer.',
        ),
      ),
      transactionStatus: v.pipe(
        v.picklist([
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
        v.description(
          'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
        ),
      ),
      transferCode: v.pipe(v.string(), v.description('The transfer code of the transaction.')),
    }),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const AccountTransactionListSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCode: v.pipe(v.string(), v.description('The code of the account.')),
      hasNextPage: v.pipe(
        v.boolean(),
        v.description('Indicates whether there is a next page of transactions available.'),
      ),
      transactions: v.pipe(v.array(TransactionSchema), v.description('The list of transactions.')),
    }),
  ),
  v.metadata({ ref: 'AccountTransactionList' }),
)

export type AccountTransactionList = v.InferOutput<typeof AccountTransactionListSchema>

export const AccountHolderTransactionListResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountTransactionLists: v.pipe(
        v.array(AccountTransactionListSchema),
        v.description('A list of the transactions.'),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'AccountHolderTransactionListResponse' }),
)

export type AccountHolderTransactionListResponse = v.InferOutput<
  typeof AccountHolderTransactionListResponseSchema
>

export const SplitAmountSchema = v.pipe(
  v.strictObject({
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description(
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
        ),
      ),
    ),
    value: v.pipe(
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
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  }),
  v.metadata({ ref: 'SplitAmount' }),
)

export type SplitAmount = v.InferOutput<typeof SplitAmountSchema>

export const SplitSchema = v.pipe(
  v.strictObject({
    account: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
        ),
      ),
    ),
    amount: v.optional(
      v.pipe(
        SplitAmountSchema,
        v.description(
          'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Your description for the split item.')),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
      ),
    ),
  }),
  v.metadata({ ref: 'Split' }),
)

export type Split = v.InferOutput<typeof SplitSchema>

export const DebitAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
    amount: v.pipe(
      AmountSchema,
      v.description("The amount to be debited from the account holder's bank account."),
    ),
    bankAccountUUID: v.pipe(
      v.string(),
      v.description(
        "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description(
          'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
        ),
      ),
    ),
    merchantAccount: v.pipe(v.string(), v.description('Your merchant account.')),
    splits: v.pipe(
      v.array(SplitSchema),
      v.description(
        'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
      ),
    ),
  }),
  v.metadata({ ref: 'DebitAccountHolderRequest' }),
)

export type DebitAccountHolderRequest = v.InferOutput<typeof DebitAccountHolderRequestSchema>

export const DebitAccountHolderResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountHolderCode: v.pipe(v.string(), v.description('The code of the account holder.')),
      bankAccountUUID: v.pipe(
        v.string(),
        v.description(
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
        ),
      ),
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      merchantReferences: v.pipe(
        v.array(v.string()),
        v.description('List of the `reference` values from the `split` array in the request.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'DebitAccountHolderResponse' }),
)

export type DebitAccountHolderResponse = v.InferOutput<typeof DebitAccountHolderResponseSchema>

export const PayoutAccountHolderRequestSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(
      v.string(),
      v.description('The code of the account from which the payout is to be made.'),
    ),
    accountHolderCode: v.pipe(
      v.string(),
      v.description(
        'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
      ),
    ),
    amount: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'An object containing the currency and value of the payout.\nIf the account has multiple currencies, specify the currency to be used.\nIf the `bankAccountUUID` is provided in the request, the currency supported by the bank is used.\nIf the `payoutMethodCode` is provided in the request, the specified payout method is selected.',
        ),
      ),
    ),
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description(
          'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
        ),
      ),
    ),
    merchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
        ),
      ),
    ),
    payoutMethodCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
        ),
      ),
    ),
    payoutSpeed: v.pipe(
      v.optional(v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']), 'STANDARD'),
      v.description(
        'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      ),
    ),
  }),
  v.metadata({ ref: 'PayoutAccountHolderRequest' }),
)

export type PayoutAccountHolderRequest = v.InferOutput<typeof PayoutAccountHolderRequestSchema>

export const PayoutAccountHolderResponseSchema = v.pipe(
  v.strictObject({
    bankAccountUUID: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique ID of the Bank Account to which the payout was made.'),
      ),
    ),
    invalidFields: v.optional(
      v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
    ),
    merchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
        ),
      ),
    ),
    payoutSpeed: v.pipe(
      v.optional(v.picklist(['INSTANT', 'SAME_DAY', 'STANDARD']), 'STANDARD'),
      v.description(
        'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      ),
    ),
    pspReference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
    ),
    resultCode: v.optional(v.pipe(v.string(), v.description('The result code.'))),
  }),
  v.metadata({ ref: 'PayoutAccountHolderResponse' }),
)

export type PayoutAccountHolderResponse = v.InferOutput<typeof PayoutAccountHolderResponseSchema>

export const RefundFundsTransferRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount to be transferred.')),
    merchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
        ),
      ),
    ),
    originalReference: v.pipe(
      v.string(),
      v.description('A PSP reference of the original fund transfer.'),
    ),
  }),
  v.metadata({ ref: 'RefundFundsTransferRequest' }),
)

export type RefundFundsTransferRequest = v.InferOutput<typeof RefundFundsTransferRequestSchema>

export const RefundFundsTransferResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      merchantReference: v.pipe(
        v.string(),
        v.description(
          'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
        ),
      ),
      message: v.pipe(v.string(), v.description('The message of the response.')),
      originalReference: v.pipe(
        v.string(),
        v.description('A PSP reference of the original fund transfer.'),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'RefundFundsTransferResponse' }),
)

export type RefundFundsTransferResponse = v.InferOutput<typeof RefundFundsTransferResponseSchema>

export const RefundNotPaidOutTransfersRequestSchema = v.pipe(
  v.strictObject({
    accountCode: v.pipe(
      v.string(),
      v.description('The code of the account from which to perform the refund(s).'),
    ),
    accountHolderCode: v.pipe(
      v.string(),
      v.description(
        'The code of the Account Holder which owns the account from which to perform the refund(s).',
      ),
    ),
  }),
  v.metadata({ ref: 'RefundNotPaidOutTransfersRequest' }),
)

export type RefundNotPaidOutTransfersRequest = v.InferOutput<
  typeof RefundNotPaidOutTransfersRequestSchema
>

export const RefundNotPaidOutTransfersResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'RefundNotPaidOutTransfersResponse' }),
)

export type RefundNotPaidOutTransfersResponse = v.InferOutput<
  typeof RefundNotPaidOutTransfersResponseSchema
>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const SetupBeneficiaryRequestSchema = v.pipe(
  v.strictObject({
    destinationAccountCode: v.pipe(v.string(), v.description('The destination account code.')),
    merchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description('A value that can be supplied at the discretion of the executing user.'),
      ),
    ),
    sourceAccountCode: v.pipe(v.string(), v.description('The benefactor account.')),
  }),
  v.metadata({ ref: 'SetupBeneficiaryRequest' }),
)

export type SetupBeneficiaryRequest = v.InferOutput<typeof SetupBeneficiaryRequestSchema>

export const SetupBeneficiaryResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'SetupBeneficiaryResponse' }),
)

export type SetupBeneficiaryResponse = v.InferOutput<typeof SetupBeneficiaryResponseSchema>

export const TransferFundsRequestSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The amount to be transferred.')),
    destinationAccountCode: v.pipe(
      v.string(),
      v.description(
        'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
      ),
    ),
    merchantReference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
        ),
      ),
    ),
    sourceAccountCode: v.pipe(
      v.string(),
      v.description(
        'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
      ),
    ),
    transferCode: v.pipe(
      v.string(),
      v.description(
        'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
      ),
    ),
  }),
  v.metadata({ ref: 'TransferFundsRequest' }),
)

export type TransferFundsRequest = v.InferOutput<typeof TransferFundsRequestSchema>

export const TransferFundsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      invalidFields: v.pipe(
        v.array(ErrorFieldTypeSchema),
        v.description(
          'Contains field validation errors that would prevent requests from being processed.',
        ),
      ),
      merchantReference: v.pipe(
        v.string(),
        v.description(
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
        ),
      ),
      pspReference: v.pipe(
        v.string(),
        v.description('The reference of a request. Can be used to uniquely identify the request.'),
      ),
      resultCode: v.pipe(v.string(), v.description('The result code.')),
    }),
  ),
  v.metadata({ ref: 'TransferFundsResponse' }),
)

export type TransferFundsResponse = v.InferOutput<typeof TransferFundsResponseSchema>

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
