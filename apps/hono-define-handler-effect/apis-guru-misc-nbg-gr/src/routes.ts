import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorCodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
})

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({ errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['errorMessage'].includes(key))),
)

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    First: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
    Last: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
    Next: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
    Prev: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: '' })),
    Self: Schema.String.annotate({ description: '' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['First', 'Last', 'Next', 'Prev', 'Self'].includes(key)),
    ),
  )
  .annotate({ description: 'Links relevant to the payload' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.StructWithRest(
  Schema.Struct({
    FirstAvailableDateTime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    LastAvailableDateTime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    TotalPages: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['FirstAvailableDateTime', 'LastAvailableDateTime', 'TotalPages'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Meta Data relevant to the payload' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const OBCashAccount5Schema = Schema.StructWithRest(
  Schema.Struct({
    Identification: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ),
      ).annotate({
        description:
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
      }),
    ),
    SchemeName: Schema.String.annotate({
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
      jsonSchemaExamples: [
        '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
      ],
    }),
    SecondaryIdentification: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 34, {
            expected: 'a string of at most 34 characters',
          }),
        ),
      ).annotate({
        description:
          'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Identification', 'Name', 'SchemeName', 'SecondaryIdentification'].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBCashAccount5 = Schema.Schema.Type<typeof OBCashAccount5Schema>

export const OBExternalAccountSubType1CodeSchema = Schema.Literals([
  'ChargeCard',
  'CreditCard',
  'CurrentAccount',
  'EMoney',
  'Loan',
  'Mortgage',
  'PrePaidCard',
  'Savings',
]).annotate({ description: '' })

export type OBExternalAccountSubType1Code = Schema.Schema.Type<
  typeof OBExternalAccountSubType1CodeSchema
>

export const OBExternalAccountType1CodeSchema = Schema.Literals(['Business', 'Personal']).annotate({
  description: '',
})

export type OBExternalAccountType1Code = Schema.Schema.Type<typeof OBExternalAccountType1CodeSchema>

export const OBBranchAndFinancialInstitutionIdentification5Schema = Schema.StructWithRest(
  Schema.Struct({
    Identification: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Unique and unambiguous identification of the servicing institution.',
    }),
    SchemeName: Schema.String.annotate({
      description:
        'Name of the identification scheme, in a coded form as published in an external list.',
      jsonSchemaExamples: ['[ "UK.OBIE.BICFI" ]'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Identification', 'SchemeName'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBBranchAndFinancialInstitutionIdentification5 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification5Schema
>

export const OBAccount6Schema = Schema.StructWithRest(
  Schema.Struct({
    Account: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBCashAccount5Schema)).annotate({
        description: 'Provides the details to identify an account.',
      }),
    ),
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description:
        'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
    }),
    Description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({ description: 'Specifies the description of the account type.' }),
    ),
    Nickname: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ),
      ).annotate({
        description:
          'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
      }),
    ),
    OpeningDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
    Servicer: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification5Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Account',
          'AccountId',
          'AccountSubType',
          'AccountType',
          'Currency',
          'Description',
          'Nickname',
          'OpeningDate',
          'Servicer',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })

export type OBAccount6 = Schema.Schema.Type<typeof OBAccount6Schema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: Schema.String.check(Schema.isPattern(/^\d{1,13}$|^\d{1,13}[\.,]\d{1,5}$/)).annotate({
      description:
        'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    }),
    Currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description:
        'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'Currency'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBActiveOrHistoricCurrencyAndAmount = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBBalanceType1CodeSchema = Schema.Literals([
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
]).annotate({ description: '' })

export type OBBalanceType1Code = Schema.Schema.Type<typeof OBBalanceType1CodeSchema>

export const OBBeneficiaryType1CodeSchema = Schema.Literals(['Trusted', 'Ordinary']).annotate({
  description: 'Specifies the Beneficiary Type.',
})

export type OBBeneficiaryType1Code = Schema.Schema.Type<typeof OBBeneficiaryType1CodeSchema>

export const OBBeneficiary5Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    ),
    BeneficiaryType: Schema.optionalKey(OBBeneficiaryType1CodeSchema),
    CreditorAccount: Schema.optionalKey(OBCashAccount5Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['AccountId', 'BeneficiaryType', 'CreditorAccount'].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBBeneficiary5 = Schema.Schema.Type<typeof OBBeneficiary5Schema>

export const OBCashAccount6Schema = Schema.StructWithRest(
  Schema.Struct({
    Identification: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ).annotate({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ),
      ).annotate({
        description:
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
      }),
    ),
    SchemeName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Name of the identification scheme, in a coded form as published in an external list.',
        jsonSchemaExamples: [
          '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Identification', 'Name', 'SchemeName'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  })

export type OBCashAccount6 = Schema.Schema.Type<typeof OBCashAccount6Schema>

export const OBCreditDebitCodeSchema = Schema.Literals(['Credit', 'Debit']).annotate({
  description: '',
})

export type OBCreditDebitCode = Schema.Schema.Type<typeof OBCreditDebitCodeSchema>

export const OBExternalLimitType1CodeSchema = Schema.Literals([
  'Available',
  'Credit',
  'Emergency',
  'Pre-Agreed',
  'Temporary',
]).annotate({ description: '' })

export type OBExternalLimitType1Code = Schema.Schema.Type<typeof OBExternalLimitType1CodeSchema>

export const OBCreditLine1Schema = Schema.StructWithRest(
  Schema.Struct({
    Amount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
    Included: Schema.Boolean.annotate({
      description:
        'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
    }),
    Type: Schema.optionalKey(OBExternalLimitType1CodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'Included', 'Type'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBCreditLine1 = Schema.Schema.Type<typeof OBCreditLine1Schema>

export const OBCashBalance1Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditLine: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBCreditLine1Schema)).annotate({
        description: 'Set of elements used to provide details on the credit line.',
      }),
    ),
    DateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    Type: OBBalanceType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['AccountId', 'Amount', 'CreditDebitIndicator', 'CreditLine', 'DateTime', 'Type'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Set of elements used to define the balance details.' })

export type OBCashBalance1 = Schema.Schema.Type<typeof OBCashBalance1Schema>

export const OBEntryStatus1CodeSchema = Schema.Literals(['Booked', 'Pending']).annotate({
  description: '',
})

export type OBEntryStatus1Code = Schema.Schema.Type<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = Schema.StructWithRest(
  Schema.Struct({
    ErrorCode: ErrorCodeSchema,
    Message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
    }),
    Path: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ).annotate({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ErrorCode', 'Message', 'Path'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBError1 = Schema.Schema.Type<typeof OBError1Schema>

export const OBErrorResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: Schema.Array(OBError1Schema).annotate({ description: 'Gets or Sets Errors' }),
    Id: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Errors', 'Id', 'Message'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1 = Schema.Schema.Type<typeof OBErrorResponse1Schema>

export const OBExternalPermissions1CodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
})

export type OBExternalPermissions1Code = Schema.Schema.Type<typeof OBExternalPermissions1CodeSchema>

export const OBExternalRequestStatus1CodeSchema = Schema.Literals([
  'Authorised',
  'AwaitingAuthorisation',
  'Rejected',
  'Revoked',
]).annotate({ description: 'Specifies the status of consent resource in code form.' })

export type OBExternalRequestStatus1Code = Schema.Schema.Type<
  typeof OBExternalRequestStatus1CodeSchema
>

export const OBExternalScheduleType1CodeSchema = Schema.Literals(['Arrival', 'Execution']).annotate(
  { description: '' },
)

export type OBExternalScheduleType1Code = Schema.Schema.Type<
  typeof OBExternalScheduleType1CodeSchema
>

export const OBExternalStandingOrderStatus1CodeSchema = Schema.Literals([
  'Active',
  'Inactive',
]).annotate({ description: '' })

export type OBExternalStandingOrderStatus1Code = Schema.Schema.Type<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementType1CodeSchema = Schema.Literals([
  'AccountClosure',
  'AccountOpening',
  'Annual',
  'Interim',
  'RegularPeriodic',
]).annotate({ description: '' })

export type OBExternalStatementType1Code = Schema.Schema.Type<
  typeof OBExternalStatementType1CodeSchema
>

export const OBParty2Schema = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ),
      ).annotate({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      }),
    ),
    PartyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Name', 'PartyId'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBParty2 = Schema.Schema.Type<typeof OBParty2Schema>

export const OBReadDataAccount5Schema = Schema.StructWithRest(
  Schema.Struct({
    Account: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBAccount6Schema)).annotate({
        description:
          'Unambiguous identification of the account to which credit and debit entries are made.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Account'].includes(key))))
  .annotate({ description: '' })

export type OBReadDataAccount5 = Schema.Schema.Type<typeof OBReadDataAccount5Schema>

export const OBReadAccount5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataAccount5Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadAccount5 = Schema.Schema.Type<typeof OBReadAccount5Schema>

export const OBReadDataBalance1Schema = Schema.StructWithRest(
  Schema.Struct({
    Balance: Schema.Array(OBCashBalance1Schema).annotate({
      description: 'Set of elements used to define the balance details.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Balance'].includes(key))))
  .annotate({ description: '' })

export type OBReadDataBalance1 = Schema.Schema.Type<typeof OBReadDataBalance1Schema>

export const OBReadBalance1Schema = Schema.StructWithRest(
  Schema.Struct({ Data: OBReadDataBalance1Schema, Links: LinksSchema, Meta: MetaSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadBalance1 = Schema.Schema.Type<typeof OBReadBalance1Schema>

export const OBReadDataBeneficiary5Schema = Schema.StructWithRest(
  Schema.Struct({
    Beneficiary: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBBeneficiary5Schema)).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Beneficiary'].includes(key))),
  )
  .annotate({ description: '' })

export type OBReadDataBeneficiary5 = Schema.Schema.Type<typeof OBReadDataBeneficiary5Schema>

export const OBReadBeneficiary5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataBeneficiary5Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadBeneficiary5 = Schema.Schema.Type<typeof OBReadBeneficiary5Schema>

export const OBReadData1Schema = Schema.StructWithRest(
  Schema.Struct({
    ExpirationDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
    Permissions: Schema.Array(OBExternalPermissions1CodeSchema).annotate({
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    TransactionFromDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
    TransactionToDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ExpirationDateTime',
          'Permissions',
          'TransactionFromDateTime',
          'TransactionToDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBReadData1 = Schema.Schema.Type<typeof OBReadData1Schema>

export const OBRisk2Schema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  })

export type OBRisk2 = Schema.Schema.Type<typeof OBRisk2Schema>

export const OBReadConsent1Schema = Schema.StructWithRest(
  Schema.Struct({ Data: OBReadData1Schema, Risk: OBRisk2Schema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
  )
  .annotate({ description: '' })

export type OBReadConsent1 = Schema.Schema.Type<typeof OBReadConsent1Schema>

export const OBReadDataConsentResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    ConsentId: Schema.String.annotate({
      description:
        'Unique identification as assigned to identify the account access consent resource.',
    }),
    CreationDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    ExpirationDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
    Permissions: Schema.Array(OBExternalPermissions1CodeSchema).annotate({
      description:
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    }),
    Status: OBExternalRequestStatus1CodeSchema,
    StatusUpdateDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    }),
    TransactionFromDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
    TransactionToDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'ConsentId',
          'CreationDateTime',
          'ExpirationDateTime',
          'Permissions',
          'Status',
          'StatusUpdateDateTime',
          'TransactionFromDateTime',
          'TransactionToDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBReadDataConsentResponse1 = Schema.Schema.Type<typeof OBReadDataConsentResponse1Schema>

export const OBReadConsentResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataConsentResponse1Schema,
    Links: LinksSchema,
    Meta: MetaSchema,
    Risk: OBRisk2Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadConsentResponse1 = Schema.Schema.Type<typeof OBReadConsentResponse1Schema>

export const OBReadDataParty2Schema = Schema.StructWithRest(
  Schema.Struct({ Party: Schema.optionalKey(OBParty2Schema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Party'].includes(key))))
  .annotate({ description: '' })

export type OBReadDataParty2 = Schema.Schema.Type<typeof OBReadDataParty2Schema>

export const OBReadDataParty3Schema = Schema.StructWithRest(
  Schema.Struct({
    Party: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBParty2Schema)).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['Party'].includes(key))))
  .annotate({ description: '' })

export type OBReadDataParty3 = Schema.Schema.Type<typeof OBReadDataParty3Schema>

export const OBScheduledPayment3Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: Schema.optionalKey(OBCashAccount5Schema),
    DebtorReference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description:
          'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
      }),
    ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Reference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description:
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
      }),
    ),
    ScheduledPaymentDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    ScheduledPaymentId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({
        description:
          'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
      }),
    ),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'CreditorAccount',
          'DebtorReference',
          'InstructedAmount',
          'Reference',
          'ScheduledPaymentDateTime',
          'ScheduledPaymentId',
          'ScheduledType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBScheduledPayment3 = Schema.Schema.Type<typeof OBScheduledPayment3Schema>

export const OBReadDataScheduledPayment3Schema = Schema.StructWithRest(
  Schema.Struct({
    ScheduledPayment: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBScheduledPayment3Schema)).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ScheduledPayment'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadDataScheduledPayment3 = Schema.Schema.Type<
  typeof OBReadDataScheduledPayment3Schema
>

export const OBStandingOrder5Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreditorAccount: Schema.optionalKey(OBCashAccount5Schema),
    FinalPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
    FinalPaymentDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    FirstPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
    FirstPaymentDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    Frequency: Schema.String.check(
      Schema.isPattern(/^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$/),
    ).annotate({
      description:
        'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
    }),
    LastPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
    LastPaymentDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    NextPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmountSchema),
    NextPaymentDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
    Reference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description:
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
      }),
    ),
    StandingOrderId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({
        description:
          'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
      }),
    ),
    StandingOrderStatusCode: Schema.optionalKey(OBExternalStandingOrderStatus1CodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'CreditorAccount',
          'FinalPaymentAmount',
          'FinalPaymentDateTime',
          'FirstPaymentAmount',
          'FirstPaymentDateTime',
          'Frequency',
          'LastPaymentAmount',
          'LastPaymentDateTime',
          'NextPaymentAmount',
          'NextPaymentDateTime',
          'Reference',
          'StandingOrderId',
          'StandingOrderStatusCode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: '' })

export type OBStandingOrder5 = Schema.Schema.Type<typeof OBStandingOrder5Schema>

export const OBReadDataStandingOrder5Schema = Schema.StructWithRest(
  Schema.Struct({
    StandingOrder: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBStandingOrder5Schema)).annotate({ description: '' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['StandingOrder'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadDataStandingOrder5 = Schema.Schema.Type<typeof OBReadDataStandingOrder5Schema>

export const OBStatement2Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    CreationDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    EndDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StartDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    }),
    StatementId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ),
      ).annotate({
        description:
          'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
      }),
    ),
    StatementReference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description:
          'Unique reference for the statement. This reference may be optionally populated if available.',
      }),
    ),
    Type: OBExternalStatementType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'CreationDateTime',
          'EndDateTime',
          'StartDateTime',
          'StatementId',
          'StatementReference',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on a statement resource.' })

export type OBStatement2 = Schema.Schema.Type<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = Schema.StructWithRest(
  Schema.Struct({
    Statement: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBStatement2Schema)).annotate({
        description: 'Provides further details on a statement resource.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Statement'].includes(key))),
  )
  .annotate({ description: '' })

export type OBReadDataStatement2 = Schema.Schema.Type<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    Type: OBBalanceType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'CreditDebitIndicator', 'Type'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  })

export type OBTransactionCashBalance = Schema.Schema.Type<typeof OBTransactionCashBalanceSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Issuer'].includes(key)),
    ),
  )
  .annotate({
    description: 'Set of elements to fully identify a proprietary bank transaction code.',
  })

export type ProprietaryBankTransactionCodeStructure1 = Schema.Schema.Type<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Balance: Schema.optionalKey(OBTransactionCashBalanceSchema),
    BookingDateTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
    }),
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditorAccount: Schema.optionalKey(OBCashAccount6Schema),
    DebtorAccount: Schema.optionalKey(OBCashAccount6Schema),
    ProprietaryBankTransactionCode: Schema.optionalKey(
      ProprietaryBankTransactionCodeStructure1Schema,
    ),
    Status: OBEntryStatus1CodeSchema,
    TransactionInformation: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ).annotate({
        description:
          'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
      }),
    ),
    TransactionReference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 210, {
            expected: 'a string of at most 210 characters',
          }),
        ),
      ).annotate({
        description:
          'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
      }),
    ),
    ValueDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'Amount',
          'Balance',
          'BookingDateTime',
          'CreditDebitIndicator',
          'CreditorAccount',
          'DebtorAccount',
          'ProprietaryBankTransactionCode',
          'Status',
          'TransactionInformation',
          'TransactionReference',
          'ValueDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on an entry in the report.' })

export type OBTransaction6 = Schema.Schema.Type<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({
    Transaction: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OBTransaction6Schema)).annotate({
        description: 'Provides further details on an entry in the report.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['Transaction'].includes(key))),
  )
  .annotate({ description: '' })

export type OBReadDataTransaction6 = Schema.Schema.Type<typeof OBReadDataTransaction6Schema>

export const OBReadParty2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataParty2Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadParty2 = Schema.Schema.Type<typeof OBReadParty2Schema>

export const OBReadParty3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataParty3Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadParty3 = Schema.Schema.Type<typeof OBReadParty3Schema>

export const OBReadScheduledPayment3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataScheduledPayment3Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadScheduledPayment3 = Schema.Schema.Type<typeof OBReadScheduledPayment3Schema>

export const OBReadStandingOrder6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataStandingOrder5Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadStandingOrder6 = Schema.Schema.Type<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataStatement2Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadStatement2 = Schema.Schema.Type<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataTransaction6Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
    ),
  )
  .annotate({ description: '' })

export type OBReadTransaction6 = Schema.Schema.Type<typeof OBReadTransaction6Schema>

export const SandboxBeneficiarySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Beneficiary name' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ description: 'Beneficiary information' })

export type SandboxBeneficiary = Schema.Schema.Type<typeof SandboxBeneficiarySchema>

export const SandboxBankAccountInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accountSubType: Schema.String.annotate({
      description: "Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)",
    }),
    accountType: Schema.String.annotate({ description: "Account's type (Business, Personal)" }),
    alias: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 70, {
            expected: 'a string of at most 70 characters',
          }),
        ),
      ).annotate({ description: "Account's alias" }),
    ),
    availableBalance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: "Account's available balance" }),
    ),
    currency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency (EUR, USD ...)',
    }),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({ description: "Account's description" }),
    ),
    iban: Schema.String.annotate({ description: "Account's IBAN" }),
    ledgerBalance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: "Account's ledger balance" }),
    ),
    openingDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: "Account's opening date" }),
    ),
    overdraftLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: "Account's overdraft limit" }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountSubType',
          'accountType',
          'alias',
          'availableBalance',
          'currency',
          'description',
          'iban',
          'ledgerBalance',
          'openingDate',
          'overdraftLimit',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'General account information' })

export type SandboxBankAccountInfo = Schema.Schema.Type<typeof SandboxBankAccountInfoSchema>

export const SandboxPartySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Party id' })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Name' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'Connected party information' })

export type SandboxParty = Schema.Schema.Type<typeof SandboxPartySchema>

export const SandboxScheduledPaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({ description: "Scheduled payment's short description" }),
    ),
    executionDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: "Scheduled payment's execution date" }),
    ),
    senderReference: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 35, {
            expected: 'a string of at most 35 characters',
          }),
        ),
      ).annotate({ description: 'Debtor / Sender reference' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'description', 'executionDate', 'senderReference'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Scheduled payment information' })

export type SandboxScheduledPayment = Schema.Schema.Type<typeof SandboxScheduledPaymentSchema>

export const SandboxStandingOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Standing order amount' })),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Standing order short description' }),
    ),
    finalPaymentDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Standing order final collection date' }),
    ),
    firstPaymentDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Standing order first collection date' }),
    ),
    frequency: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Standing order frequency' }),
    lastPaymentDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Standing order last executed payment date' }),
    ),
    nextPaymentDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Standing order next collection date' }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Standing order status (Active, Inactive)',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'amount',
          'description',
          'finalPaymentDate',
          'firstPaymentDate',
          'frequency',
          'lastPaymentDate',
          'nextPaymentDate',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Standing order information' })

export type SandboxStandingOrder = Schema.Schema.Type<typeof SandboxStandingOrderSchema>

export const SandboxStatementSchema = Schema.StructWithRest(
  Schema.Struct({
    month: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Statement month' }),
    ),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Statement number' }),
    ),
    year: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Statement year' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['month', 'number', 'year'].includes(key)),
    ),
  )
  .annotate({ description: 'Statement information' })

export type SandboxStatement = Schema.Schema.Type<typeof SandboxStatementSchema>

export const SandboxTransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    accountingBalance: Schema.optionalKey(Schema.Number.annotate({ description: 'Balance' })),
    amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
    bookingDateTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Booking date time' }),
    ),
    creditDebit: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Credit / Debit indicator' }),
    ),
    currency: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Currency (EUR, USD ...)' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description' }),
    ),
    reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Transaction reference' }),
    ),
    relatedAccount: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Related account' }),
    ),
    relatedName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Related account' }),
    ),
    transactionCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Transaction code' }),
    ),
    valueDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Valeur' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountingBalance',
          'amount',
          'bookingDateTime',
          'creditDebit',
          'currency',
          'description',
          'reference',
          'relatedAccount',
          'relatedName',
          'transactionCode',
          'valueDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Transaction information' })

export type SandboxTransaction = Schema.Schema.Type<typeof SandboxTransactionSchema>

export const SandboxBankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    beneficiaries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxBeneficiarySchema)).annotate({
        description: "List of account's beneficiaries",
      }),
    ),
    info: Schema.optionalKey(SandboxBankAccountInfoSchema),
    party: Schema.optionalKey(SandboxPartySchema),
    scheduledPayments: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxScheduledPaymentSchema)).annotate({
        description: "List of account's scheduled payments",
      }),
    ),
    standingOrders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxStandingOrderSchema)).annotate({
        description: "List of account's standing orders",
      }),
    ),
    statements: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxStatementSchema)).annotate({
        description: "List of account's statements",
      }),
    ),
    transactions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxTransactionSchema)).annotate({
        description: "List of account's transactions",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'beneficiaries',
          'info',
          'party',
          'scheduledPayments',
          'standingOrders',
          'statements',
          'transactions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Sandbox bank account' })

export type SandboxBankAccount = Schema.Schema.Type<typeof SandboxBankAccountSchema>

export const SandboxCardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    availableBalance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Available balance' }),
    ),
    creditLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Credit limit ( applicable to credit cards )',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description' }),
    ),
    expiration: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 7, {
        expected: 'a string of at most 7 characters',
      }),
    ).annotate({ description: 'Expiration date (05/2022)' }),
    holderName: Schema.String.annotate({ description: 'Holder name' }),
    ledgerBalance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Ledger balance' }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({ description: 'Card number' }),
    subType: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Sub type' })),
    type: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Type' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'availableBalance',
          'creditLimit',
          'description',
          'expiration',
          'holderName',
          'ledgerBalance',
          'number',
          'subType',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Sandbox card information' })

export type SandboxCardInfo = Schema.Schema.Type<typeof SandboxCardInfoSchema>

export const SandboxCardSchema = Schema.StructWithRest(
  Schema.Struct({
    info: Schema.optionalKey(SandboxCardInfoSchema),
    party: Schema.optionalKey(SandboxPartySchema),
    statements: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxStatementSchema)).annotate({
        description: 'Card statements',
      }),
    ),
    transactions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxTransactionSchema)).annotate({
        description: 'Card transactions',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['info', 'party', 'statements', 'transactions'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Sandbox card' })

export type SandboxCard = Schema.Schema.Type<typeof SandboxCardSchema>

export const SandboxRetryCacheEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    cacheKey: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Cache key' }),
    ),
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of retries ( up to 4 )',
      }),
    ),
    expirationTimestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration timestamp of the entry' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cacheKey', 'count', 'expirationTimestamp'].includes(key)),
    ),
  )
  .annotate({
    description: 'Keeps the number of calls without x-fapi-customer-ip-address header present',
  })

export type SandboxRetryCacheEntry = Schema.Schema.Type<typeof SandboxRetryCacheEntrySchema>

export const SandboxUserSchema = Schema.StructWithRest(
  Schema.Struct({
    accounts: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxBankAccountSchema)).annotate({
        description: 'List of accounts',
      }),
    ),
    cards: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxCardSchema)).annotate({ description: 'List of cards' }),
    ),
    retryCacheEntries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxRetryCacheEntrySchema)).annotate({
        description: 'Retry cache entries',
      }),
    ),
    userId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Connected user id' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accounts', 'cards', 'retryCacheEntries', 'userId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'User data' })

export type SandboxUser = Schema.Schema.Type<typeof SandboxUserSchema>

export const SandboxSchema = Schema.StructWithRest(
  Schema.Struct({
    sandboxId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
      description: 'Sandbox id',
    }),
    users: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SandboxUserSchema)).annotate({ description: 'List of users' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['sandboxId', 'users'].includes(key)),
    ),
  )
  .annotate({ description: 'Sandbox model' })

export type Sandbox = Schema.Schema.Type<typeof SandboxSchema>

export const SandboxRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    sandboxId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
      description: 'Sandbox Id',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['sandboxId'].includes(key))),
  )
  .annotate({ description: 'Request to create a new sandbox' })

export type SandboxRequest = Schema.Schema.Type<typeof SandboxRequestSchema>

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

export const postAccountAccessConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(OBReadConsent1Schema),
  response: Schema.toStandardSchemaV1(OBReadConsentResponse1Schema),
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      consentId: Schema.NullOr(Schema.String).annotate({ description: 'ConsentId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadConsentResponse1Schema),
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      consentId: Schema.NullOr(Schema.String).annotate({ description: 'ConsentId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
})

export const getAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadAccount5Schema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadAccount5Schema),
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBalance1Schema),
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBeneficiary5Schema),
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty3Schema),
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty2Schema),
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema),
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStandingOrder6Schema),
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromStatementDateTime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
      ),
      toStatementDateTime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStatement2Schema),
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
      statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStatement2Schema),
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
      statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
      statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadTransaction6Schema),
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromBookingDateTime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
      ),
      toBookingDateTime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadTransaction6Schema),
})

export const getPartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(Schema.String),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
      'sandbox-id': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty2Schema),
})

export const putSandboxHandler = defineHandler({ json: Schema.toStandardSchemaV1(SandboxSchema) })

export const postSandboxHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SandboxRequestSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxSandboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const deleteSandboxSandboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
    }),
  ),
})
