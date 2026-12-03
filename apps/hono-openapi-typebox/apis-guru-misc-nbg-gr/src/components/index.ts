import { Type, type Static } from 'typebox'

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('UK.OBIE.Field.Expected'),
    Type.Literal('UK.OBIE.Field.Invalid'),
    Type.Literal('UK.OBIE.Field.InvalidDate'),
    Type.Literal('UK.OBIE.Field.Missing'),
    Type.Literal('UK.OBIE.Field.Unexpected'),
    Type.Literal('UK.OBIE.Header.Invalid'),
    Type.Literal('UK.OBIE.Header.Missing'),
    Type.Literal('UK.OBIE.Resource.ConsentMismatch'),
    Type.Literal('UK.OBIE.Resource.InvalidConsentStatus'),
    Type.Literal('UK.OBIE.Resource.InvalidFormat'),
    Type.Literal('UK.OBIE.Resource.NotFound'),
    Type.Literal('UK.OBIE.Rules.AfterCutOffDateTime'),
    Type.Literal('UK.OBIE.Rules.DuplicateReference'),
    Type.Literal('UK.OBIE.Signature.Invalid'),
    Type.Literal('UK.OBIE.Signature.InvalidClaim'),
    Type.Literal('UK.OBIE.Signature.MissingClaim'),
    Type.Literal('UK.OBIE.Signature.Malformed'),
    Type.Literal('UK.OBIE.Signature.Missing'),
    Type.Literal('UK.OBIE.Signature.Unexpected'),
    Type.Literal('UK.OBIE.Unsupported.AccountIdentifier'),
    Type.Literal('UK.OBIE.Unsupported.AccountSecondaryIdentifier'),
    Type.Literal('UK.OBIE.Unsupported.Currency'),
    Type.Literal('UK.OBIE.Unsupported.EventType'),
    Type.Literal('UK.OBIE.Unsupported.Frequency'),
    Type.Literal('UK.OBIE.Unsupported.LocalInstrument'),
    Type.Literal('UK.OBIE.Unsupported.Scheme'),
    Type.Literal('UK.OBIE.Reauthenticate'),
    Type.Literal('UK.OBIE.Rules.ResourceAlreadyExists'),
    Type.Literal('UK.OBIE.UnexpectedError'),
  ],
  {
    ref: 'ErrorCode',
    description:
      'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
  },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorResponseSchema = Type.Object(
  { errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'ErrorResponse', additionalProperties: false },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const LinksSchema = Type.Object(
  {
    First: Type.Optional(Type.Union([Type.String({ description: '' }), Type.Null()])),
    Last: Type.Optional(Type.Union([Type.String({ description: '' }), Type.Null()])),
    Next: Type.Optional(Type.Union([Type.String({ description: '' }), Type.Null()])),
    Prev: Type.Optional(Type.Union([Type.String({ description: '' }), Type.Null()])),
    Self: Type.String({ description: '' }),
  },
  { ref: 'Links', additionalProperties: false, description: 'Links relevant to the payload' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    FirstAvailableDateTime: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    LastAvailableDateTime: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    TotalPages: Type.Optional(Type.Union([Type.Integer({ description: '' }), Type.Null()])),
  },
  { ref: 'Meta', additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export type Meta = Static<typeof MetaSchema>

export const OBCashAccount5Schema = Type.Object(
  {
    Identification: Type.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        }),
        Type.Null(),
      ]),
    ),
    SchemeName: Type.String({
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
      examples: [
        '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
      ],
    }),
    SecondaryIdentification: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 34,
          description:
            'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBCashAccount5', additionalProperties: false, description: '' },
)

export type OBCashAccount5 = Static<typeof OBCashAccount5Schema>

export const OBExternalAccountSubType1CodeSchema = Type.Union(
  [
    Type.Literal('ChargeCard'),
    Type.Literal('CreditCard'),
    Type.Literal('CurrentAccount'),
    Type.Literal('EMoney'),
    Type.Literal('Loan'),
    Type.Literal('Mortgage'),
    Type.Literal('PrePaidCard'),
    Type.Literal('Savings'),
  ],
  { ref: 'OBExternalAccountSubType1Code', description: '' },
)

export type OBExternalAccountSubType1Code = Static<typeof OBExternalAccountSubType1CodeSchema>

export const OBExternalAccountType1CodeSchema = Type.Union(
  [Type.Literal('Business'), Type.Literal('Personal')],
  { ref: 'OBExternalAccountType1Code', description: '' },
)

export type OBExternalAccountType1Code = Static<typeof OBExternalAccountType1CodeSchema>

export const OBBranchAndFinancialInstitutionIdentification5Schema = Type.Object(
  {
    Identification: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Unique and unambiguous identification of the servicing institution.',
    }),
    SchemeName: Type.String({
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
      examples: ['[ "UK.OBIE.BICFI" ]'],
    }),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification5',
    additionalProperties: false,
    description: '',
  },
)

export type OBBranchAndFinancialInstitutionIdentification5 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification5Schema
>

export const OBAccount6Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Union([
        Type.Array(OBCashAccount5Schema, {
          description: 'Provides the details to identify an account.',
        }),
        Type.Null(),
      ]),
    ),
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description:
        'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
    }),
    Description: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description: 'Specifies the description of the account type.',
        }),
        Type.Null(),
      ]),
    ),
    Nickname: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
        }),
        Type.Null(),
      ]),
    ),
    OpeningDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification5Schema),
  },
  {
    ref: 'OBAccount6',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount6 = Static<typeof OBAccount6Schema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Type.Object(
  {
    Amount: Type.String({
      pattern: '^\\d{1,13}$|^\\d{1,13}[\\.,]\\d{1,5}$',
      description:
        'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    }),
    Currency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description:
        'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    }),
  },
  { ref: 'OBActiveOrHistoricCurrencyAndAmount', additionalProperties: false, description: '' },
)

export type OBActiveOrHistoricCurrencyAndAmount = Static<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBBalanceType1CodeSchema = Type.Union(
  [
    Type.Literal('ClosingAvailable'),
    Type.Literal('ClosingBooked'),
    Type.Literal('ClosingCleared'),
    Type.Literal('Expected'),
    Type.Literal('ForwardAvailable'),
    Type.Literal('Information'),
    Type.Literal('InterimAvailable'),
    Type.Literal('InterimBooked'),
    Type.Literal('InterimCleared'),
    Type.Literal('OpeningAvailable'),
    Type.Literal('OpeningBooked'),
    Type.Literal('OpeningCleared'),
    Type.Literal('PreviouslyClosedBooked'),
  ],
  { ref: 'OBBalanceType1Code', description: '' },
)

export type OBBalanceType1Code = Static<typeof OBBalanceType1CodeSchema>

export const OBBeneficiaryType1CodeSchema = Type.Union(
  [Type.Literal('Trusted'), Type.Literal('Ordinary')],
  { ref: 'OBBeneficiaryType1Code', description: 'Specifies the Beneficiary Type.' },
)

export type OBBeneficiaryType1Code = Static<typeof OBBeneficiaryType1CodeSchema>

export const OBBeneficiary5Schema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
        }),
        Type.Null(),
      ]),
    ),
    BeneficiaryType: Type.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: Type.Optional(OBCashAccount5Schema),
  },
  { ref: 'OBBeneficiary5', additionalProperties: false, description: '' },
)

export type OBBeneficiary5 = Static<typeof OBBeneficiary5Schema>

export const OBCashAccount6Schema = Type.Object(
  {
    Identification: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        }),
        Type.Null(),
      ]),
    ),
    Name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        }),
        Type.Null(),
      ]),
    ),
    SchemeName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Name of the identification scheme, in a coded form as published in an external list.',
          examples: [
            '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
          ],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'OBCashAccount6',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export type OBCashAccount6 = Static<typeof OBCashAccount6Schema>

export const OBCreditDebitCodeSchema = Type.Union([Type.Literal('Credit'), Type.Literal('Debit')], {
  ref: 'OBCreditDebitCode',
  description: '',
})

export type OBCreditDebitCode = Static<typeof OBCreditDebitCodeSchema>

export const OBExternalLimitType1CodeSchema = Type.Union(
  [
    Type.Literal('Available'),
    Type.Literal('Credit'),
    Type.Literal('Emergency'),
    Type.Literal('Pre-Agreed'),
    Type.Literal('Temporary'),
  ],
  { ref: 'OBExternalLimitType1Code', description: '' },
)

export type OBExternalLimitType1Code = Static<typeof OBExternalLimitType1CodeSchema>

export const OBCreditLine1Schema = Type.Object(
  {
    Amount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    Included: Type.Boolean({
      description:
        'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
    }),
    Type: Type.Optional(OBExternalLimitType1CodeSchema),
  },
  { ref: 'OBCreditLine1', additionalProperties: false, description: '' },
)

export type OBCreditLine1 = Static<typeof OBCreditLine1Schema>

export const OBCashBalance1Schema = Type.Object(
  {
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditLine: Type.Optional(
      Type.Union([
        Type.Array(OBCreditLine1Schema, {
          description: 'Set of elements used to provide details on the credit line.',
        }),
        Type.Null(),
      ]),
    ),
    DateTime: Type.String({
      format: 'date-time',
      description:
        'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    Type: OBBalanceType1CodeSchema,
  },
  {
    ref: 'OBCashBalance1',
    additionalProperties: false,
    description: 'Set of elements used to define the balance details.',
  },
)

export type OBCashBalance1 = Static<typeof OBCashBalance1Schema>

export const OBEntryStatus1CodeSchema = Type.Union(
  [Type.Literal('Booked'), Type.Literal('Pending')],
  { ref: 'OBEntryStatus1Code', description: '' },
)

export type OBEntryStatus1Code = Static<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = Type.Object(
  {
    ErrorCode: ErrorCodeSchema,
    Message: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
    }),
    Path: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 500,
          description:
            'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBError1', additionalProperties: false, description: '' },
)

export type OBError1 = Static<typeof OBError1Schema>

export const OBErrorResponse1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: Type.Array(OBError1Schema, { description: 'Gets or Sets Errors' }),
    Id: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
        }),
        Type.Null(),
      ]),
    ),
    Message: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  },
  {
    ref: 'OBErrorResponse1',
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export type OBErrorResponse1 = Static<typeof OBErrorResponse1Schema>

export const OBExternalPermissions1CodeSchema = Type.Union(
  [
    Type.Literal('ReadAccountsBasic'),
    Type.Literal('ReadAccountsDetail'),
    Type.Literal('ReadBalances'),
    Type.Literal('ReadBeneficiariesBasic'),
    Type.Literal('ReadBeneficiariesDetail'),
    Type.Literal('ReadDirectDebits'),
    Type.Literal('ReadOffers'),
    Type.Literal('ReadPAN'),
    Type.Literal('ReadParty'),
    Type.Literal('ReadPartyPSU'),
    Type.Literal('ReadProducts'),
    Type.Literal('ReadScheduledPaymentsBasic'),
    Type.Literal('ReadScheduledPaymentsDetail'),
    Type.Literal('ReadStandingOrdersBasic'),
    Type.Literal('ReadStandingOrdersDetail'),
    Type.Literal('ReadStatementsBasic'),
    Type.Literal('ReadStatementsDetail'),
    Type.Literal('ReadTransactionsBasic'),
    Type.Literal('ReadTransactionsCredits'),
    Type.Literal('ReadTransactionsDebits'),
    Type.Literal('ReadTransactionsDetail'),
  ],
  {
    ref: 'OBExternalPermissions1Code',
    description:
      'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
  },
)

export type OBExternalPermissions1Code = Static<typeof OBExternalPermissions1CodeSchema>

export const OBExternalRequestStatus1CodeSchema = Type.Union(
  [
    Type.Literal('Authorised'),
    Type.Literal('AwaitingAuthorisation'),
    Type.Literal('Rejected'),
    Type.Literal('Revoked'),
  ],
  {
    ref: 'OBExternalRequestStatus1Code',
    description: 'Specifies the status of consent resource in code form.',
  },
)

export type OBExternalRequestStatus1Code = Static<typeof OBExternalRequestStatus1CodeSchema>

export const OBExternalScheduleType1CodeSchema = Type.Union(
  [Type.Literal('Arrival'), Type.Literal('Execution')],
  { ref: 'OBExternalScheduleType1Code', description: '' },
)

export type OBExternalScheduleType1Code = Static<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  { ref: 'OBExternalStandingOrderStatus1Code', description: '' },
)

export type OBExternalStandingOrderStatus1Code = Static<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementType1CodeSchema = Type.Union(
  [
    Type.Literal('AccountClosure'),
    Type.Literal('AccountOpening'),
    Type.Literal('Annual'),
    Type.Literal('Interim'),
    Type.Literal('RegularPeriodic'),
  ],
  { ref: 'OBExternalStatementType1Code', description: '' },
)

export type OBExternalStatementType1Code = Static<typeof OBExternalStatementType1CodeSchema>

export const OBParty2Schema = Type.Object(
  {
    Name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Name by which a party is known and which is usually used to identify that party.',
        }),
        Type.Null(),
      ]),
    ),
    PartyId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    }),
  },
  { ref: 'OBParty2', additionalProperties: false, description: '' },
)

export type OBParty2 = Static<typeof OBParty2Schema>

export const OBReadDataAccount5Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Union([
        Type.Array(OBAccount6Schema, {
          description:
            'Unambiguous identification of the account to which credit and debit entries are made.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBReadDataAccount5', additionalProperties: false, description: '' },
)

export type OBReadDataAccount5 = Static<typeof OBReadDataAccount5Schema>

export const OBReadAccount5Schema = Type.Object(
  {
    Data: OBReadDataAccount5Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadAccount5', additionalProperties: false, description: '' },
)

export type OBReadAccount5 = Static<typeof OBReadAccount5Schema>

export const OBReadDataBalance1Schema = Type.Object(
  {
    Balance: Type.Array(OBCashBalance1Schema, {
      description: 'Set of elements used to define the balance details.',
    }),
  },
  { ref: 'OBReadDataBalance1', additionalProperties: false, description: '' },
)

export type OBReadDataBalance1 = Static<typeof OBReadDataBalance1Schema>

export const OBReadBalance1Schema = Type.Object(
  { Data: OBReadDataBalance1Schema, Links: LinksSchema, Meta: MetaSchema },
  { ref: 'OBReadBalance1', additionalProperties: false, description: '' },
)

export type OBReadBalance1 = Static<typeof OBReadBalance1Schema>

export const OBReadDataBeneficiary5Schema = Type.Object(
  {
    Beneficiary: Type.Optional(
      Type.Union([Type.Array(OBBeneficiary5Schema, { description: '' }), Type.Null()]),
    ),
  },
  { ref: 'OBReadDataBeneficiary5', additionalProperties: false, description: '' },
)

export type OBReadDataBeneficiary5 = Static<typeof OBReadDataBeneficiary5Schema>

export const OBReadBeneficiary5Schema = Type.Object(
  {
    Data: OBReadDataBeneficiary5Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadBeneficiary5', additionalProperties: false, description: '' },
)

export type OBReadBeneficiary5 = Static<typeof OBReadBeneficiary5Schema>

export const OBReadData1Schema = Type.Object(
  {
    ExpirationDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    Permissions: Type.Array(OBExternalPermissions1CodeSchema, {
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    TransactionFromDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    TransactionToDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBReadData1', additionalProperties: false, description: '' },
)

export type OBReadData1 = Static<typeof OBReadData1Schema>

export const OBRisk2Schema = Type.Object(
  {},
  {
    ref: 'OBRisk2',
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  },
)

export type OBRisk2 = Static<typeof OBRisk2Schema>

export const OBReadConsent1Schema = Type.Object(
  { Data: OBReadData1Schema, Risk: OBRisk2Schema },
  { ref: 'OBReadConsent1', additionalProperties: false, description: '' },
)

export type OBReadConsent1 = Static<typeof OBReadConsent1Schema>

export const OBReadDataConsentResponse1Schema = Type.Object(
  {
    ConsentId: Type.String({
      description:
        'Unique identification as assigned to identify the account access consent resource.',
    }),
    CreationDateTime: Type.String({
      format: 'date-time',
      description:
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    ExpirationDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    Permissions: Type.Array(OBExternalPermissions1CodeSchema, {
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    Status: OBExternalRequestStatus1CodeSchema,
    StatusUpdateDateTime: Type.String({
      format: 'date-time',
      description:
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    TransactionFromDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    TransactionToDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBReadDataConsentResponse1', additionalProperties: false, description: '' },
)

export type OBReadDataConsentResponse1 = Static<typeof OBReadDataConsentResponse1Schema>

export const OBReadConsentResponse1Schema = Type.Object(
  {
    Data: OBReadDataConsentResponse1Schema,
    Links: LinksSchema,
    Meta: MetaSchema,
    Risk: OBRisk2Schema,
  },
  { ref: 'OBReadConsentResponse1', additionalProperties: false, description: '' },
)

export type OBReadConsentResponse1 = Static<typeof OBReadConsentResponse1Schema>

export const OBReadDataParty2Schema = Type.Object(
  { Party: Type.Optional(OBParty2Schema) },
  { ref: 'OBReadDataParty2', additionalProperties: false, description: '' },
)

export type OBReadDataParty2 = Static<typeof OBReadDataParty2Schema>

export const OBReadDataParty3Schema = Type.Object(
  {
    Party: Type.Optional(
      Type.Union([Type.Array(OBParty2Schema, { description: '' }), Type.Null()]),
    ),
  },
  { ref: 'OBReadDataParty3', additionalProperties: false, description: '' },
)

export type OBReadDataParty3 = Static<typeof OBReadDataParty3Schema>

export const OBScheduledPayment3Schema = Type.Object(
  {
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: Type.Optional(OBCashAccount5Schema),
    DebtorReference: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
        }),
        Type.Null(),
      ]),
    ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Reference: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        }),
        Type.Null(),
      ]),
    ),
    ScheduledPaymentDateTime: Type.String({
      format: 'date-time',
      description:
        'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    ScheduledPaymentId: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
        }),
        Type.Null(),
      ]),
    ),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { ref: 'OBScheduledPayment3', additionalProperties: false, description: '' },
)

export type OBScheduledPayment3 = Static<typeof OBScheduledPayment3Schema>

export const OBReadDataScheduledPayment3Schema = Type.Object(
  {
    ScheduledPayment: Type.Optional(
      Type.Union([Type.Array(OBScheduledPayment3Schema, { description: '' }), Type.Null()]),
    ),
  },
  { ref: 'OBReadDataScheduledPayment3', additionalProperties: false, description: '' },
)

export type OBReadDataScheduledPayment3 = Static<typeof OBReadDataScheduledPayment3Schema>

export const OBStandingOrder5Schema = Type.Object(
  {
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: Type.Optional(OBCashAccount5Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FinalPaymentDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FirstPaymentDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    Frequency: Type.String({
      pattern: '^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
      description:
        'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
    }),
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    LastPaymentDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    NextPaymentDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
    Reference: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        }),
        Type.Null(),
      ]),
    ),
    StandingOrderId: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
        }),
        Type.Null(),
      ]),
    ),
    StandingOrderStatusCode: Type.Optional(OBExternalStandingOrderStatus1CodeSchema),
  },
  { ref: 'OBStandingOrder5', additionalProperties: false, description: '' },
)

export type OBStandingOrder5 = Static<typeof OBStandingOrder5Schema>

export const OBReadDataStandingOrder5Schema = Type.Object(
  {
    StandingOrder: Type.Optional(
      Type.Union([Type.Array(OBStandingOrder5Schema, { description: '' }), Type.Null()]),
    ),
  },
  { ref: 'OBReadDataStandingOrder5', additionalProperties: false, description: '' },
)

export type OBReadDataStandingOrder5 = Static<typeof OBReadDataStandingOrder5Schema>

export const OBStatement2Schema = Type.Object(
  {
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreationDateTime: Type.String({
      format: 'date-time',
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    EndDateTime: Type.String({
      format: 'date-time',
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StartDateTime: Type.String({
      format: 'date-time',
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StatementId: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
        }),
        Type.Null(),
      ]),
    ),
    StatementReference: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description:
            'Unique reference for the statement. This reference may be optionally populated if available.',
        }),
        Type.Null(),
      ]),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  {
    ref: 'OBStatement2',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2 = Static<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = Type.Object(
  {
    Statement: Type.Optional(
      Type.Union([
        Type.Array(OBStatement2Schema, {
          description: 'Provides further details on a statement resource.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBReadDataStatement2', additionalProperties: false, description: '' },
)

export type OBReadDataStatement2 = Static<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = Type.Object(
  {
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    Type: OBBalanceType1CodeSchema,
  },
  {
    ref: 'OBTransactionCashBalance',
    additionalProperties: false,
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  },
)

export type OBTransactionCashBalance = Static<typeof OBTransactionCashBalanceSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description: 'Identification of the issuer of the proprietary bank transaction code.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ProprietaryBankTransactionCodeStructure1',
    additionalProperties: false,
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  },
)

export type ProprietaryBankTransactionCodeStructure1 = Static<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBTransaction6Schema = Type.Object(
  {
    AccountId: Type.String({
      minLength: 1,
      maxLength: 40,
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Balance: Type.Optional(OBTransactionCashBalanceSchema),
    BookingDateTime: Type.String({
      format: 'date-time',
      description:
        "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
    }),
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditorAccount: Type.Optional(OBCashAccount6Schema),
    DebtorAccount: Type.Optional(OBCashAccount6Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    Status: OBEntryStatus1CodeSchema,
    TransactionInformation: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 500,
          description:
            'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
        }),
        Type.Null(),
      ]),
    ),
    TransactionReference: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 210,
          description:
            'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
        }),
        Type.Null(),
      ]),
    ),
    ValueDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'OBTransaction6',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6 = Static<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = Type.Object(
  {
    Transaction: Type.Optional(
      Type.Union([
        Type.Array(OBTransaction6Schema, {
          description: 'Provides further details on an entry in the report.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OBReadDataTransaction6', additionalProperties: false, description: '' },
)

export type OBReadDataTransaction6 = Static<typeof OBReadDataTransaction6Schema>

export const OBReadParty2Schema = Type.Object(
  {
    Data: OBReadDataParty2Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty2', additionalProperties: false, description: '' },
)

export type OBReadParty2 = Static<typeof OBReadParty2Schema>

export const OBReadParty3Schema = Type.Object(
  {
    Data: OBReadDataParty3Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty3', additionalProperties: false, description: '' },
)

export type OBReadParty3 = Static<typeof OBReadParty3Schema>

export const OBReadScheduledPayment3Schema = Type.Object(
  {
    Data: OBReadDataScheduledPayment3Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadScheduledPayment3', additionalProperties: false, description: '' },
)

export type OBReadScheduledPayment3 = Static<typeof OBReadScheduledPayment3Schema>

export const OBReadStandingOrder6Schema = Type.Object(
  {
    Data: OBReadDataStandingOrder5Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStandingOrder6', additionalProperties: false, description: '' },
)

export type OBReadStandingOrder6 = Static<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = Type.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStatement2', additionalProperties: false, description: '' },
)

export type OBReadStatement2 = Static<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = Type.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadTransaction6', additionalProperties: false, description: '' },
)

export type OBReadTransaction6 = Static<typeof OBReadTransaction6Schema>

export const SandboxBeneficiarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Beneficiary name' }), Type.Null()]),
    ),
  },
  {
    ref: 'SandboxBeneficiary',
    additionalProperties: false,
    description: 'Beneficiary information',
  },
)

export type SandboxBeneficiary = Static<typeof SandboxBeneficiarySchema>

export const SandboxBankAccountInfoSchema = Type.Object(
  {
    accountSubType: Type.String({
      description: "Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)",
    }),
    accountType: Type.String({ description: "Account's type (Business, Personal)" }),
    alias: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 70, description: "Account's alias" }),
        Type.Null(),
      ]),
    ),
    availableBalance: Type.Optional(
      Type.Union([Type.Number({ description: "Account's available balance" }), Type.Null()]),
    ),
    currency: Type.String({ pattern: '^[A-Z]{3,3}$', description: 'Currency (EUR, USD ...)' }),
    description: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 35, description: "Account's description" }),
        Type.Null(),
      ]),
    ),
    iban: Type.String({ description: "Account's IBAN" }),
    ledgerBalance: Type.Optional(
      Type.Union([Type.Number({ description: "Account's ledger balance" }), Type.Null()]),
    ),
    openingDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: "Account's opening date" }),
        Type.Null(),
      ]),
    ),
    overdraftLimit: Type.Optional(
      Type.Union([Type.Number({ description: "Account's overdraft limit" }), Type.Null()]),
    ),
  },
  {
    ref: 'SandboxBankAccountInfo',
    additionalProperties: false,
    description: 'General account information',
  },
)

export type SandboxBankAccountInfo = Static<typeof SandboxBankAccountInfoSchema>

export const SandboxPartySchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ description: 'Party id' }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ description: 'Name' }), Type.Null()])),
  },
  { ref: 'SandboxParty', additionalProperties: false, description: 'Connected party information' },
)

export type SandboxParty = Static<typeof SandboxPartySchema>

export const SandboxScheduledPaymentSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
    description: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 35,
          description: "Scheduled payment's short description",
        }),
        Type.Null(),
      ]),
    ),
    executionDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: "Scheduled payment's execution date" }),
        Type.Null(),
      ]),
    ),
    senderReference: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 35, description: 'Debtor / Sender reference' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SandboxScheduledPayment',
    additionalProperties: false,
    description: 'Scheduled payment information',
  },
)

export type SandboxScheduledPayment = Static<typeof SandboxScheduledPaymentSchema>

export const SandboxStandingOrderSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Standing order amount' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Standing order short description' }), Type.Null()]),
    ),
    finalPaymentDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Standing order final collection date' }),
        Type.Null(),
      ]),
    ),
    firstPaymentDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Standing order first collection date' }),
        Type.Null(),
      ]),
    ),
    frequency: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Standing order frequency',
    }),
    lastPaymentDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Standing order last executed payment date',
        }),
        Type.Null(),
      ]),
    ),
    nextPaymentDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Standing order next collection date' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.String({ description: 'Standing order status (Active, Inactive)' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SandboxStandingOrder',
    additionalProperties: false,
    description: 'Standing order information',
  },
)

export type SandboxStandingOrder = Static<typeof SandboxStandingOrderSchema>

export const SandboxStatementSchema = Type.Object(
  {
    month: Type.Optional(Type.Integer({ description: 'Statement month' })),
    number: Type.Optional(
      Type.Union([Type.String({ description: 'Statement number' }), Type.Null()]),
    ),
    year: Type.Optional(Type.Integer({ description: 'Statement year' })),
  },
  { ref: 'SandboxStatement', additionalProperties: false, description: 'Statement information' },
)

export type SandboxStatement = Static<typeof SandboxStatementSchema>

export const SandboxTransactionSchema = Type.Object(
  {
    accountingBalance: Type.Optional(Type.Number({ description: 'Balance' })),
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
    bookingDateTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Booking date time' }),
    ),
    creditDebit: Type.Optional(
      Type.Union([Type.String({ description: 'Credit / Debit indicator' }), Type.Null()]),
    ),
    currency: Type.Optional(
      Type.Union([Type.String({ description: 'Currency (EUR, USD ...)' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description' }), Type.Null()]),
    ),
    reference: Type.Optional(
      Type.Union([Type.String({ description: 'Transaction reference' }), Type.Null()]),
    ),
    relatedAccount: Type.Optional(
      Type.Union([Type.String({ description: 'Related account' }), Type.Null()]),
    ),
    relatedName: Type.Optional(
      Type.Union([Type.String({ description: 'Related account' }), Type.Null()]),
    ),
    transactionCode: Type.Optional(
      Type.Union([Type.String({ description: 'Transaction code' }), Type.Null()]),
    ),
    valueDateTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', description: 'Valeur' }), Type.Null()]),
    ),
  },
  {
    ref: 'SandboxTransaction',
    additionalProperties: false,
    description: 'Transaction information',
  },
)

export type SandboxTransaction = Static<typeof SandboxTransactionSchema>

export const SandboxBankAccountSchema = Type.Object(
  {
    beneficiaries: Type.Optional(
      Type.Union([
        Type.Array(SandboxBeneficiarySchema, { description: "List of account's beneficiaries" }),
        Type.Null(),
      ]),
    ),
    info: Type.Optional(SandboxBankAccountInfoSchema),
    party: Type.Optional(SandboxPartySchema),
    scheduledPayments: Type.Optional(
      Type.Union([
        Type.Array(SandboxScheduledPaymentSchema, {
          description: "List of account's scheduled payments",
        }),
        Type.Null(),
      ]),
    ),
    standingOrders: Type.Optional(
      Type.Union([
        Type.Array(SandboxStandingOrderSchema, {
          description: "List of account's standing orders",
        }),
        Type.Null(),
      ]),
    ),
    statements: Type.Optional(
      Type.Union([
        Type.Array(SandboxStatementSchema, { description: "List of account's statements" }),
        Type.Null(),
      ]),
    ),
    transactions: Type.Optional(
      Type.Union([
        Type.Array(SandboxTransactionSchema, { description: "List of account's transactions" }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SandboxBankAccount', additionalProperties: false, description: 'Sandbox bank account' },
)

export type SandboxBankAccount = Static<typeof SandboxBankAccountSchema>

export const SandboxCardInfoSchema = Type.Object(
  {
    availableBalance: Type.Optional(
      Type.Union([Type.Number({ description: 'Available balance' }), Type.Null()]),
    ),
    creditLimit: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Credit limit ( applicable to credit cards )' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description' }), Type.Null()]),
    ),
    expiration: Type.String({
      minLength: 1,
      maxLength: 7,
      description: 'Expiration date (05/2022)',
    }),
    holderName: Type.String({ description: 'Holder name' }),
    ledgerBalance: Type.Optional(
      Type.Union([Type.Number({ description: 'Ledger balance' }), Type.Null()]),
    ),
    number: Type.String({ minLength: 1, maxLength: 16, description: 'Card number' }),
    subType: Type.Optional(Type.Union([Type.String({ description: 'Sub type' }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String({ description: 'Type' }), Type.Null()])),
  },
  { ref: 'SandboxCardInfo', additionalProperties: false, description: 'Sandbox card information' },
)

export type SandboxCardInfo = Static<typeof SandboxCardInfoSchema>

export const SandboxCardSchema = Type.Object(
  {
    info: Type.Optional(SandboxCardInfoSchema),
    party: Type.Optional(SandboxPartySchema),
    statements: Type.Optional(
      Type.Union([
        Type.Array(SandboxStatementSchema, { description: 'Card statements' }),
        Type.Null(),
      ]),
    ),
    transactions: Type.Optional(
      Type.Union([
        Type.Array(SandboxTransactionSchema, { description: 'Card transactions' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SandboxCard', additionalProperties: false, description: 'Sandbox card' },
)

export type SandboxCard = Static<typeof SandboxCardSchema>

export const SandboxRetryCacheEntrySchema = Type.Object(
  {
    cacheKey: Type.Optional(Type.Union([Type.String({ description: 'Cache key' }), Type.Null()])),
    count: Type.Optional(Type.Integer({ description: 'Number of retries ( up to 4 )' })),
    expirationTimestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration timestamp of the entry' }),
    ),
  },
  {
    ref: 'SandboxRetryCacheEntry',
    additionalProperties: false,
    description: 'Keeps the number of calls without x-fapi-customer-ip-address header present',
  },
)

export type SandboxRetryCacheEntry = Static<typeof SandboxRetryCacheEntrySchema>

export const SandboxUserSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Union([
        Type.Array(SandboxBankAccountSchema, { description: 'List of accounts' }),
        Type.Null(),
      ]),
    ),
    cards: Type.Optional(
      Type.Union([Type.Array(SandboxCardSchema, { description: 'List of cards' }), Type.Null()]),
    ),
    retryCacheEntries: Type.Optional(
      Type.Union([
        Type.Array(SandboxRetryCacheEntrySchema, { description: 'Retry cache entries' }),
        Type.Null(),
      ]),
    ),
    userId: Type.Optional(
      Type.Union([Type.String({ description: 'Connected user id' }), Type.Null()]),
    ),
  },
  { ref: 'SandboxUser', additionalProperties: false, description: 'User data' },
)

export type SandboxUser = Static<typeof SandboxUserSchema>

export const SandboxSchema = Type.Object(
  {
    sandboxId: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Sandbox id' }),
    users: Type.Optional(
      Type.Union([Type.Array(SandboxUserSchema, { description: 'List of users' }), Type.Null()]),
    ),
  },
  { ref: 'Sandbox', additionalProperties: false, description: 'Sandbox model' },
)

export type Sandbox = Static<typeof SandboxSchema>

export const SandboxRequestSchema = Type.Object(
  { sandboxId: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', description: 'Sandbox Id' }) },
  {
    ref: 'SandboxRequest',
    additionalProperties: false,
    description: 'Request to create a new sandbox',
  },
)

export type SandboxRequest = Static<typeof SandboxRequestSchema>

export const AuthorizationCodeTokenSecurityScheme = {
  description: 'OAuth2 Authorization Code Flow',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://my.nbg.gr/identity/connect/authorize',
      scopes: {
        'accounts offline_access': 'Production Scope',
        'sandbox-uk-account-info-api-v1 offline_access': 'Sandbox Scope',
      },
      tokenUrl: 'https://my.nbg.gr/identity/connect/token',
    },
  },
  type: 'oauth2',
}
export const ClientCredentialsTokenSecurityScheme = {
  description: 'OAuth2 Client Credentials Flow',
  flows: {
    clientCredentials: {
      scopes: { accounts: 'Production Scope', 'sandbox-uk-account-info-api-v1': 'Sandbox Scope' },
      tokenUrl: 'https://my.nbg.gr/identity/connect/token',
    },
  },
  type: 'oauth2',
}
export const ClientIdSecurityScheme = {
  description: "Application's Id",
  in: 'header',
  name: 'Client-Id',
  type: 'apiKey',
}
