import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
  ),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorResponseSchema = v.partial(
  v.strictObject({ errorMessage: v.nullable(v.string()) }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const LinksSchema = v.pipe(
  v.strictObject({
    First: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
    Last: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
    Next: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
    Prev: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
    Self: v.pipe(v.string(), v.description('')),
  }),
  v.description('Links relevant to the payload'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.strictObject({
      FirstAvailableDateTime: v.pipe(
        v.nullable(v.string()),
        v.description(
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
      LastAvailableDateTime: v.pipe(
        v.nullable(v.string()),
        v.description(
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
      TotalPages: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(''),
      ),
    }),
  ),
  v.description('Meta Data relevant to the payload'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const OBCashAccount5Schema = v.pipe(
  v.strictObject({
    Identification: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70))),
        v.description(
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        ),
      ),
    ),
    SchemeName: v.pipe(
      v.string(),
      v.description(
        'Name of the identification scheme, in a coded form as published in an external list.',
      ),
      v.metadata({
        examples: [
          '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
        ],
      }),
    ),
    SecondaryIdentification: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34))),
        v.description(
          'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type OBCashAccount5 = v.InferOutput<typeof OBCashAccount5Schema>

export const OBExternalAccountSubType1CodeSchema = v.pipe(
  v.picklist([
    'ChargeCard',
    'CreditCard',
    'CurrentAccount',
    'EMoney',
    'Loan',
    'Mortgage',
    'PrePaidCard',
    'Savings',
  ]),
  v.description(''),
)

export type OBExternalAccountSubType1Code = v.InferOutput<
  typeof OBExternalAccountSubType1CodeSchema
>

export const OBExternalAccountType1CodeSchema = v.pipe(
  v.picklist(['Business', 'Personal']),
  v.description(''),
)

export type OBExternalAccountType1Code = v.InferOutput<typeof OBExternalAccountType1CodeSchema>

export const OBBranchAndFinancialInstitutionIdentification5Schema = v.pipe(
  v.strictObject({
    Identification: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Unique and unambiguous identification of the servicing institution.'),
    ),
    SchemeName: v.pipe(
      v.string(),
      v.description(
        'Name of the identification scheme, in a coded form as published in an external list.',
      ),
      v.metadata({ examples: ['[ "UK.OBIE.BICFI" ]'] }),
    ),
  }),
  v.description(''),
)

export type OBBranchAndFinancialInstitutionIdentification5 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification5Schema
>

export const OBAccount6Schema = v.pipe(
  v.strictObject({
    Account: v.optional(
      v.pipe(
        v.nullable(v.array(OBCashAccount5Schema)),
        v.description('Provides the details to identify an account.'),
      ),
    ),
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
      v.description(
        'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description('Specifies the description of the account type.'),
      ),
    ),
    Nickname: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70))),
        v.description(
          'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
        ),
      ),
    ),
    OpeningDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification5Schema),
  }),
  v.description(
    'Unambiguous identification of the account to which credit and debit entries are made.',
  ),
)

export type OBAccount6 = v.InferOutput<typeof OBAccount6Schema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = v.pipe(
  v.strictObject({
    Amount: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}[\.,]\d{1,5}$/)),
      v.description(
        'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
      ),
    ),
    Currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
      v.description(
        'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
      ),
    ),
  }),
  v.description(''),
)

export type OBActiveOrHistoricCurrencyAndAmount = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBBalanceType1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(''),
)

export type OBBalanceType1Code = v.InferOutput<typeof OBBalanceType1CodeSchema>

export const OBBeneficiaryType1CodeSchema = v.pipe(
  v.picklist(['Trusted', 'Ordinary']),
  v.description('Specifies the Beneficiary Type.'),
)

export type OBBeneficiaryType1Code = v.InferOutput<typeof OBBeneficiaryType1CodeSchema>

export const OBBeneficiary5Schema = v.pipe(
  v.partial(
    v.strictObject({
      AccountId: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
        v.description(
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
        ),
      ),
      BeneficiaryType: OBBeneficiaryType1CodeSchema,
      CreditorAccount: OBCashAccount5Schema,
    }),
  ),
  v.description(''),
)

export type OBBeneficiary5 = v.InferOutput<typeof OBBeneficiary5Schema>

export const OBCashAccount6Schema = v.pipe(
  v.partial(
    v.strictObject({
      Identification: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        v.description(
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        ),
      ),
      Name: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70))),
        v.description(
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
        ),
      ),
      SchemeName: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name of the identification scheme, in a coded form as published in an external list.',
        ),
        v.metadata({
          examples: [
            '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
          ],
        }),
      ),
    }),
  ),
  v.description(
    'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  ),
)

export type OBCashAccount6 = v.InferOutput<typeof OBCashAccount6Schema>

export const OBCreditDebitCodeSchema = v.pipe(v.picklist(['Credit', 'Debit']), v.description(''))

export type OBCreditDebitCode = v.InferOutput<typeof OBCreditDebitCodeSchema>

export const OBExternalLimitType1CodeSchema = v.pipe(
  v.picklist(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary']),
  v.description(''),
)

export type OBExternalLimitType1Code = v.InferOutput<typeof OBExternalLimitType1CodeSchema>

export const OBCreditLine1Schema = v.pipe(
  v.strictObject({
    Amount: v.optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    Included: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
      ),
    ),
    Type: v.optional(OBExternalLimitType1CodeSchema),
  }),
  v.description(''),
)

export type OBCreditLine1 = v.InferOutput<typeof OBCreditLine1Schema>

export const OBCashBalance1Schema = v.pipe(
  v.strictObject({
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditLine: v.optional(
      v.pipe(
        v.nullable(v.array(OBCreditLine1Schema)),
        v.description('Set of elements used to provide details on the credit line.'),
      ),
    ),
    DateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      ),
    ),
    Type: OBBalanceType1CodeSchema,
  }),
  v.description('Set of elements used to define the balance details.'),
)

export type OBCashBalance1 = v.InferOutput<typeof OBCashBalance1Schema>

export const OBEntryStatus1CodeSchema = v.pipe(v.picklist(['Booked', 'Pending']), v.description(''))

export type OBEntryStatus1Code = v.InferOutput<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = v.pipe(
  v.strictObject({
    ErrorCode: ErrorCodeSchema,
    Message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
      ),
    ),
    Path: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))),
        v.description(
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type OBError1 = v.InferOutput<typeof OBError1Schema>

export const OBErrorResponse1Schema = v.pipe(
  v.strictObject({
    Code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description('High level textual error code, to help categorize the errors.'),
    ),
    Errors: v.pipe(v.array(OBError1Schema), v.description('Gets or Sets Errors')),
    Id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
        v.description(
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
        ),
      ),
    ),
    Message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
      ),
    ),
  }),
  v.description(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  ),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const OBExternalPermissions1CodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
  ),
)

export type OBExternalPermissions1Code = v.InferOutput<typeof OBExternalPermissions1CodeSchema>

export const OBExternalRequestStatus1CodeSchema = v.pipe(
  v.picklist(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked']),
  v.description('Specifies the status of consent resource in code form.'),
)

export type OBExternalRequestStatus1Code = v.InferOutput<typeof OBExternalRequestStatus1CodeSchema>

export const OBExternalScheduleType1CodeSchema = v.pipe(
  v.picklist(['Arrival', 'Execution']),
  v.description(''),
)

export type OBExternalScheduleType1Code = v.InferOutput<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = v.pipe(
  v.picklist(['Active', 'Inactive']),
  v.description(''),
)

export type OBExternalStandingOrderStatus1Code = v.InferOutput<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementType1CodeSchema = v.pipe(
  v.picklist(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic']),
  v.description(''),
)

export type OBExternalStatementType1Code = v.InferOutput<typeof OBExternalStatementType1CodeSchema>

export const OBParty2Schema = v.pipe(
  v.strictObject({
    Name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70))),
        v.description(
          'Name by which a party is known and which is usually used to identify that party.',
        ),
      ),
    ),
    PartyId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
      ),
    ),
  }),
  v.description(''),
)

export type OBParty2 = v.InferOutput<typeof OBParty2Schema>

export const OBReadDataAccount5Schema = v.pipe(
  v.partial(
    v.strictObject({
      Account: v.pipe(
        v.nullable(v.array(OBAccount6Schema)),
        v.description(
          'Unambiguous identification of the account to which credit and debit entries are made.',
        ),
      ),
    }),
  ),
  v.description(''),
)

export type OBReadDataAccount5 = v.InferOutput<typeof OBReadDataAccount5Schema>

export const OBReadAccount5Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataAccount5Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadAccount5 = v.InferOutput<typeof OBReadAccount5Schema>

export const OBReadDataBalance1Schema = v.pipe(
  v.strictObject({
    Balance: v.pipe(
      v.array(OBCashBalance1Schema),
      v.description('Set of elements used to define the balance details.'),
    ),
  }),
  v.description(''),
)

export type OBReadDataBalance1 = v.InferOutput<typeof OBReadDataBalance1Schema>

export const OBReadBalance1Schema = v.pipe(
  v.strictObject({ Data: OBReadDataBalance1Schema, Links: LinksSchema, Meta: MetaSchema }),
  v.description(''),
)

export type OBReadBalance1 = v.InferOutput<typeof OBReadBalance1Schema>

export const OBReadDataBeneficiary5Schema = v.pipe(
  v.partial(
    v.strictObject({
      Beneficiary: v.pipe(v.nullable(v.array(OBBeneficiary5Schema)), v.description('')),
    }),
  ),
  v.description(''),
)

export type OBReadDataBeneficiary5 = v.InferOutput<typeof OBReadDataBeneficiary5Schema>

export const OBReadBeneficiary5Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataBeneficiary5Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadBeneficiary5 = v.InferOutput<typeof OBReadBeneficiary5Schema>

export const OBReadData1Schema = v.pipe(
  v.strictObject({
    ExpirationDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Permissions: v.pipe(
      v.array(OBExternalPermissions1CodeSchema),
      v.description(
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
      ),
    ),
    TransactionFromDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    TransactionToDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type OBReadData1 = v.InferOutput<typeof OBReadData1Schema>

export const OBRisk2Schema = v.pipe(
  v.partial(v.strictObject({})),
  v.description(
    'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  ),
)

export type OBRisk2 = v.InferOutput<typeof OBRisk2Schema>

export const OBReadConsent1Schema = v.pipe(
  v.strictObject({ Data: OBReadData1Schema, Risk: OBRisk2Schema }),
  v.description(''),
)

export type OBReadConsent1 = v.InferOutput<typeof OBReadConsent1Schema>

export const OBReadDataConsentResponse1Schema = v.pipe(
  v.strictObject({
    ConsentId: v.pipe(
      v.string(),
      v.description(
        'Unique identification as assigned to identify the account access consent resource.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      ),
    ),
    ExpirationDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Permissions: v.pipe(
      v.array(OBExternalPermissions1CodeSchema),
      v.description(
        'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
      ),
    ),
    Status: OBExternalRequestStatus1CodeSchema,
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      ),
    ),
    TransactionFromDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    TransactionToDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type OBReadDataConsentResponse1 = v.InferOutput<typeof OBReadDataConsentResponse1Schema>

export const OBReadConsentResponse1Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataConsentResponse1Schema,
    Links: LinksSchema,
    Meta: MetaSchema,
    Risk: OBRisk2Schema,
  }),
  v.description(''),
)

export type OBReadConsentResponse1 = v.InferOutput<typeof OBReadConsentResponse1Schema>

export const OBReadDataParty2Schema = v.pipe(
  v.partial(v.strictObject({ Party: OBParty2Schema })),
  v.description(''),
)

export type OBReadDataParty2 = v.InferOutput<typeof OBReadDataParty2Schema>

export const OBReadDataParty3Schema = v.pipe(
  v.partial(
    v.strictObject({ Party: v.pipe(v.nullable(v.array(OBParty2Schema)), v.description('')) }),
  ),
  v.description(''),
)

export type OBReadDataParty3 = v.InferOutput<typeof OBReadDataParty3Schema>

export const OBScheduledPayment3Schema = v.pipe(
  v.strictObject({
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    CreditorAccount: v.optional(OBCashAccount5Schema),
    DebtorReference: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
        ),
      ),
    ),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Reference: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      ),
    ),
    ScheduledPaymentDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      ),
    ),
    ScheduledPaymentId: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
        v.description(
          'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
        ),
      ),
    ),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  v.description(''),
)

export type OBScheduledPayment3 = v.InferOutput<typeof OBScheduledPayment3Schema>

export const OBReadDataScheduledPayment3Schema = v.pipe(
  v.partial(
    v.strictObject({
      ScheduledPayment: v.pipe(v.nullable(v.array(OBScheduledPayment3Schema)), v.description('')),
    }),
  ),
  v.description(''),
)

export type OBReadDataScheduledPayment3 = v.InferOutput<typeof OBReadDataScheduledPayment3Schema>

export const OBStandingOrder5Schema = v.pipe(
  v.strictObject({
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    CreditorAccount: v.optional(OBCashAccount5Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FinalPaymentDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    FirstPaymentDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Frequency: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$/),
      ),
      v.description(
        'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
      ),
    ),
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    LastPaymentDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmountSchema),
    NextPaymentDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
    Reference: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      ),
    ),
    StandingOrderId: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
        v.description(
          'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
        ),
      ),
    ),
    StandingOrderStatusCode: v.optional(OBExternalStandingOrderStatus1CodeSchema),
  }),
  v.description(''),
)

export type OBStandingOrder5 = v.InferOutput<typeof OBStandingOrder5Schema>

export const OBReadDataStandingOrder5Schema = v.pipe(
  v.partial(
    v.strictObject({
      StandingOrder: v.pipe(v.nullable(v.array(OBStandingOrder5Schema)), v.description('')),
    }),
  ),
  v.description(''),
)

export type OBReadDataStandingOrder5 = v.InferOutput<typeof OBReadDataStandingOrder5Schema>

export const OBStatement2Schema = v.pipe(
  v.strictObject({
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      ),
    ),
    EndDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StartDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      ),
    ),
    StatementId: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
        v.description(
          'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
        ),
      ),
    ),
    StatementReference: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          'Unique reference for the statement. This reference may be optionally populated if available.',
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  }),
  v.description('Provides further details on a statement resource.'),
)

export type OBStatement2 = v.InferOutput<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = v.pipe(
  v.partial(
    v.strictObject({
      Statement: v.pipe(
        v.nullable(v.array(OBStatement2Schema)),
        v.description('Provides further details on a statement resource.'),
      ),
    }),
  ),
  v.description(''),
)

export type OBReadDataStatement2 = v.InferOutput<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = v.pipe(
  v.strictObject({
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    Type: OBBalanceType1CodeSchema,
  }),
  v.description(
    'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  ),
)

export type OBTransactionCashBalance = v.InferOutput<typeof OBTransactionCashBalanceSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = v.pipe(
  v.strictObject({
    Code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Proprietary bank transaction code to identify the underlying transaction.'),
    ),
    Issuer: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description('Identification of the issuer of the proprietary bank transaction code.'),
      ),
    ),
  }),
  v.description('Set of elements to fully identify a proprietary bank transaction code.'),
)

export type ProprietaryBankTransactionCodeStructure1 = v.InferOutput<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBTransaction6Schema = v.pipe(
  v.strictObject({
    AccountId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.description(
        'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      ),
    ),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Balance: v.optional(OBTransactionCashBalanceSchema),
    BookingDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
      ),
    ),
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditorAccount: v.optional(OBCashAccount6Schema),
    DebtorAccount: v.optional(OBCashAccount6Schema),
    ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
    Status: OBEntryStatus1CodeSchema,
    TransactionInformation: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))),
        v.description(
          'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
        ),
      ),
    ),
    TransactionReference: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210))),
        v.description(
          'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
        ),
      ),
    ),
    ValueDateTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
        ),
      ),
    ),
  }),
  v.description('Provides further details on an entry in the report.'),
)

export type OBTransaction6 = v.InferOutput<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = v.pipe(
  v.partial(
    v.strictObject({
      Transaction: v.pipe(
        v.nullable(v.array(OBTransaction6Schema)),
        v.description('Provides further details on an entry in the report.'),
      ),
    }),
  ),
  v.description(''),
)

export type OBReadDataTransaction6 = v.InferOutput<typeof OBReadDataTransaction6Schema>

export const OBReadParty2Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataParty2Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadParty2 = v.InferOutput<typeof OBReadParty2Schema>

export const OBReadParty3Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataParty3Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadParty3 = v.InferOutput<typeof OBReadParty3Schema>

export const OBReadScheduledPayment3Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataScheduledPayment3Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadScheduledPayment3 = v.InferOutput<typeof OBReadScheduledPayment3Schema>

export const OBReadStandingOrder6Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataStandingOrder5Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadStandingOrder6 = v.InferOutput<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataStatement2Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadStatement2 = v.InferOutput<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.description(''),
)

export type OBReadTransaction6 = v.InferOutput<typeof OBReadTransaction6Schema>

export const SandboxBeneficiarySchema = v.pipe(
  v.partial(
    v.strictObject({ name: v.pipe(v.nullable(v.string()), v.description('Beneficiary name')) }),
  ),
  v.description('Beneficiary information'),
)

export type SandboxBeneficiary = v.InferOutput<typeof SandboxBeneficiarySchema>

export const SandboxBankAccountInfoSchema = v.pipe(
  v.strictObject({
    accountSubType: v.pipe(
      v.string(),
      v.description("Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)"),
    ),
    accountType: v.pipe(v.string(), v.description("Account's type (Business, Personal)")),
    alias: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70))),
        v.description("Account's alias"),
      ),
    ),
    availableBalance: v.optional(
      v.pipe(v.nullable(v.number()), v.description("Account's available balance")),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
      v.description('Currency (EUR, USD ...)'),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description("Account's description"),
      ),
    ),
    iban: v.pipe(v.string(), v.description("Account's IBAN")),
    ledgerBalance: v.optional(
      v.pipe(v.nullable(v.number()), v.description("Account's ledger balance")),
    ),
    openingDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description("Account's opening date"),
      ),
    ),
    overdraftLimit: v.optional(
      v.pipe(v.nullable(v.number()), v.description("Account's overdraft limit")),
    ),
  }),
  v.description('General account information'),
)

export type SandboxBankAccountInfo = v.InferOutput<typeof SandboxBankAccountInfoSchema>

export const SandboxPartySchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.nullable(v.string()), v.description('Party id')),
      name: v.pipe(v.nullable(v.string()), v.description('Name')),
    }),
  ),
  v.description('Connected party information'),
)

export type SandboxParty = v.InferOutput<typeof SandboxPartySchema>

export const SandboxScheduledPaymentSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(v.number(), v.description('Amount')),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description("Scheduled payment's short description"),
      ),
      executionDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description("Scheduled payment's execution date"),
      ),
      senderReference: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description('Debtor / Sender reference'),
      ),
    }),
  ),
  v.description('Scheduled payment information'),
)

export type SandboxScheduledPayment = v.InferOutput<typeof SandboxScheduledPaymentSchema>

export const SandboxStandingOrderSchema = v.pipe(
  v.strictObject({
    amount: v.optional(v.pipe(v.number(), v.description('Standing order amount'))),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Standing order short description')),
    ),
    finalPaymentDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Standing order final collection date'),
      ),
    ),
    firstPaymentDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Standing order first collection date'),
      ),
    ),
    frequency: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Standing order frequency'),
    ),
    lastPaymentDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Standing order last executed payment date'),
      ),
    ),
    nextPaymentDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Standing order next collection date'),
      ),
    ),
    status: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Standing order status (Active, Inactive)')),
    ),
  }),
  v.description('Standing order information'),
)

export type SandboxStandingOrder = v.InferOutput<typeof SandboxStandingOrderSchema>

export const SandboxStatementSchema = v.pipe(
  v.partial(
    v.strictObject({
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Statement month'),
      ),
      number: v.pipe(v.nullable(v.string()), v.description('Statement number')),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Statement year'),
      ),
    }),
  ),
  v.description('Statement information'),
)

export type SandboxStatement = v.InferOutput<typeof SandboxStatementSchema>

export const SandboxTransactionSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountingBalance: v.pipe(v.number(), v.description('Balance')),
      amount: v.pipe(v.number(), v.description('Amount')),
      bookingDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Booking date time'),
      ),
      creditDebit: v.pipe(v.nullable(v.string()), v.description('Credit / Debit indicator')),
      currency: v.pipe(v.nullable(v.string()), v.description('Currency (EUR, USD ...)')),
      description: v.pipe(v.nullable(v.string()), v.description('Description')),
      reference: v.pipe(v.nullable(v.string()), v.description('Transaction reference')),
      relatedAccount: v.pipe(v.nullable(v.string()), v.description('Related account')),
      relatedName: v.pipe(v.nullable(v.string()), v.description('Related account')),
      transactionCode: v.pipe(v.nullable(v.string()), v.description('Transaction code')),
      valueDateTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Valeur'),
      ),
    }),
  ),
  v.description('Transaction information'),
)

export type SandboxTransaction = v.InferOutput<typeof SandboxTransactionSchema>

export const SandboxBankAccountSchema = v.pipe(
  v.partial(
    v.strictObject({
      beneficiaries: v.pipe(
        v.nullable(v.array(SandboxBeneficiarySchema)),
        v.description("List of account's beneficiaries"),
      ),
      info: SandboxBankAccountInfoSchema,
      party: SandboxPartySchema,
      scheduledPayments: v.pipe(
        v.nullable(v.array(SandboxScheduledPaymentSchema)),
        v.description("List of account's scheduled payments"),
      ),
      standingOrders: v.pipe(
        v.nullable(v.array(SandboxStandingOrderSchema)),
        v.description("List of account's standing orders"),
      ),
      statements: v.pipe(
        v.nullable(v.array(SandboxStatementSchema)),
        v.description("List of account's statements"),
      ),
      transactions: v.pipe(
        v.nullable(v.array(SandboxTransactionSchema)),
        v.description("List of account's transactions"),
      ),
    }),
  ),
  v.description('Sandbox bank account'),
)

export type SandboxBankAccount = v.InferOutput<typeof SandboxBankAccountSchema>

export const SandboxCardInfoSchema = v.pipe(
  v.strictObject({
    availableBalance: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Available balance')),
    ),
    creditLimit: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Credit limit ( applicable to credit cards )')),
    ),
    description: v.optional(v.pipe(v.nullable(v.string()), v.description('Description'))),
    expiration: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(7)),
      v.description('Expiration date (05/2022)'),
    ),
    holderName: v.pipe(v.string(), v.description('Holder name')),
    ledgerBalance: v.optional(v.pipe(v.nullable(v.number()), v.description('Ledger balance'))),
    number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
      v.description('Card number'),
    ),
    subType: v.optional(v.pipe(v.nullable(v.string()), v.description('Sub type'))),
    type: v.optional(v.pipe(v.nullable(v.string()), v.description('Type'))),
  }),
  v.description('Sandbox card information'),
)

export type SandboxCardInfo = v.InferOutput<typeof SandboxCardInfoSchema>

export const SandboxCardSchema = v.pipe(
  v.partial(
    v.strictObject({
      info: SandboxCardInfoSchema,
      party: SandboxPartySchema,
      statements: v.pipe(
        v.nullable(v.array(SandboxStatementSchema)),
        v.description('Card statements'),
      ),
      transactions: v.pipe(
        v.nullable(v.array(SandboxTransactionSchema)),
        v.description('Card transactions'),
      ),
    }),
  ),
  v.description('Sandbox card'),
)

export type SandboxCard = v.InferOutput<typeof SandboxCardSchema>

export const SandboxRetryCacheEntrySchema = v.pipe(
  v.partial(
    v.strictObject({
      cacheKey: v.pipe(v.nullable(v.string()), v.description('Cache key')),
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of retries ( up to 4 )'),
      ),
      expirationTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration timestamp of the entry'),
      ),
    }),
  ),
  v.description('Keeps the number of calls without x-fapi-customer-ip-address header present'),
)

export type SandboxRetryCacheEntry = v.InferOutput<typeof SandboxRetryCacheEntrySchema>

export const SandboxUserSchema = v.pipe(
  v.partial(
    v.strictObject({
      accounts: v.pipe(
        v.nullable(v.array(SandboxBankAccountSchema)),
        v.description('List of accounts'),
      ),
      cards: v.pipe(v.nullable(v.array(SandboxCardSchema)), v.description('List of cards')),
      retryCacheEntries: v.pipe(
        v.nullable(v.array(SandboxRetryCacheEntrySchema)),
        v.description('Retry cache entries'),
      ),
      userId: v.pipe(v.nullable(v.string()), v.description('Connected user id')),
    }),
  ),
  v.description('User data'),
)

export type SandboxUser = v.InferOutput<typeof SandboxUserSchema>

export const SandboxSchema = v.pipe(
  v.strictObject({
    sandboxId: v.pipe(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)), v.description('Sandbox id')),
    users: v.optional(
      v.pipe(v.nullable(v.array(SandboxUserSchema)), v.description('List of users')),
    ),
  }),
  v.description('Sandbox model'),
)

export type Sandbox = v.InferOutput<typeof SandboxSchema>

export const SandboxRequestSchema = v.pipe(
  v.strictObject({
    sandboxId: v.pipe(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)), v.description('Sandbox Id')),
  }),
  v.description('Request to create a new sandbox'),
)

export type SandboxRequest = v.InferOutput<typeof SandboxRequestSchema>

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
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  json: OBReadConsent1Schema,
  response: OBReadConsentResponse1Schema,
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadConsentResponse1Schema,
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
})

export const getAccountsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadAccount5Schema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadAccount5Schema,
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadBalance1Schema,
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadBeneficiary5Schema,
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadParty3Schema,
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadParty2Schema,
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadScheduledPayment3Schema,
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadStandingOrder6Schema,
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  query: v.partial(
    v.object({
      fromStatementDateTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      ),
      toStatementDateTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      ),
    }),
  ),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadStatement2Schema,
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
    statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
  }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadStatement2Schema,
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
    statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
  }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')),
    statementId: v.pipe(v.nullable(v.string()), v.description('StatementId')),
  }),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadTransaction6Schema,
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: v.object({ accountId: v.pipe(v.nullable(v.string()), v.description('AccountId')) }),
  query: v.partial(
    v.object({
      fromBookingDateTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      ),
      toBookingDateTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        ),
      ),
    }),
  ),
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadTransaction6Schema,
})

export const getPartyHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(v.string()),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    'x-customer-user-agent': v.optional(v.string()),
    'sandbox-id': v.string(),
  }),
  response: OBReadParty2Schema,
})

export const putSandboxHandler = defineHandler({ json: SandboxSchema })

export const postSandboxHandler = defineHandler({
  json: SandboxRequestSchema,
  response: SandboxSchema,
})

export const getSandboxSandboxIdHandler = defineHandler({
  param: v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }),
  response: SandboxSchema,
})

export const deleteSandboxSandboxIdHandler = defineHandler({
  param: v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }),
})
