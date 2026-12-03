import { t } from 'elysia'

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

export const CloseAccountResponseSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The account code of the account that is closed.' }),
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
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
        description:
          'The new status of the account.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationErrorContainerSchema = t.Object(
  {
    errorCode: t.Optional(
      t.String({ description: 'The Adyen code that is mapped to the error message.' }),
    ),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
  },
  { additionalProperties: false },
)

export const AccountCloseNotificationSchema = t.Object(
  {
    content: t.Optional(CloseAccountResponseSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const PayoutScheduleResponseSchema = t.Object(
  {
    nextScheduledPayout: t.Optional(
      t.Date({ description: 'The date of the next scheduled payout.' }),
    ),
    schedule: t.Optional(
      t.UnionEnum(
        [
          'BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT',
          'DAILY',
          'DAILY_AU',
          'DAILY_EU',
          'DAILY_SG',
          'DAILY_US',
          'HOLD',
          'MONTHLY',
          'WEEKLY',
          'WEEKLY_MON_TO_FRI_AU',
          'WEEKLY_MON_TO_FRI_EU',
          'WEEKLY_MON_TO_FRI_US',
          'WEEKLY_ON_TUE_FRI_MIDNIGHT',
          'WEEKLY_SUN_TO_THU_AU',
          'WEEKLY_SUN_TO_THU_US',
        ],
        {
          description:
            'The payout schedule for the account.\n\nPossible values: `DEFAULT`, `DAILY`, `DAILY_US`, `DAILY_EU`, `DAILY_AU`, `DAILY_SG`, `WEEKLY`, `WEEKLY_ON_TUE_FRI_MIDNIGHT`, `BIWEEKLY_ON_1ST_AND_15TH_AT_MIDNIGHT`, `MONTHLY`, `HOLD`.\n> `HOLD` prevents scheduled payouts, but you can still initiate payouts manually.',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountResponseSchema = t.Object(
  {
    accountCode: t.Optional(t.String({ description: 'The code of the new account.' })),
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the account.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccount` request to fail.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
        description: 'The status of the account.\n>Permitted values: `Active`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountCreateNotificationSchema = t.Object(
  {
    content: t.Optional(CreateAccountResponseSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const AccountEventSchema = t.Object(
  {
    event: t.Optional(
      t.UnionEnum(['InactivateAccount', 'RefundNotPaidOutTransfers'], {
        description:
          'The event.\n>Permitted values: `InactivateAccount`, `RefundNotPaidOutTransfers`.\nFor more information, refer to [Verification checks](https://docs.adyen.com/classic-platforms/verification-process).',
        default: undefined,
      }),
    ),
    executionDate: t.Optional(
      t.Date({ description: 'The date on which the event will take place.' }),
    ),
    reason: t.Optional(t.String({ description: 'The reason why this event has been created.' })),
  },
  { additionalProperties: false },
)

export const LocalDateSchema = t.Object(
  {
    month: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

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

export const AccountFundsBelowThresholdNotificationContentSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of the account with funds under threshold' }),
    ),
    balanceDate: t.Optional(LocalDateSchema),
    currentFunds: t.Optional(AmountSchema),
    fundThreshold: AmountSchema,
    merchantAccountCode: t.String({ description: 'The code of the merchant account.' }),
  },
  { additionalProperties: false },
)

export const AccountFundsBelowThresholdNotificationSchema = t.Object(
  {
    content: t.Optional(AccountFundsBelowThresholdNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const ViasAddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          'The name of the city. Required if the `houseNumberOrName`, `street`, `postalCode`, or `stateOrProvince` are provided.',
      }),
    ),
    country: t.String({
      description:
        'The two-character country code of the address in ISO-3166-1 alpha-2 format. For example, **NL**.',
    }),
    houseNumberOrName: t.Optional(t.String({ description: 'The number or name of the house.' })),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code. Required if the `houseNumberOrName`, `street`, `city`, or `stateOrProvince` are provided.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The abbreviation of the state or province. Required if the `houseNumberOrName`, `street`, `city`, or `postalCode` are provided. \n\nMaximum length:\n\n* 2 characters for addresses in the US or Canada.\n\n* 3 characters for all other countries.\n',
      }),
    ),
    street: t.Optional(
      t.String({
        description:
          'The name of the street. Required if the `houseNumberOrName`, `city`, `postalCode`, or `stateOrProvince` are provided.',
      }),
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

export const UltimateParentCompanyBusinessDetailsSchema = t.Object(
  {
    legalBusinessName: t.Optional(t.String({ description: 'The legal name of the company.' })),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the company.' }),
    ),
    stockExchange: t.Optional(t.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: t.Optional(
      t.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: t.Optional(t.String({ description: 'Stock Ticker symbol.' })),
  },
  { additionalProperties: false },
)

export const UltimateParentCompanySchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    businessDetails: t.Optional(UltimateParentCompanyBusinessDetailsSchema),
    ultimateParentCompanyCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create an ultimate parent company. Required when updating an existing entry in an `/updateAccountHolder` request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ViasNameSchema = t.Object(
  {
    firstName: t.Optional(t.String({ maxLength: 80, description: 'The first name.' })),
    gender: t.Optional(
      t.UnionEnum(['MALE', 'FEMALE', 'UNKNOWN'], {
        description:
          'The gender.\n>The following values are permitted: `MALE`, `FEMALE`, `UNKNOWN`.',
        default: undefined,
      }),
    ),
    infix: t.Optional(
      t.String({
        maxLength: 20,
        description:
          "The name's infix, if applicable.\n>A maximum length of twenty (20) characters is imposed.",
      }),
    ),
    lastName: t.Optional(t.String({ maxLength: 80, description: 'The last name.' })),
  },
  { additionalProperties: false },
)

export const PersonalDocumentDataSchema = t.Object(
  {
    expirationDate: t.Optional(
      t.String({
        description:
          'The expiry date of the document, \n in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.',
      }),
    ),
    issuerCountry: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The country where the document was issued, in the two-character \n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.',
      }),
    ),
    issuerState: t.Optional(
      t.String({ description: 'The state where the document was issued (if applicable).' }),
    ),
    number: t.Optional(t.String({ description: 'The number in the document.' })),
    type: t.UnionEnum(['DRIVINGLICENSE', 'ID', 'PASSPORT', 'SOCIALSECURITY', 'VISA'], {
      description:
        'The type of the document. Possible values: **ID**, **DRIVINGLICENSE**, **PASSPORT**, **SOCIALSECURITY**, **VISA**.\n\nTo delete an existing entry for a document `type`, send only the `type` field in your request. ',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ViasPersonalDataSchema = t.Object(
  {
    dateOfBirth: t.Optional(
      t.String({
        description:
          "The person's date of birth, in ISO-8601 YYYY-MM-DD format. For example, **2000-01-31**.",
      }),
    ),
    documentData: t.Optional(
      t.Array(PersonalDocumentDataSchema, {
        description:
          "Array that contains information about the person's identification document. You can submit only one entry per document type.",
      }),
    ),
    nationality: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The nationality of the person represented by a two-character country code,  in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. For example, **NL**.\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ViasPhoneNumberSchema = t.Object(
  {
    phoneCountryCode: t.Optional(
      t.String({
        description:
          "The two-character country code of the phone number.\n>The permitted country codes are defined in ISO-3166-1 alpha-2 (e.g. 'NL').",
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'The phone number.\n>The inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: t.Optional(
      t.UnionEnum(['Fax', 'Landline', 'Mobile', 'SIP'], {
        description:
          'The type of the phone number.\n>The following values are permitted: `Landline`, `Mobile`, `SIP`, `Fax`.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ShareholderContactSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: t.Optional(
      t.String({
        description:
          'Job title of the person. Required when the `shareholderType` is **Controller**.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: t.Optional(ViasNameSchema),
    personalData: t.Optional(ViasPersonalDataSchema),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the shareholder entry.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Shareholder will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of Account Holder will fail with a validation Error..**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Shareholder is provided, the update of the Shareholder will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Shareholder is provided, the existing Shareholder will be updated.**\n',
      }),
    ),
    shareholderReference: t.Optional(
      t.String({ description: 'Your reference for the shareholder entry.' }),
    ),
    shareholderType: t.Optional(
      t.UnionEnum(['Controller', 'Owner', 'Signatory'], {
        description:
          'Specifies how the person is associated with the account holder. \n\nPossible values: \n\n* **Owner**: Individuals who directly or indirectly own 25% or more of a company.\n\n* **Controller**: Individuals who are members of senior management staff responsible for managing a company or organization.',
        default: undefined,
      }),
    ),
    webAddress: t.Optional(t.String({ description: "The URL of the person's website." })),
  },
  { additionalProperties: false },
)

export const SignatoryContactSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the person.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the person provided as a single string.  It will be handled as a landline phone.\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    jobTitle: t.Optional(
      t.String({
        description:
          'Job title of the signatory.\n\nExample values: **Chief Executive Officer**, **Chief Financial Officer**, **Chief Operating Officer**, **President**, **Vice President**, **Executive President**, **Managing Member**, **Partner**, **Treasurer**, **Director**, or **Other**.',
      }),
    ),
    name: t.Optional(ViasNameSchema),
    personalData: t.Optional(ViasPersonalDataSchema),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    signatoryCode: t.Optional(
      t.String({
        description:
          'The unique identifier (UUID) of the signatory.\n>**If, during an Account Holder create or update request, this field is left blank (but other fields provided), a new Signatory will be created with a procedurally-generated UUID.**\n\n>**If, during an Account Holder create request, a UUID is provided, the creation of the Signatory will fail while the creation of the Account Holder will continue.**\n\n>**If, during an Account Holder update request, a UUID that is not correlated with an existing Signatory is provided, the update of the Signatory will fail.**\n\n>**If, during an Account Holder update request, a UUID that is correlated with an existing Signatory is provided, the existing Signatory will be updated.**\n',
      }),
    ),
    signatoryReference: t.Optional(t.String({ description: 'Your reference for the signatory.' })),
    webAddress: t.Optional(t.String({ description: "The URL of the person's website." })),
  },
  { additionalProperties: false },
)

export const BusinessDetailsSchema = t.Object(
  {
    doingBusinessAs: t.Optional(
      t.String({
        description:
          'The registered name of the company (if it differs from the legal name of the company).',
      }),
    ),
    legalBusinessName: t.Optional(t.String({ description: 'The legal name of the company.' })),
    listedUltimateParentCompany: t.Optional(
      t.Array(UltimateParentCompanySchema, {
        description:
          'Information about the parent public company. Required if the account holder is 100% owned by a publicly listed company.',
      }),
    ),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the company.' }),
    ),
    shareholders: t.Optional(
      t.Array(ShareholderContactSchema, {
        description:
          'Array containing information about individuals associated with the account holder either through ownership or control. For details about how you can identify them, refer to [our verification guide](https://docs.adyen.com/classic-platforms/verification-process#identify-ubos).',
      }),
    ),
    signatories: t.Optional(
      t.Array(SignatoryContactSchema, {
        description:
          'Signatories associated with the company.\nEach array entry should represent one signatory.',
      }),
    ),
    stockExchange: t.Optional(t.String({ description: 'Market Identifier Code (MIC).' })),
    stockNumber: t.Optional(
      t.String({ description: 'International Securities Identification Number (ISIN).' }),
    ),
    stockTicker: t.Optional(t.String({ description: 'Stock Ticker symbol.' })),
    taxId: t.Optional(t.String({ description: 'The tax ID of the company.' })),
  },
  { additionalProperties: false },
)

export const IndividualDetailsSchema = t.Object(
  { name: t.Optional(ViasNameSchema), personalData: t.Optional(ViasPersonalDataSchema) },
  { additionalProperties: false },
)

export const LegalArrangementEntityDetailSchema = t.Object(
  {
    address: t.Optional(ViasAddressSchema),
    businessDetails: t.Optional(BusinessDetailsSchema),
    email: t.Optional(t.String({ description: 'The e-mail address of the entity.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the contact provided as a single string.  It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: t.Optional(IndividualDetailsSchema),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement entity.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntityReference: t.Optional(
      t.String({ description: 'Your reference for the legal arrangement entity.' }),
    ),
    legalArrangementMembers: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Beneficiary',
            'ControllingPerson',
            'Partner',
            'Protector',
            'Settlor',
            'Shareholder',
            'Trustee',
          ],
          { default: undefined },
        ),
        {
          description:
            'An array containing the roles of the entity in the legal arrangement.\n\nThe possible values depend on the legal arrangement `type`.\n\n- For `type` **Association**: **ControllingPerson** and **Shareholder**.\n\n- For `type` **Partnership**: **Partner** and **Shareholder**.\n\n- For `type` **Trust**: **Trustee**, **Settlor**, **Protector**, **Beneficiary**,  and **Shareholder**.\n\n',
        },
      ),
    ),
    legalEntityType: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description:
          'The legal entity type.\n\nPossible values: **Business**, **Individual**, **NonProfit**, **PublicCompany**, or **Partnership**. ',
        default: undefined,
      }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    webAddress: t.Optional(t.String({ description: 'The URL of the website of the contact.' })),
  },
  { additionalProperties: false },
)

export const LegalArrangementDetailSchema = t.Object(
  {
    address: ViasAddressSchema,
    legalArrangementCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the entry, returned in the response when you create a legal arrangement.\nUse only when updating an account holder. If you include this field when creating an account holder, the request will fail.',
      }),
    ),
    legalArrangementEntities: t.Optional(
      t.Array(LegalArrangementEntityDetailSchema, {
        description:
          'An array containing information about other entities that are part of the legal arrangement.',
      }),
    ),
    legalArrangementReference: t.Optional(
      t.String({
        description:
          'Your reference for the legal arrangement. Must be between 3 to 128 characters.',
      }),
    ),
    legalForm: t.Optional(
      t.UnionEnum(
        [
          'CashManagementTrust',
          'CorporateUnitTrust',
          'DeceasedEstate',
          'DiscretionaryInvestmentTrust',
          'DiscretionaryServicesManagementTrust',
          'DiscretionaryTradingTrust',
          'FirstHomeSaverAccountsTrust',
          'FixedTrust',
          'FixedUnitTrust',
          'HybridTrust',
          'ListedPublicUnitTrust',
          'OtherTrust',
          'PooledSuperannuationTrust',
          'PublicTradingTrust',
          'UnlistedPublicUnitTrust',
          'LimitedPartnership',
          'FamilyPartnership',
          'OtherPartnership',
        ],
        {
          description:
            'The form of legal arrangement. Required if `type` is **Trust** or **Partnership**.\n\nThe possible values depend on the `type`.\n\n- For `type` **Trust**:  **CashManagementTrust**, **CorporateUnitTrust**, **DeceasedEstate**, **DiscretionaryInvestmentTrust**, **DiscretionaryServicesManagementTrust**, **DiscretionaryTradingTrust**, **FirstHomeSaverAccountsTrust**, **FixedTrust**, **FixedUnitTrust**, **HybridTrust**, **ListedPublicUnitTrust**, **OtherTrust**, **PooledSuperannuationTrust**, **PublicTradingTrust**, or **UnlistedPublicUnitTrust**.\n\n- For `type` **Partnership**: **LimitedPartnership**, **FamilyPartnership**, or **OtherPartnership**',
          default: undefined,
        },
      ),
    ),
    name: t.String({
      description: 'The legal name of the legal arrangement. Minimum length: 3 characters.',
    }),
    registrationNumber: t.Optional(
      t.String({ description: 'The registration number of the legal arrangement.' }),
    ),
    taxNumber: t.Optional(
      t.String({ description: 'The tax identification number of the legal arrangement.' }),
    ),
    type: t.UnionEnum(['Association', 'Partnership', 'SoleProprietorship', 'Trust'], {
      description:
        'The [type of legal arrangement](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements#types-of-legal-arrangements).\n\nPossible values:\n\n- **Association** \n\n- **Partnership** \n\n- **SoleProprietorship** \n\n- **Trust** \n\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PayoutMethodSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        "The [`merchantAccount`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_merchantAccount) you used in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the payout method, returned in the response when you create a payout method. Required when updating an existing payout method in an `/updateAccountHolder` request.',
      }),
    ),
    payoutMethodReference: t.Optional(
      t.String({ description: 'Your reference for the payout method.' }),
    ),
    recurringDetailReference: t.String({
      description:
        "The [`recurringDetailReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__resParam_additionalData-ResponseAdditionalDataCommon-recurring-recurringDetailReference)  returned in the `/payments` response when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
    shopperReference: t.String({
      description:
        "The [`shopperReference`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments__reqParam_shopperReference) you sent in the `/payments` request when you [saved the account holder's card details](https://docs.adyen.com/classic-platforms/payouts/manual-payout/payout-to-cards#check-and-store).",
    }),
  },
  { additionalProperties: false },
)

export const StoreDetailSchema = t.Object(
  {
    address: ViasAddressSchema,
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the store provided as a single string.  It will be handled as a landline phone.\n\nExamples: "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    logo: t.Optional(t.String({ description: 'Store logo for payment method setup.' })),
    merchantAccount: t.String({ description: 'The merchant account to which the store belongs.' }),
    merchantCategoryCode: t.String({
      description:
        'The merchant category code (MCC) that classifies the business of the account holder.',
    }),
    merchantHouseNumber: t.Optional(
      t.String({ description: 'Merchant house number for payment method setup.' }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    shopperInteraction: t.Optional(
      t.UnionEnum(['Ecommerce', 'POS'], {
        description: 'The sales channel. Possible values: **Ecommerce**, **POS**.',
        default: undefined,
      }),
    ),
    splitConfigurationUUID: t.Optional(
      t.String({
        description:
          'The unique reference for the split configuration, returned when you configure splits in your Customer Area. When this is provided, the `virtualAccount` is also required. Adyen uses the configuration and the `virtualAccount` to split funds between accounts in your platform.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending'], {
        description:
          'The status of the store. Possible values: **Pending**, **Active**, **Inactive**, **InactiveWithModifications**, **Closed**.',
        default: undefined,
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'Adyen-generated unique alphanumeric identifier (UUID) for the store, returned in the response when you create a store. Required when updating an existing store in an `/updateAccountHolder` request.',
      }),
    ),
    storeName: t.Optional(
      t.String({
        description:
          "The name of the account holder's store. This value is shown in shopper statements.\n\n * Length: Between 3 to 22 characters \n\n * The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**\n\n**Note:** storeName does not appear in American Express shopper statements by default. Contact Adyen Support to enable this for American Express.",
      }),
    ),
    storeReference: t.Optional(
      t.String({
        description:
          'Your unique identifier for the store. The Customer Area also uses this value for the store description.\n\n * Length: Between 3 to 128 characters\n\n* The following characters are *not* supported: **:;}{$#@!|<>%^*+=\\\\**',
      }),
    ),
    virtualAccount: t.Optional(
      t.String({
        description:
          "The account holder's `accountCode` where the split amount will be sent. Required when you provide the `splitConfigurationUUID`.",
      }),
    ),
    webAddress: t.Optional(t.String({ description: 'URL of the ecommerce store.' })),
  },
  { additionalProperties: false },
)

export const AccountHolderDetailsSchema = t.Object(
  {
    address: ViasAddressSchema,
    bankAccountDetails: t.Optional(
      t.Array(BankAccountDetailSchema, {
        description:
          'Array of bank accounts associated with the account holder. For details about the required `bankAccountDetail` fields, see [Required information](https://docs.adyen.com/classic-platforms/verification-process/required-information).',
      }),
    ),
    bankAggregatorDataReference: t.Optional(
      t.String({
        description:
          'The opaque reference value returned by the Adyen API during bank account login.',
      }),
    ),
    businessDetails: t.Optional(BusinessDetailsSchema),
    email: t.Optional(t.String({ description: 'The email address of the account holder.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The phone number of the account holder provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    individualDetails: t.Optional(IndividualDetailsSchema),
    lastReviewDate: t.Optional(
      t.String({
        description:
          "Date when you last reviewed the account holder's information, in ISO-8601 YYYY-MM-DD format. For example, **2020-01-31**.",
      }),
    ),
    legalArrangements: t.Optional(
      t.Array(LegalArrangementDetailSchema, {
        description:
          "An array containing information about the account holder's [legal arrangements](https://docs.adyen.com/classic-platforms/verification-process/legal-arrangements).",
      }),
    ),
    merchantCategoryCode: t.Optional(
      t.String({
        description:
          'The Merchant Category Code of the account holder.\n> If not specified in the request, this will be derived from the platform account (which is configured by Adyen).',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use by the account holder or merchant.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> The values being stored have a maximum length of eighty (80) characters and will be truncated if necessary.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    payoutMethods: t.Optional(
      t.Array(PayoutMethodSchema, {
        description:
          'Array of tokenized card details associated with the account holder. For details about how you can use the tokens to pay out, refer to [Pay out to cards](https://docs.adyen.com/classic-platforms/payout-to-cards).',
      }),
    ),
    phoneNumber: t.Optional(ViasPhoneNumberSchema),
    principalBusinessAddress: t.Optional(ViasAddressSchema),
    storeDetails: t.Optional(
      t.Array(StoreDetailSchema, {
        description:
          'Array of stores associated with the account holder. Required when onboarding account holders that have an Adyen [point of sale](https://docs.adyen.com/classic-platforms/platforms-for-pos).',
      }),
    ),
    webAddress: t.Optional(
      t.String({ description: 'The URL of the website of the account holder.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountPayoutStateSchema = t.Object(
  {
    allowPayout: t.Optional(
      t.Boolean({
        description:
          "Indicates whether payouts are allowed. This field is the overarching payout status, and is the aggregate of multiple conditions (e.g., KYC status, disabled flag, etc). If this field is false, no payouts will be permitted for any of the account holder's accounts. If this field is true, payouts will be permitted for any of the account holder's accounts.",
      }),
    ),
    disableReason: t.Optional(
      t.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by the platform). If the `disabled` field is true, this field can be used to explain why.",
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        description:
          "Indicates whether payouts have been disabled (by the platform) for all of the account holder's accounts. A platform may enable and disable this field at their discretion. If this field is true, `allowPayout` will be false and no payouts will be permitted for any of the account holder's accounts. If this field is false, `allowPayout` may or may not be enabled, depending on other factors.",
      }),
    ),
    notAllowedReason: t.Optional(
      t.String({
        description:
          "The reason why payouts (to all of the account holder's accounts) have been disabled (by Adyen). If payouts have been disabled by Adyen, this field will explain why. If this field is blank, payouts have not been disabled by Adyen.",
      }),
    ),
    payoutLimit: t.Optional(AmountSchema),
    tierNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The payout tier that the account holder occupies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountProcessingStateSchema = t.Object(
  {
    disableReason: t.Optional(
      t.String({ description: 'The reason why processing has been disabled.' }),
    ),
    disabled: t.Optional(
      t.Boolean({ description: 'Indicates whether the processing of payments is allowed.' }),
    ),
    processedFrom: t.Optional(AmountSchema),
    processedTo: t.Optional(AmountSchema),
    tierNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The processing tier that the account holder occupies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderStatusSchema = t.Object(
  {
    events: t.Optional(
      t.Array(AccountEventSchema, {
        description: 'A list of events scheduled for the account holder.',
      }),
    ),
    payoutState: t.Optional(AccountPayoutStateSchema),
    processingState: t.Optional(AccountProcessingStateSchema),
    status: t.UnionEnum(['Active', 'Closed', 'Inactive', 'Suspended'], {
      description:
        'The status of the account holder.\n>Permitted values: `Active`, `Inactive`, `Suspended`, `Closed`.',
      default: undefined,
    }),
    statusReason: t.Optional(
      t.String({ description: 'The reason why the status was assigned to the account holder.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCCheckSummarySchema = t.Object(
  {
    kycCheckCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The code of the check. For possible values, refer to [Verification codes](https://docs.adyen.com/classic-platforms/verification-process/verification-codes).',
      }),
    ),
    kycCheckDescription: t.Optional(t.String({ description: 'A description of the check.' })),
  },
  { additionalProperties: false },
)

export const KYCCheckStatusDataSchema = t.Object(
  {
    requiredFields: t.Optional(
      t.Array(t.String(), {
        description: 'A list of the fields required for execution of the check.',
      }),
    ),
    status: t.UnionEnum(
      [
        'AWAITING_DATA',
        'DATA_PROVIDED',
        'FAILED',
        'INVALID_DATA',
        'PASSED',
        'PENDING',
        'PENDING_REVIEW',
        'RETRY_LIMIT_REACHED',
        'UNCHECKED',
      ],
      {
        description:
          'The status of the check.\n\nPossible values: **AWAITING_DATA** , **DATA_PROVIDED**, **FAILED**, **INVALID_DATA**, **PASSED**, **PENDING**, **RETRY_LIMIT_REACHED**.',
        default: undefined,
      },
    ),
    summary: t.Optional(KYCCheckSummarySchema),
    type: t.UnionEnum(
      [
        'BANK_ACCOUNT_VERIFICATION',
        'CARD_VERIFICATION',
        'COMPANY_VERIFICATION',
        'IDENTITY_VERIFICATION',
        'LEGAL_ARRANGEMENT_VERIFICATION',
        'NONPROFIT_VERIFICATION',
        'PASSPORT_VERIFICATION',
        'PAYOUT_METHOD_VERIFICATION',
        'PCI_VERIFICATION',
      ],
      {
        description:
          'The type of check.\n\nPossible values:\n\n * **BANK_ACCOUNT_VERIFICATION**: Used in v5 and earlier. Replaced by **PAYOUT_METHOD_VERIFICATION** in v6 and later.\n\n * **COMPANY_VERIFICATION**\n\n  * **CARD_VERIFICATION**\n\n* **IDENTITY_VERIFICATION**\n\n* **LEGAL_ARRANGEMENT_VERIFICATION**\n\n* **NONPROFIT_VERIFICATION**\n\n * **PASSPORT_VERIFICATION**\n\n* **PAYOUT_METHOD_VERIFICATION**: Used in v6 and later.\n\n* **PCI_VERIFICATION**',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const KYCCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCLegalArrangementCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCLegalArrangementEntityCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement to which the entity belongs.',
      }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement entity to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCPayoutMethodCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({ description: 'The unique ID of the payoput method to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCShareholderCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    legalArrangementCode: t.Optional(
      t.String({
        description:
          'The unique ID of the legal arrangement to which the shareholder belongs, if applicable.',
      }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description:
          'The unique ID of the legal arrangement entity to which the shareholder belongs, if applicable.',
      }),
    ),
    shareholderCode: t.Optional(
      t.String({ description: 'The code of the shareholder to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCSignatoryCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    signatoryCode: t.Optional(
      t.String({ description: 'The code of the signatory to which the check applies.' }),
    ),
  },
  { additionalProperties: false },
)

export const KYCUltimateParentCompanyCheckResultSchema = t.Object(
  {
    checks: t.Optional(
      t.Array(KYCCheckStatusDataSchema, {
        description: 'A list of the checks and their statuses.',
      }),
    ),
    ultimateParentCompanyCode: t.Optional(
      t.String({
        description: 'The code of the Ultimate Parent Company to which the check applies.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const KYCVerificationResultSchema = t.Object(
  {
    accountHolder: t.Optional(KYCCheckResultSchema),
    legalArrangements: t.Optional(
      t.Array(KYCLegalArrangementCheckResultSchema, {
        description: 'The results of the checks on the legal arrangements.',
      }),
    ),
    legalArrangementsEntities: t.Optional(
      t.Array(KYCLegalArrangementEntityCheckResultSchema, {
        description: 'The results of the checks on the legal arrangement entities.',
      }),
    ),
    payoutMethods: t.Optional(
      t.Array(KYCPayoutMethodCheckResultSchema, {
        description: 'The results of the checks on the payout methods.',
      }),
    ),
    shareholders: t.Optional(
      t.Array(KYCShareholderCheckResultSchema, {
        description: 'The results of the checks on the shareholders.',
      }),
    ),
    signatories: t.Optional(
      t.Array(KYCSignatoryCheckResultSchema, {
        description: 'The results of the checks on the signatories.',
      }),
    ),
    ultimateParentCompany: t.Optional(
      t.Array(KYCUltimateParentCompanyCheckResultSchema, {
        description: 'The result of the check on the Ultimate Parent Company.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountHolderResponseSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of a new account created for the account holder.' }),
    ),
    accountHolderCode: t.Optional(t.String({ description: 'The code of the new account holder.' })),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    description: t.Optional(
      t.String({ description: 'The description of the new account holder.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/createAccountHolder` request to fail.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description: 'The type of legal entity of the new account holder.',
        default: undefined,
      }),
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    verification: t.Optional(KYCVerificationResultSchema),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderCreateNotificationSchema = t.Object(
  {
    content: t.Optional(CreateAccountHolderResponseSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const MessageSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The message code.' })),
    text: t.Optional(t.String({ description: 'The message text.' })),
  },
  { additionalProperties: false },
)

export const OperationStatusSchema = t.Object(
  {
    message: t.Optional(MessageSchema),
    statusCode: t.Optional(t.String({ description: 'The status code.' })),
  },
  { additionalProperties: false },
)

export const AccountHolderPayoutNotificationContentSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of the account from which the payout was made.' }),
    ),
    accountHolderCode: t.Optional(
      t.String({ description: 'The code of the Account Holder to which the payout was made.' }),
    ),
    amounts: t.Optional(
      t.Array(AmountSchema, { description: 'The payout amounts (per currency).' }),
    ),
    bankAccountDetail: t.Optional(BankAccountDetailSchema),
    description: t.Optional(t.String({ description: 'A description of the payout.' })),
    estimatedArrivalDate: t.Optional(LocalDateSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Invalid fields list.' }),
    ),
    merchantReference: t.Optional(t.String({ description: 'The merchant reference.' })),
    originalPspReference: t.Optional(
      t.String({ description: 'The PSP reference of the original payout.' }),
    ),
    payoutAccountCountry: t.Optional(
      t.String({
        description: 'The country code of the bank from which the payout was initiated.',
      }),
    ),
    payoutAccountNumber: t.Optional(
      t.String({
        description: 'The account number of the bank from which the payout was initiated.',
      }),
    ),
    payoutBalanceAccountId: t.Optional(
      t.String({ description: 'The balance account id to which payment was made' }),
    ),
    payoutBankName: t.Optional(
      t.String({
        description: 'The name of the bank the payout from which the payout was initiated.',
      }),
    ),
    payoutBranchCode: t.Optional(
      t.String({ description: 'The branch code of the bank from which the payout was initiated.' }),
    ),
    payoutReference: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique payout identifier.',
      }),
    ),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed with which payouts for this account are processed. Permitted values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
      }),
    ),
    status: t.Optional(OperationStatusSchema),
  },
  { additionalProperties: false },
)

export const AccountHolderPayoutNotificationSchema = t.Object(
  {
    content: t.Optional(AccountHolderPayoutNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderStatusChangeNotificationContentSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder.' }),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      }),
    ),
    newStatus: t.Optional(AccountHolderStatusSchema),
    oldStatus: t.Optional(AccountHolderStatusSchema),
    reason: t.Optional(t.String({ description: 'The reason for the status change.' })),
  },
  { additionalProperties: false },
)

export const AccountHolderStatusChangeNotificationSchema = t.Object(
  {
    content: t.Optional(AccountHolderStatusChangeNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderStoreStatusChangeNotificationContentSchema = t.Object(
  {
    accountHolderCode: t.String({ description: 'The code of the account holder.' }),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'In case the store status has not been updated, contains fields that did not pass the validation.',
      }),
    ),
    newStatus: t.UnionEnum(
      ['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending'],
      { description: 'The new status of the account holder.', default: undefined },
    ),
    oldStatus: t.UnionEnum(
      ['Active', 'Closed', 'Inactive', 'InactiveWithModifications', 'Pending'],
      { description: 'The former status of the account holder.', default: undefined },
    ),
    reason: t.Optional(t.String({ description: 'The reason for the status change.' })),
    store: t.String({ description: 'Alphanumeric identifier of the store.' }),
    storeReference: t.String({ description: 'Store store reference.' }),
  },
  { additionalProperties: false },
)

export const AccountHolderStoreStatusChangeNotificationSchema = t.Object(
  {
    content: t.Optional(AccountHolderStoreStatusChangeNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderUpcomingDeadlineNotificationContentSchema = t.Object(
  {
    accountHolderCode: t.Optional(
      t.String({ description: 'The code of the account holder whom the event refers to.' }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
          'AccessPii',
          'ApiTierUpdate',
          'CloseAccount',
          'CloseStores',
          'DeleteBalanceAccounts',
          'DeleteBankAccounts',
          'DeleteLegalArrangements',
          'DeleteLiableBankAccount',
          'DeletePayoutMethods',
          'DeleteShareholders',
          'DeleteShareholdersNoKyc',
          'DeleteSignatories',
          'DeleteUnusedAccount',
          'InactivateAccount',
          'KYCDeadlineExtension',
          'MigrateAccountToBP',
          'RecalculateAccountStatusAndProcessingTier',
          'RefundNotPaidOutTransfers',
          'ResolveEvents',
          'SaveAccountHolder',
          'SaveKYCCheckStatus',
          'SuspendAccount',
          'UnSuspendAccount',
          'UpdateAccountHolderState',
          'Verification',
        ],
        {
          description: 'The event name that will be trigger if no action is taken.',
          default: undefined,
        },
      ),
    ),
    executionDate: t.Optional(
      t.Date({ description: 'The execution date scheduled for the event.' }),
    ),
    reason: t.Optional(
      t.String({ description: 'The reason that leads to scheduling of the event.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderUpcomingDeadlineNotificationSchema = t.Object(
  {
    content: t.Optional(AccountHolderUpcomingDeadlineNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const UpdateAccountHolderResponseSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    accountHolderDetails: t.Optional(AccountHolderDetailsSchema),
    accountHolderStatus: t.Optional(AccountHolderStatusSchema),
    description: t.Optional(t.String({ description: 'The description of the account holder.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'in case the account holder has not been updated, contains account holder fields, that did not pass the validation.',
      }),
    ),
    legalEntity: t.Optional(
      t.UnionEnum(['Business', 'Individual', 'NonProfit', 'Partnership', 'PublicCompany'], {
        description: 'The legal entity of the account holder.',
        default: undefined,
      }),
    ),
    primaryCurrency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes), with which the prospective account holder primarily deals.',
        deprecated: true,
      }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
    verification: t.Optional(KYCVerificationResultSchema),
    verificationProfile: t.Optional(
      t.String({ description: 'The identifier of the profile that applies to this entity.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderUpdateNotificationSchema = t.Object(
  {
    content: t.Optional(UpdateAccountHolderResponseSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderVerificationNotificationContentSchema = t.Object(
  {
    accountHolderCode: t.Optional(t.String({ description: 'The code of the account holder.' })),
    kycCheckStatusData: t.Optional(KYCCheckStatusDataSchema),
    legalArrangementCode: t.Optional(
      t.String({ description: 'The unique ID of the legal arrangement that has been verified.' }),
    ),
    legalArrangementEntityCode: t.Optional(
      t.String({
        description: 'The unique ID of the legal arrangement entity that has been verified.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({ description: 'The unique code of the payout method that has been verified.' }),
    ),
    shareholderCode: t.Optional(
      t.String({ description: 'The code of the shareholder that has been verified.' }),
    ),
    signatoryCode: t.Optional(
      t.String({ description: 'The code of the signatory that has been verified.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderVerificationNotificationSchema = t.Object(
  {
    content: t.Optional(AccountHolderVerificationNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const UpdateAccountResponseSchema = t.Object(
  {
    accountCode: t.String({ description: 'The code of the account.' }),
    bankAccountUUID: t.Optional(
      t.String({
        description:
          'The bankAccountUUID of the bank account held by the account holder to couple the account with. Scheduled payouts in currencies matching the currency of this bank account will be sent to this bank account. Payouts in different currencies will be sent to a matching bank account of the account holder.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The description of the account.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'A list of fields that caused the `/updateAccount` request to fail.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A set of key and value pairs containing metadata.',
      }),
    ),
    payoutMethodCode: t.Optional(
      t.String({
        description:
          'The payout method code held by the account holder to couple the account with. Scheduled card payouts will be sent using this payout method code.',
      }),
    ),
    payoutSchedule: t.Optional(PayoutScheduleResponseSchema),
    payoutSpeed: t.Optional(
      t.UnionEnum(['INSTANT', 'SAME_DAY', 'STANDARD'], {
        description:
          'Speed at which payouts for this account are processed.\n\nPossible values: `STANDARD`, `SAME_DAY`.',
        default: undefined,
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

export const AccountUpdateNotificationSchema = t.Object(
  {
    content: t.Optional(UpdateAccountResponseSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const BeneficiarySetupNotificationContentSchema = t.Object(
  {
    destinationAccountCode: t.Optional(
      t.String({ description: 'The code of the beneficiary account.' }),
    ),
    destinationAccountHolderCode: t.Optional(
      t.String({ description: 'The code of the beneficiary Account Holder.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description:
          'A listing of the invalid fields which have caused the Setup Beneficiary request to fail. If this is empty, the Setup Beneficiary request has succeeded.',
      }),
    ),
    merchantReference: t.Optional(
      t.String({ description: 'The reference provided by the merchant.' }),
    ),
    sourceAccountCode: t.Optional(t.String({ description: 'The code of the benefactor account.' })),
    sourceAccountHolderCode: t.Optional(
      t.String({ description: 'The code of the benefactor Account Holder.' }),
    ),
    transferDate: t.Optional(
      t.Date({
        description:
          'The date on which the beneficiary was set up and funds transferred from benefactor to beneficiary.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BeneficiarySetupNotificationSchema = t.Object(
  {
    content: t.Optional(BeneficiarySetupNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const CompensateNegativeBalanceNotificationRecordSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({
        description: 'The code of the account whose negative balance has been compensated.',
      }),
    ),
    amount: t.Optional(AmountSchema),
    transferDate: t.Optional(
      t.Date({ description: 'The date on which the compensation took place.' }),
    ),
  },
  { additionalProperties: false },
)

export const CompensateNegativeBalanceNotificationContentSchema = t.Object(
  {
    records: t.Optional(
      t.Array(CompensateNegativeBalanceNotificationRecordSchema, {
        description: 'A list of the negative balances compensated.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CompensateNegativeBalanceNotificationSchema = t.Object(
  {
    content: t.Optional(CompensateNegativeBalanceNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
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

export const DirectDebitInitiatedNotificationContentSchema = t.Object(
  {
    accountCode: t.String({ description: 'The code of the account.' }),
    amount: AmountSchema,
    debitInitiationDate: t.Optional(LocalDateSchema),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Invalid fields list.' }),
    ),
    merchantAccountCode: t.String({ description: 'The code of the merchant account.' }),
    splits: t.Optional(
      t.Array(SplitSchema, { description: 'The split data for the debit request.' }),
    ),
    status: t.Optional(OperationStatusSchema),
  },
  { additionalProperties: false },
)

export const DirectDebitInitiatedNotificationSchema = t.Object(
  {
    content: t.Optional(DirectDebitInitiatedNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const NotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Set this parameter to **[accepted]** to acknowledge that you received a notification from Adyen.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentFailureNotificationContentSchema = t.Object(
  {
    errorFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, {
        description: 'Missing or invalid fields that caused the payment error.',
      }),
    ),
    errorMessage: t.Optional(MessageSchema),
    modificationMerchantReference: t.Optional(
      t.String({ description: 'The `reference` of the capture or refund.' }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The `pspReference` of the capture or refund.' }),
    ),
    paymentMerchantReference: t.Optional(
      t.String({ description: 'The `reference` of the payment.' }),
    ),
    paymentPspReference: t.Optional(
      t.String({ description: 'The `pspReference` of the payment.' }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentFailureNotificationSchema = t.Object(
  {
    content: t.Optional(PaymentFailureNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const RefundFundsTransferNotificationContentSchema = t.Object(
  {
    amount: AmountSchema,
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Invalid fields list.' }),
    ),
    merchantReference: t.Optional(
      t.String({
        description:
          'A value that can be supplied at the discretion of the executing user in order to link multiple transactions to one another.',
      }),
    ),
    originalReference: t.String({ description: 'A PSP reference of the original fund transfer.' }),
    status: t.Optional(OperationStatusSchema),
  },
  { additionalProperties: false },
)

export const RefundFundsTransferNotificationSchema = t.Object(
  {
    content: t.Optional(RefundFundsTransferNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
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

export const RefundResultSchema = t.Object(
  {
    originalTransaction: t.Optional(TransactionSchema),
    pspReference: t.Optional(t.String({ description: 'The reference of the refund.' })),
    response: t.Optional(
      t.String({
        description: 'The response indicating if the refund has been received for processing.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReportAvailableNotificationContentSchema = t.Object(
  {
    accountCode: t.Optional(
      t.String({ description: 'The code of the Account to which the report applies.' }),
    ),
    accountType: t.Optional(
      t.String({ description: 'The type of Account to which the report applies.' }),
    ),
    eventDate: t.Optional(
      t.Date({ description: 'The date of the event to which the report applies.' }),
    ),
    remoteAccessUrl: t.Optional(
      t.String({ description: 'The URL at which the report can be accessed.' }),
    ),
    success: t.Optional(
      t.Boolean({ description: 'Indicates whether the event resulted in a success.' }),
    ),
  },
  { additionalProperties: false },
)

export const ReportAvailableNotificationSchema = t.Object(
  {
    content: t.Optional(ReportAvailableNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const ScheduledRefundsNotificationContentSchema = t.Object(
  {
    accountCode: t.Optional(t.String({ description: 'The code of the account.' })),
    accountHolderCode: t.Optional(t.String({ description: 'The code of the Account Holder.' })),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Invalid fields list.' }),
    ),
    lastPayout: t.Optional(TransactionSchema),
    refundResults: t.Optional(
      t.Array(RefundResultSchema, {
        description: 'A list of the refunds that have been scheduled and their results.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduledRefundsNotificationSchema = t.Object(
  {
    content: t.Optional(ScheduledRefundsNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)

export const TransferFundsNotificationContentSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    destinationAccountCode: t.Optional(
      t.String({ description: 'The code of the Account to which funds were credited.' }),
    ),
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Invalid fields list.' }),
    ),
    merchantReference: t.Optional(
      t.String({ description: 'The reference provided by the merchant.' }),
    ),
    sourceAccountCode: t.Optional(
      t.String({ description: 'The code of the Account from which funds were debited.' }),
    ),
    status: t.Optional(OperationStatusSchema),
    transferCode: t.Optional(t.String({ description: 'The transfer code.' })),
  },
  { additionalProperties: false },
)

export const TransferFundsNotificationSchema = t.Object(
  {
    content: t.Optional(TransferFundsNotificationContentSchema),
    error: t.Optional(NotificationErrorContainerSchema),
    eventDate: t.Date({ description: 'The date and time when an event has been completed.' }),
    eventType: t.String({ description: 'The event type of the notification.' }),
    executingUserKey: t.String({
      description: 'The user or process that has triggered the notification.',
    }),
    live: t.Boolean({
      description:
        'Indicates whether the notification originated from the live environment or the test environment. If true, the notification originated from the live environment. If false, the notification originated from the test environment.',
    }),
    pspReference: t.String({
      description: 'The PSP reference of the request from which the notification originates.',
    }),
  },
  { additionalProperties: false },
)
