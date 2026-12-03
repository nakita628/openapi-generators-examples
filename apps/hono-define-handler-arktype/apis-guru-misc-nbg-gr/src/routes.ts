import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorCodeSchema = type
  .enumerated(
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
  )
  .describe(
    'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
  )

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorResponseSchema = type({ 'errorMessage?': 'string | null', '+': 'reject' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const LinksSchema = type({
  'First?': type('string | null').describe(''),
  'Last?': type('string | null').describe(''),
  'Next?': type('string | null').describe(''),
  'Prev?': type('string | null').describe(''),
  Self: type('string').describe(''),
  '+': 'reject',
}).describe('Links relevant to the payload')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'FirstAvailableDateTime?': type('string | null').describe(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  'LastAvailableDateTime?': type('string | null').describe(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  'TotalPages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(''),
  '+': 'reject',
}).describe('Meta Data relevant to the payload')

export type Meta = typeof MetaSchema.infer

export const OBCashAccount5Schema = type({
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  'Name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters')),
  )
    .or('null')
    .describe(
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
    ),
  SchemeName: type('string').describe(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
  'SecondaryIdentification?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
  )
    .or('null')
    .describe(
      'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
    ),
  '+': 'reject',
}).describe('')

export type OBCashAccount5 = typeof OBCashAccount5Schema.infer

export const OBExternalAccountSubType1CodeSchema = type(
  "'ChargeCard' | 'CreditCard' | 'CurrentAccount' | 'EMoney' | 'Loan' | 'Mortgage' | 'PrePaidCard' | 'Savings'",
).describe('')

export type OBExternalAccountSubType1Code = typeof OBExternalAccountSubType1CodeSchema.infer

export const OBExternalAccountType1CodeSchema = type("'Business' | 'Personal'").describe('')

export type OBExternalAccountType1Code = typeof OBExternalAccountType1CodeSchema.infer

export const OBBranchAndFinancialInstitutionIdentification5Schema = type({
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique and unambiguous identification of the servicing institution.'),
  SchemeName: type('string').describe(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
  '+': 'reject',
}).describe('')

export type OBBranchAndFinancialInstitutionIdentification5 =
  typeof OBBranchAndFinancialInstitutionIdentification5Schema.infer

export const OBAccount6Schema = type({
  'Account?': type(type(OBCashAccount5Schema).array())
    .or('null')
    .describe('Provides the details to identify an account.'),
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe(
      'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
    ),
  'Description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe('Specifies the description of the account type.'),
  'Nickname?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters')),
  )
    .or('null')
    .describe(
      'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
    ),
  'OpeningDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  'Servicer?': OBBranchAndFinancialInstitutionIdentification5Schema,
  '+': 'reject',
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount6 = typeof OBAccount6Schema.infer

export const OBActiveOrHistoricCurrencyAndAmountSchema = type({
  Amount: type('string')
    .and(/^\d{1,13}$|^\d{1,13}[\.,]\d{1,5}$/)
    .describe(
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    ),
  Currency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe(
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    ),
  '+': 'reject',
}).describe('')

export type OBActiveOrHistoricCurrencyAndAmount =
  typeof OBActiveOrHistoricCurrencyAndAmountSchema.infer

export const OBBalanceType1CodeSchema = type(
  "'ClosingAvailable' | 'ClosingBooked' | 'ClosingCleared' | 'Expected' | 'ForwardAvailable' | 'Information' | 'InterimAvailable' | 'InterimBooked' | 'InterimCleared' | 'OpeningAvailable' | 'OpeningBooked' | 'OpeningCleared' | 'PreviouslyClosedBooked'",
).describe('')

export type OBBalanceType1Code = typeof OBBalanceType1CodeSchema.infer

export const OBBeneficiaryType1CodeSchema = type("'Trusted' | 'Ordinary'").describe(
  'Specifies the Beneficiary Type.',
)

export type OBBeneficiaryType1Code = typeof OBBeneficiaryType1CodeSchema.infer

export const OBBeneficiary5Schema = type({
  'AccountId?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
  )
    .or('null')
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  'BeneficiaryType?': OBBeneficiaryType1CodeSchema,
  'CreditorAccount?': OBCashAccount5Schema,
  '+': 'reject',
}).describe('')

export type OBBeneficiary5 = typeof OBBeneficiary5Schema.infer

export const OBCashAccount6Schema = type({
  'Identification?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  )
    .or('null')
    .describe(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  'Name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters')),
  )
    .or('null')
    .describe(
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
    ),
  'SchemeName?': type('string | null').describe(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
  '+': 'reject',
}).describe(
  'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
)

export type OBCashAccount6 = typeof OBCashAccount6Schema.infer

export const OBCreditDebitCodeSchema = type("'Credit' | 'Debit'").describe('')

export type OBCreditDebitCode = typeof OBCreditDebitCodeSchema.infer

export const OBExternalLimitType1CodeSchema = type(
  "'Available' | 'Credit' | 'Emergency' | 'Pre-Agreed' | 'Temporary'",
).describe('')

export type OBExternalLimitType1Code = typeof OBExternalLimitType1CodeSchema.infer

export const OBCreditLine1Schema = type({
  'Amount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  Included: type('boolean').describe(
    'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
  ),
  'Type?': OBExternalLimitType1CodeSchema,
  '+': 'reject',
}).describe('')

export type OBCreditLine1 = typeof OBCreditLine1Schema.infer

export const OBCashBalance1Schema = type({
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditDebitIndicator: OBCreditDebitCodeSchema,
  'CreditLine?': type(type(OBCreditLine1Schema).array())
    .or('null')
    .describe('Set of elements used to provide details on the credit line.'),
  DateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
  ),
  Type: OBBalanceType1CodeSchema,
  '+': 'reject',
}).describe('Set of elements used to define the balance details.')

export type OBCashBalance1 = typeof OBCashBalance1Schema.infer

export const OBEntryStatus1CodeSchema = type("'Booked' | 'Pending'").describe('')

export type OBEntryStatus1Code = typeof OBEntryStatus1CodeSchema.infer

export const OBError1Schema = type({
  ErrorCode: ErrorCodeSchema,
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
    ),
  'Path?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
  '+': 'reject',
}).describe('')

export type OBError1 = typeof OBError1Schema.infer

export const OBErrorResponse1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('High level textual error code, to help categorize the errors.'),
  Errors: type(OBError1Schema).array().describe('Gets or Sets Errors'),
  'Id?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
  )
    .or('null')
    .describe(
      'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
    ),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    ),
  '+': 'reject',
}).describe(
  'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
)

export type OBErrorResponse1 = typeof OBErrorResponse1Schema.infer

export const OBExternalPermissions1CodeSchema = type
  .enumerated(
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
  )
  .describe(
    'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
  )

export type OBExternalPermissions1Code = typeof OBExternalPermissions1CodeSchema.infer

export const OBExternalRequestStatus1CodeSchema = type(
  "'Authorised' | 'AwaitingAuthorisation' | 'Rejected' | 'Revoked'",
).describe('Specifies the status of consent resource in code form.')

export type OBExternalRequestStatus1Code = typeof OBExternalRequestStatus1CodeSchema.infer

export const OBExternalScheduleType1CodeSchema = type("'Arrival' | 'Execution'").describe('')

export type OBExternalScheduleType1Code = typeof OBExternalScheduleType1CodeSchema.infer

export const OBExternalStandingOrderStatus1CodeSchema = type("'Active' | 'Inactive'").describe('')

export type OBExternalStandingOrderStatus1Code =
  typeof OBExternalStandingOrderStatus1CodeSchema.infer

export const OBExternalStatementType1CodeSchema = type(
  "'AccountClosure' | 'AccountOpening' | 'Annual' | 'Interim' | 'RegularPeriodic'",
).describe('')

export type OBExternalStatementType1Code = typeof OBExternalStatementType1CodeSchema.infer

export const OBParty2Schema = type({
  'Name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters')),
  )
    .or('null')
    .describe('Name by which a party is known and which is usually used to identify that party.'),
  PartyId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    ),
  '+': 'reject',
}).describe('')

export type OBParty2 = typeof OBParty2Schema.infer

export const OBReadDataAccount5Schema = type({
  'Account?': type(type(OBAccount6Schema).array())
    .or('null')
    .describe(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  '+': 'reject',
}).describe('')

export type OBReadDataAccount5 = typeof OBReadDataAccount5Schema.infer

export const OBReadAccount5Schema = type({
  Data: OBReadDataAccount5Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadAccount5 = typeof OBReadAccount5Schema.infer

export const OBReadDataBalance1Schema = type({
  Balance: type(OBCashBalance1Schema)
    .array()
    .describe('Set of elements used to define the balance details.'),
  '+': 'reject',
}).describe('')

export type OBReadDataBalance1 = typeof OBReadDataBalance1Schema.infer

export const OBReadBalance1Schema = type({
  Data: OBReadDataBalance1Schema,
  Links: LinksSchema,
  Meta: MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadBalance1 = typeof OBReadBalance1Schema.infer

export const OBReadDataBeneficiary5Schema = type({
  'Beneficiary?': type(type(OBBeneficiary5Schema).array()).or('null').describe(''),
  '+': 'reject',
}).describe('')

export type OBReadDataBeneficiary5 = typeof OBReadDataBeneficiary5Schema.infer

export const OBReadBeneficiary5Schema = type({
  Data: OBReadDataBeneficiary5Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadBeneficiary5 = typeof OBReadBeneficiary5Schema.infer

export const OBReadData1Schema = type({
  'ExpirationDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  Permissions: type(OBExternalPermissions1CodeSchema)
    .array()
    .describe(
      'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    ),
  'TransactionFromDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  'TransactionToDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  '+': 'reject',
}).describe('')

export type OBReadData1 = typeof OBReadData1Schema.infer

export const OBRisk2Schema = type({ '+': 'reject' }).describe(
  'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
)

export type OBRisk2 = typeof OBRisk2Schema.infer

export const OBReadConsent1Schema = type({
  Data: OBReadData1Schema,
  Risk: OBRisk2Schema,
  '+': 'reject',
}).describe('')

export type OBReadConsent1 = typeof OBReadConsent1Schema.infer

export const OBReadDataConsentResponse1Schema = type({
  ConsentId: type('string').describe(
    'Unique identification as assigned to identify the account access consent resource.',
  ),
  CreationDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
  ),
  'ExpirationDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  Permissions: type(OBExternalPermissions1CodeSchema)
    .array()
    .describe(
      'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
    ),
  Status: OBExternalRequestStatus1CodeSchema,
  StatusUpdateDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
  ),
  'TransactionFromDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  'TransactionToDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
    ),
  '+': 'reject',
}).describe('')

export type OBReadDataConsentResponse1 = typeof OBReadDataConsentResponse1Schema.infer

export const OBReadConsentResponse1Schema = type({
  Data: OBReadDataConsentResponse1Schema,
  Links: LinksSchema,
  Meta: MetaSchema,
  Risk: OBRisk2Schema,
  '+': 'reject',
}).describe('')

export type OBReadConsentResponse1 = typeof OBReadConsentResponse1Schema.infer

export const OBReadDataParty2Schema = type({ 'Party?': OBParty2Schema, '+': 'reject' }).describe('')

export type OBReadDataParty2 = typeof OBReadDataParty2Schema.infer

export const OBReadDataParty3Schema = type({
  'Party?': type(type(OBParty2Schema).array()).or('null').describe(''),
  '+': 'reject',
}).describe('')

export type OBReadDataParty3 = typeof OBReadDataParty3Schema.infer

export const OBScheduledPayment3Schema = type({
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  'CreditorAccount?': OBCashAccount5Schema,
  'DebtorReference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe(
      'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
    ),
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  'Reference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe(
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
    ),
  ScheduledPaymentDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  'ScheduledPaymentId?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
  )
    .or('null')
    .describe(
      'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
    ),
  ScheduledType: OBExternalScheduleType1CodeSchema,
  '+': 'reject',
}).describe('')

export type OBScheduledPayment3 = typeof OBScheduledPayment3Schema.infer

export const OBReadDataScheduledPayment3Schema = type({
  'ScheduledPayment?': type(type(OBScheduledPayment3Schema).array()).or('null').describe(''),
  '+': 'reject',
}).describe('')

export type OBReadDataScheduledPayment3 = typeof OBReadDataScheduledPayment3Schema.infer

export const OBStandingOrder5Schema = type({
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  'CreditorAccount?': OBCashAccount5Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  'FinalPaymentDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    ),
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  'FirstPaymentDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    ),
  Frequency: type('string')
    .and(/^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$/)
    .describe(
      'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
    ),
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  'LastPaymentDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    ),
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmountSchema,
  'NextPaymentDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    ),
  'Reference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe(
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
    ),
  'StandingOrderId?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
  )
    .or('null')
    .describe(
      'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
    ),
  'StandingOrderStatusCode?': OBExternalStandingOrderStatus1CodeSchema,
  '+': 'reject',
}).describe('')

export type OBStandingOrder5 = typeof OBStandingOrder5Schema.infer

export const OBReadDataStandingOrder5Schema = type({
  'StandingOrder?': type(type(OBStandingOrder5Schema).array()).or('null').describe(''),
  '+': 'reject',
}).describe('')

export type OBReadDataStandingOrder5 = typeof OBReadDataStandingOrder5Schema.infer

export const OBStatement2Schema = type({
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  CreationDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  EndDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  StartDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
  ),
  'StatementId?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
  )
    .or('null')
    .describe(
      'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
    ),
  'StatementReference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe(
      'Unique reference for the statement. This reference may be optionally populated if available.',
    ),
  Type: OBExternalStatementType1CodeSchema,
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2 = typeof OBStatement2Schema.infer

export const OBReadDataStatement2Schema = type({
  'Statement?': type(type(OBStatement2Schema).array())
    .or('null')
    .describe('Provides further details on a statement resource.'),
  '+': 'reject',
}).describe('')

export type OBReadDataStatement2 = typeof OBReadDataStatement2Schema.infer

export const OBTransactionCashBalanceSchema = type({
  Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditDebitIndicator: OBCreditDebitCodeSchema,
  Type: OBBalanceType1CodeSchema,
  '+': 'reject',
}).describe(
  'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
)

export type OBTransactionCashBalance = typeof OBTransactionCashBalanceSchema.infer

export const ProprietaryBankTransactionCodeStructure1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Proprietary bank transaction code to identify the underlying transaction.'),
  'Issuer?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe('Identification of the issuer of the proprietary bank transaction code.'),
  '+': 'reject',
}).describe('Set of elements to fully identify a proprietary bank transaction code.')

export type ProprietaryBankTransactionCodeStructure1 =
  typeof ProprietaryBankTransactionCodeStructure1Schema.infer

export const OBTransaction6Schema = type({
  AccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
  'Balance?': OBTransactionCashBalanceSchema,
  BookingDateTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
  ),
  CreditDebitIndicator: OBCreditDebitCodeSchema,
  'CreditorAccount?': OBCashAccount6Schema,
  'DebtorAccount?': OBCashAccount6Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  Status: OBEntryStatus1CodeSchema,
  'TransactionInformation?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  )
    .or('null')
    .describe(
      'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
    ),
  'TransactionReference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters')),
  )
    .or('null')
    .describe(
      'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
    ),
  'ValueDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
    ),
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6 = typeof OBTransaction6Schema.infer

export const OBReadDataTransaction6Schema = type({
  'Transaction?': type(type(OBTransaction6Schema).array())
    .or('null')
    .describe('Provides further details on an entry in the report.'),
  '+': 'reject',
}).describe('')

export type OBReadDataTransaction6 = typeof OBReadDataTransaction6Schema.infer

export const OBReadParty2Schema = type({
  Data: OBReadDataParty2Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadParty2 = typeof OBReadParty2Schema.infer

export const OBReadParty3Schema = type({
  Data: OBReadDataParty3Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadParty3 = typeof OBReadParty3Schema.infer

export const OBReadScheduledPayment3Schema = type({
  Data: OBReadDataScheduledPayment3Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadScheduledPayment3 = typeof OBReadScheduledPayment3Schema.infer

export const OBReadStandingOrder6Schema = type({
  Data: OBReadDataStandingOrder5Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadStandingOrder6 = typeof OBReadStandingOrder6Schema.infer

export const OBReadStatement2Schema = type({
  Data: OBReadDataStatement2Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadStatement2 = typeof OBReadStatement2Schema.infer

export const OBReadTransaction6Schema = type({
  Data: OBReadDataTransaction6Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('')

export type OBReadTransaction6 = typeof OBReadTransaction6Schema.infer

export const SandboxBeneficiarySchema = type({
  'name?': type('string | null').describe('Beneficiary name'),
  '+': 'reject',
}).describe('Beneficiary information')

export type SandboxBeneficiary = typeof SandboxBeneficiarySchema.infer

export const SandboxBankAccountInfoSchema = type({
  accountSubType: type('string').describe(
    "Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)",
  ),
  accountType: type('string').describe("Account's type (Business, Personal)"),
  'alias?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters')),
  )
    .or('null')
    .describe("Account's alias"),
  'availableBalance?': type('number | null').describe("Account's available balance"),
  currency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency (EUR, USD ...)'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe("Account's description"),
  iban: type('string').describe("Account's IBAN"),
  'ledgerBalance?': type('number | null').describe("Account's ledger balance"),
  'openingDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("Account's opening date"),
  'overdraftLimit?': type('number | null').describe("Account's overdraft limit"),
  '+': 'reject',
}).describe('General account information')

export type SandboxBankAccountInfo = typeof SandboxBankAccountInfoSchema.infer

export const SandboxPartySchema = type({
  'id?': type('string | null').describe('Party id'),
  'name?': type('string | null').describe('Name'),
  '+': 'reject',
}).describe('Connected party information')

export type SandboxParty = typeof SandboxPartySchema.infer

export const SandboxScheduledPaymentSchema = type({
  'amount?': type('number').describe('Amount'),
  'description?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe("Scheduled payment's short description"),
  'executionDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("Scheduled payment's execution date"),
  'senderReference?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
  )
    .or('null')
    .describe('Debtor / Sender reference'),
  '+': 'reject',
}).describe('Scheduled payment information')

export type SandboxScheduledPayment = typeof SandboxScheduledPaymentSchema.infer

export const SandboxStandingOrderSchema = type({
  'amount?': type('number').describe('Standing order amount'),
  'description?': type('string | null').describe('Standing order short description'),
  'finalPaymentDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Standing order final collection date'),
  'firstPaymentDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Standing order first collection date'),
  frequency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Standing order frequency'),
  'lastPaymentDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Standing order last executed payment date'),
  'nextPaymentDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Standing order next collection date'),
  'status?': type('string | null').describe('Standing order status (Active, Inactive)'),
  '+': 'reject',
}).describe('Standing order information')

export type SandboxStandingOrder = typeof SandboxStandingOrderSchema.infer

export const SandboxStatementSchema = type({
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Statement month',
  ),
  'number?': type('string | null').describe('Statement number'),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Statement year',
  ),
  '+': 'reject',
}).describe('Statement information')

export type SandboxStatement = typeof SandboxStatementSchema.infer

export const SandboxTransactionSchema = type({
  'accountingBalance?': type('number').describe('Balance'),
  'amount?': type('number').describe('Amount'),
  'bookingDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Booking date time'),
  'creditDebit?': type('string | null').describe('Credit / Debit indicator'),
  'currency?': type('string | null').describe('Currency (EUR, USD ...)'),
  'description?': type('string | null').describe('Description'),
  'reference?': type('string | null').describe('Transaction reference'),
  'relatedAccount?': type('string | null').describe('Related account'),
  'relatedName?': type('string | null').describe('Related account'),
  'transactionCode?': type('string | null').describe('Transaction code'),
  'valueDateTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Valeur'),
  '+': 'reject',
}).describe('Transaction information')

export type SandboxTransaction = typeof SandboxTransactionSchema.infer

export const SandboxBankAccountSchema = type({
  'beneficiaries?': type(type(SandboxBeneficiarySchema).array())
    .or('null')
    .describe("List of account's beneficiaries"),
  'info?': SandboxBankAccountInfoSchema,
  'party?': SandboxPartySchema,
  'scheduledPayments?': type(type(SandboxScheduledPaymentSchema).array())
    .or('null')
    .describe("List of account's scheduled payments"),
  'standingOrders?': type(type(SandboxStandingOrderSchema).array())
    .or('null')
    .describe("List of account's standing orders"),
  'statements?': type(type(SandboxStatementSchema).array())
    .or('null')
    .describe("List of account's statements"),
  'transactions?': type(type(SandboxTransactionSchema).array())
    .or('null')
    .describe("List of account's transactions"),
  '+': 'reject',
}).describe('Sandbox bank account')

export type SandboxBankAccount = typeof SandboxBankAccountSchema.infer

export const SandboxCardInfoSchema = type({
  'availableBalance?': type('number | null').describe('Available balance'),
  'creditLimit?': type('number | null').describe('Credit limit ( applicable to credit cards )'),
  'description?': type('string | null').describe('Description'),
  expiration: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe('Expiration date (05/2022)'),
  holderName: type('string').describe('Holder name'),
  'ledgerBalance?': type('number | null').describe('Ledger balance'),
  number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('Card number'),
  'subType?': type('string | null').describe('Sub type'),
  'type?': type('string | null').describe('Type'),
  '+': 'reject',
}).describe('Sandbox card information')

export type SandboxCardInfo = typeof SandboxCardInfoSchema.infer

export const SandboxCardSchema = type({
  'info?': SandboxCardInfoSchema,
  'party?': SandboxPartySchema,
  'statements?': type(type(SandboxStatementSchema).array()).or('null').describe('Card statements'),
  'transactions?': type(type(SandboxTransactionSchema).array())
    .or('null')
    .describe('Card transactions'),
  '+': 'reject',
}).describe('Sandbox card')

export type SandboxCard = typeof SandboxCardSchema.infer

export const SandboxRetryCacheEntrySchema = type({
  'cacheKey?': type('string | null').describe('Cache key'),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of retries ( up to 4 )',
  ),
  'expirationTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration timestamp of the entry'),
  '+': 'reject',
}).describe('Keeps the number of calls without x-fapi-customer-ip-address header present')

export type SandboxRetryCacheEntry = typeof SandboxRetryCacheEntrySchema.infer

export const SandboxUserSchema = type({
  'accounts?': type(type(SandboxBankAccountSchema).array()).or('null').describe('List of accounts'),
  'cards?': type(type(SandboxCardSchema).array()).or('null').describe('List of cards'),
  'retryCacheEntries?': type(type(SandboxRetryCacheEntrySchema).array())
    .or('null')
    .describe('Retry cache entries'),
  'userId?': type('string | null').describe('Connected user id'),
  '+': 'reject',
}).describe('User data')

export type SandboxUser = typeof SandboxUserSchema.infer

export const SandboxSchema = type({
  sandboxId: type('string')
    .and(/^[a-zA-Z0-9_-]+$/)
    .describe('Sandbox id'),
  'users?': type(type(SandboxUserSchema).array()).or('null').describe('List of users'),
  '+': 'reject',
}).describe('Sandbox model')

export type Sandbox = typeof SandboxSchema.infer

export const SandboxRequestSchema = type({
  sandboxId: type('string')
    .and(/^[a-zA-Z0-9_-]+$/)
    .describe('Sandbox Id'),
  '+': 'reject',
}).describe('Request to create a new sandbox')

export type SandboxRequest = typeof SandboxRequestSchema.infer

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
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  json: { '~standard': OBReadConsent1Schema['~standard'] },
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: {
    '~standard': type({ consentId: type('string | null').describe('ConsentId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: {
    '~standard': type({ consentId: type('string | null').describe('ConsentId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
})

export const getAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadAccount5Schema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadAccount5Schema['~standard'] },
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBalance1Schema['~standard'] },
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBeneficiary5Schema['~standard'] },
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty3Schema['~standard'] },
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadScheduledPayment3Schema['~standard'] },
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStandingOrder6Schema['~standard'] },
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  query: {
    '~standard': type({
      'fromStatementDateTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      'toStatementDateTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string | null').describe('AccountId'),
      statementId: type('string | null').describe('StatementId'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string | null').describe('AccountId'),
      statementId: type('string | null').describe('StatementId'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string | null').describe('AccountId'),
      statementId: type('string | null').describe('StatementId'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: {
    '~standard': type({ accountId: type('string | null').describe('AccountId') })['~standard'],
  },
  query: {
    '~standard': type({
      'fromBookingDateTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      'toBookingDateTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getPartyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const putSandboxHandler = defineHandler({
  json: { '~standard': SandboxSchema['~standard'] },
})

export const postSandboxHandler = defineHandler({
  json: { '~standard': SandboxRequestSchema['~standard'] },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const getSandboxSandboxIdHandler = defineHandler({
  param: {
    '~standard': type({ sandboxId: type('string | null').describe('Sandbox Id') })['~standard'],
  },
  response: { '~standard': SandboxSchema['~standard'] },
})

export const deleteSandboxSandboxIdHandler = defineHandler({
  param: {
    '~standard': type({ sandboxId: type('string | null').describe('Sandbox Id') })['~standard'],
  },
})
