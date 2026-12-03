import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: Type.Integer({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const DetailBalanceSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Array(AmountSchema, { description: 'The list of balances held by the account.' }),
    ),
    onHoldBalance: Type.Optional(
      Type.Array(AmountSchema, {
        description: 'The list of on hold balances held by the account.',
      }),
    ),
    pendingBalance: Type.Optional(
      Type.Array(AmountSchema, {
        description: 'The list of pending balances held by the account.',
      }),
    ),
  },
  { ref: 'DetailBalance', additionalProperties: false },
)

export type DetailBalance = Static<typeof DetailBalanceSchema>

export const AccountDetailBalanceSchema = Type.Object(
  {
    accountCode: Type.Optional(
      Type.String({ description: 'The code of the account that holds the balance.' }),
    ),
    detailBalance: Type.Optional(DetailBalanceSchema),
  },
  { ref: 'AccountDetailBalance', additionalProperties: false },
)

export type AccountDetailBalance = Static<typeof AccountDetailBalanceSchema>

export const AccountHolderBalanceRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The code of the Account Holder of which to retrieve the balance.',
    }),
  },
  { ref: 'AccountHolderBalanceRequest', additionalProperties: false },
)

export type AccountHolderBalanceRequest = Static<typeof AccountHolderBalanceRequestSchema>

export const FieldTypeSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'The full name of the property.' })),
    fieldName: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountCode'),
          Type.Literal('accountHolderCode'),
          Type.Literal('accountHolderDetails'),
          Type.Literal('accountNumber'),
          Type.Literal('accountStateType'),
          Type.Literal('accountStatus'),
          Type.Literal('accountType'),
          Type.Literal('address'),
          Type.Literal('balanceAccount'),
          Type.Literal('balanceAccountActive'),
          Type.Literal('balanceAccountCode'),
          Type.Literal('balanceAccountId'),
          Type.Literal('bankAccount'),
          Type.Literal('bankAccountCode'),
          Type.Literal('bankAccountName'),
          Type.Literal('bankAccountUUID'),
          Type.Literal('bankBicSwift'),
          Type.Literal('bankCity'),
          Type.Literal('bankCode'),
          Type.Literal('bankName'),
          Type.Literal('bankStatement'),
          Type.Literal('branchCode'),
          Type.Literal('businessContact'),
          Type.Literal('cardToken'),
          Type.Literal('checkCode'),
          Type.Literal('city'),
          Type.Literal('companyRegistration'),
          Type.Literal('constitutionalDocument'),
          Type.Literal('controller'),
          Type.Literal('country'),
          Type.Literal('countryCode'),
          Type.Literal('currency'),
          Type.Literal('currencyCode'),
          Type.Literal('dateOfBirth'),
          Type.Literal('description'),
          Type.Literal('destinationAccountCode'),
          Type.Literal('document'),
          Type.Literal('documentContent'),
          Type.Literal('documentExpirationDate'),
          Type.Literal('documentIssuerCountry'),
          Type.Literal('documentIssuerState'),
          Type.Literal('documentName'),
          Type.Literal('documentNumber'),
          Type.Literal('documentType'),
          Type.Literal('doingBusinessAs'),
          Type.Literal('drivingLicence'),
          Type.Literal('drivingLicenceBack'),
          Type.Literal('drivingLicenceFront'),
          Type.Literal('drivingLicense'),
          Type.Literal('email'),
          Type.Literal('firstName'),
          Type.Literal('formType'),
          Type.Literal('fullPhoneNumber'),
          Type.Literal('gender'),
          Type.Literal('hopWebserviceUser'),
          Type.Literal('houseNumberOrName'),
          Type.Literal('iban'),
          Type.Literal('idCard'),
          Type.Literal('idCardBack'),
          Type.Literal('idCardFront'),
          Type.Literal('idNumber'),
          Type.Literal('identityDocument'),
          Type.Literal('individualDetails'),
          Type.Literal('infix'),
          Type.Literal('jobTitle'),
          Type.Literal('lastName'),
          Type.Literal('lastReviewDate'),
          Type.Literal('legalArrangement'),
          Type.Literal('legalArrangementCode'),
          Type.Literal('legalArrangementEntity'),
          Type.Literal('legalArrangementEntityCode'),
          Type.Literal('legalArrangementLegalForm'),
          Type.Literal('legalArrangementMember'),
          Type.Literal('legalArrangementMembers'),
          Type.Literal('legalArrangementName'),
          Type.Literal('legalArrangementReference'),
          Type.Literal('legalArrangementRegistrationNumber'),
          Type.Literal('legalArrangementTaxNumber'),
          Type.Literal('legalArrangementType'),
          Type.Literal('legalBusinessName'),
          Type.Literal('legalEntity'),
          Type.Literal('legalEntityType'),
          Type.Literal('linkedViasVirtualAccount'),
          Type.Literal('logo'),
          Type.Literal('merchantAccount'),
          Type.Literal('merchantCategoryCode'),
          Type.Literal('merchantHouseNumber'),
          Type.Literal('merchantReference'),
          Type.Literal('microDeposit'),
          Type.Literal('name'),
          Type.Literal('nationality'),
          Type.Literal('originalReference'),
          Type.Literal('ownerCity'),
          Type.Literal('ownerCountryCode'),
          Type.Literal('ownerDateOfBirth'),
          Type.Literal('ownerHouseNumberOrName'),
          Type.Literal('ownerName'),
          Type.Literal('ownerPostalCode'),
          Type.Literal('ownerState'),
          Type.Literal('ownerStreet'),
          Type.Literal('passport'),
          Type.Literal('passportNumber'),
          Type.Literal('payoutMethod'),
          Type.Literal('payoutMethodCode'),
          Type.Literal('payoutSchedule'),
          Type.Literal('pciSelfAssessment'),
          Type.Literal('personalData'),
          Type.Literal('phoneCountryCode'),
          Type.Literal('phoneNumber'),
          Type.Literal('postalCode'),
          Type.Literal('primaryCurrency'),
          Type.Literal('reason'),
          Type.Literal('registrationNumber'),
          Type.Literal('returnUrl'),
          Type.Literal('schedule'),
          Type.Literal('shareholder'),
          Type.Literal('shareholderCode'),
          Type.Literal('shareholderCodeAndSignatoryCode'),
          Type.Literal('shareholderCodeOrSignatoryCode'),
          Type.Literal('shareholderType'),
          Type.Literal('shareholderTypes'),
          Type.Literal('shopperInteraction'),
          Type.Literal('signatory'),
          Type.Literal('signatoryCode'),
          Type.Literal('socialSecurityNumber'),
          Type.Literal('sourceAccountCode'),
          Type.Literal('splitAccount'),
          Type.Literal('splitConfigurationUUID'),
          Type.Literal('splitCurrency'),
          Type.Literal('splitValue'),
          Type.Literal('splits'),
          Type.Literal('stateOrProvince'),
          Type.Literal('status'),
          Type.Literal('stockExchange'),
          Type.Literal('stockNumber'),
          Type.Literal('stockTicker'),
          Type.Literal('store'),
          Type.Literal('storeDetail'),
          Type.Literal('storeName'),
          Type.Literal('storeReference'),
          Type.Literal('street'),
          Type.Literal('taxId'),
          Type.Literal('tier'),
          Type.Literal('tierNumber'),
          Type.Literal('transferCode'),
          Type.Literal('ultimateParentCompany'),
          Type.Literal('ultimateParentCompanyAddressDetails'),
          Type.Literal('ultimateParentCompanyAddressDetailsCountry'),
          Type.Literal('ultimateParentCompanyBusinessDetails'),
          Type.Literal('ultimateParentCompanyBusinessDetailsLegalBusinessName'),
          Type.Literal('ultimateParentCompanyBusinessDetailsRegistrationNumber'),
          Type.Literal('ultimateParentCompanyCode'),
          Type.Literal('ultimateParentCompanyStockExchange'),
          Type.Literal('ultimateParentCompanyStockNumber'),
          Type.Literal('ultimateParentCompanyStockNumberOrStockTicker'),
          Type.Literal('ultimateParentCompanyStockTicker'),
          Type.Literal('unknown'),
          Type.Literal('value'),
          Type.Literal('verificationType'),
          Type.Literal('virtualAccount'),
          Type.Literal('visaNumber'),
          Type.Literal('webAddress'),
          Type.Literal('year'),
        ],
        { description: 'The type of the field.' },
      ),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { ref: 'FieldType', additionalProperties: false },
)

export type FieldType = Static<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.Integer({ description: 'The validation error code.' })),
    errorDescription: Type.Optional(
      Type.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: Type.Optional(FieldTypeSchema),
  },
  { ref: 'ErrorFieldType', additionalProperties: false },
)

export type ErrorFieldType = Static<typeof ErrorFieldTypeSchema>

export const AccountHolderBalanceResponseSchema = Type.Object(
  {
    balancePerAccount: Type.Optional(
      Type.Array(AccountDetailBalanceSchema, {
        description: 'A list of each account and their balances.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
    totalBalance: Type.Optional(DetailBalanceSchema),
  },
  { ref: 'AccountHolderBalanceResponse', additionalProperties: false },
)

export type AccountHolderBalanceResponse = Static<typeof AccountHolderBalanceResponseSchema>

export const TransactionListForAccountSchema = Type.Object(
  {
    accountCode: Type.String({
      description: 'The account for which to retrieve the transactions.',
    }),
    page: Type.Integer({
      description:
        'The page of transactions to retrieve.\nEach page lists fifty (50) transactions.  The most recent transactions are included on page 1.',
    }),
  },
  { ref: 'TransactionListForAccount', additionalProperties: false },
)

export type TransactionListForAccount = Static<typeof TransactionListForAccountSchema>

export const AccountHolderTransactionListRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description:
        'The code of the account holder that owns the account(s) of which retrieve the transaction list.',
    }),
    transactionListsPerAccount: Type.Optional(
      Type.Array(TransactionListForAccountSchema, {
        description:
          'A list of accounts to include in the transaction list. If left blank, the last fifty (50) transactions for all accounts of the account holder will be included.',
      }),
    ),
    transactionStatuses: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BalanceNotPaidOutTransfer'),
          Type.Literal('BalancePlatformFundTransfer'),
          Type.Literal('BalancePlatformSweep'),
          Type.Literal('BalancePlatformSweepReturned'),
          Type.Literal('Chargeback'),
          Type.Literal('ChargebackCorrection'),
          Type.Literal('ChargebackCorrectionReceived'),
          Type.Literal('ChargebackReceived'),
          Type.Literal('ChargebackReversed'),
          Type.Literal('ChargebackReversedCorrection'),
          Type.Literal('ChargebackReversedCorrectionReceived'),
          Type.Literal('ChargebackReversedReceived'),
          Type.Literal('Converted'),
          Type.Literal('CreditClosed'),
          Type.Literal('CreditFailed'),
          Type.Literal('CreditReversed'),
          Type.Literal('CreditReversedReceived'),
          Type.Literal('CreditSuspended'),
          Type.Literal('Credited'),
          Type.Literal('DebitFailed'),
          Type.Literal('DebitReversedReceived'),
          Type.Literal('Debited'),
          Type.Literal('DebitedReversed'),
          Type.Literal('DepositCorrectionCredited'),
          Type.Literal('DepositCorrectionDebited'),
          Type.Literal('DepositCorrectionReceived'),
          Type.Literal('Fee'),
          Type.Literal('FeeReceived'),
          Type.Literal('FundTransfer'),
          Type.Literal('FundTransferReversed'),
          Type.Literal('InvoiceDeductionCredited'),
          Type.Literal('InvoiceDeductionDebited'),
          Type.Literal('InvoiceDeductionReceived'),
          Type.Literal('ManualCorrected'),
          Type.Literal('ManualCorrectionCredited'),
          Type.Literal('ManualCorrectionDebited'),
          Type.Literal('MerchantPayin'),
          Type.Literal('MerchantPayinReceived'),
          Type.Literal('MerchantPayinReversed'),
          Type.Literal('Payout'),
          Type.Literal('PayoutReversed'),
          Type.Literal('PendingCredit'),
          Type.Literal('PendingDebit'),
          Type.Literal('PendingFundTransfer'),
          Type.Literal('ReCredited'),
          Type.Literal('ReCreditedReceived'),
          Type.Literal('SecondChargeback'),
          Type.Literal('SecondChargebackCorrection'),
          Type.Literal('SecondChargebackCorrectionReceived'),
          Type.Literal('SecondChargebackReceived'),
        ]),
        {
          description:
            'A list of statuses to include in the transaction list. If left blank, all transactions will be included.\n>Permitted values:\n>* `PendingCredit` - a pending balance credit.\n>* `CreditFailed` - a pending credit failure; the balance will not be credited.\n>* `Credited` - a credited balance.\n>* `PendingDebit` - a pending balance debit (e.g., a refund).\n>* `CreditClosed` - a pending credit closed; the balance will not be credited.\n>* `CreditSuspended` - a pending credit closed; the balance will not be credited.\n>* `DebitFailed` - a pending debit failure; the balance will not be debited.\n>* `Debited` - a debited balance (e.g., a refund).\n>* `DebitReversedReceived` - a pending refund reversal.\n>* `DebitedReversed` - a reversed refund.\n>* `ChargebackReceived` - a received chargeback request.\n>* `Chargeback` - a processed chargeback.\n>* `ChargebackReversedReceived` - a pending chargeback reversal.\n>* `ChargebackReversed` - a reversed chargeback.\n>* `Converted` - converted.\n>* `ManualCorrected` - manual booking/adjustment by Adyen.\n>* `Payout` - a payout.\n>* `PayoutReversed` - a reversed payout.\n>* `PendingFundTransfer` - a pending transfer of funds from one account to another.\n>* `FundTransfer` - a transfer of funds from one account to another.',
        },
      ),
    ),
  },
  { ref: 'AccountHolderTransactionListRequest', additionalProperties: false },
)

export type AccountHolderTransactionListRequest = Static<
  typeof AccountHolderTransactionListRequestSchema
>

export const BankAccountDetailSchema = Type.Object(
  {
    accountNumber: Type.Optional(
      Type.String({
        description:
          'The bank account number (without separators).\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          'The type of bank account.\nOnly applicable to bank accounts held in the USA.\nThe permitted values are: `checking`, `savings`.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankAccountName: Type.Optional(Type.String({ description: 'The name of the bank account.' })),
    bankAccountReference: Type.Optional(
      Type.String({ description: 'Merchant reference to the bank account.' }),
    ),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The unique identifier (UUID) of the Bank Account.\n>If, during an account holder create or update request, this field is left blank (but other fields provided), a new Bank Account will be created with a procedurally-generated UUID.\n\n>If, during an account holder create request, a UUID is provided, the creation of the Bank Account will fail while the creation of the account holder will continue.\n\n>If, during an account holder update request, a UUID that is not correlated with an existing Bank Account is provided, the update of the account holder will fail.\n\n>If, during an account holder update request, a UUID that is correlated with an existing Bank Account is provided, the existing Bank Account will be updated.\n',
      }),
    ),
    bankBicSwift: Type.Optional(
      Type.String({
        description:
          'The bank identifier code.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCity: Type.Optional(
      Type.String({
        description:
          'The city in which the bank branch is located.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankCode: Type.Optional(
      Type.String({
        description:
          'The bank code of the banking institution with which the bank account is registered.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    bankName: Type.Optional(
      Type.String({
        description:
          'The name of the banking institution with which the bank account is held.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    branchCode: Type.Optional(
      Type.String({
        description:
          'The branch code of the branch under which the bank account is registered. The value to be specified in this parameter depends on the country of the bank account:\n* United States - Routing number\n* United Kingdom - Sort code\n* Germany - Bankleitzahl\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    checkCode: Type.Optional(
      Type.String({
        description:
          'The check code of the bank account.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The two-letter country code in which the bank account is registered.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "The currency in which the bank account deals.\n>The permitted currency codes are defined in ISO-4217 (e.g. 'EUR').\n",
      }),
    ),
    iban: Type.Optional(
      Type.String({
        description:
          'The international bank account number.\n>The IBAN standard is defined in ISO-13616.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCity: Type.Optional(
      Type.String({
        description:
          'The city of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerCountryCode: Type.Optional(
      Type.String({
        description:
          "The country code of the country of residence of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerDateOfBirth: Type.Optional(
      Type.String({
        description:
          'The date of birth of the bank account owner.\nThe date should be in ISO-8601 format yyyy-mm-dd (e.g. 2000-01-31).',
        deprecated: true,
      }),
    ),
    ownerHouseNumberOrName: Type.Optional(
      Type.String({
        description:
          'The house name or number of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({
        description:
          'The name of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerNationality: Type.Optional(
      Type.String({
        description:
          "The country code of the country of nationality of the bank account owner.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.",
      }),
    ),
    ownerPostalCode: Type.Optional(
      Type.String({
        description:
          'The postal code of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerState: Type.Optional(
      Type.String({
        description:
          'The state of residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    ownerStreet: Type.Optional(
      Type.String({
        description:
          'The street name of the residence of the bank account owner.\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    primaryAccount: Type.Optional(
      Type.Boolean({ description: 'If set to true, the bank account is a primary account.' }),
    ),
    taxId: Type.Optional(
      Type.String({
        description:
          'The tax ID number.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
    urlForVerification: Type.Optional(
      Type.String({
        description:
          'The URL to be used for bank account verification.\nThis may be generated on bank account creation.\n\n>Refer to [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information) for details on field requirements.',
      }),
    ),
  },
  { ref: 'BankAccountDetail', additionalProperties: false },
)

export type BankAccountDetail = Static<typeof BankAccountDetailSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    bankAccountDetail: Type.Optional(BankAccountDetailSchema),
    captureMerchantReference: Type.Optional(
      Type.String({ description: 'The merchant reference of a related capture.' }),
    ),
    capturePspReference: Type.Optional(
      Type.String({ description: 'The psp reference of a related capture.' }),
    ),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which the transaction was performed.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the transaction.' })),
    destinationAccountCode: Type.Optional(
      Type.String({
        description:
          'The code of the account to which funds were credited during an outgoing fund transfer.',
      }),
    ),
    disputePspReference: Type.Optional(
      Type.String({ description: 'The psp reference of the related dispute.' }),
    ),
    disputeReasonCode: Type.Optional(Type.String({ description: 'The reason code of a dispute.' })),
    merchantReference: Type.Optional(
      Type.String({ description: 'The merchant reference of a transaction.' }),
    ),
    paymentPspReference: Type.Optional(
      Type.String({ description: 'The psp reference of the related authorisation or transfer.' }),
    ),
    payoutPspReference: Type.Optional(
      Type.String({ description: 'The psp reference of the related payout.' }),
    ),
    pspReference: Type.Optional(
      Type.String({ description: 'The psp reference of a transaction.' }),
    ),
    sourceAccountCode: Type.Optional(
      Type.String({
        description:
          'The code of the account from which funds were debited during an incoming fund transfer.',
      }),
    ),
    transactionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('BalanceNotPaidOutTransfer'),
          Type.Literal('BalancePlatformFundTransfer'),
          Type.Literal('BalancePlatformSweep'),
          Type.Literal('BalancePlatformSweepReturned'),
          Type.Literal('Chargeback'),
          Type.Literal('ChargebackCorrection'),
          Type.Literal('ChargebackCorrectionReceived'),
          Type.Literal('ChargebackReceived'),
          Type.Literal('ChargebackReversed'),
          Type.Literal('ChargebackReversedCorrection'),
          Type.Literal('ChargebackReversedCorrectionReceived'),
          Type.Literal('ChargebackReversedReceived'),
          Type.Literal('Converted'),
          Type.Literal('CreditClosed'),
          Type.Literal('CreditFailed'),
          Type.Literal('CreditReversed'),
          Type.Literal('CreditReversedReceived'),
          Type.Literal('CreditSuspended'),
          Type.Literal('Credited'),
          Type.Literal('DebitFailed'),
          Type.Literal('DebitReversedReceived'),
          Type.Literal('Debited'),
          Type.Literal('DebitedReversed'),
          Type.Literal('DepositCorrectionCredited'),
          Type.Literal('DepositCorrectionDebited'),
          Type.Literal('DepositCorrectionReceived'),
          Type.Literal('Fee'),
          Type.Literal('FeeReceived'),
          Type.Literal('FundTransfer'),
          Type.Literal('FundTransferReversed'),
          Type.Literal('InvoiceDeductionCredited'),
          Type.Literal('InvoiceDeductionDebited'),
          Type.Literal('InvoiceDeductionReceived'),
          Type.Literal('ManualCorrected'),
          Type.Literal('ManualCorrectionCredited'),
          Type.Literal('ManualCorrectionDebited'),
          Type.Literal('MerchantPayin'),
          Type.Literal('MerchantPayinReceived'),
          Type.Literal('MerchantPayinReversed'),
          Type.Literal('Payout'),
          Type.Literal('PayoutReversed'),
          Type.Literal('PendingCredit'),
          Type.Literal('PendingDebit'),
          Type.Literal('PendingFundTransfer'),
          Type.Literal('ReCredited'),
          Type.Literal('ReCreditedReceived'),
          Type.Literal('SecondChargeback'),
          Type.Literal('SecondChargebackCorrection'),
          Type.Literal('SecondChargebackCorrectionReceived'),
          Type.Literal('SecondChargebackReceived'),
        ],
        {
          description:
            'The status of the transaction.\n>Permitted values: `PendingCredit`, `CreditFailed`, `CreditClosed`, `CreditSuspended`, `Credited`, `Converted`, `PendingDebit`, `DebitFailed`, `Debited`, `DebitReversedReceived`, `DebitedReversed`, `ChargebackReceived`, `Chargeback`, `ChargebackReversedReceived`, `ChargebackReversed`, `Payout`, `PayoutReversed`, `FundTransfer`, `PendingFundTransfer`, `ManualCorrected`.',
        },
      ),
    ),
    transferCode: Type.Optional(
      Type.String({ description: 'The transfer code of the transaction.' }),
    ),
  },
  { ref: 'Transaction', additionalProperties: false },
)

export type Transaction = Static<typeof TransactionSchema>

export const AccountTransactionListSchema = Type.Object(
  {
    accountCode: Type.Optional(Type.String({ description: 'The code of the account.' })),
    hasNextPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether there is a next page of transactions available.',
      }),
    ),
    transactions: Type.Optional(
      Type.Array(TransactionSchema, { description: 'The list of transactions.' }),
    ),
  },
  { ref: 'AccountTransactionList', additionalProperties: false },
)

export type AccountTransactionList = Static<typeof AccountTransactionListSchema>

export const AccountHolderTransactionListResponseSchema = Type.Object(
  {
    accountTransactionLists: Type.Optional(
      Type.Array(AccountTransactionListSchema, { description: 'A list of the transactions.' }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'AccountHolderTransactionListResponse', additionalProperties: false },
)

export type AccountHolderTransactionListResponse = Static<
  typeof AccountHolderTransactionListResponseSchema
>

export const SplitAmountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes). By default, this is the original payment currency.',
      }),
    ),
    value: Type.Integer({
      description:
        'The value of the split amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { ref: 'SplitAmount', additionalProperties: false },
)

export type SplitAmount = Static<typeof SplitAmountSchema>

export const SplitSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the account to which the split amount is booked. Required if `type` is **MarketPlace** or **BalanceAccount**.\n\n* [Classic Platforms integration](https://docs.adyen.com/classic-platforms): The [`accountCode`](https://docs.adyen.com/api-explorer/Account/latest/post/updateAccount#request-accountCode) of the account to which the split amount is booked.\n* [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model): The [`balanceAccountId`](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/balanceAccounts/_id_#path-id) of the account to which the split amount is booked.',
      }),
    ),
    amount: Type.Optional(SplitAmountSchema),
    description: Type.Optional(
      Type.String({ description: 'Your description for the split item.' }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'Your unique reference for the part of the payment booked to the specified `account`.\n\nThis is required if `type` is **MarketPlace** ([Classic Platforms integration](https://docs.adyen.com/classic-platforms)) or **BalanceAccount** ([Balance Platform](https://docs.adyen.com/adyen-for-platforms-model)).\n\nFor the other types, we also recommend providing a **unique** reference so you can reconcile the split and the associated payment in the transaction overview and in the reports.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('AcquiringFees'),
        Type.Literal('AdyenCommission'),
        Type.Literal('AdyenFees'),
        Type.Literal('AdyenMarkup'),
        Type.Literal('BalanceAccount'),
        Type.Literal('Commission'),
        Type.Literal('Default'),
        Type.Literal('Interchange'),
        Type.Literal('MarketPlace'),
        Type.Literal('PaymentFee'),
        Type.Literal('Remainder'),
        Type.Literal('SchemeFee'),
        Type.Literal('Surcharge'),
        Type.Literal('Tip'),
        Type.Literal('VAT'),
      ],
      {
        description:
          "The part of the payment you want to book to the specified `account`.\n\nPossible values for the [Balance Platform](https://docs.adyen.com/adyen-for-platforms-model):\n* **BalanceAccount**: books part of the payment (specified in `amount`) to the specified `account`.\n* Transaction fees types that you can book to the specified `account`:\n   * **AcquiringFees**: the aggregated amount of the interchange and scheme fees.\n   * **PaymentFee**: the aggregated amount of all transaction fees.\n   * **AdyenFees**: the aggregated amount of Adyen's commission and markup fees.\n   * **AdyenCommission**: the transaction fees due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **AdyenMarkup**: the transaction fees due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained).\n   * **Interchange**: the fees paid to the issuer for each payment made with the card network.\n   * **SchemeFee**: the fees paid to the card scheme for using their network. \n* **Commission**: your platform's commission on the payment (specified in `amount`), booked to your liable balance account.\n* **Remainder**: the amount left over after a currency conversion, booked to the specified `account`.\n* **TopUp**: allows you and your users to top up balance accounts using direct debit, card payments, or other payment methods.\n* **VAT**: the value-added tax charged on the payment, booked to your platforms liable balance account.\n* **Commission**: your platform's commission (specified in `amount`) on the payment, booked to your liable balance account.\n* **Default**: in very specific use cases, allows you to book the specified `amount` to the specified `account`. For more information, contact Adyen support.\n\nPossible values for the [Classic Platforms integration](https://docs.adyen.com/classic-platforms): **Commission**, **Default**, **Marketplace**, **PaymentFee**, **VAT**.",
      },
    ),
  },
  { ref: 'Split', additionalProperties: false },
)

export type Split = Static<typeof SplitSchema>

export const DebitAccountHolderRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({ description: 'The code of the account holder.' }),
    amount: AmountSchema,
    bankAccountUUID: Type.String({
      description:
        "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 35,
        description:
          'A description of the direct debit. Maximum length: 35 characters.\n\nAllowed characters: **a-z**, **A-Z**, **0-9**, and special characters **/?:().,\'+ ";**.',
      }),
    ),
    merchantAccount: Type.String({ description: 'Your merchant account.' }),
    splits: Type.Array(SplitSchema, {
      description:
        'Contains instructions on how to split the funds between the accounts in your platform. The request must have at least one split item.',
    }),
  },
  { ref: 'DebitAccountHolderRequest', additionalProperties: false },
)

export type DebitAccountHolderRequest = Static<typeof DebitAccountHolderRequestSchema>

export const DebitAccountHolderResponseSchema = Type.Object(
  {
    accountHolderCode: Type.Optional(
      Type.String({ description: 'The code of the account holder.' }),
    ),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          "The Adyen-generated unique alphanumeric identifier (UUID) of the account holder's bank account.",
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReferences: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of the `reference` values from the `split` array in the request.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'DebitAccountHolderResponse', additionalProperties: false },
)

export type DebitAccountHolderResponse = Static<typeof DebitAccountHolderResponseSchema>

export const PayoutAccountHolderRequestSchema = Type.Object(
  {
    accountCode: Type.String({
      description: 'The code of the account from which the payout is to be made.',
    }),
    accountHolderCode: Type.String({
      description:
        'The code of the Account Holder who owns the account from which the payout is to be made.\nThe Account Holder is the party to which the payout will be made.',
    }),
    amount: Type.Optional(AmountSchema),
    bankAccountUUID: Type.Optional(
      Type.String({
        description:
          'The unique ID of the Bank Account held by the Account Holder to which the payout is to be made.\nIf left blank, a bank account is automatically selected.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 200,
        description:
          'A description of the payout. Maximum 200 characters.\nAllowed: **abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/?:().,\'+ ";**',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    payoutMethodCode: Type.Optional(
      Type.String({
        description:
          'The unique ID of the payout method held by the Account Holder to which the payout is to be made.\nIf left blank, a payout instrument is automatically selected.',
      }),
    ),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
  },
  { ref: 'PayoutAccountHolderRequest', additionalProperties: false },
)

export type PayoutAccountHolderRequest = Static<typeof PayoutAccountHolderRequestSchema>

export const PayoutAccountHolderResponseSchema = Type.Object(
  {
    bankAccountUUID: Type.Optional(
      Type.String({
        description: 'The unique ID of the Bank Account to which the payout was made.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    payoutSpeed: Type.Optional(
      Type.Union([Type.Literal('INSTANT'), Type.Literal('SAME_DAY'), Type.Literal('STANDARD')], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: 'STANDARD',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'PayoutAccountHolderResponse', additionalProperties: false },
)

export type PayoutAccountHolderResponse = Static<typeof PayoutAccountHolderResponseSchema>

export const RefundFundsTransferRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    merchantReference: Type.Optional(
      Type.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    originalReference: Type.String({
      description: 'A PSP reference of the original fund transfer.',
    }),
  },
  { ref: 'RefundFundsTransferRequest', additionalProperties: false },
)

export type RefundFundsTransferRequest = Static<typeof RefundFundsTransferRequestSchema>

export const RefundFundsTransferResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'The value supplied by the executing user when initiating the transfer refund; may be used to link multiple transactions.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'The message of the response.' })),
    originalReference: Type.Optional(
      Type.String({ description: 'A PSP reference of the original fund transfer.' }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'RefundFundsTransferResponse', additionalProperties: false },
)

export type RefundFundsTransferResponse = Static<typeof RefundFundsTransferResponseSchema>

export const RefundNotPaidOutTransfersRequestSchema = Type.Object(
  {
    accountCode: Type.String({
      description: 'The code of the account from which to perform the refund(s).',
    }),
    accountHolderCode: Type.String({
      description:
        'The code of the Account Holder which owns the account from which to perform the refund(s).',
    }),
  },
  { ref: 'RefundNotPaidOutTransfersRequest', additionalProperties: false },
)

export type RefundNotPaidOutTransfersRequest = Static<typeof RefundNotPaidOutTransfersRequestSchema>

export const RefundNotPaidOutTransfersResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'RefundNotPaidOutTransfersResponse', additionalProperties: false },
)

export type RefundNotPaidOutTransfersResponse = Static<
  typeof RefundNotPaidOutTransfersResponseSchema
>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SetupBeneficiaryRequestSchema = Type.Object(
  {
    destinationAccountCode: Type.String({ description: 'The destination account code.' }),
    merchantReference: Type.Optional(
      Type.String({
        description: 'A value that can be supplied at the discretion of the executing user.',
      }),
    ),
    sourceAccountCode: Type.String({ description: 'The benefactor account.' }),
  },
  { ref: 'SetupBeneficiaryRequest', additionalProperties: false },
)

export type SetupBeneficiaryRequest = Static<typeof SetupBeneficiaryRequestSchema>

export const SetupBeneficiaryResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'SetupBeneficiaryResponse', additionalProperties: false },
)

export type SetupBeneficiaryResponse = Static<typeof SetupBeneficiaryResponseSchema>

export const TransferFundsRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    destinationAccountCode: Type.String({
      description:
        'The code of the account to which the funds are to be credited.\n>The state of the Account Holder of this account must be Active.',
    }),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    sourceAccountCode: Type.String({
      description:
        'The code of the account from which the funds are to be debited.\n>The state of the Account Holder of this account must be Active and allow payouts.',
    }),
    transferCode: Type.String({
      description:
        'The code related to the type of transfer being performed.\n>The permitted codes differ for each platform account and are defined in their service level agreement.',
    }),
  },
  { ref: 'TransferFundsRequest', additionalProperties: false },
)

export type TransferFundsRequest = Static<typeof TransferFundsRequestSchema>

export const TransferFundsResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, {
        description:
          'Contains field validation errors that would prevent requests from being processed.',
      }),
    ),
    merchantReference: Type.Optional(
      Type.String({
        description:
          'The value supplied by the executing user when initiating the transfer; may be used to link multiple transactions.',
      }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'TransferFundsResponse', additionalProperties: false },
)

export type TransferFundsResponse = Static<typeof TransferFundsResponseSchema>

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
