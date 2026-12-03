import * as z from 'zod'

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const DetailBalanceSchema = z
  .strictObject({
    balance: z
      .array(AmountSchema)
      .meta({ description: 'The list of balances held by the account.' })
      .exactOptional(),
    onHoldBalance: z
      .array(AmountSchema)
      .meta({ description: 'The list of on hold balances held by the account.' })
      .exactOptional(),
    pendingBalance: z
      .array(AmountSchema)
      .meta({ description: 'The list of pending balances held by the account.' })
      .exactOptional(),
  })
  .meta({ ref: 'DetailBalance' })

export type DetailBalance = z.infer<typeof DetailBalanceSchema>

export const AccountDetailBalanceSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The code of the account that holds the balance.' })
      .exactOptional(),
    detailBalance: DetailBalanceSchema.meta({
      description: 'Details of the balance held by the account.',
    }).exactOptional(),
  })
  .meta({ ref: 'AccountDetailBalance' })

export type AccountDetailBalance = z.infer<typeof AccountDetailBalanceSchema>

export const AccountHolderBalanceRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the Account Holder of which to retrieve the balance.' }),
  })
  .meta({ ref: 'AccountHolderBalanceRequest' })

export type AccountHolderBalanceRequest = z.infer<typeof AccountHolderBalanceRequestSchema>

export const FieldTypeSchema = z
  .strictObject({
    field: z.string().meta({ description: 'The full name of the property.' }).exactOptional(),
    fieldName: z
      .enum([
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
      ])
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FieldType' })

export type FieldType = z.infer<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = z
  .strictObject({
    errorCode: z.int32().meta({ description: 'The validation error code.' }).exactOptional(),
    errorDescription: z
      .string()
      .meta({ description: 'A description of the validation error.' })
      .exactOptional(),
    fieldType: FieldTypeSchema.meta({ description: 'The type of error field.' }).exactOptional(),
  })
  .meta({ ref: 'ErrorFieldType' })

export type ErrorFieldType = z.infer<typeof ErrorFieldTypeSchema>

export const AccountHolderBalanceResponseSchema = z
  .strictObject({
    balancePerAccount: z
      .array(AccountDetailBalanceSchema)
      .meta({ description: 'A list of each account and their balances.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
    totalBalance: DetailBalanceSchema.meta({
      description: 'The total balance of the account holder.',
    }).exactOptional(),
  })
  .meta({ ref: 'AccountHolderBalanceResponse' })

export type AccountHolderBalanceResponse = z.infer<typeof AccountHolderBalanceResponseSchema>

export const TransactionListForAccountSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The account for which to retrieve the transactions.' }),
    page: z
      .int32()
      .meta({
        description:
          'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
      }),
  })
  .meta({ ref: 'TransactionListForAccount' })

export type TransactionListForAccount = z.infer<typeof TransactionListForAccountSchema>

export const AccountHolderTransactionListRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description:
          'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
      }),
    transactionListsPerAccount: z
      .array(TransactionListForAccountSchema)
      .meta({
        description:
          'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
      })
      .exactOptional(),
    transactionStatuses: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AccountHolderTransactionListRequest' })

export type AccountHolderTransactionListRequest = z.infer<
  typeof AccountHolderTransactionListRequestSchema
>

export const BankAccountDetailSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .meta({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankAccountName: z
      .string()
      .meta({ description: 'The name of the bank account.' })
      .exactOptional(),
    bankAccountReference: z
      .string()
      .meta({ description: 'Merchant reference to the bank account.' })
      .exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      })
      .exactOptional(),
    bankBicSwift: z
      .string()
      .meta({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankCity: z
      .string()
      .meta({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankCode: z
      .string()
      .meta({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    bankName: z
      .string()
      .meta({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    branchCode: z
      .string()
      .meta({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    checkCode: z
      .string()
      .meta({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      })
      .exactOptional(),
    iban: z
      .string()
      .meta({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerCity: z
      .string()
      .meta({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerCountryCode: z
      .string()
      .meta({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    ownerDateOfBirth: z
      .string()
      .meta({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      })
      .exactOptional(),
    ownerHouseNumberOrName: z
      .string()
      .meta({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerNationality: z
      .string()
      .meta({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      })
      .exactOptional(),
    ownerPostalCode: z
      .string()
      .meta({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerState: z
      .string()
      .meta({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    ownerStreet: z
      .string()
      .meta({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    primaryAccount: z
      .boolean()
      .meta({ description: 'If set to true, the bank account is a primary account.' })
      .exactOptional(),
    taxId: z
      .string()
      .meta({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
    urlForVerification: z
      .string()
      .meta({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccountDetail' })

export type BankAccountDetail = z.infer<typeof BankAccountDetailSchema>

export const TransactionSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount of the transaction.' }).exactOptional(),
    bankAccountDetail: BankAccountDetailSchema.meta({
      description: 'The details of the bank account to where a payout was made.',
    }).exactOptional(),
    captureMerchantReference: z
      .string()
      .meta({ description: 'The merchant reference of a related capture.' })
      .exactOptional(),
    capturePspReference: z
      .string()
      .meta({ description: 'The psp reference of a related capture.' })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date on which the transaction was performed.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the transaction.' })
      .exactOptional(),
    destinationAccountCode: z
      .string()
      .meta({
        description:
          'The code of the account to which funds were credited during an outgoing fund transfer.',
      })
      .exactOptional(),
    disputePspReference: z
      .string()
      .meta({ description: 'The psp reference of the related dispute.' })
      .exactOptional(),
    disputeReasonCode: z
      .string()
      .meta({ description: 'The reason code of a dispute.' })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({ description: 'The merchant reference of a transaction.' })
      .exactOptional(),
    paymentPspReference: z
      .string()
      .meta({ description: 'The psp reference of the related authorisation or transfer.' })
      .exactOptional(),
    payoutPspReference: z
      .string()
      .meta({ description: 'The psp reference of the related payout.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The psp reference of a transaction.' })
      .exactOptional(),
    sourceAccountCode: z
      .string()
      .meta({
        description:
          'The code of the account from which funds were debited during an incoming fund transfer.',
      })
      .exactOptional(),
    transactionStatus: z
      .enum([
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
      ])
      .meta({
        description:
          'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
      })
      .exactOptional(),
    transferCode: z
      .string()
      .meta({ description: 'The transfer code of the transaction.' })
      .exactOptional(),
  })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const AccountTransactionListSchema = z
  .strictObject({
    accountCode: z.string().meta({ description: 'The code of the account.' }).exactOptional(),
    hasNextPage: z
      .boolean()
      .meta({ description: 'Indicates whether there is a next page of transactions available.' })
      .exactOptional(),
    transactions: z
      .array(TransactionSchema)
      .meta({ description: 'The list of transactions.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountTransactionList' })

export type AccountTransactionList = z.infer<typeof AccountTransactionListSchema>

export const AccountHolderTransactionListResponseSchema = z
  .strictObject({
    accountTransactionLists: z
      .array(AccountTransactionListSchema)
      .meta({ description: 'A list of the transactions.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'AccountHolderTransactionListResponse' })

export type AccountHolderTransactionListResponse = z.infer<
  typeof AccountHolderTransactionListResponseSchema
>

export const SplitAmountSchema = z
  .strictObject({
    currency: z
      .string()
      .length(3)
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      })
      .exactOptional(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  })
  .meta({ ref: 'SplitAmount' })

export type SplitAmount = z.infer<typeof SplitAmountSchema>

export const SplitSchema = z
  .strictObject({
    account: z
      .string()
      .meta({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      })
      .exactOptional(),
    amount: SplitAmountSchema.meta({
      description:
        'The amount of the split item.\n\n* Required for all split types in the [Classic Platforms integration](https://docs.adyen.com/classic-platforms).\n* Required if `type` is **BalanceAccount**, **Commission**, **Default**, or **VAT** in your [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model) integration.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Your description for the split item.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
      }),
  })
  .meta({ ref: 'Split' })

export type Split = z.infer<typeof SplitSchema>

export const DebitAccountHolderRequestSchema = z
  .strictObject({
    accountHolderCode: z.string().meta({ description: 'The code of the account holder.' }),
    amount: AmountSchema.meta({
      description: "The amount to be debited from the account holder's bank account.",
    }),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      }),
    description: z
      .string()
      .max(35)
      .meta({
        description:
          'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
      })
      .exactOptional(),
    merchantAccount: z.string().meta({ description: 'Your merchant account.' }),
    splits: z
      .array(SplitSchema)
      .meta({
        description:
          'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
      }),
  })
  .meta({ ref: 'DebitAccountHolderRequest' })

export type DebitAccountHolderRequest = z.infer<typeof DebitAccountHolderRequestSchema>

export const DebitAccountHolderResponseSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({ description: 'The code of the account holder.' })
      .exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    merchantReferences: z
      .array(z.string())
      .meta({
        description: 'List of the `reference` values from the `split` array in the request.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'DebitAccountHolderResponse' })

export type DebitAccountHolderResponse = z.infer<typeof DebitAccountHolderResponseSchema>

export const PayoutAccountHolderRequestSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The code of the account from which the payout is to be made.' }),
    accountHolderCode: z
      .string()
      .meta({
        description:
          'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
      }),
    amount: AmountSchema.meta({
      description:
        'An object containing the currency and value of the payout.\nIf the account has multiple currencies, specify the currency to be used.\nIf the `bankAccountUUID` is provided in the request, the currency supported by the bank is used.\nIf the `payoutMethodCode` is provided in the request, the specified payout method is selected.',
    }).exactOptional(),
    bankAccountUUID: z
      .string()
      .meta({
        description:
          'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(200)
      .meta({
        description:
          'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
      })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      })
      .exactOptional(),
    payoutMethodCode: z
      .string()
      .meta({
        description:
          'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
      })
      .exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .default('STANDARD')
      .meta({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayoutAccountHolderRequest' })

export type PayoutAccountHolderRequest = z.infer<typeof PayoutAccountHolderRequestSchema>

export const PayoutAccountHolderResponseSchema = z
  .strictObject({
    bankAccountUUID: z
      .string()
      .meta({ description: 'The unique ID of the Bank Account to which the payout was made.' })
      .exactOptional(),
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      })
      .exactOptional(),
    payoutSpeed: z
      .enum(['INSTANT', 'SAME_DAY', 'STANDARD'])
      .default('STANDARD')
      .meta({
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'PayoutAccountHolderResponse' })

export type PayoutAccountHolderResponse = z.infer<typeof PayoutAccountHolderResponseSchema>

export const RefundFundsTransferRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount to be transferred.' }),
    merchantReference: z
      .string()
      .meta({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      })
      .exactOptional(),
    originalReference: z
      .string()
      .meta({ description: 'A PSP reference of the original fund transfer.' }),
  })
  .meta({ ref: 'RefundFundsTransferRequest' })

export type RefundFundsTransferRequest = z.infer<typeof RefundFundsTransferRequestSchema>

export const RefundFundsTransferResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({
        description:
          'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'The message of the response.' }).exactOptional(),
    originalReference: z
      .string()
      .meta({ description: 'A PSP reference of the original fund transfer.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'RefundFundsTransferResponse' })

export type RefundFundsTransferResponse = z.infer<typeof RefundFundsTransferResponseSchema>

export const RefundNotPaidOutTransfersRequestSchema = z
  .strictObject({
    accountCode: z
      .string()
      .meta({ description: 'The code of the account from which to perform the refund(s).' }),
    accountHolderCode: z
      .string()
      .meta({
        description:
          'The code of the Account Holder which owns the account from which to perform the refund(s).',
      }),
  })
  .meta({ ref: 'RefundNotPaidOutTransfersRequest' })

export type RefundNotPaidOutTransfersRequest = z.infer<
  typeof RefundNotPaidOutTransfersRequestSchema
>

export const RefundNotPaidOutTransfersResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'RefundNotPaidOutTransfersResponse' })

export type RefundNotPaidOutTransfersResponse = z.infer<
  typeof RefundNotPaidOutTransfersResponseSchema
>

export const ServiceErrorSchema = z
  .strictObject({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SetupBeneficiaryRequestSchema = z
  .strictObject({
    destinationAccountCode: z.string().meta({ description: 'The destination account code.' }),
    merchantReference: z
      .string()
      .meta({
        description: 'A value that can be supplied at the discretion of the executing user.',
      })
      .exactOptional(),
    sourceAccountCode: z.string().meta({ description: 'The benefactor account.' }),
  })
  .meta({ ref: 'SetupBeneficiaryRequest' })

export type SetupBeneficiaryRequest = z.infer<typeof SetupBeneficiaryRequestSchema>

export const SetupBeneficiaryResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'SetupBeneficiaryResponse' })

export type SetupBeneficiaryResponse = z.infer<typeof SetupBeneficiaryResponseSchema>

export const TransferFundsRequestSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount to be transferred.' }),
    destinationAccountCode: z
      .string()
      .meta({
        description:
          'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
      }),
    merchantReference: z
      .string()
      .meta({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      })
      .exactOptional(),
    sourceAccountCode: z
      .string()
      .meta({
        description:
          'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
      }),
    transferCode: z
      .string()
      .meta({
        description:
          'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
      }),
  })
  .meta({ ref: 'TransferFundsRequest' })

export type TransferFundsRequest = z.infer<typeof TransferFundsRequestSchema>

export const TransferFundsResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      })
      .exactOptional(),
    merchantReference: z
      .string()
      .meta({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'TransferFundsResponse' })

export type TransferFundsResponse = z.infer<typeof TransferFundsResponseSchema>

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
