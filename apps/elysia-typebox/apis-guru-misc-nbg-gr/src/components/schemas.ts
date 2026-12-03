import { t } from 'elysia'

export const ErrorCodeSchema = t.UnionEnum(
  [
    'UK.OBIE.Field.Expected',
    'UK.OBIE.Field.Invalid',
    'UK.OBIE.Field.InvalidDate',
    'UK.OBIE.Field.Missing',
    'UK.OBIE.Field.Unexpected',
    'UK.OBIE.Header.Invalid',
    'UK.OBIE.Header.Missing',
    'UK.OBIE.Resource.ConsentMismatch',
    'UK.OBIE.Resource.InvalidConsentStatus',
    'UK.OBIE.Resource.InvalidFormat',
    'UK.OBIE.Resource.NotFound',
    'UK.OBIE.Rules.AfterCutOffDateTime',
    'UK.OBIE.Rules.DuplicateReference',
    'UK.OBIE.Signature.Invalid',
    'UK.OBIE.Signature.InvalidClaim',
    'UK.OBIE.Signature.MissingClaim',
    'UK.OBIE.Signature.Malformed',
    'UK.OBIE.Signature.Missing',
    'UK.OBIE.Signature.Unexpected',
    'UK.OBIE.Unsupported.AccountIdentifier',
    'UK.OBIE.Unsupported.AccountSecondaryIdentifier',
    'UK.OBIE.Unsupported.Currency',
    'UK.OBIE.Unsupported.EventType',
    'UK.OBIE.Unsupported.Frequency',
    'UK.OBIE.Unsupported.LocalInstrument',
    'UK.OBIE.Unsupported.Scheme',
    'UK.OBIE.Reauthenticate',
    'UK.OBIE.Rules.ResourceAlreadyExists',
    'UK.OBIE.UnexpectedError',
  ],
  {
    description:
      'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
    default: undefined,
  },
)

export const ErrorResponseSchema = t.Object(
  { errorMessage: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const LinksSchema = t.Object(
  {
    First: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    Last: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    Next: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    Prev: t.Optional(t.Union([t.String({ description: '' }), t.Null()])),
    Self: t.String({ description: '' }),
  },
  { additionalProperties: false, description: 'Links relevant to the payload' },
)

export const MetaSchema = t.Object(
  {
    FirstAvailableDateTime: t.Optional(
      t.Union([
        t.String({
          description:
            'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    LastAvailableDateTime: t.Optional(
      t.Union([
        t.String({
          description:
            'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    TotalPages: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, description: '' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export const OBCashAccount5Schema = t.Object(
  {
    Identification: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        }),
        t.Null(),
      ]),
    ),
    SchemeName: t.String({
      example:
        '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
    }),
    SecondaryIdentification: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 34,
          description:
            'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBExternalAccountSubType1CodeSchema = t.UnionEnum(
  [
    'ChargeCard',
    'CreditCard',
    'CurrentAccount',
    'EMoney',
    'Loan',
    'Mortgage',
    'PrePaidCard',
    'Savings',
  ],
  { description: '', default: undefined },
)

export const OBExternalAccountType1CodeSchema = t.UnionEnum(['Business', 'Personal'], {
  description: '',
  default: undefined,
})

export const OBBranchAndFinancialInstitutionIdentification5Schema = t.Object(
  {
    Identification: t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Unique and unambiguous identification of the servicing institution.',
    }),
    SchemeName: t.String({
      example: '[ "UK.OBIE.BICFI" ]',
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
    }),
  },
  { additionalProperties: false, description: '' },
)

export const OBAccount6Schema = t.Object(
  {
    Account: t.Optional(
      t.Union([
        t.Array(OBCashAccount5Schema, {
          description: 'Provides the details to identify an account.',
        }),
        t.Null(),
      ]),
    ),
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: t.String({
      pattern: '^[A-Z]{3,3}$',
      description:
        'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
    }),
    Description: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description: 'Specifies the description of the account type.',
        }),
        t.Null(),
      ]),
    ),
    Nickname: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
        }),
        t.Null(),
      ]),
    ),
    OpeningDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    Servicer: t.Optional(OBBranchAndFinancialInstitutionIdentification5Schema),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export const OBActiveOrHistoricCurrencyAndAmountSchema = t.Object(
  {
    Amount: t.String({
      pattern: '^\\d{1,13}$|^\\d{1,13}[\\.,]\\d{1,5}$',
      description:
        'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    }),
    Currency: t.String({
      pattern: '^[A-Z]{3,3}$',
      description:
        'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    }),
  },
  { additionalProperties: false, description: '' },
)

export const OBBalanceType1CodeSchema = t.UnionEnum(
  [
    'ClosingAvailable',
    'ClosingBooked',
    'ClosingCleared',
    'Expected',
    'ForwardAvailable',
    'Information',
    'InterimAvailable',
    'InterimBooked',
    'InterimCleared',
    'OpeningAvailable',
    'OpeningBooked',
    'OpeningCleared',
    'PreviouslyClosedBooked',
  ],
  { description: '', default: undefined },
)

export const OBBeneficiaryType1CodeSchema = t.UnionEnum(['Trusted', 'Ordinary'], {
  description: 'Specifies the Beneficiary Type.',
  default: undefined,
})

export const OBBeneficiary5Schema = t.Object(
  {
    AccountId: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
        }),
        t.Null(),
      ]),
    ),
    BeneficiaryType: t.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: t.Optional(OBCashAccount5Schema),
  },
  { additionalProperties: false, description: '' },
)

export const OBCashAccount6Schema = t.Object(
  {
    Identification: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 256,
          description:
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        }),
        t.Null(),
      ]),
    ),
    Name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        }),
        t.Null(),
      ]),
    ),
    SchemeName: t.Optional(
      t.Union([
        t.String({
          example:
            '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
          description:
            'Name of the identification scheme, in a coded form as published in an external list.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export const OBCreditDebitCodeSchema = t.UnionEnum(['Credit', 'Debit'], {
  description: '',
  default: undefined,
})

export const OBExternalLimitType1CodeSchema = t.UnionEnum(
  ['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'],
  { description: '', default: undefined },
)

export const OBCreditLine1Schema = t.Object(
  {
    Amount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    Included: t.Boolean({
      description:
        'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
    }),
    Type: t.Optional(OBExternalLimitType1CodeSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBCashBalance1Schema = t.Object(
  {
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditLine: t.Optional(
      t.Union([
        t.Array(OBCreditLine1Schema, {
          description: 'Set of elements used to provide details on the credit line.',
        }),
        t.Null(),
      ]),
    ),
    DateTime: t.Date({
      description:
        'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    Type: OBBalanceType1CodeSchema,
  },
  {
    additionalProperties: false,
    description: 'Set of elements used to define the balance details.',
  },
)

export const OBEntryStatus1CodeSchema = t.UnionEnum(['Booked', 'Pending'], {
  description: '',
  default: undefined,
})

export const OBError1Schema = t.Object(
  {
    ErrorCode: ErrorCodeSchema,
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
    }),
    Path: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 500,
          description:
            'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBErrorResponse1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: t.Array(OBError1Schema, { description: 'Gets or Sets Errors' }),
    Id: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
        }),
        t.Null(),
      ]),
    ),
    Message: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  },
  {
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export const OBExternalPermissions1CodeSchema = t.UnionEnum(
  [
    'ReadAccountsBasic',
    'ReadAccountsDetail',
    'ReadBalances',
    'ReadBeneficiariesBasic',
    'ReadBeneficiariesDetail',
    'ReadDirectDebits',
    'ReadOffers',
    'ReadPAN',
    'ReadParty',
    'ReadPartyPSU',
    'ReadProducts',
    'ReadScheduledPaymentsBasic',
    'ReadScheduledPaymentsDetail',
    'ReadStandingOrdersBasic',
    'ReadStandingOrdersDetail',
    'ReadStatementsBasic',
    'ReadStatementsDetail',
    'ReadTransactionsBasic',
    'ReadTransactionsCredits',
    'ReadTransactionsDebits',
    'ReadTransactionsDetail',
  ],
  {
    description:
      'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    default: undefined,
  },
)

export const OBExternalRequestStatus1CodeSchema = t.UnionEnum(
  ['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'],
  { description: 'Specifies the status of consent resource in code form.', default: undefined },
)

export const OBExternalScheduleType1CodeSchema = t.UnionEnum(['Arrival', 'Execution'], {
  description: '',
  default: undefined,
})

export const OBExternalStandingOrderStatus1CodeSchema = t.UnionEnum(['Active', 'Inactive'], {
  description: '',
  default: undefined,
})

export const OBExternalStatementType1CodeSchema = t.UnionEnum(
  ['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'],
  { description: '', default: undefined },
)

export const OBParty2Schema = t.Object(
  {
    Name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Name by which a party is known and which is usually used to identify that party.',
        }),
        t.Null(),
      ]),
    ),
    PartyId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    }),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadDataAccount5Schema = t.Object(
  {
    Account: t.Optional(
      t.Union([
        t.Array(OBAccount6Schema, {
          description:
            'Unambiguous identification of the account to which credit and debit entries are made.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadAccount5Schema = t.Object(
  { Data: OBReadDataAccount5Schema, Links: t.Optional(LinksSchema), Meta: t.Optional(MetaSchema) },
  { additionalProperties: false, description: '' },
)

export const OBReadDataBalance1Schema = t.Object(
  {
    Balance: t.Array(OBCashBalance1Schema, {
      description: 'Set of elements used to define the balance details.',
    }),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadBalance1Schema = t.Object(
  { Data: OBReadDataBalance1Schema, Links: LinksSchema, Meta: MetaSchema },
  { additionalProperties: false, description: '' },
)

export const OBReadDataBeneficiary5Schema = t.Object(
  {
    Beneficiary: t.Optional(
      t.Union([t.Array(OBBeneficiary5Schema, { description: '' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadBeneficiary5Schema = t.Object(
  {
    Data: OBReadDataBeneficiary5Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadData1Schema = t.Object(
  {
    ExpirationDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    Permissions: t.Array(OBExternalPermissions1CodeSchema, {
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    TransactionFromDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    TransactionToDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBRisk2Schema = t.Object(
  {},
  {
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  },
)

export const OBReadConsent1Schema = t.Object(
  { Data: OBReadData1Schema, Risk: OBRisk2Schema },
  { additionalProperties: false, description: '' },
)

export const OBReadDataConsentResponse1Schema = t.Object(
  {
    ConsentId: t.String({
      description:
        'Unique identification as assigned to identify the account access consent resource.',
    }),
    CreationDateTime: t.Date({
      description:
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    ExpirationDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    Permissions: t.Array(OBExternalPermissions1CodeSchema, {
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    Status: OBExternalRequestStatus1CodeSchema,
    StatusUpdateDateTime: t.Date({
      description:
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    TransactionFromDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    TransactionToDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadConsentResponse1Schema = t.Object(
  {
    Data: OBReadDataConsentResponse1Schema,
    Links: LinksSchema,
    Meta: MetaSchema,
    Risk: OBRisk2Schema,
  },
  { additionalProperties: false, description: '' },
)

export const OBReadDataParty2Schema = t.Object(
  { Party: t.Optional(OBParty2Schema) },
  { additionalProperties: false, description: '' },
)

export const OBReadDataParty3Schema = t.Object(
  { Party: t.Optional(t.Union([t.Array(OBParty2Schema, { description: '' }), t.Null()])) },
  { additionalProperties: false, description: '' },
)

export const OBScheduledPayment3Schema = t.Object(
  {
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: t.Optional(OBCashAccount5Schema),
    DebtorReference: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
        }),
        t.Null(),
      ]),
    ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Reference: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        }),
        t.Null(),
      ]),
    ),
    ScheduledPaymentDateTime: t.Date({
      description:
        'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    ScheduledPaymentId: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
        }),
        t.Null(),
      ]),
    ),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { additionalProperties: false, description: '' },
)

export const OBReadDataScheduledPayment3Schema = t.Object(
  {
    ScheduledPayment: t.Optional(
      t.Union([t.Array(OBScheduledPayment3Schema, { description: '' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBStandingOrder5Schema = t.Object(
  {
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: t.Optional(OBCashAccount5Schema),
    FinalPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FinalPaymentDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    FirstPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FirstPaymentDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    Frequency: t.String({
      pattern: '^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
      description:
        'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
    }),
    LastPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    LastPaymentDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    NextPaymentAmount: t.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    NextPaymentDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
    Reference: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        }),
        t.Null(),
      ]),
    ),
    StandingOrderId: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
        }),
        t.Null(),
      ]),
    ),
    StandingOrderStatusCode: t.Optional(OBExternalStandingOrderStatus1CodeSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadDataStandingOrder5Schema = t.Object(
  {
    StandingOrder: t.Optional(
      t.Union([t.Array(OBStandingOrder5Schema, { description: '' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBStatement2Schema = t.Object(
  {
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreationDateTime: t.Date({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    EndDateTime: t.Date({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StartDateTime: t.Date({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StatementId: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 40,
          description:
            'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
        }),
        t.Null(),
      ]),
    ),
    StatementReference: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference for the statement. This reference may be optionally populated if available.',
        }),
        t.Null(),
      ]),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  { additionalProperties: false, description: 'Provides further details on a statement resource.' },
)

export const OBReadDataStatement2Schema = t.Object(
  {
    Statement: t.Optional(
      t.Union([
        t.Array(OBStatement2Schema, {
          description: 'Provides further details on a statement resource.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBTransactionCashBalanceSchema = t.Object(
  {
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    Type: OBBalanceType1CodeSchema,
  },
  {
    additionalProperties: false,
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  },
)

export const ProprietaryBankTransactionCodeStructure1Schema = t.Object(
  {
    Code: t.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description: 'Identification of the issuer of the proprietary bank transaction code.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  },
)

export const OBTransaction6Schema = t.Object(
  {
    AccountId: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Balance: t.Optional(OBTransactionCashBalanceSchema),
    BookingDateTime: t.Date({
      description:
        "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
    }),
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditorAccount: t.Optional(OBCashAccount6Schema),
    DebtorAccount: t.Optional(OBCashAccount6Schema),
    ProprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    Status: OBEntryStatus1CodeSchema,
    TransactionInformation: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 500,
          description:
            'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
        }),
        t.Null(),
      ]),
    ),
    TransactionReference: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 210,
          description:
            'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
        }),
        t.Null(),
      ]),
    ),
    ValueDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export const OBReadDataTransaction6Schema = t.Object(
  {
    Transaction: t.Optional(
      t.Union([
        t.Array(OBTransaction6Schema, {
          description: 'Provides further details on an entry in the report.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadParty2Schema = t.Object(
  { Data: OBReadDataParty2Schema, Links: t.Optional(LinksSchema), Meta: t.Optional(MetaSchema) },
  { additionalProperties: false, description: '' },
)

export const OBReadParty3Schema = t.Object(
  { Data: OBReadDataParty3Schema, Links: t.Optional(LinksSchema), Meta: t.Optional(MetaSchema) },
  { additionalProperties: false, description: '' },
)

export const OBReadScheduledPayment3Schema = t.Object(
  {
    Data: OBReadDataScheduledPayment3Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadStandingOrder6Schema = t.Object(
  {
    Data: OBReadDataStandingOrder5Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadStatement2Schema = t.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false, description: '' },
)

export const OBReadTransaction6Schema = t.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: t.Optional(LinksSchema),
    Meta: t.Optional(MetaSchema),
  },
  { additionalProperties: false, description: '' },
)

export const SandboxBeneficiarySchema = t.Object(
  { name: t.Optional(t.Union([t.String({ description: 'Beneficiary name' }), t.Null()])) },
  { additionalProperties: false, description: 'Beneficiary information' },
)

export const SandboxBankAccountInfoSchema = t.Object(
  {
    accountSubType: t.String({
      description: "Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)",
    }),
    accountType: t.String({ description: "Account's type (Business, Personal)" }),
    alias: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 70, description: "Account's alias" }),
        t.Null(),
      ]),
    ),
    availableBalance: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: "Account's available balance" }),
        t.Null(),
      ]),
    ),
    currency: t.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency (EUR, USD ...)' }),
    description: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 35, description: "Account's description" }),
        t.Null(),
      ]),
    ),
    iban: t.String({ description: "Account's IBAN" }),
    ledgerBalance: t.Optional(
      t.Union([t.Number({ format: 'double', description: "Account's ledger balance" }), t.Null()]),
    ),
    openingDate: t.Optional(t.Union([t.Date({ description: "Account's opening date" }), t.Null()])),
    overdraftLimit: t.Optional(
      t.Union([t.Number({ format: 'double', description: "Account's overdraft limit" }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'General account information' },
)

export const SandboxPartySchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ description: 'Party id' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ description: 'Name' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Connected party information' },
)

export const SandboxScheduledPaymentSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'Amount' })),
    description: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 35,
          description: "Scheduled payment's short description",
        }),
        t.Null(),
      ]),
    ),
    executionDate: t.Optional(
      t.Union([t.Date({ description: "Scheduled payment's execution date" }), t.Null()]),
    ),
    senderReference: t.Optional(
      t.Union([
        t.String({ minLength: 1, maxLength: 35, description: 'Debtor / Sender reference' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Scheduled payment information' },
)

export const SandboxStandingOrderSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'Standing order amount' })),
    description: t.Optional(
      t.Union([t.String({ description: 'Standing order short description' }), t.Null()]),
    ),
    finalPaymentDate: t.Optional(
      t.Union([t.Date({ description: 'Standing order final collection date' }), t.Null()]),
    ),
    firstPaymentDate: t.Optional(
      t.Union([t.Date({ description: 'Standing order first collection date' }), t.Null()]),
    ),
    frequency: t.String({ minLength: 1, maxLength: 35, description: 'Standing order frequency' }),
    lastPaymentDate: t.Optional(
      t.Union([t.Date({ description: 'Standing order last executed payment date' }), t.Null()]),
    ),
    nextPaymentDate: t.Optional(
      t.Union([t.Date({ description: 'Standing order next collection date' }), t.Null()]),
    ),
    status: t.Optional(
      t.Union([t.String({ description: 'Standing order status (Active, Inactive)' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Standing order information' },
)

export const SandboxStatementSchema = t.Object(
  {
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Statement month',
      }),
    ),
    number: t.Optional(t.Union([t.String({ description: 'Statement number' }), t.Null()])),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Statement year',
      }),
    ),
  },
  { additionalProperties: false, description: 'Statement information' },
)

export const SandboxTransactionSchema = t.Object(
  {
    accountingBalance: t.Optional(t.Number({ format: 'double', description: 'Balance' })),
    amount: t.Optional(t.Number({ format: 'double', description: 'Amount' })),
    bookingDateTime: t.Optional(t.Date({ description: 'Booking date time' })),
    creditDebit: t.Optional(
      t.Union([t.String({ description: 'Credit / Debit indicator' }), t.Null()]),
    ),
    currency: t.Optional(t.Union([t.String({ description: 'Currency (EUR, USD ...)' }), t.Null()])),
    description: t.Optional(t.Union([t.String({ description: 'Description' }), t.Null()])),
    reference: t.Optional(t.Union([t.String({ description: 'Transaction reference' }), t.Null()])),
    relatedAccount: t.Optional(t.Union([t.String({ description: 'Related account' }), t.Null()])),
    relatedName: t.Optional(t.Union([t.String({ description: 'Related account' }), t.Null()])),
    transactionCode: t.Optional(t.Union([t.String({ description: 'Transaction code' }), t.Null()])),
    valueDateTime: t.Optional(t.Union([t.Date({ description: 'Valeur' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Transaction information' },
)

export const SandboxBankAccountSchema = t.Object(
  {
    beneficiaries: t.Optional(
      t.Union([
        t.Array(SandboxBeneficiarySchema, { description: "List of account's beneficiaries" }),
        t.Null(),
      ]),
    ),
    info: t.Optional(SandboxBankAccountInfoSchema),
    party: t.Optional(SandboxPartySchema),
    scheduledPayments: t.Optional(
      t.Union([
        t.Array(SandboxScheduledPaymentSchema, {
          description: "List of account's scheduled payments",
        }),
        t.Null(),
      ]),
    ),
    standingOrders: t.Optional(
      t.Union([
        t.Array(SandboxStandingOrderSchema, { description: "List of account's standing orders" }),
        t.Null(),
      ]),
    ),
    statements: t.Optional(
      t.Union([
        t.Array(SandboxStatementSchema, { description: "List of account's statements" }),
        t.Null(),
      ]),
    ),
    transactions: t.Optional(
      t.Union([
        t.Array(SandboxTransactionSchema, { description: "List of account's transactions" }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Sandbox bank account' },
)

export const SandboxCardInfoSchema = t.Object(
  {
    availableBalance: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Available balance' }), t.Null()]),
    ),
    creditLimit: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Credit limit ( applicable to credit cards )' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(t.Union([t.String({ description: 'Description' }), t.Null()])),
    expiration: t.String({ minLength: 1, maxLength: 7, description: 'Expiration date (05/2022)' }),
    holderName: t.String({ description: 'Holder name' }),
    ledgerBalance: t.Optional(
      t.Union([t.Number({ format: 'double', description: 'Ledger balance' }), t.Null()]),
    ),
    number: t.String({ minLength: 1, maxLength: 16, description: 'Card number' }),
    subType: t.Optional(t.Union([t.String({ description: 'Sub type' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ description: 'Type' }), t.Null()])),
  },
  { additionalProperties: false, description: 'Sandbox card information' },
)

export const SandboxCardSchema = t.Object(
  {
    info: t.Optional(SandboxCardInfoSchema),
    party: t.Optional(SandboxPartySchema),
    statements: t.Optional(
      t.Union([t.Array(SandboxStatementSchema, { description: 'Card statements' }), t.Null()]),
    ),
    transactions: t.Optional(
      t.Union([t.Array(SandboxTransactionSchema, { description: 'Card transactions' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Sandbox card' },
)

export const SandboxRetryCacheEntrySchema = t.Object(
  {
    cacheKey: t.Optional(t.Union([t.String({ description: 'Cache key' }), t.Null()])),
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of retries ( up to 4 )',
      }),
    ),
    expirationTimestamp: t.Optional(t.Date({ description: 'Expiration timestamp of the entry' })),
  },
  {
    additionalProperties: false,
    description: 'Keeps the number of calls without x-fapi-customer-ip-address header present',
  },
)

export const SandboxUserSchema = t.Object(
  {
    accounts: t.Optional(
      t.Union([t.Array(SandboxBankAccountSchema, { description: 'List of accounts' }), t.Null()]),
    ),
    cards: t.Optional(
      t.Union([t.Array(SandboxCardSchema, { description: 'List of cards' }), t.Null()]),
    ),
    retryCacheEntries: t.Optional(
      t.Union([
        t.Array(SandboxRetryCacheEntrySchema, { description: 'Retry cache entries' }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(t.Union([t.String({ description: 'Connected user id' }), t.Null()])),
  },
  { additionalProperties: false, description: 'User data' },
)

export const SandboxSchema = t.Object(
  {
    sandboxId: t.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Sandbox id' }),
    users: t.Optional(
      t.Union([t.Array(SandboxUserSchema, { description: 'List of users' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Sandbox model' },
)

export const SandboxRequestSchema = t.Object(
  { sandboxId: t.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Sandbox Id' }) },
  { additionalProperties: false, description: 'Request to create a new sandbox' },
)
