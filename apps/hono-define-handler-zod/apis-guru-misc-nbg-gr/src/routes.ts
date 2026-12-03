import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorCodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'This is Data Type gives a low level textual error code to help categorise an error response. The applicable HTTP response code is also given.',
  })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorResponseSchema = z.strictObject({
  errorMessage: z.string().nullable().exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const LinksSchema = z
  .strictObject({
    First: z.string().nullable().meta({ description: '' }).exactOptional(),
    Last: z.string().nullable().meta({ description: '' }).exactOptional(),
    Next: z.string().nullable().meta({ description: '' }).exactOptional(),
    Prev: z.string().nullable().meta({ description: '' }).exactOptional(),
    Self: z.string().meta({ description: '' }),
  })
  .meta({ description: 'Links relevant to the payload' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .strictObject({
    FirstAvailableDateTime: z
      .string()
      .nullable()
      .meta({
        description:
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    LastAvailableDateTime: z
      .string()
      .nullable()
      .meta({
        description:
          'All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    TotalPages: z.int32().nullable().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })

export type Meta = z.infer<typeof MetaSchema>

export const OBCashAccount5Schema = z
  .strictObject({
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      }),
    Name: z
      .string()
      .min(1)
      .max(70)
      .nullable()
      .meta({
        description:
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
      })
      .exactOptional(),
    SchemeName: z
      .string()
      .meta({
        description:
          'Name of the identification scheme, in a coded form as published in an external list.',
        examples: [
          '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
        ],
      }),
    SecondaryIdentification: z
      .string()
      .min(1)
      .max(34)
      .nullable()
      .meta({
        description:
          'This is secondary identification of the account, as assigned by the account servicing institution.\r\nThis can be used by building societies to additionally identify accounts with a roll number(in addition to a sort code and account number combination).',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBCashAccount5 = z.infer<typeof OBCashAccount5Schema>

export const OBExternalAccountSubType1CodeSchema = z
  .enum([
    'ChargeCard',
    'CreditCard',
    'CurrentAccount',
    'EMoney',
    'Loan',
    'Mortgage',
    'PrePaidCard',
    'Savings',
  ])
  .meta({ description: '' })

export type OBExternalAccountSubType1Code = z.infer<typeof OBExternalAccountSubType1CodeSchema>

export const OBExternalAccountType1CodeSchema = z
  .enum(['Business', 'Personal'])
  .meta({ description: '' })

export type OBExternalAccountType1Code = z.infer<typeof OBExternalAccountType1CodeSchema>

export const OBBranchAndFinancialInstitutionIdentification5Schema = z
  .strictObject({
    Identification: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Unique and unambiguous identification of the servicing institution.' }),
    SchemeName: z
      .string()
      .meta({
        description:
          'Name of the identification scheme, in a coded form as published in an external list.',
        examples: ['[ "UK.OBIE.BICFI" ]'],
      }),
  })
  .meta({ description: '' })

export type OBBranchAndFinancialInstitutionIdentification5 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification5Schema
>

export const OBAccount6Schema = z
  .strictObject({
    Account: z
      .array(OBCashAccount5Schema)
      .nullable()
      .meta({ description: 'Provides the details to identify an account.' })
      .exactOptional(),
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description:
          'Identification of the currency in which the account is held.  Usage: Currency should only be used in case one and the same account number covers several currencies and the initiating party needs to identify which currency needs to be used for settlement on the account.',
      }),
    Description: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({ description: 'Specifies the description of the account type.' })
      .exactOptional(),
    Nickname: z
      .string()
      .min(1)
      .max(70)
      .nullable()
      .meta({
        description:
          'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
      })
      .exactOptional(),
    OpeningDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification5Schema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })

export type OBAccount6 = z.infer<typeof OBAccount6Schema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = z
  .strictObject({
    Amount: z
      .string()
      .regex(/^\d{1,13}$|^\d{1,13}[\.,]\d{1,5}$/)
      .meta({
        description:
          'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
      }),
    Currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description:
          'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
      }),
  })
  .meta({ description: '' })

export type OBActiveOrHistoricCurrencyAndAmount = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBBalanceType1CodeSchema = z
  .enum([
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
  ])
  .meta({ description: '' })

export type OBBalanceType1Code = z.infer<typeof OBBalanceType1CodeSchema>

export const OBBeneficiaryType1CodeSchema = z
  .enum(['Trusted', 'Ordinary'])
  .meta({ description: 'Specifies the Beneficiary Type.' })

export type OBBeneficiaryType1Code = z.infer<typeof OBBeneficiaryType1CodeSchema>

export const OBBeneficiary5Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .nullable()
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      })
      .exactOptional(),
    BeneficiaryType: OBBeneficiaryType1CodeSchema.exactOptional(),
    CreditorAccount: OBCashAccount5Schema.exactOptional(),
  })
  .meta({ description: '' })

export type OBBeneficiary5 = z.infer<typeof OBBeneficiary5Schema>

export const OBCashAccount6Schema = z
  .strictObject({
    Identification: z
      .string()
      .min(1)
      .max(256)
      .nullable()
      .meta({
        description:
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      })
      .exactOptional(),
    Name: z
      .string()
      .min(1)
      .max(70)
      .nullable()
      .meta({
        description:
          "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\r\nNote, the account name is not the product name or the nickname of the account.",
      })
      .exactOptional(),
    SchemeName: z
      .string()
      .nullable()
      .meta({
        description:
          'Name of the identification scheme, in a coded form as published in an external list.',
        examples: [
          '[ "UK.OBIE.BBAN", "UK.OBIE.IBAN", "UK.OBIE.PAN", "UK.OBIE.Paym", "UK.OBIE.SortCodeAccountNumber" ]',
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  })

export type OBCashAccount6 = z.infer<typeof OBCashAccount6Schema>

export const OBCreditDebitCodeSchema = z.enum(['Credit', 'Debit']).meta({ description: '' })

export type OBCreditDebitCode = z.infer<typeof OBCreditDebitCodeSchema>

export const OBExternalLimitType1CodeSchema = z
  .enum(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'])
  .meta({ description: '' })

export type OBExternalLimitType1Code = z.infer<typeof OBExternalLimitType1CodeSchema>

export const OBCreditLine1Schema = z
  .strictObject({
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    Included: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not the credit line is included in the balance of the account.\r\nUsage: If not present, credit line is not included in the balance amount of the account.',
      }),
    Type: OBExternalLimitType1CodeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBCreditLine1 = z.infer<typeof OBCreditLine1Schema>

export const OBCashBalance1Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditLine: z
      .array(OBCreditLine1Schema)
      .nullable()
      .meta({ description: 'Set of elements used to provide details on the credit line.' })
      .exactOptional(),
    DateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    Type: OBBalanceType1CodeSchema,
  })
  .meta({ description: 'Set of elements used to define the balance details.' })

export type OBCashBalance1 = z.infer<typeof OBCashBalance1Schema>

export const OBEntryStatus1CodeSchema = z.enum(['Booked', 'Pending']).meta({ description: '' })

export type OBEntryStatus1Code = z.infer<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: ErrorCodeSchema,
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'OBIE doesn't standardise this field",
      }),
    Path: z
      .string()
      .min(1)
      .max(500)
      .nullable()
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBError1 = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: z.array(OBError1Schema).meta({ description: 'Gets or Sets Errors' }),
    Id: z
      .string()
      .min(1)
      .max(40)
      .nullable()
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
      }),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1 = z.infer<typeof OBErrorResponse1Schema>

export const OBExternalPermissions1CodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
  })

export type OBExternalPermissions1Code = z.infer<typeof OBExternalPermissions1CodeSchema>

export const OBExternalRequestStatus1CodeSchema = z
  .enum(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'])
  .meta({ description: 'Specifies the status of consent resource in code form.' })

export type OBExternalRequestStatus1Code = z.infer<typeof OBExternalRequestStatus1CodeSchema>

export const OBExternalScheduleType1CodeSchema = z
  .enum(['Arrival', 'Execution'])
  .meta({ description: '' })

export type OBExternalScheduleType1Code = z.infer<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = z
  .enum(['Active', 'Inactive'])
  .meta({ description: '' })

export type OBExternalStandingOrderStatus1Code = z.infer<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementType1CodeSchema = z
  .enum(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'])
  .meta({ description: '' })

export type OBExternalStatementType1Code = z.infer<typeof OBExternalStatementType1CodeSchema>

export const OBParty2Schema = z
  .strictObject({
    Name: z
      .string()
      .min(1)
      .max(70)
      .nullable()
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    PartyId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
      }),
  })
  .meta({ description: '' })

export type OBParty2 = z.infer<typeof OBParty2Schema>

export const OBReadDataAccount5Schema = z
  .strictObject({
    Account: z
      .array(OBAccount6Schema)
      .nullable()
      .meta({
        description:
          'Unambiguous identification of the account to which credit and debit entries are made.',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataAccount5 = z.infer<typeof OBReadDataAccount5Schema>

export const OBReadAccount5Schema = z
  .strictObject({
    Data: OBReadDataAccount5Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadAccount5 = z.infer<typeof OBReadAccount5Schema>

export const OBReadDataBalance1Schema = z
  .strictObject({
    Balance: z
      .array(OBCashBalance1Schema)
      .meta({ description: 'Set of elements used to define the balance details.' }),
  })
  .meta({ description: '' })

export type OBReadDataBalance1 = z.infer<typeof OBReadDataBalance1Schema>

export const OBReadBalance1Schema = z
  .strictObject({ Data: OBReadDataBalance1Schema, Links: LinksSchema, Meta: MetaSchema })
  .meta({ description: '' })

export type OBReadBalance1 = z.infer<typeof OBReadBalance1Schema>

export const OBReadDataBeneficiary5Schema = z
  .strictObject({
    Beneficiary: z.array(OBBeneficiary5Schema).nullable().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataBeneficiary5 = z.infer<typeof OBReadDataBeneficiary5Schema>

export const OBReadBeneficiary5Schema = z
  .strictObject({
    Data: OBReadDataBeneficiary5Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadBeneficiary5 = z.infer<typeof OBReadBeneficiary5Schema>

export const OBReadData1Schema = z
  .strictObject({
    ExpirationDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Permissions: z
      .array(OBExternalPermissions1CodeSchema)
      .meta({
        description:
          'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
      }),
    TransactionFromDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    TransactionToDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadData1 = z.infer<typeof OBReadData1Schema>

export const OBRisk2Schema = z
  .strictObject({})
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  })

export type OBRisk2 = z.infer<typeof OBRisk2Schema>

export const OBReadConsent1Schema = z
  .strictObject({ Data: OBReadData1Schema, Risk: OBRisk2Schema })
  .meta({ description: '' })

export type OBReadConsent1 = z.infer<typeof OBReadConsent1Schema>

export const OBReadDataConsentResponse1Schema = z
  .strictObject({
    ConsentId: z
      .string()
      .meta({
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
    CreationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    ExpirationDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified date and time the permissions will expire. If this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Permissions: z
      .array(OBExternalPermissions1CodeSchema)
      .meta({
        description:
          'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
      }),
    Status: OBExternalRequestStatus1CodeSchema,
    StatusUpdateDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      }),
    TransactionFromDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified start date and time for the transaction query period. If this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    TransactionToDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specified end date and time for the transaction query period. If this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format.  All date-time fields in responses must include the timezone. An example is below: 2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataConsentResponse1 = z.infer<typeof OBReadDataConsentResponse1Schema>

export const OBReadConsentResponse1Schema = z
  .strictObject({
    Data: OBReadDataConsentResponse1Schema,
    Links: LinksSchema,
    Meta: MetaSchema,
    Risk: OBRisk2Schema,
  })
  .meta({ description: '' })

export type OBReadConsentResponse1 = z.infer<typeof OBReadConsentResponse1Schema>

export const OBReadDataParty2Schema = z
  .strictObject({ Party: OBParty2Schema.exactOptional() })
  .meta({ description: '' })

export type OBReadDataParty2 = z.infer<typeof OBReadDataParty2Schema>

export const OBReadDataParty3Schema = z
  .strictObject({
    Party: z.array(OBParty2Schema).nullable().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataParty3 = z.infer<typeof OBReadDataParty3Schema>

export const OBScheduledPayment3Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    CreditorAccount: OBCashAccount5Schema.exactOptional(),
    DebtorReference: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description:
          'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
      })
      .exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Reference: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description:
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
      })
      .exactOptional(),
    ScheduledPaymentDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    ScheduledPaymentId: z
      .string()
      .min(1)
      .max(40)
      .nullable()
      .meta({
        description:
          'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
      })
      .exactOptional(),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  })
  .meta({ description: '' })

export type OBScheduledPayment3 = z.infer<typeof OBScheduledPayment3Schema>

export const OBReadDataScheduledPayment3Schema = z
  .strictObject({
    ScheduledPayment: z
      .array(OBScheduledPayment3Schema)
      .nullable()
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataScheduledPayment3 = z.infer<typeof OBReadDataScheduledPayment3Schema>

export const OBStandingOrder5Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    CreditorAccount: OBCashAccount5Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    FinalPaymentDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    FirstPaymentDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Frequency: z
      .string()
      .regex(/^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$/)
      .meta({
        description:
          'Individual Definitions:\r\nIntrvlMnthDay - An interval specified in months(between 01, 02, 03, 04, 06, 12, 24), specifying the day within the month(01 to 31)\r\nFull Regular Expression:\r\n^(IntrvlMnthDay:(0[1,2,3,4,6]|12|24):(0[1-9]|[12] [0-9]|3[01]))$',
      }),
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    LastPaymentDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmountSchema.exactOptional(),
    NextPaymentDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Reference: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description:
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\r\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\r\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
      })
      .exactOptional(),
    StandingOrderId: z
      .string()
      .min(1)
      .max(40)
      .nullable()
      .meta({
        description:
          'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
      })
      .exactOptional(),
    StandingOrderStatusCode: OBExternalStandingOrderStatus1CodeSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBStandingOrder5 = z.infer<typeof OBStandingOrder5Schema>

export const OBReadDataStandingOrder5Schema = z
  .strictObject({
    StandingOrder: z
      .array(OBStandingOrder5Schema)
      .nullable()
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataStandingOrder5 = z.infer<typeof OBReadDataStandingOrder5Schema>

export const OBStatement2Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    CreationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    EndDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    StartDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      }),
    StatementId: z
      .string()
      .min(1)
      .max(40)
      .nullable()
      .meta({
        description:
          'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
      })
      .exactOptional(),
    StatementReference: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description:
          'Unique reference for the statement. This reference may be optionally populated if available.',
      })
      .exactOptional(),
    Type: OBExternalStatementType1CodeSchema,
  })
  .meta({ description: 'Provides further details on a statement resource.' })

export type OBStatement2 = z.infer<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = z
  .strictObject({
    Statement: z
      .array(OBStatement2Schema)
      .nullable()
      .meta({ description: 'Provides further details on a statement resource.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataStatement2 = z.infer<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = z
  .strictObject({
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    Type: OBBalanceType1CodeSchema,
  })
  .meta({
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  })

export type OBTransactionCashBalance = z.infer<typeof OBTransactionCashBalanceSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = z
  .strictObject({
    Code: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description: 'Proprietary bank transaction code to identify the underlying transaction.',
      }),
    Issuer: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements to fully identify a proprietary bank transaction code.' })

export type ProprietaryBankTransactionCodeStructure1 = z.infer<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBTransaction6Schema = z
  .strictObject({
    AccountId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
      }),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
    Balance: OBTransactionCashBalanceSchema.exactOptional(),
    BookingDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Date and time when a transaction entry is posted to an account on the account servicer's books.\r\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00",
      }),
    CreditDebitIndicator: OBCreditDebitCodeSchema,
    CreditorAccount: OBCashAccount6Schema.exactOptional(),
    DebtorAccount: OBCashAccount6Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    Status: OBEntryStatus1CodeSchema,
    TransactionInformation: z
      .string()
      .min(1)
      .max(500)
      .nullable()
      .meta({
        description:
          'Further details of the transaction.\r\nThis is the transaction narrative, which is unstructured text.',
      })
      .exactOptional(),
    TransactionReference: z
      .string()
      .min(1)
      .max(210)
      .nullable()
      .meta({
        description:
          'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
      })
      .exactOptional(),
    ValueDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\r\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\r\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used.In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format.\r\nAll date-time fields in responses must include the timezone.An example is below:\r\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })

export type OBTransaction6 = z.infer<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = z
  .strictObject({
    Transaction: z
      .array(OBTransaction6Schema)
      .nullable()
      .meta({ description: 'Provides further details on an entry in the report.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type OBReadDataTransaction6 = z.infer<typeof OBReadDataTransaction6Schema>

export const OBReadParty2Schema = z
  .strictObject({
    Data: OBReadDataParty2Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadParty2 = z.infer<typeof OBReadParty2Schema>

export const OBReadParty3Schema = z
  .strictObject({
    Data: OBReadDataParty3Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadParty3 = z.infer<typeof OBReadParty3Schema>

export const OBReadScheduledPayment3Schema = z
  .strictObject({
    Data: OBReadDataScheduledPayment3Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadScheduledPayment3 = z.infer<typeof OBReadScheduledPayment3Schema>

export const OBReadStandingOrder6Schema = z
  .strictObject({
    Data: OBReadDataStandingOrder5Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadStandingOrder6 = z.infer<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = z
  .strictObject({
    Data: OBReadDataStatement2Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadStatement2 = z.infer<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = z
  .strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ description: '' })

export type OBReadTransaction6 = z.infer<typeof OBReadTransaction6Schema>

export const SandboxBeneficiarySchema = z
  .strictObject({
    name: z.string().nullable().meta({ description: 'Beneficiary name' }).exactOptional(),
  })
  .meta({ description: 'Beneficiary information' })

export type SandboxBeneficiary = z.infer<typeof SandboxBeneficiarySchema>

export const SandboxBankAccountInfoSchema = z
  .strictObject({
    accountSubType: z
      .string()
      .meta({ description: "Account's sub-type (ChargeCard, CreditCard, CurrentAccount ...)" }),
    accountType: z.string().meta({ description: "Account's type (Business, Personal)" }),
    alias: z
      .string()
      .min(1)
      .max(70)
      .nullable()
      .meta({ description: "Account's alias" })
      .exactOptional(),
    availableBalance: z
      .number()
      .nullable()
      .meta({ description: "Account's available balance" })
      .exactOptional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({ description: 'Currency (EUR, USD ...)' }),
    description: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({ description: "Account's description" })
      .exactOptional(),
    iban: z.string().meta({ description: "Account's IBAN" }),
    ledgerBalance: z
      .number()
      .nullable()
      .meta({ description: "Account's ledger balance" })
      .exactOptional(),
    openingDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: "Account's opening date" })
      .exactOptional(),
    overdraftLimit: z
      .number()
      .nullable()
      .meta({ description: "Account's overdraft limit" })
      .exactOptional(),
  })
  .meta({ description: 'General account information' })

export type SandboxBankAccountInfo = z.infer<typeof SandboxBankAccountInfoSchema>

export const SandboxPartySchema = z
  .strictObject({
    id: z.string().nullable().meta({ description: 'Party id' }).exactOptional(),
    name: z.string().nullable().meta({ description: 'Name' }).exactOptional(),
  })
  .meta({ description: 'Connected party information' })

export type SandboxParty = z.infer<typeof SandboxPartySchema>

export const SandboxScheduledPaymentSchema = z
  .strictObject({
    amount: z.number().meta({ description: 'Amount' }).exactOptional(),
    description: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({ description: "Scheduled payment's short description" })
      .exactOptional(),
    executionDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: "Scheduled payment's execution date" })
      .exactOptional(),
    senderReference: z
      .string()
      .min(1)
      .max(35)
      .nullable()
      .meta({ description: 'Debtor / Sender reference' })
      .exactOptional(),
  })
  .meta({ description: 'Scheduled payment information' })

export type SandboxScheduledPayment = z.infer<typeof SandboxScheduledPaymentSchema>

export const SandboxStandingOrderSchema = z
  .strictObject({
    amount: z.number().meta({ description: 'Standing order amount' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Standing order short description' })
      .exactOptional(),
    finalPaymentDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Standing order final collection date' })
      .exactOptional(),
    firstPaymentDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Standing order first collection date' })
      .exactOptional(),
    frequency: z.string().min(1).max(35).meta({ description: 'Standing order frequency' }),
    lastPaymentDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Standing order last executed payment date' })
      .exactOptional(),
    nextPaymentDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Standing order next collection date' })
      .exactOptional(),
    status: z
      .string()
      .nullable()
      .meta({ description: 'Standing order status (Active, Inactive)' })
      .exactOptional(),
  })
  .meta({ description: 'Standing order information' })

export type SandboxStandingOrder = z.infer<typeof SandboxStandingOrderSchema>

export const SandboxStatementSchema = z
  .strictObject({
    month: z.int32().meta({ description: 'Statement month' }).exactOptional(),
    number: z.string().nullable().meta({ description: 'Statement number' }).exactOptional(),
    year: z.int32().meta({ description: 'Statement year' }).exactOptional(),
  })
  .meta({ description: 'Statement information' })

export type SandboxStatement = z.infer<typeof SandboxStatementSchema>

export const SandboxTransactionSchema = z
  .strictObject({
    accountingBalance: z.number().meta({ description: 'Balance' }).exactOptional(),
    amount: z.number().meta({ description: 'Amount' }).exactOptional(),
    bookingDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Booking date time' })
      .exactOptional(),
    creditDebit: z
      .string()
      .nullable()
      .meta({ description: 'Credit / Debit indicator' })
      .exactOptional(),
    currency: z
      .string()
      .nullable()
      .meta({ description: 'Currency (EUR, USD ...)' })
      .exactOptional(),
    description: z.string().nullable().meta({ description: 'Description' }).exactOptional(),
    reference: z.string().nullable().meta({ description: 'Transaction reference' }).exactOptional(),
    relatedAccount: z.string().nullable().meta({ description: 'Related account' }).exactOptional(),
    relatedName: z.string().nullable().meta({ description: 'Related account' }).exactOptional(),
    transactionCode: z
      .string()
      .nullable()
      .meta({ description: 'Transaction code' })
      .exactOptional(),
    valueDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Valeur' })
      .exactOptional(),
  })
  .meta({ description: 'Transaction information' })

export type SandboxTransaction = z.infer<typeof SandboxTransactionSchema>

export const SandboxBankAccountSchema = z
  .strictObject({
    beneficiaries: z
      .array(SandboxBeneficiarySchema)
      .nullable()
      .meta({ description: "List of account's beneficiaries" })
      .exactOptional(),
    info: SandboxBankAccountInfoSchema.exactOptional(),
    party: SandboxPartySchema.exactOptional(),
    scheduledPayments: z
      .array(SandboxScheduledPaymentSchema)
      .nullable()
      .meta({ description: "List of account's scheduled payments" })
      .exactOptional(),
    standingOrders: z
      .array(SandboxStandingOrderSchema)
      .nullable()
      .meta({ description: "List of account's standing orders" })
      .exactOptional(),
    statements: z
      .array(SandboxStatementSchema)
      .nullable()
      .meta({ description: "List of account's statements" })
      .exactOptional(),
    transactions: z
      .array(SandboxTransactionSchema)
      .nullable()
      .meta({ description: "List of account's transactions" })
      .exactOptional(),
  })
  .meta({ description: 'Sandbox bank account' })

export type SandboxBankAccount = z.infer<typeof SandboxBankAccountSchema>

export const SandboxCardInfoSchema = z
  .strictObject({
    availableBalance: z
      .number()
      .nullable()
      .meta({ description: 'Available balance' })
      .exactOptional(),
    creditLimit: z
      .number()
      .nullable()
      .meta({ description: 'Credit limit ( applicable to credit cards )' })
      .exactOptional(),
    description: z.string().nullable().meta({ description: 'Description' }).exactOptional(),
    expiration: z.string().min(1).max(7).meta({ description: 'Expiration date (05/2022)' }),
    holderName: z.string().meta({ description: 'Holder name' }),
    ledgerBalance: z.number().nullable().meta({ description: 'Ledger balance' }).exactOptional(),
    number: z.string().min(1).max(16).meta({ description: 'Card number' }),
    subType: z.string().nullable().meta({ description: 'Sub type' }).exactOptional(),
    type: z.string().nullable().meta({ description: 'Type' }).exactOptional(),
  })
  .meta({ description: 'Sandbox card information' })

export type SandboxCardInfo = z.infer<typeof SandboxCardInfoSchema>

export const SandboxCardSchema = z
  .strictObject({
    info: SandboxCardInfoSchema.exactOptional(),
    party: SandboxPartySchema.exactOptional(),
    statements: z
      .array(SandboxStatementSchema)
      .nullable()
      .meta({ description: 'Card statements' })
      .exactOptional(),
    transactions: z
      .array(SandboxTransactionSchema)
      .nullable()
      .meta({ description: 'Card transactions' })
      .exactOptional(),
  })
  .meta({ description: 'Sandbox card' })

export type SandboxCard = z.infer<typeof SandboxCardSchema>

export const SandboxRetryCacheEntrySchema = z
  .strictObject({
    cacheKey: z.string().nullable().meta({ description: 'Cache key' }).exactOptional(),
    count: z.int32().meta({ description: 'Number of retries ( up to 4 )' }).exactOptional(),
    expirationTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration timestamp of the entry' })
      .exactOptional(),
  })
  .meta({
    description: 'Keeps the number of calls without x-fapi-customer-ip-address header present',
  })

export type SandboxRetryCacheEntry = z.infer<typeof SandboxRetryCacheEntrySchema>

export const SandboxUserSchema = z
  .strictObject({
    accounts: z
      .array(SandboxBankAccountSchema)
      .nullable()
      .meta({ description: 'List of accounts' })
      .exactOptional(),
    cards: z
      .array(SandboxCardSchema)
      .nullable()
      .meta({ description: 'List of cards' })
      .exactOptional(),
    retryCacheEntries: z
      .array(SandboxRetryCacheEntrySchema)
      .nullable()
      .meta({ description: 'Retry cache entries' })
      .exactOptional(),
    userId: z.string().nullable().meta({ description: 'Connected user id' }).exactOptional(),
  })
  .meta({ description: 'User data' })

export type SandboxUser = z.infer<typeof SandboxUserSchema>

export const SandboxSchema = z
  .strictObject({
    sandboxId: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .meta({ description: 'Sandbox id' }),
    users: z
      .array(SandboxUserSchema)
      .nullable()
      .meta({ description: 'List of users' })
      .exactOptional(),
  })
  .meta({ description: 'Sandbox model' })

export type Sandbox = z.infer<typeof SandboxSchema>

export const SandboxRequestSchema = z
  .strictObject({
    sandboxId: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .meta({ description: 'Sandbox Id' }),
  })
  .meta({ description: 'Request to create a new sandbox' })

export type SandboxRequest = z.infer<typeof SandboxRequestSchema>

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
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  json: OBReadConsent1Schema,
  response: OBReadConsentResponse1Schema,
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadConsentResponse1Schema,
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
})

export const getAccountsHandler = defineHandler({
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadAccount5Schema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadAccount5Schema,
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadBalance1Schema,
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadBeneficiary5Schema,
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadParty3Schema,
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadParty2Schema,
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadScheduledPayment3Schema,
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadStandingOrder6Schema,
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  query: z.object({
    fromStatementDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
      })
      .exactOptional(),
    toStatementDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadStatement2Schema,
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: z.object({
    accountId: z.string().nullable().meta({ description: 'AccountId' }),
    statementId: z.string().nullable().meta({ description: 'StatementId' }),
  }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadStatement2Schema,
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: z.object({
    accountId: z.string().nullable().meta({ description: 'AccountId' }),
    statementId: z.string().nullable().meta({ description: 'StatementId' }),
  }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: z.object({
    accountId: z.string().nullable().meta({ description: 'AccountId' }),
    statementId: z.string().nullable().meta({ description: 'StatementId' }),
  }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadTransaction6Schema,
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
  query: z.object({
    fromBookingDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
      })
      .exactOptional(),
    toBookingDateTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadTransaction6Schema,
})

export const getPartyHandler = defineHandler({
  header: z.object({
    'x-fapi-auth-date': z.string().exactOptional(),
    'x-fapi-customer-ip-address': z.string().exactOptional(),
    'x-fapi-interaction-id': z.string().exactOptional(),
    'x-customer-user-agent': z.string().exactOptional(),
    'sandbox-id': z.string(),
  }),
  response: OBReadParty2Schema,
})

export const putSandboxHandler = defineHandler({ json: SandboxSchema })

export const postSandboxHandler = defineHandler({
  json: SandboxRequestSchema,
  response: SandboxSchema,
})

export const getSandboxSandboxIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) }),
  response: SandboxSchema,
})

export const deleteSandboxSandboxIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) }),
})
